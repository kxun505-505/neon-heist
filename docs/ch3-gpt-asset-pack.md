# 第 3 章 GPT 出图需求包（Margaux Delorme · 第 41-60 关）

把下面的提示词直接贴给 GPT。提示词用英文，出图更稳。每次出图都带上「风格块」「角色块」「合规块」三段。
人物设定见 `docs/ch3-character.md`。做法和第 2 章 Mika 一样（`docs/ch2-gpt-asset-pack.md`）。

> **设定图已交付（2026-12-03，v2，用户确认）**：`refs/margaux_sheet.png`（= `assets-src/ch3/character-sheet.png`）。
> 这是 Margaux 的唯一基准像。下面 9 张立绘都**以这张图为准**：出图时把它当参考图附上，脸、波波头、贝雷帽、祖母绿耳坠、绿色丝绒外套、香槟金开衩裙一处都不要改。「角色块」是对这张图的文字描述，图和字不一致时以图为准。
> 现在要出的只有第 3 节的 9 张右下角立绘。

## 0. 先说清楚的三件事
1. **顺序**：idle → 你确认 → 其余 8 个表情。设定图已交付，不用再出。不出商店页图。
2. **9 个表情必须是同一张身体，像素对齐**：先出 idle（附设定图当参考），再用 GPT 的"编辑图片"只框选脸（和手）重画，其他部分不动。**不要每张重新生成整张图**：第 2 章 Mika 的 blink 是整张重画的，轮廓整体偏了几个像素，游戏里每次眨眼人都跳一下，已经停用。blink 尤其只能改眼睛。
3. **4K 需要放大**：GPT 出图最大约 1024×1536，母版要 2160×2880。放大后检查手指、画笔、贝雷帽和刘海边缘。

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
tan, darker than a light tan and lighter than a deep bronze tan. Hair: a sleek glossy dark brown
chin-length bob, straight, with blunt bangs cut at the brows and the ends curving slightly inward,
neat and smooth so it sits perfectly under the beret. A small black beret worn tilted to one side.
Small emerald teardrop earrings (no hoop earrings). Nothing tucked in the hair or behind the ears.
Tall slim hourglass figure, about 175 cm.
Outfit: a cropped emerald velvet blazer worn open over a fitted black high-neck knit crop top that
shows a little of the waist, a high-waisted champagne-gold satin pencil midi skirt with one side slit
to mid-thigh, a thin gold chain belt, black pointed ankle boots, a thin gold bracelet on the left
wrist, a smudge of paint on the fingertips of her right hand. She holds a thin paintbrush only in her
hand when a pose asks for it. No trousers, no cargo pants. No tattoos.
```

**合规块 RULES**
```
Clearly an adult. Stylish and striking, fashion-editorial confidence, same tasteful level as Kira.
No nudity, no lingerie, no cleavage focus, no sexually explicit pose. No bright red clothing.
She must be an original face and must not resemble any real person, actress or celebrity, or any
existing video game, anime or film character. No striped shirt, no baguette, no French cliche props.
```

## 2. 角色设定图（先出这张，你确认后再出立绘）
- 文件：`margaux_sheet.png`，3840×2160，奶白底。
- 附上第 1 版 `assets-src/ch3/margaux_sheet_v1.png`：**脸、眼睛、肤色、绿色丝绒外套、黑色高领上衣照它**；发型、耳环、下装、头上的画笔按下面的文字改。
```
[STYLE] [CHARACTER] [RULES]
Attach margaux_sheet_v1.png. Keep the same face, eyes, skin tone, emerald velvet blazer and black
high-neck top as that sheet. Change: the hair to the sleek chin-length bob with blunt bangs, remove the
paintbrush from her hair, replace the gold hoop earrings with small emerald teardrops, remove the
freckles, and replace the black leather trousers with the champagne-gold satin pencil midi skirt.
Character design sheet on a plain cream background: one full-body front view standing relaxed with one
hand on her hip, one full-body three-quarter view turned to the left holding a paintbrush, and a row
of four small head studies (neutral, sly smile, laughing, wink). Same outfit in every view. Leave the
sheet without any text labels.
```
**看图时检查**：大眼睛和心形脸要一眼认出来；下巴长度的光亮波波头、齐眉刘海，和贝雷帽搭得上；肤色比 Kira 浅、比 Mika 深；没有雀斑、没有大圈耳环；头上和耳后没有画笔；下装是香槟金缎面开衩中裙，不是裤子；绿色丝绒外套、金色链子腰带都在；不像任何真人。

> 12-03 第 1 版（用户交付的设定图）被退回：头上别着画笔；黑色宽皮裤和 Mika 的裤子太像；蓬松层次发不配贝雷帽。另外它画了金色大圈耳环和雀斑，和 Kira 撞了，这次一起去掉。

## 3. 角落立绘：9 个表情
**统一规格**：2160×2880（3:4），**透明背景 PNG**。半身像，从头顶到腰，腰部被画面下边缘切掉。
头顶离画布上沿约 6%。身体朝向画面左侧（她坐在屏幕右下角，看向棋盘）。
9 张图的构图、身体、外套褶皱完全一样，只有脸和手不同。文件名就是表情名：`idle.png` …

**第一张 idle（基础图）**，附 `refs/margaux_sheet.png` 当参考：
```
[STYLE] [CHARACTER] [RULES]
Attach margaux_sheet.png as reference and keep her face, sleek chin-length bob with blunt bangs,
black beret, emerald teardrop earrings, emerald velvet blazer and black high-neck crop top identical.
Waist-up portrait on a fully transparent background, three-quarter view turned toward the left of
the frame, head tilted slightly, looking at the viewer from under her bangs with a lazy knowing
half-smile. One hand on her hip; the other hand holding a thin paintbrush loosely near her shoulder.
The top of her beret is about 6% below the top edge; the bottom edge cuts at her waist. Portrait 3:4.
```

**其余 8 张**：上传 idle，用编辑功能只框选脸部（需要换手势的连手一起框）：

| 文件名 | 编辑提示词 |
|---|---|
| `blink.png` | `Change only her eyes to gently closed, as in the middle of a blink. Keep everything else identical.` |
| `happy.png` | `Change only her expression to a bright open smile showing teeth, eyes curved, and point the paintbrush toward the viewer. Keep everything else identical.` |
| `smirk.png` | `Change only her expression to a sly one-sided smirk, chin lowered, eyes looking up from under the beret. Keep everything else identical.` |
| `surprised.png` | `Change her expression to surprise: brows raised, her large eyes wide open, lips parted, the paintbrush frozen in mid-air. Keep everything else identical.` |
| `excited.png` | `Change her expression to delighted excitement and raise the paintbrush hand high like bidding at an auction. Keep everything else identical.` |
| `pout.png` | `Change her expression to a playful pout, lips pushed forward, and change her brush hand to tapping the brush handle against her chin. Keep everything else identical.` |
| `thinking.png` | `Change her expression to thoughtful with narrowed eyes, and change her brush hand to making a small picture frame with thumb and fingers in front of one eye. Keep everything else identical.` |
| `wink.png` | `Change her expression to a wink with her right eye and a small smile, and change her brush hand to two fingertips touching the brim of her beret. Keep everything else identical.` |

**每张都要检查**
- 贝雷帽、波波头和齐眉刘海、祖母绿耳坠、绿色丝绒外套、金色腰链、指尖颜料每张都在；头上没有画笔。
- 脸和肤色每张一致。
- 身体轮廓和 idle 完全重合（游戏用 idle 的轮廓算避让，身体一动就会压棋盘）。检查方法：把这张和 idle 叠在一起来回切换，除了脸和手，头发、外套、裙子一点都不能动。
- 半身像下边缘切在腰上，看得到一点香槟金裙子的腰头和金色腰链。

## 4. 交付清单
| 文件 | 尺寸 | 背景 | 放哪 |
|---|---|---|---|
| `margaux_sheet.png` | 3840×2160 | 奶白 | **已交付** `assets-src/ch3/character-sheet.png` |
| `idle.png` `blink.png` `happy.png` `smirk.png` `surprised.png` `excited.png` `pout.png` `thinking.png` `wink.png` | 2160×2880 | 透明 | `assets-src/ch3/girl/`，再用 `tools/assets.sh ch3` 转成游戏用 WebP |
