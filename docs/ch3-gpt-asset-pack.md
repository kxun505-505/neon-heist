# 第 3 章 GPT 出图需求包（Margaux Delorme · 第 41-60 关）

把下面的提示词直接贴给 GPT。提示词用英文，出图更稳。每次出图都带上「风格块」「角色块」「合规块」三段。
人物设定见 `docs/ch3-character.md`。做法和第 2 章 Mika 一样（`docs/ch2-gpt-asset-pack.md`）。

> **12-03 最新状态（右下 9 张立绘：用户叫停）**：用户确认 v6 后让出 9 张。第一次（有手、手叉腰 + 手放锁骨）用户取消；第二次按用户「Margaux去掉手。我要左右肩膀姿势对调，头部你对应调整。所有9张图基于上述姿势修改。上图第三张表情也要重新出」出了草稿：腰部以上、两手在画面下边外面、她的左肩（画面右边）抬起前送、头歪向画面右边，happy 重出成甜笑（月牙眼、脸红，不坏笑）。
> 做法：先出 idle，再只把脸交给 Codex 改表情、羽化贴回 idle（身体 9 张像素一致）。草稿在 `assets-src/ch3/girl/*.png`（2160×2880），9 张脸对比图 `assets-src/ch3/girl-draft-1203-faces.png`。
> **用户随后说「Margaux所有立绘停止输出」**：草稿没给用户看、没转 WebP、没接进游戏（第 3 章还是占位）。以后要继续，先问用户从哪一步接着做。

> **设定图 v6（2026-12-03，本机 Codex 已出，等用户确认）**：`refs/margaux_sheet_v6.png`（= `assets-src/ch3/margaux_sheet_v6.png`）。v6 = v5 只改发型（用户：「向两侧卷得太多。让卷发更贴近脖颈」）：保留卷发的质感和向外的卷，发梢卷成小卷贴着脖子，最宽处约是脸宽的 1.5 倍。
> v5：`refs/margaux_sheet_v5.png`，比 v4 收短约 20%，但两侧翻得太开。
> v4：`refs/margaux_sheet_v4.png`（= `assets-src/ch3/margaux_sheet_v4.png`），参考图是 `refs/margaux_sheet_v3.png`。
> v3 再改（用户 12-03）：「去掉皮夹克，就是普通金色tshirt，棉质，不要反光。裙子可能不太配，你给一个建议。所有设定手上不要拿笔。」
> 所以 v4：不穿外套；普通金色圆领短袖 T 恤，哑光棉，不反光，塞进裤腰；下装用户选了方案 B：浅蓝色高腰直筒牛仔裤；所有图手上不拿画笔或任何笔。脸、眼睛、肤色、外翻卷发、祖母绿耳坠、金色腰链、黑色短靴照 v3。
> v6 确认后，下面 9 张立绘都以 v6 为准。「角色块」是对 v6 的文字描述，图和字不一致时以图为准。

