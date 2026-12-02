# 两位女主游戏内台词（12-01 拉取 + 修改稿）

来源：第三个链接 `src/chapters.js`（Kira = 第 1 章，Mika = 第 2 章）、`src/i18n.js`。
背景：奖励已经从「照片」改成「故事插画」（普通关 = 1-2 页剧情，困难关 = 剧情视频）。
标记：✅ 保留　✏️ 改　❌ 删

## 触发时机

| 组 | 什么时候说 | 表情 |
|---|---|---|
| greet | 每章第 1 关第一次进 | happy |
| stuck | 很久没动 | pout |
| combo2 / combo / comboBig | 2 连 / 3 连 / 4 连以上 | smirk / surprised / excited |
| hint | 点提示 | thinking |
| story | 过关，解锁新剧情（普通关） | wink |
| video | 过关，解锁剧情视频（困难关） | wink |
| clean | 重玩，没提示没失误 | wink |
| clear | 重玩，普通通关 | wink |
| ~~photo~~ | ~~解锁照片~~ | 删掉 |

代码要跟着改一处：困难关的剧情视频现在算 story，会说 story 的话。改成困难关说 video 的话（`src/main.js` 第 502 行）。

---

## Kira（第 1-20 关）

### greet ✅
- Hey, new face. I'm Kira. Let's see what you've got.｜嗨，生面孔。我是 Kira，让我看看你的本事。
- Sunset's in twenty minutes. Think you can keep up?｜还有二十分钟日落，你跟得上吗？

### stuck ✅
- Taking your sweet time, huh? I'm getting a tan over here.｜慢慢来是吧？我都快晒黑了。
- Staring at it won't make it fall apart, hotshot.｜盯着看它也不会自己散开的，高手。
- Try the one that isn't holding anybody. Trust me.｜试试那个没扣着别人的环，信我。
- Cute frown. Now turn something.｜皱眉挺可爱的。现在转点什么吧。
- Need a hand? I'm right here. Just saying.｜要帮忙吗？我就在这儿。随口一说。
- Even my old convertible starts faster than this.｜我那辆老敞篷车启动都比这快。

### combo2 ✅
- Smooth, boss.｜漂亮，boss。
- Not bad. Keep going.｜不赖，继续。
- Look at you go.｜哟，手挺快。
- Two in a row? Showing off for me?｜连着两个？在我面前显摆？

### combo ✅
- Whoa! Do that again!｜哇！再来一次！
- Okay, okay, I see you!｜好好好，看到你了！
- That was hot. The move, I mean.｜刚才那下真辣。我是说那一手。
- Chain reaction! My kind of player.｜连锁反应！我喜欢的玩家类型。
- Keep that energy, sunshine!｜保持这股劲，小太阳！
- Now we're cruising!｜这才叫兜风！

### comboBig ✅
- YES! Now that's a heist!｜太棒了！这才叫干一票！
- Whoa, whoa! Everything's falling apart!｜哇哇哇！全散了！
- That's my boss!｜这才是我的 boss！
- Okay, I'm officially impressed!｜好吧，我正式服了！

### hint ✅
- Psst… watch my finger.｜嘘……看我手指。
- Fine, I'll help. Just this once.｜好吧，帮你，就这一次。
- Follow me, sunshine.｜跟我来，小太阳。

### story ✏️（普通关解锁剧情）
| | 原来 | 改成 |
|---|---|---|
| 1 ✏️ | Want to see what happens next? Tap Next.｜想知道接下来发生什么？点下一关。 | Want to know what happened that night? Tap the card.｜想知道那晚后来怎样了？点卡片看。 |
| 2 ✏️ | Story time, boss.｜讲故事时间到了，boss。 | Our story's not done yet, boss.｜我们的故事还没完呢，boss。 |
| 3 ✅ | Don't skip this part.｜这段可别跳过。 | 不变 |
| 4 新 | — | You were there for this part. Remember?｜这段你也在场。还记得吗？ |

原因：第 1 条说「点下一关」，会把人带去下一关，错过剧情。Kira 自己就是剧情女主，用「我们」「那晚」更像她在回忆。

### video ✏️（困难关解锁剧情视频）
| | 原来 | 改成 |
|---|---|---|
| 1 ✏️ | That one's a whole movie. Go on, press play.｜这次是一段视频。来，点播放。 | That one's a whole movie. Go on, press play.｜这次是一整段剧情。来，点播放。 |
| 2 ✏️ | Hard level, hot reward. You earned it.｜困难关，奖励也够热。这是你应得的。 | Hard level, full episode. You earned it.｜困难关，换一整集。这是你应得的。 |

原因：「奖励够热」听着像在发性感照片，现在给的是剧情。

### clean ✅
- Clean. No noise, no mess. I like it.｜干净利落，没声没响。我喜欢。
- Not a single wrong move. Who taught you?｜一步都没错。谁教你的？
- Smooth as my getaway.｜跟我开车跑路一样顺。

### clear ✅
- Not bad, rookie. Not bad at all.｜不赖嘛新手，真不赖。
- You make it look easy. I like that.｜你让这看起来很简单。我喜欢。
- Another one? You're spoiling me.｜又一关？你太宠我了。
- Smooth. You owe me a smoothie next round.｜漂亮。下一关你欠我一杯冰沙。
- That wink? Yeah, that one's for you.｜这个眨眼？对，是给你的。
- Stick around. It only gets better from here.｜别走，后面更精彩。

