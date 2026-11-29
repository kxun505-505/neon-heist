# tools/gen2：第 1-100 关的生成器

第二版关卡生成器。第一版（`tools/levelgen/`）是 17 个零件上限时代的，曲线和验收都按那套走；
这一版按 `docs/level-rules-v2.md` 的规则重写，**只负责第 1-100 关**。

## 用法

```sh
# 生成全部 100 关（约 20-40 分钟，逐关跑物理求解挑种子）
node tools/gen2/make-levels.js --write

# 只重做一段，先看不覆盖
node tools/gen2/make-levels.js --from 41 --to 60          # 写 .tools/gen2-out/levels.js
node tools/gen2/make-levels.js --from 41 --to 60 --write  # 覆盖 src/levels.js 里对应的 20 关

# 验收（这才是第 1-100 关的门槛）
node tools/gen2/verify.js

# 排版（6 种屏幕，含 390×844 参考屏的尺寸下限）
tools/verify.sh layout.html
```

## 文件

| 文件 | 作用 |
|---|---|
| `policy.js` | **所有数值都在这里**：外径下限、零件曲线、缺口宽度曲线、图案关位置、立绘禁区、配色 |
| `shapes.js` | 图案关的手绘 5 列像素图案（心/星/十字/螺旋/箭头/菱形/圆环/闪电/字母 N） |
| `gen.js` | `place()` 摆位 → `instantiate()` 定缺口/凸钉/炸弹/配色 → `measure()` 用 `src/core.js` 跑真实物理 |
| `make-levels.js` | 批量生成并写成 `src/levels.js` |
| `verify.js` | 独立复核：只读 `src/levels.js`，重算规则 + 重新求解，不采信生成器的自评 |

## 规则要点（详见 docs/level-rules-v2.md）

- 环外径 ≥ 48（中心线半径 ≥ 42）
- 零件 ≤ 25
- 缺口 78-96°（78 = 原作的 60° 与旧生成器 96° 的中间值，永远不比原作更紧）
- 每 5 关一个困难关（缺口收到 78°、零件顶到上限）
- 图案关：第 16/26/36/46/56/66/76/86/96 关
- 炸弹：第 13 关起，半径 16 的凸钉，只挡路不判负
- 右下角立绘位（`policy.js` 的 `GIRL`）是硬禁区

## 两个已经踩过的坑

1. **炸弹半径必须进物理**。`src/core.js` 的 `build()` 早先把 `k.rad` 丢掉了，炸弹被当成 7px 的普通凸钉算，
   于是 7 关（21/29/65/77/84/85/97）实际不可解。现在 `build()` 带着 `rad`/`bomb`，生成时也按 16px 判定。
2. **25 个零件和 27.5px 环在 390 宽的屏上不可兼得**。棋盘区 366 宽，5 列格距就要 512 逻辑像素，
   缩放被压在 0.62-0.72。所以 `src/layout.js` 的 `MIN_PX` 定在 24.5px 环 / 7.0px 管，用户 11-29 确认接受。

## 它不做的事

- 不写台词、不写剧情、不配奖励。那些在 `src/chapters.js` 和 `src/i18n.js`。
- 不动 `tools/levelgen/`（第一版生成器，历史上生成过第 1-40 关，留着做对比）。
