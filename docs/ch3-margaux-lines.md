# 第 3 章 Margaux 台词和表情触发（草案，等用户确认）

2026-12-04。表情切换逻辑在 `src/main.js` 的 `Girl`（EXPR 表）。台词在 `src/chapters.js` 的 `MARGAUX_GIRL.lines`，6 种语言（en / ja / ko / pt / zh / ru），下面只列英文和中文。
规则：气泡显示 2.8 秒，之后回到 idle。同一组台词连续两次不重复。自发的反应（连击、卡关）有冷却：两次气泡至少隔 4 秒，同一组至少隔 10 秒。

## 1. 表情 → 触发条件

| 表情 | 触发条件 | 台词组 |
|---|---|---|
| idle | 默认状态。其他表情 2.8 秒后回到它 | 无 |
| blink | idle 时每 3-6 秒眨一下（0.13 秒） | 无 |
| happy | ① 第 3 章第一次进入第 41 关（每章第一关，没通关过），0.6 秒后 ② 每关第一次消除零件时，只换表情 1.2 秒，不说话 | greet |
| smirk | 一次消除后 2 连 | combo |
| surprised | 3 连 | combo |
| excited | 4 连以上，或一次飞走 2 个零件 | comboBig |
| pout | 卡关：连续点 3 下点不动，或 25 秒没进展（两次之间隔 15 秒） | stuck |
| thinking | 点提示键 | hint |
| wink | ① 过关（clear） ② 零失误无提示过关（clean） ③ 过关解锁新剧情（story） ④ 困难关解锁视频（video） ⑤ 点她本人（只换表情，不说话） ⑥ 第一次有剧情可回看时，提醒一次「点我」（reelTip，全游戏只提醒一次） | clear / clean / story / video / reelTip |

回看页（点她打开）的 reelOpen / reelEmpty / reelSoon 三组，显示在回看页顶部，不切表情。

## 2. 台词

### greet（happy）每章第一关，2 句随机
- Bonjour, mon chéri. Shall we steal something beautiful? / 你好呀，亲爱的。去偷点漂亮的东西吧？
- Golden light, quiet roofs. A perfect night for a small crime. / 金色的光，安静的屋顶。最适合干点小坏事的夜晚。

### combo（smirk 和 surprised 共用）3 句随机
- Oh là là. You have good hands. / 哇哦，你的手真巧。
- Two at once. Très élégant. / 一次两个，真优雅。
- Bravo. That was a brushstroke. / 漂亮，刚才那下像一笔画。

### comboBig（excited）3 句随机
- A whole gallery falls down. Magnifique! / 整座画廊都塌了。太棒了！
- You are painting with fire, darling. / 亲爱的，你是在用火作画。
- Encore! Do that again, I will frame it. / 再来一次！我要把它裱起来。

### stuck（pout）4 句随机
- Every masterpiece has a wrong stroke. Try again. / 每幅名画都有一笔画错，再来。
- You are staring at it. The free ring is shy. / 别盯着它了，能动的那个很害羞。
- Step back. Paintings look better from a distance. / 退一步，画要站远了看才好看。
- Darling, that one is a forgery. Pick another. / 亲爱的，那个是赝品，换一个。

### hint（thinking）3 句随机
- Look closer. The forgery is always in the details. / 再看仔细点，破绽都在细节里。
- Here. One small trick, just for you. / 给，只教你一个小窍门。
- I am not cheating. I am curating. / 我不是作弊，我是在策展。

### clear（wink）4 句随机
- Bravo. Signed, sealed, stolen. / 漂亮。签名、封存、到手。
- Another one for the collection. / 收藏又多了一件。
- Done. Elegant, if I say so myself. / 搞定。我自己说，挺优雅的。
- Next canvas, darling. / 下一块画布，亲爱的。

### clean（wink）零失误、没用提示，3 句随机
- No mistakes, no hints. Almost suspicious. / 没失误，没提示，简直可疑。
- A flawless line. I may cry. Almost. / 一条完美的线，我差点哭了。
- Perfect. Who taught you to move like that? / 完美。谁教你这样动手的？

### story（wink）解锁新剧情，3 句随机
- I painted this part myself. Want to see? / 这一段是我亲手画的，要看吗？
- A new scene is framed. Come look. / 新的一幕裱好了，来看看。
- Do not skip this one. It took me a whole night. / 这段别跳过，我画了一整晚。

### video（wink）困难关视频，2 句随机
- The whole gallery, just for you. / 整个画廊，只给你一个人看。
- Hard level cleared. Tonight, the private screening. / 困难关过了。今晚是私人放映。

### 回看页
- reelOpen（有内容）：Gallery is open. Choose a piece. / 画廊开门了，挑一幅。 | Which scene shall we hang again? / 想把哪一幕再挂一次？
- reelEmpty（还没解锁）：The walls are bare. Clear a level first. / 墙上还是空的。先过一关。
- reelSoon（本章剧情还没做）：Still drying. Give the paint a little time. / 颜料还没干，再给我点时间。
- reelTip（wink，全游戏只提醒一次）：Want an encore? Tap me. / 想再看一遍？点我。

## 3. 和 Mika 比的差别
- 同样的 13 组台词、同一套触发逻辑，不改代码。
- Margaux 说话：爱演、嘴甜、爱撩；用画、画廊、赝品、策展做比喻；偶尔夹法语（Bonjour、Oh là là、Magnifique、Très élégant）。
