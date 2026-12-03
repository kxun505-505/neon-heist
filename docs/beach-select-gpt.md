# 沙滩排球选关画面 · 给 GPT 的出图需求（12-03 草案）

效果页：`tools/mockup/beach-select.html`（第三个链接上是 `/tools/mockup/beach-select.html`）。
画面要能按关卡进度一个一个"点亮"人物，所以**背景和每个人分开出**，不要出一张合成图。

## 1. 尺度（Google Play，必须遵守）

- 泳装是运动款：运动比基尼（上衣是运动胸衣式，宽肩带）、连体泳衣、可以配短裤或沙滩裙。不出细带、不出低胸、不出丁字裤。
- 姿势是打球：接球、扣球、跳起、举球、叉腰看比赛。不出摆拍式的撩人姿势、不出趴着躺着、不出镜头往下拍胸或往上拍腿。
- 角色明确成年、原创，不像真人或任何游戏角色。没有 GTA / Rockstar 的标志、字体。

## 2. 统一画风（和陪玩立绘同一套，见 `docs/art-bible.md` 第 8 节）

```
GTA loading screen comic style, heavy 3 to 4 px black ink outlines, flat cel shading with two to three hard edged tones,
light print grain, saturated Miami palette, key light from top left, warm orange rim light on the right edge of every figure,
full body, transparent background, PNG, 1600x2400, no text, no logo, no watermark
```

## 3. 要出的图

| 文件 | 内容 | 说明 |
|---|---|---|
| `court.png` | 空的沙滩排球场：白天迈阿密海滩，横贯画面的球网，远处海和棕榈，沙地上有脚印 | 1080x1240，不透明，**不要人** |
| `nico.png` | Nico：深棕短卷发、胡茬，花衬衫敞开 + 黑色沙滩短裤，赤脚，单手托球站在中间，看向网对面 | 他在第 1 关就出现，不能点 |
| `kira.png` | Kira：铜红长卷发扎高马尾、雀斑、金色大圈耳环，珊瑚粉运动比基尼 + 浅蓝牛仔短裤，跳起来接球 | 第 1 关 |
| `vivian.png` | Vivian：酒红直发往后梳，白色连体泳衣 + 白色透纱罩衫，红色细跟凉鞋提在手里，另一只手托球，站在网对面冷笑 | 第 1 关就在，点不了；画得像对手 |
| `mika.png` | Mika：黑发挑染紫青、左侧剃短、玫紫浅墨镜，品红运动比基尼 + 青绿沙滩短裤 + 露指手套，蹲低接球 | 第 21 关 |
| `margaux.png` | Margaux：深棕及肩层次短发带空气刘海、斜戴黑色贝雷帽、深绿大眼睛、蜂蜜色小麦肤色，祖母绿运动比基尼 + 香槟金沙滩裙，单手举球准备发球 | 第 41 关 |
| `silhouette.png` | 一个纯墨色的人形剪影（女性，叉腰站立），给第 61、81 关的空位用 | 可以不出，代码能画 |

每个人：参考对应角色的设定图（Kira、Mika 的立绘，Margaux 看 `docs/ch3-character.md`），脸和发型要一样。

## 4. 站位（出图时就按这个朝向，拼起来不别扭）

| 位置 | 谁 | 朝向 |
|---|---|---|
| 网对面，画面右上，人最小 | Vivian | 正面朝我们 |
| 前排左 | Kira | 身体朝右 |
| 前排中 | Nico | 正面 |
| 前排右 | Mika | 身体朝左 |
| 后排左 | Margaux | 身体朝右 |
| 后排中、后排右 | 第 61、81 关的女主 | 待定 |
