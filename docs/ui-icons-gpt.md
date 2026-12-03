# 游戏内 3 个按钮图标：交给 GPT 的出图需求（12-02）

要换的按钮：

| 按钮 | 位置 | 现在 | 按钮底色（代码画，不用出） | 屏幕上大小 |
|---|---|---|---|---|
| 设置 | 左上 | 普通齿轮 | 奶白 `#FFF4E0`，3px 墨线框 | 44×44，图标约 24 |
| 重来 | 左下第 1 个 | 普通循环箭头 | 奶白 `#FFF4E0`，3px 墨线框 | 50×50，图标约 28 |
| 提示 | 左下第 2 个 | 普通灯泡 | 上黄下橙两段（`#FFC93C` / `#FF8A4C`） | 50×50，图标约 28 |

**只出图标本身**，按钮的方框、底色、投影都由代码画。这样三个按钮的框、按下效果完全一致。

---

## 设计方向

三个图标都要贴「劫案」这个主题，而不是通用 App 图标：

| 按钮 | 画什么 | 为什么 |
|---|---|---|
| 设置 | 保险柜的**密码转盘**：圆盘、一圈刻度、中间一个握把 | 一眼还是「调设置」的转盘，又是撬锁工具 |
| 重来 | 一个**逆时针的圆箭头**，箭头尾巴是一段环形管子（和游戏里的环一样粗细、带缺口） | 重来 = 把环转回去 |
| 提示 | 一支**手电筒**斜着打出一束三角形的光 | 劫案里「照亮下一步」；比灯泡更有画面 |

统一规则：

- 墨色 `#1A0B2E` 单色剪影，**只用这一种颜色**，透明底。代码会按按钮自动配色。
- 粗墨线漫画风：线条粗细一致，约等于图标宽度的 1/9；拐角圆润。
- 不要渐变、不要发光、不要阴影、不要文字。
- 缩到 24 像素还认得出来：形状要简单，细节少于 5 处。
- 不用 GTA / Rockstar 的任何图标或字体。

---

## Prompt（一张图出三个，风格才会统一）

```
A 1536x1024 sprite sheet on a fully transparent background with exactly three game UI icons in one row, each centered in its own equal third of the width, same size, same stroke weight, same style. Every icon is a single flat solid color, ink #1A0B2E, no other colors, no gradients, no glow, no drop shadow, no text, no letters, no numbers.
Style: bold comic ink icon, like a 1980s crime comic sticker, thick even strokes about one ninth of the icon width, rounded corners and rounded line caps, very simple silhouette that still reads clearly at 24 pixels, fewer than five details per icon.
Icon 1 (left): a safe combination dial seen from the front, a circle with a ring of short tick marks around the edge and a small grip knob in the center.
Icon 2 (middle): a counterclockwise circular arrow, the body of the arrow is a thick round tube with one small gap in it, like a rotating ring puzzle piece, ending in a bold triangular arrow head.
Icon 3 (right): a small flashlight pointing up and to the right, casting a solid triangular beam of light.
Each icon fills about 70 percent of its third and is perfectly centered. Original design, no Rockstar or GTA logos, no watermark.
```

---

## 交付

| 文件 | 说明 |
|---|---|
| `ui-icons-sheet.png` | 上面那张 1536×1024 透明底三连图 |

放到 `/Users/zhanghanchao/Documents/ChatGPT/rings/`，告诉我一声。我来切成三张、转成游戏用的格式，换进三个链接的按钮里。
