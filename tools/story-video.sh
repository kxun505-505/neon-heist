#!/bin/zsh
# 把一环的插画页合成一段动态漫画（第 5 / 10 / 15 / 20 … 关的通关视频）。
#   tools/story-video.sh v01        → assets/ch1/story/v01.mp4 + v01-poster.jpg
#   tools/story-video.sh v01 ch2    → 指定章节目录（默认 ch1）
# 页序和字幕写在 tools/story-video/<v>.txt（规则见 docs/ch1-storyboard-06-20.md §0.2）：
#   每行一页：插画文件|分屏类型|字幕（可空，多句用 // 分开）
#     分屏类型：single 单屏（推 / 拉 / 横移轮流）、tb 上下分屏（上 → 下摇）、diag 斜分屏（左上 → 右下斜移）、lr 左右分屏（左 → 右移，竖屏一般不用）
#   最后一行可以是：END|结尾字卡文字
#   # 开头是注释。支持 5-10 页（每环前 4 集 4-8 页 + 第 5 集 1-2 页）。
# 规格：竖屏 1080×1920，每页 2.5 秒，相邻两页 0.25 秒淡接，H.264，无声，带封面帧。
set -e
DIR=${0:A:h}/..
FF=${FF:-$DIR/.tools/ffmpeg}
V=${1:?用法：tools/story-video.sh v01 [ch1]}
CH=${2:-ch1}
LIST=$DIR/tools/story-video/$V.txt
OUT=$DIR/assets/$CH/story
[[ -f $LIST ]] || { echo "缺少页序文件 $LIST"; exit 1; }
TMP=${KIROCREW_SCRATCH:-${TMPDIR:-/tmp}}/story-video-$V
rm -rf $TMP && mkdir -p $TMP

python3 - "$DIR" "$FF" "$LIST" "$OUT" "$V" "$TMP" <<'PY'
import sys, os, subprocess, textwrap
DIR, FF, LIST, OUT, V, TMP = sys.argv[1:]
SEG, FADE, FPS, END = 2.5, 0.25, 30, 1.6
CAP_FONT = '/System/Library/Fonts/Supplemental/Arial Bold.ttf'
END_FONT = os.path.join(DIR, 'tools/mockup/anton.ttf')

pages, end = [], None
for raw in open(LIST, encoding='utf-8'):
    line = raw.strip()
    if not line or line.startswith('#'): continue
    f = [x.strip() for x in line.split('|')]
    if f[0] == 'END': end = f[1]; continue
    img, kind = f[0], (f[1] if len(f) > 1 and f[1] else 'single')
    cap = f[2] if len(f) > 2 else ''
    if kind not in ('single', 'tb', 'diag', 'lr'): sys.exit('未知分屏类型 %s（只能是 single / tb / diag / lr）' % kind)
    path = img if os.path.isabs(img) else os.path.join(DIR, img)
    if not os.path.exists(path): sys.exit('找不到插画 ' + path)
    pages.append((path, kind, cap))
if not 5 <= len(pages) <= 10: sys.exit('页数 %d 不在 5-10 之间' % len(pages))

N = int(SEG * FPS)
k = 'on/%d' % (N - 1)
# 单屏轮流用三种：推、拉回、横移；分屏按方向摇过去。输入先放大到 2 倍，推拉时不抖
SINGLE = [
    "z='1.0+0.12*%s':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)'" % k,
    "z='1.12-0.12*%s':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)'" % k,
    "z='1.12':x='(iw-iw/zoom)*%s':y='ih/2-(ih/zoom/2)'" % k,
]
MOVE = {
    'tb': "z='1.18':x='iw/2-(iw/zoom/2)':y='(ih-ih/zoom)*%s'" % k,
    'lr': "z='1.18':x='(iw-iw/zoom)*%s':y='ih/2-(ih/zoom/2)'" % k,
    'diag': "z='1.22':x='(iw-iw/zoom)*%s':y='(ih-ih/zoom)*%s'" % (k, k),
}

def esc(p): return p.replace('\\', '\\\\').replace(':', '\\:').replace("'", "\\'")

