# AGENTS.md：接手本项目的 AI 先读这份

适用于 Claude、Codex、Gemini 等任何模型或工具。读完这份，再读 `docs/DEVLOG.md`（开发历程和每个决定的原因），就可以接着做，不用再问用户已经回答过的问题。

## 1. 这是什么

**NEON HEIST · Ring Puzzle**（原名 NEON LOOPS）是一款圆环解扣类解谜游戏的网页试玩版。

- **玩法和难度**：对标 Google Play 上的 Rotate Rings（`com.nebula.rotaterings`）。
- **画风**：只借 GTA6 的视觉氛围，也就是迈阿密霓虹、夕阳渐变、棕榈剪影和 80 年代复古感，不借任何游戏玩法。
- **商业化方向**：上架 Google Play，17+ 风格。每章配一个原创的成年女生陪玩角色。通关解锁她的照片和视频，用来留住玩家。
- **技术**：纯 HTML + Canvas 2D + 原生 JS，没有构建步骤，没有依赖。直接打开 `index.html` 就能玩。

## 2. 用户的长期要求（必须遵守）

**沟通**
- 用户觉得确认太多、太累赘。有不确定的地方，自己选一个合理的默认方案直接做，不要停下来问。
- 汇报只写做了什么、怎么用。假设合并成一句「我假设了 X，不对就说」。
- 只有两种情况停下来问：碰到下面的红线，或者没有用户的信息就完全做不下去。问的时候合并成一个问题，附上推荐选项，让用户能用一个字回答。
- 用户在命名、logo 这类主观选择上会说「先给我点选」。这时列出带字母的选项，并写明推荐哪个。
- 回复用中文。游戏界面文字用英文，另有 6 种语言：英、日、韩、葡、中、俄。

**红线**
- **侵权**：不用 GTA 或 Rockstar 的 Logo、商标、角色、美术、字体、音乐。名字、商店标题和关键词里不出现 GTA、Vice City、Leonida、Lucia。不复制原作 Rotate Rings 的美术、图标和关卡布局，关卡自己设计，只对标难度。
- **尺度**：按 Google Play 标准，时尚性感可以，调情台词可以。不要内衣、裸露、性暗示姿势或露骨台词。角色必须明确成年、原创，不能像真人或 GTA6 的角色。
- **要先问用户的事**：部署到 GitHub Pages 以外的地方、花钱、force push、改动本项目目录以外的文件。

**范围**（用户 11-28 纠正）
- 只改用户点名的关卡或范围。没有用户允许，不重新跑全部关卡的验收和自动试玩。测试关上的改动，只检查这一关。
**发布流程**
- 所有改动先发测试版，用户确认后才更新正式版。见第 4 节。

## 3. 目录和代码

```
index.html            页面结构：HUD、按钮栏、陪玩角色、设置、主页、过关面板、相册、大图查看
style.css             全部样式；logo 3 种样式在文件末尾（lg-chrome / lg-tube / lg-outrun）
src/core.js           规则、碰撞、求解器（solve 广度优先 / solveFast / hintMove / sweep / validate），游戏和生成器共用
src/layout.js         排版：零件占地、避让陪玩角色轮廓、参考屏 390×844
src/levels.js         关卡数据（第 1-100 关，由 tools/gen2 产出）
src/levels-legacy.js  换下来的旧 40 关，不加载，只是随时能切回
src/chapters.js       章节（每 20 关一章）、陪玩角色（立绘路径、轮廓 mask、6 种语言台词）、奖励（照片/视频路径）
src/main.js           输入、动画、渲染、主页、相册、设置、陪玩角色动画
src/bg.js             程序绘制的 4 个背景；src/audio.js 合成音效；src/haptics.js 震动（含 iOS 透明开关技巧）；src/i18n.js 6 种语言
assets/ch1、ch2       游戏用素材（立绘 WebP、照片、视频；ch2 立绘是 Mika 正式图，照片还是占位 SVG）；assets/fonts 是 logo 用的 OFL 字体
assets-src/           4K 母版（没进 git，体积大，只在用户的 Mac 上），用 tools/assets.sh 转成游戏用素材
tools/levelgen/       第一版生成器和验收（cli.js / levelgen.js / curve.js），历史用途，17 个零件上限时代
tools/gen2/           第二版生成器：第 1-100 关用的就是它（policy / shapes / gen / make-levels / verify）
levels-pool/          批量生成的关卡池（每关一个 Lnnn.json），给 Codex 长时间跑
tools/*.html          浏览器测试页（用 tools/verify.sh 在无头 Chrome 里跑）；icon.html + icon.sh 生成应用图标
docs/                 规格和记录（见第 6 节）
```