### photo ❌ 整组删
- ~~You earned this one. Don't show it to anyone… okay, maybe one person.｜这张是你赢来的。别给别人看……好吧，给一个人看可以。~~
- ~~Snapped this at golden hour. Thought of you.｜黄金时刻拍的，想到你了。~~

---

## Mika（第 21-40 关）

### greet ✅
- Mika. I handle the locks you can't see. Try to keep up, operator.｜我是 Mika。看不见的锁归我管。跟上，操作员。
- Rain's at 94% humidity. Perfect for quiet work. Let's begin.｜湿度 94%，适合安静干活。开始吧。

### stuck ✅
- You've rotated that one eleven times. It hasn't changed its mind.｜那个环你转了十一次了。它没改主意。
- Statistically, the free ring is not the one you're staring at.｜从统计上说，能动的不是你盯着的那个。
- I could hack this faster. Just saying.｜我黑进去都比这快。随口一说。
- Pause. Breathe. Re-run the logic.｜停。呼吸。重新跑一遍逻辑。
- Your strategy has a bug.｜你的策略有个 bug。
- Kira would have guessed by now. Don't tell her I said that.｜Kira 早就蒙对了。别告诉她是我说的。

### combo2 ✅
- Efficient.｜有效率。
- Two for one. Acceptable.｜一次两个。可以接受。
- Clean execution.｜执行干净。
- Logged.｜记下了。

### combo ✅
- Wait. Do that again. I want the data.｜等等，再来一次。我要数据。
- That was... not in my model.｜这……不在我的模型里。
- Chain detected. Impressive.｜检测到连锁。厉害。
- Okay. I'm paying attention now.｜好吧。我现在认真看了。

### comboBig ✅
- Cascade failure! In the best way!｜级联崩溃！最好的那种！
- You just broke my prediction. Nice.｜你刚打破了我的预测。漂亮。
- Whole system down. That's my kind of move.｜整个系统都倒了。这才是我喜欢的手法。
- Recording this for later study.｜录下来，回头研究。

### hint ✅
- Fine. Patch incoming.｜好吧。补丁来了。
- Follow the cursor. Don't ask questions.｜跟着光标走。别问。
- I'm not helping. I'm optimizing.｜我不是在帮你。我是在优化。

### story ✏️（普通关解锁剧情）
| | 原来 | 改成 |
|---|---|---|
| 1 ✅ | New file decrypted. Go read it.｜新文件解密了。去看吧。 | 不变 |
| 2 ✏️ | I pulled something from the drive. You'll want to see this.｜我从硬盘里挖出了点东西。你会想看的。 | Pulled tonight's footage from the drive. Tap the card.｜今晚的录像我从硬盘里调出来了。点卡片。 |
| 3 ✏️ | Story unlocked. Don't skip it, I worked hard on the decryption.｜剧情解锁了。别跳过，解密很费劲的。 | Next part's unlocked. Don't skip it. Decryption took me ages.｜下一段解开了。别跳过，解密花了我好久。 |

原因：第 2 条「挖出点东西」太虚，像在发零散图片。改成「录像」「点卡片」，点明是剧情、在哪看。

### video ✅（困难关解锁剧情视频）
- Hard level cleared. I compiled a video. You're welcome.｜困难关过了。我剪了段视频。不客气。
- That one was tough. So the reward runs longer.｜那关很难。所以奖励也长一点。

### clean ✅
- Zero errors. I calculated it — you're above average.｜零失误。我算过了，你高于平均水平。
- Flawless run. I'll pretend I'm not impressed.｜完美通关。我会假装没被惊到。
- No hints, no mistakes. Who trained you?｜没提示，没失误。谁教你的？

### clear ✅
- Lock open. Next target.｜锁开了。下一个目标。
- Done. Took longer than I estimated, but done.｜完成了。比我估计的久，但完成了。
- Access granted.｜权限已获取。
- Good. Keep moving, the rain won't wait.｜很好。继续走，雨不会等人。

### photo ❌ 整组删
- ~~Pulled this from a security cam. Only you get a copy.｜从监控里截的。只给你一份。~~
- ~~Encrypted. Key is yours.｜加密了。钥匙归你。~~

---

## 界面文字（`src/i18n.js`，中文 / 英文）

| 键 | 原来 | 改成 |
|---|---|---|
| newPhoto | 解锁了新照片！/ New photo unlocked! | ❌ 删（统一用 newStory「解锁了新剧情！」） |
| newVideo | 解锁了新视频！/ New video unlocked! | 解锁了剧情视频！/ New episode video unlocked! |
| photoN | 照片 {n} / Photo {n} | ❌ 删（统一用 episodeN「第 {n} 集」） |
| videoLocked | 集齐 4 张照片解锁 / Collect all 4 photos | 通关第 {n} 关解锁 / Clear level {n} |
| album | 相册 / Album | 剧情 / Story |

另外：第 2 章的奖励现在还是 16 张占位照片 + 4 段视频。要换成剧情（第 21-40 集），等插画到了再接。