def captions(cap, idx):
    # 字幕放在画面下方 18% 的留白带：墨色底、奶白字，0.3 秒后淡入；多句从下往上叠
    if not cap: return ''
    out, y = [], 1920 - 150
    for j, sent in enumerate(reversed([s.strip() for s in cap.split('//') if s.strip()])):
        lines = textwrap.wrap(sent, 40)
        tf = os.path.join(TMP, 'cap%d_%d.txt' % (idx, j))
        open(tf, 'w', encoding='utf-8').write('\n'.join(lines))
        h = 52 * len(lines)
        y -= h
        out.append("drawtext=fontfile='%s':textfile='%s':fontsize=42:line_spacing=8:fontcolor=0xFFF4E0:"
                   "box=1:boxcolor=0x1A0B2E@0.88:boxborderw=22:x=(w-tw)/2:y=%d:alpha='min(1,max(0,(t-0.3)/0.3))'"
                   % (esc(CAP_FONT), esc(tf), y))
        y -= 60
    return ',' + ','.join(out)

segs, single_i = [], 0
for i, (path, kind, cap) in enumerate(pages):
    if kind == 'single': mv = SINGLE[single_i % 3]; single_i += 1
    else: mv = MOVE[kind]
    o = os.path.join(TMP, 'c%02d.mp4' % i)
    vf = 'scale=2160:3840:flags=lanczos,zoompan=%s:d=1:s=1080x1920:fps=%d,setsar=1%s' % (mv, FPS, captions(cap, i))
    subprocess.run([FF, '-v', 'error', '-y', '-loop', '1', '-framerate', str(FPS), '-t', str(SEG), '-i', path,
                    '-vf', vf, '-c:v', 'libx264', '-crf', '18', '-preset', 'medium', '-pix_fmt', 'yuv420p', o], check=True)
    segs.append((o, SEG))

if end:
    tf = os.path.join(TMP, 'end.txt'); open(tf, 'w', encoding='utf-8').write(end.replace('//', '\n'))
    o = os.path.join(TMP, 'end.mp4')
    vf = ("drawtext=fontfile='%s':textfile='%s':fontsize=92:line_spacing=24:fontcolor=0xFF4F9A:x=(w-tw)/2:y=(h-th)/2:"
          "alpha='min(1,max(0,(t-0.2)/0.4))'" % (esc(END_FONT), esc(tf)))
    subprocess.run([FF, '-v', 'error', '-y', '-f', 'lavfi', '-i', 'color=c=0x05010D:s=1080x1920:r=%d:d=%s' % (FPS, END),
                    '-vf', vf, '-c:v', 'libx264', '-crf', '18', '-preset', 'medium', '-pix_fmt', 'yuv420p', o], check=True)
    segs.append((o, END))

# 淡接：第 i 次淡接的起点 = 前面各段长度之和 - i 次淡接
args, fc, prev, t = [], [], '[0]', 0.0
for o, _ in segs: args += ['-i', o]
for i in range(1, len(segs)):
    t += segs[i - 1][1] - FADE
    lab = '[v%d]' % i
    fc.append('%s[%d]xfade=transition=fade:duration=%s:offset=%.3f%s' % (prev, i, FADE, t, lab))
    prev = lab
total = sum(d for _, d in segs) - FADE * (len(segs) - 1)
mp4 = os.path.join(OUT, V + '.mp4')
subprocess.run([FF, '-v', 'error', '-y'] + args + ['-filter_complex', ';'.join(fc), '-map', prev,
                '-c:v', 'libx264', '-crf', '26', '-preset', 'slow', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', '-an', mp4], check=True)
# 封面帧：最后一页插画那一段的中间
last = sum(d for _, d in segs[:len(pages) - 1]) - FADE * (len(pages) - 1) + SEG * 0.5
subprocess.run([FF, '-v', 'error', '-y', '-ss', '%.2f' % last, '-i', mp4, '-frames:v', '1', '-q:v', '3',
                os.path.join(OUT, V + '-poster.jpg')], check=True)
print('%s：%d 页%s，%.2f 秒，%.1f MB' % (V, len(pages), ' + 结尾字卡' if end else '', total, os.path.getsize(mp4) / 1e6))
PY