**规则模型（重要，是对照原作视频反推的，第一版理解错了）**
- 主环伸出一根杆，杆端的夹套套住被扣环的管子。
- 转动被扣环，让它的缺口转到夹套处，**这一条连接当场就断**（11-29 改：以前要等这只环身上的夹套全对上才断，
  一只环常被 2 个夹套扣着、两个夹套又差了 60-120°，活口只有零点几度，手指根本对不出来，第 8/19 关就是这么卡死的）。
  断开后主环身上留下一个被撬开的空夹套（跟着它转），不会重新扣回去。
- 一个零件身上的连接全部断掉时，它就飞走，可能引发连锁。
- 还扣着别人的主环转不动，闭合环也转不动。
- 凸钉，以及被扣环飞走后留下的空夹套，都会挡住别的零件。
- 直杆只能沿自身方向滑动，滑出银色套筒就自由了。
- 环可以套在大环里面。
- 完整说明在 `src/core.js` 开头的注释。

## 4. 发布和仓库

所有仓库都在 GitHub 账号 `kxun505-505` 下，都是公开仓库，都是这个产品专用的：`neon-heist`（正式版）和 `neon-loops-staging`（测试版）。三个网站都用 GitHub Pages 发布，发布的是仓库的 `main` 分支。

| 本地分支 | 远程 | 网站 | 用途 |
|---|---|---|---|
| `fx-b`（开发主线）。`staging` 分支指向同一个提交 | `staging` → `main` | https://kxun505-505.github.io/neon-loops-staging/ | **测试版**。每次改动都先推到这里 |
| `main` | `origin` → `main`（仓库 `neon-heist`，原名 neon-loops） | https://kxun505-505.github.io/neon-heist/ | **正式版**。用户明确确认后才更新，目前停在 11-25 的旧版本。旧网址 /neon-loops/ 改名后是 404 |
| `fx-b` 的完整历史 | `origin` → `dev` | 不发布网站 | 在产品主仓库里备份开发历史，推它不影响正式版 |
| `fx-heist`（fx-b + 一个打开劫案皮肤、只玩第 28 关的提交） | `cd` → `main`（仓库 `neon-loops-cd`） | https://kxun505-505.github.io/neon-loops-cd/ | **撬锁劫案美术和音效测试关**（11-28 起）。原来的 C+D 特效对比版已弃用，`fx-c` 只留在本地 |

**发布测试版**

```sh
git push staging fx-b:main && git branch -f staging fx-b && git push origin fx-b:dev
```

只能快进推送，不能 force push。GitHub 令牌用 `git credential fill` 取。

**发布前必须跑**，任何一项不通过都不能发布：

```sh
node tools/gen2/verify.js                   # 第 1-100 关的验收：规则逐条判 + 真实物理求解
                                            # （tools/levelgen/cli.js check 是旧曲线，不适用于 v2 规则集）
tools/verify.sh layout.html                 # 6 种屏幕尺寸的排版，不压角色
tools/verify.sh smoke.html && UA=iphone tools/verify.sh smoke.html    # 55 项界面冒烟测试
UA=iphone tools/verify.sh iostap.html       # iPhone 上的点击不会落到隐藏面板
tools/verify.sh rehook.html                 # 转出夹套后还能转回去扣上
BUDGET=1700000 tools/verify.sh playtest.html  # 用合成触摸事件把每关玩通
NODE_PATH=.tools/pw/node_modules PLAYWRIGHT_BROWSERS_PATH=.tools/pw/browsers \
  node tools/homecheck.js [url]               # 主页：章节 / 选关 / 相册（照片、视频、背景），60 项
                                              # 不传 url = 第二个链接；传 http://127.0.0.1:8126/index.html = 本地
                                            # A/B 段带 ?locked（复现正式锁链），A2 段测默认全解锁
```

`tools/homecheck.js` 用 `.tools/pw` 里的 Playwright + WebKit（没进 git）。本地跑之前先
`python3 -m http.server 8126 --directory .`，不要用 `python3 -m http.server` 不带 `--directory`。

