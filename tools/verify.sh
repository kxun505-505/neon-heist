#!/bin/zsh
# 用本机 Chrome 无头模式跑关卡求解器，输出每关最少步数等信息
# 用法：tools/verify.sh [页面名，默认 verify.html]
# 需要给页面传查询串时用 QS（例：QS='?from=50' tools/verify.sh playtest.html）
# KEEP_PROFILE=1 保留临时 Chrome 配置目录（在沙箱里跑时用，避免删临时文件被拦）
set -e
DIR=${0:A:h}
PAGE=${1:-verify.html}
CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
# 每次运行用独立的临时配置目录，避免多个实例抢同一个配置锁而卡住
PROFILE=$(mktemp -d /tmp/rr-chrome.XXXXXX)
# KEEP_PROFILE=1 时留着临时配置目录（不删）。AI 工具在沙箱里跑测试时用这个：
# 删 /private/var/folders 下的临时文件会触发「删除文件需要确认」的拦截，跑一半就被掐掉。
if [ "$KEEP_PROFILE" = "1" ]; then trap ':' EXIT; else trap 'rm -r "$PROFILE" 2>/dev/null' EXIT; fi
# UA=iphone 时模拟 iPhone（会启用 iOS 专用的震动开关逻辑）
UAARG=()
[ "$UA" = "iphone" ] && UAARG=(--user-agent="Mozilla/5.0 (iPhone; CPU iPhone OS 18_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.5 Mobile/15E148 Safari/604.1")
"$CHROME" --headless=new --disable-gpu --allow-file-access-from-files --user-data-dir="$PROFILE" --no-first-run "${UAARG[@]}" \
  --virtual-time-budget=${BUDGET:-120000} --dump-dom "file://$DIR/$PAGE${QS:-}" 2>/dev/null \
  | python3 -c '
import sys, html
s = html.unescape(sys.stdin.read())
a = s.find("<pre id=\"out\">") + len("<pre id=\"out\">")
print(s[a:s.find("</pre>", a)])'
