# 剧情回放面板：交给 GPT 的美术需求（12-02）

入口：游戏里点右下角的陪玩角色，从底部升起「剧情回放」面板。
现在用的是代码画的界面 + 现有插画的局部做缩略图，能用。下面 3 类图交付后直接替换，效果更好。

通用要求（每条 prompt 结尾都拼上）：

```
GTA loading screen comic style, heavy 3 to 4 px black ink outlines, flat cel shading with two to three hard edged tones, halftone dot shading, light print grain, no speech bubbles, no captions, no text, no letters, no watermark, no Rockstar or GTA logos, original character not resembling any real person or any Grand Theft Auto character
```

---

## 1. 面板左上的角色头像（每个女主 1 张）

现在：用 wink 表情立绘放大裁一个圆，脸偏小，头发会被切。
要：专门的圆形头像，脸占满，表情是「递东西给你看」的得意眨眼。

| 文件名 | 尺寸 | 放到 |
|---|---|---|
| `kira-avatar.png` | 512×512，PNG，透明背景外圈 | `assets-src/ch1/girl/` |
| `mika-avatar.png` | 512×512，PNG，透明背景外圈 | `assets-src/ch2/girl/` |

**Kira prompt**

```
Square 512x512 avatar, head and top of shoulders only, KIRA: 24, long copper auburn curly hair with volume, side part, light freckles across cheeks and nose, amber eyes, dark brows, glossy lips, large gold hoop earrings, white ribbed cropped tank top straps barely visible at the bottom edge, playful wink and a sly half smile, face fills 70 percent of the frame and is centered, warm orange rim light from the right, plain flat hot pink circle behind her head, everything outside the circle transparent, + 通用要求
```

**Mika prompt**

```
Square 512x512 avatar, head and top of shoulders only, MIKA: 26, warm light tan skin, large expressive dark eyes with bold winged eyeliner, full glossy lips, long wavy black hair streaked with vivid magenta, electric violet and teal, undercut at the left temple, slim rectangular tinted rose violet glasses worn low on the nose, thin black choker, one hoop and chain ear piece, collar of a cropped hot magenta moto jacket at the bottom edge, cool confident wink over the top of her glasses, face fills 70 percent of the frame and is centered, teal rim light from the right, plain flat teal circle behind her head, everything outside the circle transparent, + 通用要求
```

---

## 2. 没解锁的格子（每章 1 张）

现在：灰色方块 + 一把锁。
要：一张「封着的档案」，看起来有东西但看不见，勾起好奇心，又不剧透。

| 文件名 | 尺寸 | 内容 |
|---|---|---|
| `ch1-locked.png` | 360×480 | 第 1 章（迈阿密）：一张背面朝上的漫画卡，奶白底，热粉色斜条封口胶带，胶带中间一个金色锁扣图标 |
| `ch2-locked.png` | 360×480 | 第 2 章（东京雨夜）：一张被雨打湿的黑色档案卡，青绿色电子锁图标在中间发微光，表面有雨滴 |

**prompt（第 1 章）**

```
Vertical 3:4 card 360x480, the back side of a comic trading card lying flat, cream paper with halftone dot texture, a diagonal hot pink sealing tape across the middle, a small gold padlock icon printed on the tape, thick black ink border with slightly rounded corners, soft sunset pink and violet tint, nothing else on the card, + 通用要求
```

**prompt（第 2 章）**

```
Vertical 3:4 card 360x480, a black document card wet with rain drops, a small teal glowing digital lock icon in the center, faint teal circuit lines, thick black ink border with slightly rounded corners, cool rainy night violet and teal tint, nothing else on the card, + 通用要求
```

---

## 3. 空状态插画（每个女主 1 张，可选）

这一章一段剧情都还没解锁时，面板中间显示。现在只有一行字。

| 文件名 | 尺寸 | 内容 |
|---|---|---|
| `kira-empty.png` | 720×400 | Kira 半身，手里拿着一叠扣在一起的漫画卡，朝镜头眨眼，像在说「过几关就给你看」 |
| `mika-empty.png` | 720×400 | Mika 半身，低头看腕上的青绿终端，屏幕上是进度条，像在说「还在解密」 |

**Kira prompt**

```
Horizontal 720x400 illustration, KIRA waist up on the right third, holding a small fanned stack of face down comic cards against her chest, winking at the viewer, sunset gradient background violet to hot pink to coral with hard edged sunburst rays, left two thirds kept simple for UI text, fully clothed in a white ribbed cropped tank top and denim, + 通用要求
```

**Mika prompt**

```
Horizontal 720x400 illustration, MIKA waist up on the right third, looking down at a glowing teal wrist terminal showing an abstract progress bar with no numbers or letters, rainy Tokyo night background with blurred neon, left two thirds kept simple for UI text, cropped hot magenta moto jacket over a black cami with black fishnet sleeves, + 通用要求
```

---

## 交付后怎么接

1. 头像放进 `assets-src/<章>/girl/`，跑 `tools/assets.sh <章>`。
2. 在 `src/chapters.js` 这一章加 `reelArt: { avatar, locked, empty }` 三个路径。
3. 面板会优先用这些图，没给的继续用现在的代码画法。