**用户 Mac 的环境**
- 系统是 macOS 13.0，新版 Node 跑不了。本地 Node v20 在 `.tools/node/bin`，用之前 `export PATH=$PWD/.tools/node/bin:$PATH`。
- `.tools/` 没进 git，里面还有 yt-dlp、ffmpeg 和原作视频。
- 测试用的 Chrome 在 `/Applications/Google Chrome.app`。

## 5. 当前状态（2026-11-29，换模型前的交接）

**发布情况**

| 网址 | 内容 | 分支 |
|---|---|---|
| 正式版 neon-heist | 停在 11-25 的旧版本 | `main` |
| 测试版 neon-loops-staging | **11-30 起 = 100 关 + 正式外观 + 第 1-2 环新剧情（第 1-10 关）**（`data-skin="heist" data-look="g"`，5 章，第 20 关后占位女生）。分支 `fx-b`（从 b336dd5 接着做，不含 fx-100 上的第 2 环旧剧情和按钮改动） | `staging` = `fx-b` |
| 第三个网址 neon-loops-cd | **11-30 起只开第 1-40 关（第 1-2 章）**：`index.html` 的 `data-max-level="40"`，去掉就恢复 100 关。剧情还是 11-29 那版（第 2 环是旧 Dorian 线），G 漫画画法 | `pub-heist` → cd 的 main |
| 开发主线 | 最新的全部代码和文档，备份在 neon-heist 仓库的 `dev` 分支 | `fx-100` → origin 的 `dev` |

- `fx-heist` 分支被另一个 session 的工作区占着（`.tools/wt-heist`），里面是用户**否掉**的「G v2/v3」画法。不要用它发布。发布第三个网址时，用 `pub-heist`：基于 cd/main，合并 fx-b，再用 fx-b 的版本覆盖 `src/`、`style.css`，改 `index.html` 的 data 属性，运行 `tools/stamp.sh`，快进推送。
- 推测试版（staging）要先跑完第 4 节的全部检查，而且要先问用户（见下面的「用户的规矩」）。

**已经定下来的**
- 名字 NEON HEIST，不再改。商店标题建议用「Neon Heist: Rotate Ring Puzzle」。
- 题材是撬锁劫案，美术规范见 `docs/art-bible.md`（v1.1）。当前采用的画法是测试页的 **G 漫画**（`?skin=heist&look=g`）：墨线、硬边赛璐珞、网点、海报色板、界面层海报风。G v2/v3 被否掉了，A-F 只留作对比。保险柜门板以后不用。
- 音效：撬锁音效 `src/heist-audio.js`，用户认可了卡位、落槽和声像。零件飞走改成小声的「悄悄开锁」，过关是「保险箱打开」。
- 剧情：插画加视频，替代原来的照片奖励。规则和第一季逐环大纲见 `docs/story.md`（v2）。
  - 第 1 章第 1-5 关（11-30 换成 v6 图，剧情按 `docs/Lv1-100story1130.md`）：第 1-4 关各 2 页插画 `assets/ch1/story/ch1-0N-pM.webp`（另有同名 jpg），
    第 5 关是视频 v01，由第 1-5 集全部 10 页插画合成（第 5 集的 2 页不单独展示）。母版在 `assets-src/ch1/story-v6/`。
  - 第 6-10 关（11-30）：第 6-9 关各 2 页 `ch1-06-p1` ~ `ch1-09-p2`，第 10 关视频 v02 由 10 页合成（`tools/story-video/v02.txt`）。母版在 `assets-src/ch1/story-r2/`。
  - 奖励规则：每环前 4 集解锁 1-2 页插画，第 5 集的 1-2 页只合成进视频；视频用 `tools/story-video.sh v01`，页序和字幕在 `tools/story-video/v01.txt`，支持 5-10 页。
  - 结算画面有「每关后看剧情」开关，默认打开；相册里可以一集一集连播。
- 陪玩女生的反应规则 v2 见 `docs/girl-reactions.md`。Kira 一共 9 个表情，smirk 和 excited 是 11-28 新加的。
- 左下按钮只留图标，右上金额框缩小，标题只留「章节名 · 章内关卡号」（这几条只在劫案皮肤 E/F/G 里）。首页关卡卡片只显示总关卡号。
- **正式外观 = 劫案皮肤 + G 漫画**（11-29 用户确认，写死在 `index.html` 的 `<html data-skin="heist" data-look="g">`）。`LOOK` 优先级是 `?look=` > `data-look` > `localStorage`（测试页 A-G 切换）> `paint`，所以正式版不会被旧的本地画法拉回去。
- 主页 / 相册 / 结算 / 设置四块在 `.look-e` 下也是海报风（`style.css` 末尾那一节，约 160 行）。classic / paint 皮肤不受影响，测试页照旧。新皮肤下的 HUD 66px、按钮栏 76px、工具按钮 48px 是**和 `src/layout.js` 的 REF 对齐过的**，改这些尺寸会让 `layout.html` 的参考屏缩放对不上，要一起改。

