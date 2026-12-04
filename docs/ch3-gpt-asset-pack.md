# 第 3 章 GPT 出图需求包（Margaux Delorme · 第 41-60 关）

把下面的提示词直接贴给 GPT。提示词用英文，出图更稳。每次出图都带上「风格块」「角色块」「合规块」三段。
人物设定见 `docs/ch3-character.md`。做法和第 2 章 Mika 一样（`docs/ch2-gpt-asset-pack.md`）。

> **设定图 v3（2026-12-03，待用户确认）**：`refs/margaux_sheet_v3.png`（= `assets-src/ch3/margaux_sheet_v3.png`），本机 Codex 照 v2 改出。
> 改了三处（用户 12-03）：去掉贝雷帽；卷发不要向内扣，改成向外翻卷；上衣换成金色 T 恤。裙子跟着改成黑色，免得和金色 T 恤连成一片。脸、眼睛、肤色、绿色丝绒外套、金色腰链、靴子照 v2。
> v2（`refs/margaux_sheet.png` = `assets-src/ch3/character-sheet.png`）退回，只当脸的参考。v3 确认后，下面 9 张立绘都以 v3 为准，脸、外翻卷发、祖母绿耳坠、绿色丝绒外套、金色 T 恤、黑色开衩裙一处都不要改。「角色块」是对 v3 的文字描述，图和字不一致时以图为准。

## 0. 先说清楚的三件事
1. **顺序**：设定图 v3 你确认 → idle → 你确认 → 其余 8 个表情。不出商店页图。
2. **9 个表情必须是同一张身体，像素对齐**：先出 idle（附设定图当参考），再用 GPT 的"编辑图片"只框选脸（和手）重画，其他部分不动。**不要每张重新生成整张图**：第 2 章 Mika 的 blink 是整张重画的，轮廓整体偏了几个像素，游戏里每次眨眼人都跳一下，已经停用。blink 尤其只能改眼睛。（Mika 的 blink 后来是这样补救的：只把脸部裁下来让 GPT 闭眼，再把两只眼睛那一小块羽化贴回 idle。Margaux 也可以这样做。）
3. **4K 需要放大**：GPT 出图最大约 1024×1536，母版要 2160×2880。放大后检查手指、画笔、外翻的发梢和刘海边缘。

另附参考图：`assets/ch1/girl/idle.png`（Kira）和 `assets-src/ch2/character-sheet.png`（Mika），只用来对齐画风和尺度，不要照她们的脸。

## 1. 三段固定文字（每个提示词都要带）

**风格块 STYLE**
```
Flat poster illustration in the style of a premium crime game loading screen: bold clean black ink
outlines of consistent 3 to 4 px weight, cel shading with two to three hard edged tones per color,
light halftone dots in the shadows, subtle print grain. Key light from the upper left (cool),
warm orange sunset rim light (#FFC478 to #FF7832) on the right edge of the figure. Limited palette:
emerald green #1F9E6E, champagne gold #E8C67A, hot pink #FF4F9A, sunset yellow #FFC93C, ink #1A0B2E,
cream #FFF4E0. Same art style and finish as the attached Kira and Mika references.
Original artwork. No text, no letters, no logos, no brand names, no watermark, no signature.
```

**角色块 CHARACTER**
```
Margaux Delorme, an original adult woman, 29 years old, a glamorous Parisian art forger drawn in the
exact same Miami neon crime-comic style as Kira and Mika. Heart-shaped face with high cheekbones and a
small pointed chin, very large wide-set deep green eyes that are her most memorable feature, thin
straight brows, matte russet-brown lips (not bright red), a small beauty mark just above the right
corner of her mouth, a lazy knowing half-smile. Clear skin with no freckles. Skin: warm honey medium
tan, darker than a light tan and lighter than a deep bronze tan. Hair: glossy dark brown
shoulder-length hair with blunt bangs cut at the brows, full and bouncy, the ends curled OUTWARD in a
big retro flip that turns up and away from the neck (never curling under toward the jaw like a bob).
No hat, no beret, nothing on her head. Small emerald teardrop earrings (no hoop earrings). Nothing tucked in the hair or behind the ears.
Tall slim hourglass figure, about 175 cm.
Outfit: a cropped emerald velvet blazer worn open over a fitted metallic gold crew-neck T-shirt with
short sleeves, slightly cropped to show a little of the waist, a high-waisted black satin pencil midi
skirt with one side slit to mid-thigh, a thin gold chain belt, black pointed ankle boots, a thin gold bracelet on the left
wrist, a smudge of paint on the fingertips of her right hand. She holds a thin paintbrush only in her
hand when a pose asks for it. No trousers, no cargo pants. No tattoos.
```

**合规块 RULES**
```
Clearly an adult. Stylish and striking, fashion-editorial confidence, same tasteful level as Kira.
No nudity, no lingerie, no cleavage focus, no sexually explicit pose. No bright red clothing.
She must be an original face and must not resemble any real person, actress or celebrity, or any
existing video game, anime or film character. No beret, no striped shirt, no baguette, no French cliche props.
```