## 0. 先说清楚的三件事
1. **顺序**：设定图 v3 你确认 → idle → 你确认 → 其余 8 个表情。不出商店页图。
2. **9 个表情必须是同一张身体，像素对齐**：先出 idle（附设定图当参考），再用 GPT 的"编辑图片"只框选脸（和手）重画，其他部分不动。**不要每张重新生成整张图**：第 2 章 Mika 的 blink 是整张重画的，轮廓整体偏了几个像素，游戏里每次眨眼人都跳一下，已经停用。blink 尤其只能改眼睛。（Mika 的 blink 后来是这样补救的：只把脸部裁下来让 GPT 闭眼，再把两只眼睛那一小块羽化贴回 idle。Margaux 也可以这样做。）
3. **4K 需要放大**：GPT 出图最大约 1024×1536，母版要 2160×2880。放大后检查手指、外翻的发梢和刘海边缘。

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
chin-length soft wavy curly hair with blunt bangs cut at the brows, bouncy volume at the crown, visible
curl strands (not a sleek straight bob). The ends curl OUTWARD (never under) as small curls level with
the bottom of the chin that sit close against the sides of the neck, no wide wings; at its widest the
hair is about 1.5 times the face width. Clearly above the shoulders with bare neck showing.
No hat, no beret, nothing on her head. Small emerald teardrop earrings (no hoop earrings). Nothing tucked in the hair or behind the ears.
Tall slim hourglass figure, about 175 cm.
Outfit: a plain gold-yellow crew-neck T-shirt with short sleeves, soft matte cotton jersey with no
shine and no metallic sheen, tucked into high-waisted light blue straight-leg denim jeans that reach the
ankle, classic five-pocket jeans with no rips; a thin gold chain belt,
black pointed ankle boots, a thin gold bracelet on the left wrist, a smudge of paint on the fingertips
of her right hand. No jacket, no blazer, no coat. Her hands are always empty: no paintbrush, no pen,
no pencil in any pose. No cargo pants, no skirt. No tattoos.
```

**合规块 RULES**
```
Clearly an adult. Stylish and striking, fashion-editorial confidence, same tasteful level as Kira.
No nudity, no lingerie, no cleavage focus, no sexually explicit pose. No bright red clothing.
She must be an original face and must not resemble any real person, actress or celebrity, or any
existing video game, anime or film character. No beret, no striped shirt, no baguette, no French cliche props.
```

## 2. 角色设定图 v4（先出这张，你确认后再出立绘）
- 文件：`margaux_sheet_v4.png`，16:9 横图，奶白底。附 `refs/margaux_sheet_v3.png`。
```
[STYLE] [CHARACTER] [RULES]
Attach margaux_sheet_v3.png. Keep the same face, very large wide-set green eyes, heart-shaped face,
beauty mark, skin tone, glossy dark brown shoulder-length hair with blunt bangs and the ends flipped
OUTWARD, emerald teardrop earrings, gold chain belt and black pointed ankle boots.
Change only: 1) remove the emerald blazer completely, no jacket of any kind; 2) the top is a plain
gold-yellow crew-neck T-shirt with short sleeves in soft matte cotton jersey, no shine, no metallic
sheen, tucked in; 3) replace the black satin skirt with high-waisted light blue straight-leg denim jeans
that reach the ankle, classic five-pocket, no rips;
4) her hands are empty in every view: no paintbrush, no pen, no pencil.
Character design sheet on a plain cream background: one full-body front view standing relaxed with one
hand on her hip, one full-body three-quarter view turned to the left with one hand resting lightly at
her collarbone, and a 2x2 grid of four head studies (neutral, sly smile, laughing, wink). Same outfit
in every view. No text labels.
```
**看图时检查**：没有外套；T 恤是哑光棉的金色，不发亮；下装是浅蓝色高腰直筒牛仔裤，不是工装裤；手上什么都没拿；没有帽子；发梢向外翻；大眼睛和心形脸和 v3 一样；没有雀斑、没有大圈耳环；不像任何真人。

> 12-03 第 1 版被退回：头上别着画笔；黑色宽皮裤和 Mika 的裤子太像；蓬松层次发不配贝雷帽；金色大圈耳环和雀斑和 Kira 撞了。
> 12-03 第 2 版被退回（用户）：「去掉贝雷帽，卷发不要向内卷，而是向外卷。喜欢穿金色t-shirt。」
> 12-03 第 3 版被退回（用户）：「去掉皮夹克，就是普通金色tshirt，棉质，不要反光。裙子可能不太配，你给一个建议。所有设定手上不要拿笔。」
> 12-03 第 4 版被退回（用户）：「Margaux头发太长了，收短15-20%。」v5 提示词：附 v4，只改头发：发梢最低点和下巴底部齐平，比参考图短 18%（Codex 第一次只短了约 11%，第二次约 20%，用了第二次）。
> 12-03 第 5 版被退回（用户）：「向两侧卷得太多。让卷发更贴近脖颈」。v6 提示词：附 v5，只改发型：保留卷发质感，发梢向外的小卷贴着脖子，两侧外翻收掉一半。Codex 第一次改成了直发波波头，卷没了，没用；第二次保留了卷，用了第二次。

## 3. 角落立绘：9 个表情
**统一规格**：2160×2880（3:4），**透明背景 PNG**。半身像，从头顶到腰，腰部被画面下边缘切掉。
头顶离画布上沿约 6%。身体朝向画面左侧（她坐在屏幕右下角，看向棋盘）。
9 张图的构图、身体、T 恤褶皱完全一样，只有脸和手不同。文件名就是表情名：`idle.png` …

**第一张 idle（基础图）**，附 `refs/margaux_sheet_v6.png` 当参考：
```
[STYLE] [CHARACTER] [RULES]
Attach margaux_sheet_v6.png as reference and keep her face, chin-length curly hair with small outward curls, the
blunt bangs, emerald teardrop earrings and plain matte gold cotton T-shirt identical. No hat, no jacket.
Waist-up portrait on a fully transparent background, three-quarter view turned toward the left of
the frame, head tilted slightly, looking at the viewer from under her bangs with a lazy knowing
half-smile. One hand on her hip; the other hand resting lightly at her collarbone. Both hands empty.
The top of her hair is about 6% below the top edge; the bottom edge cuts at her waist. Portrait 3:4.
```

**其余 8 张**：上传 idle，用编辑功能只框选脸部（需要换手势的连手一起框）。手上都不拿东西：

| 文件名 | 编辑提示词 |
|---|---|
| `blink.png` | `Change only her eyes to gently closed, as in the middle of a blink. Keep everything else identical.` |
| `happy.png` | `Change only her expression to a bright open smile showing teeth, eyes curved, and point her index finger toward the viewer. Keep everything else identical.` |
| `smirk.png` | `Change only her expression to a sly one-sided smirk, chin lowered, eyes looking up from under her bangs. Keep everything else identical.` |
| `surprised.png` | `Change her expression to surprise: brows raised, her large eyes wide open, lips parted, her raised hand frozen in mid-air. Keep everything else identical.` |
| `excited.png` | `Change her expression to delighted excitement and raise her open hand high like bidding at an auction. Keep everything else identical.` |
| `pout.png` | `Change her expression to a playful pout, lips pushed forward, and change her raised hand to one fingertip tapping her chin. Keep everything else identical.` |
| `thinking.png` | `Change her expression to thoughtful with narrowed eyes, and change her raised hand to making a small picture frame with thumb and fingers in front of one eye. Keep everything else identical.` |
| `wink.png` | `Change her expression to a wink with her right eye and a small smile, and change her raised hand to two fingertips lightly touching her temple. Keep everything else identical.` |

blink 最稳的做法（Mika 用过）：只把 idle 的脸部裁下来让 GPT 闭眼，再用 `tools/blink-patch.js` 把两只眼睛那一小块贴回 idle。

**每张都要检查**
- 外翻卷发和齐眉刘海、祖母绿耳坠、哑光金色棉 T 恤、金色腰链、指尖颜料每张都在；没有帽子，没有外套；手上没有画笔或任何笔。
- 脸和肤色每张一致。
- 身体轮廓和 idle 完全重合（游戏用 idle 的轮廓算避让，身体一动就会压棋盘）。检查方法：把这张和 idle 叠在一起来回切换，除了脸和手，头发、T 恤一点都不能动。
- 半身像下边缘切在腰上，看得到一点牛仔裤的腰头和金色腰链。

## 4. 交付清单
| 文件 | 尺寸 | 背景 | 放哪 |
|---|---|---|---|
| `margaux_sheet_v6.png` | 16:9 | 奶白 | **已出，等你确认** `assets-src/ch3/margaux_sheet_v6.png`（v5、v4 是之前的发型；v3 留作脸的参考） |
| `idle.png` `blink.png` `happy.png` `smirk.png` `surprised.png` `excited.png` `pout.png` `thinking.png` `wink.png` | 2160×2880 | 透明 | `assets-src/ch3/girl/`，再用 `tools/assets.sh ch3` 转成游戏用 WebP |