**进行中**
- **第 1-100 关已经上线测试版**（11-29）。100 关 = 5 章，第 5 章 `MIDNIGHT RUN`。第 20 关之后都是占位女生（`PLACEHOLDER_GIRL`），第 1 章仍是 Kira。
  11-30：第 2 章（TOKYO RAIN）陪玩换成 Mika（9 表情，台词 6 语，背景 bg.js 第 6 个场景「东京雨夜」，电影感画风下第 2 章也用它）。
  待办：第 3 章起的正式女生和关卡提示文案（6 种语言），第 14 关以后现在没有提示条。
- 指标缓存：`levels-pool/src-cache/` 和每个 `L0xx.json` 里都有，不要删。缓存只看规则代码、排版代码、生成器和女生轮廓，改台词不会让它失效。

**待办**
- 第 1 章第 6-20 关的剧情页（第 2-4 环），按 `docs/story.md` 第 4 节展开，用 `tools/gpt-pack.py` 生成新的出图任务包。
- 首页顶部的相册条，从照片改成显示剧情插画。
- 第 2-5 章的女生（Juno、Margaux、Dahlia、Sable）的设定和立绘；Kira 的立绘以后可能也要按漫画风重画（规范第 8 节）。
- ~~劫案皮肤 G 设为默认画法~~ 已完成（11-29，用户要求把第三个链接的 UI 搬到测试版，`index.html` 写死 `data-skin="heist" data-look="g"`）。
- 第 2 页插画（Dorian 泼酒）不要用在商店截图里。
- 测试版仓库名、正式版更新：同第 4 节，都要先问用户。

**用户的规矩（11-28 新增，必须遵守）**
- 只改用户点名的关卡或范围，不顺手改别的。
- 没有用户允许，不重新跑全部关卡的验收（`cli.js check`）和自动试玩（`playtest.html` 全量）。测试关上的改动，只检查那一关。
- 用户说「只告诉我原因 / 结果，不后台跑代码」时，只回答，不运行代码。
- 改美术或剧情前，用户说「先给方案」时就先给方案；说「先推敲讨论，不要开发」时就不写代码。

## 6. 文档索引

| 文件 | 内容 |
|---|---|
| `docs/story.md` | **剧情（v2）**：季、章、环、页的分层规则，第一季 20 环逐环大纲，人物，短剧钩子 |
| `docs/ch1-story-pack.md` | 第 1 章前 5 关剧情小样的出图需求包（给 GPT）；`tools/gpt-pack.py` 按它生成压缩包 |
| `docs/girl-reactions.md` | 陪玩女生的反应规则（表情、触发、冷却、台词组） |
| `docs/art-bible.md` | **美术规范**：场景层写实 + 界面层海报风，光源、7 色色板、字体、投影、女生画法、禁止项。所有出图都按它做 |
| `docs/DEVLOG.md` | **开发历程**：按时间记录用户的每个要求、做法、被否掉的方案和原因、用户反馈 |
| `docs/level-rules.md` | 老规则（17 个零件上限时代）的关卡准则、验收标准 A-F 和指标定义 |
| `docs/level-rules-v2.md` | **第 1-100 关用的规则**：外径 48、零件 25、缺口 78-96°、配色成套、图案关、立绘禁区 |
| `docs/backup-log.md` | 换 100 关之前的代码备份记录（分支、tag、zip、怎么回到备份） |
| `docs/original-analysis.md` | 原作第 1-40 关逐关分析和难度规律 |
| `docs/codex-handoff.md` | 批量生成关卡的交接说明 |
| `docs/ch1-character.md` | 第 1 章角色 Kira Sol 的设定 |
| `docs/ch1-gpt-asset-pack.md` | 给 GPT 出图用的提示词和需求包 |
| `tools/levelgen/README.md` | 第一版生成器用法 |
| `tools/gen2/README.md` | **第二版生成器用法**（现在改关卡就动这里） |
| `README.md` | 项目简介 |