## 2. 角色设定图 v3（已出，等你确认）
- 文件：`margaux_sheet_v3.png`，1672×941，奶白底。12-03 用本机 Codex 照 v2 改出，提示词如下（要重出就附 v2 再贴一遍）。
```
[STYLE] [CHARACTER] [RULES]
Attach margaux_sheet_v2.png. Keep the same face, very large wide-set green eyes, heart-shaped face,
beauty mark, skin tone, emerald velvet cropped blazer, gold chain belt and black pointed ankle boots.
Change only: 1) remove the beret, nothing on her head; 2) glossy dark brown shoulder-length hair with
blunt bangs, the ends curled OUTWARD in a big retro flip, not curling under like a bob; 3) replace the
black high-neck top with a fitted metallic gold crew-neck T-shirt, short sleeves, slightly cropped;
4) replace the gold skirt with a high-waisted black satin pencil midi skirt with a side slit.
Character design sheet on a plain cream background: one full-body front view standing relaxed with one
hand on her hip, one full-body three-quarter view turned to the left holding a paintbrush, and a 2x2
grid of four head studies (neutral, sly smile, laughing, wink). Same outfit in every view. No text labels.
```
**看图时检查**：没有帽子；发梢向外翻，不向内扣；上衣是金色 T 恤；裙子是黑色开衩中裙，不是裤子；大眼睛和心形脸和 v2 一样；绿色丝绒外套、金色链子腰带都在；没有雀斑、没有大圈耳环；不像任何真人。

> 12-03 第 1 版被退回：头上别着画笔；黑色宽皮裤和 Mika 的裤子太像；蓬松层次发不配贝雷帽；金色大圈耳环和雀斑和 Kira 撞了。
> 12-03 第 2 版被退回（用户）：「去掉贝雷帽，卷发不要向内卷，而是向外卷。喜欢穿金色t-shirt。」

## 3. 角落立绘：9 个表情
**统一规格**：2160×2880（3:4），**透明背景 PNG**。半身像，从头顶到腰，腰部被画面下边缘切掉。
头顶离画布上沿约 6%。身体朝向画面左侧（她坐在屏幕右下角，看向棋盘）。
9 张图的构图、身体、外套褶皱完全一样，只有脸和手不同。文件名就是表情名：`idle.png` …

**第一张 idle（基础图）**，附 `refs/margaux_sheet_v3.png` 当参考：
```
[STYLE] [CHARACTER] [RULES]
Attach margaux_sheet_v3.png as reference and keep her face, outward-flipped shoulder-length hair with
blunt bangs, emerald teardrop earrings, emerald velvet blazer and gold T-shirt identical. No hat.
Waist-up portrait on a fully transparent background, three-quarter view turned toward the left of
the frame, head tilted slightly, looking at the viewer from under her bangs with a lazy knowing
half-smile. One hand on her hip; the other hand holding a thin paintbrush loosely near her shoulder.
The top of her hair is about 6% below the top edge; the bottom edge cuts at her waist. Portrait 3:4.
```

**其余 8 张**：上传 idle，用编辑功能只框选脸部（需要换手势的连手一起框）：

| 文件名 | 编辑提示词 |
|---|---|
| `blink.png` | `Change only her eyes to gently closed, as in the middle of a blink. Keep everything else identical.` |
| `happy.png` | `Change only her expression to a bright open smile showing teeth, eyes curved, and point the paintbrush toward the viewer. Keep everything else identical.` |
| `smirk.png` | `Change only her expression to a sly one-sided smirk, chin lowered, eyes looking up from under her bangs. Keep everything else identical.` |
| `surprised.png` | `Change her expression to surprise: brows raised, her large eyes wide open, lips parted, the paintbrush frozen in mid-air. Keep everything else identical.` |
| `excited.png` | `Change her expression to delighted excitement and raise the paintbrush hand high like bidding at an auction. Keep everything else identical.` |
| `pout.png` | `Change her expression to a playful pout, lips pushed forward, and change her brush hand to tapping the brush handle against her chin. Keep everything else identical.` |
| `thinking.png` | `Change her expression to thoughtful with narrowed eyes, and change her brush hand to making a small picture frame with thumb and fingers in front of one eye. Keep everything else identical.` |
| `wink.png` | `Change her expression to a wink with her right eye and a small smile, and change her brush hand to two fingertips lightly touching her temple. Keep everything else identical.` |

**每张都要检查**
- 外翻卷发和齐眉刘海、祖母绿耳坠、绿色丝绒外套、金色 T 恤、金色腰链、指尖颜料每张都在；没有帽子，头上没有画笔。
- 脸和肤色每张一致。
- 身体轮廓和 idle 完全重合（游戏用 idle 的轮廓算避让，身体一动就会压棋盘）。检查方法：把这张和 idle 叠在一起来回切换，除了脸和手，头发、外套、T 恤一点都不能动。
- 半身像下边缘切在腰上，看得到一点黑色裙子的腰头和金色腰链。

## 4. 交付清单
| 文件 | 尺寸 | 背景 | 放哪 |
|---|---|---|---|
| `margaux_sheet_v3.png` | 1672×941 | 奶白 | **已出，等你确认** `assets-src/ch3/margaux_sheet_v3.png` |
| `idle.png` `blink.png` `happy.png` `smirk.png` `surprised.png` `excited.png` `pout.png` `thinking.png` `wink.png` | 2160×2880 | 透明 | `assets-src/ch3/girl/`，再用 `tools/assets.sh ch3` 转成游戏用 WebP |
