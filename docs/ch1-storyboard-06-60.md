# NEON HEIST 第一章 6-20 关 + 第二章 21-40 关完整分镜交付文档

# Chapter 1 Levels 6-20 + Chapter 2 Levels 21-40 Complete Storyboard Delivery Document

> **版本 Version**: v1.3（奖励规则改为"每环前 4 集插画 + 第 5 集视频"；剧情逻辑与人物设定修复）  
> **更新日期 Updated**: 2026-11-30  
> **交付目标 Delivery Target**: GPT-4o Image Generation  
> **前置文档 Upstream**: `Lv1-100story1130.md`（第 1-5 关，格式与人物以此为准）  
> **剧情方向 Story Direction**: `docs/story-v4.md`  
> **项目名称 Project Name**: NEON HEIST (Ring Puzzle Game)  
> **游戏平台 Platform**: Mobile Web (Vertical 9:16, 1080×1920)
>
> **v1.3 变更（2026-11-30，用户确认）**：
>
> - **奖励规则**：每 5 集一环，每 4 环（20 集）一章。每环第 1-4 集解锁插画（每集 1-2 页，每页 1-2 格）；  
>   第 5 集也照常出 1-2 页插画，但不单独展示给玩家，而是和前 4 集的插画一起直接合成一段动态视频  
>   （GPT 只出静帧，视频由 `tools/story-video.sh` 合成）。一段视频用 5-10 页插画。
> - **剧情逻辑**：补上"V 是谁、谁雇了 Kira"（第 9、16 集）；第 11 集偷拍地点改成汽车旅馆；第 12 集 Kira 改在敞篷车里监控；  
>   第 12-20 集是连续的一夜到清晨，服装不再中途换；第 15 集"三年"改"五年"；第 16 集 Vivian 的反应恢复"嫉妒"；  
>   第 19-20 集说明保险柜原本是 Kira 父亲的、信藏在夹层里、信封上写着给 Kira；第 7 集"谁泄露行踪"记为第 2 章待回收。
> - **人物**：Kira 加雀斑、无纹身；删掉"第 8 集起 Kira 穿 Nico 的皮夹克"；Nico 正装内搭统一黑衬衫；Vivian 改酒红直发，和 Kira 的铜红卷发拉开。
>
> **v1.2 变更（2026-11-30）**：文字规则改正——**禁的是对话气泡、旁白、字幕、拟声字，不是招牌与商标**。  
> 霓虹店名、门牌、车牌、报纸刊头、瓶标、广告牌照常画，越具体越有 GTA 质感。只有剧情关键文字（署名、账本名字、短信正文）仍走代码层。  
> 同步改了 ART_TAIL 与第 6、9、11、12、19 集五处场景描述。
>
> **v1.1 变更（2026-11-30）**：第 1-5 集美术已重出（`ch1-01-p1` ~ `ch1-05-p2`），人物外形改以新图为准——  
> Nico 黑色机车皮夹克、Kira 白色罗纹背心 + 铜红长卷发。上一版（薄荷绿衬衫 / 青绿抹胸 / 心形墨镜）全部作废。  
> 剧情、分镜、镜号均未改动，只换人物描述与画风后缀。

---

## 0. 这份文档解决什么

第 1 环第 1 环（1-5 关）已交付。本文接续 6-20 关，产出 **30 页插画 + 3 段视频**：

| 环 Round     | 关卡 Levels | 第 1-4 集插画（解锁、可单独看）     | 第 5 集插画（只进视频）         | 视频               |
| ----------- | --------- | ---------------------- | --------------------- | ---------------- |
| 第 2 环 深入与暴露 | 6-10      | 8 页（`ch1-06`~`ch1-09`） | 2 页（`ch1-10-p1`、`p2`） | `ch1-v02`，用 10 页 |
| 第 3 环 反击与陷阱 | 11-15     | 8 页（`ch1-11`~`ch1-14`） | 2 页（`ch1-15-p1`、`p2`） | `ch1-v03`，用 10 页 |
| 第 4 环 摊牌与逃亡 | 16-20     | 8 页（`ch1-16`~`ch1-19`） | 2 页（`ch1-20-p1`、`p2`） | `ch1-v04`，用 10 页 |

每集 2 页，每页格式与 1-5 关一致。不再另出视频帧，视频直接用插画页。

### 0.1 奖励规则（用户 2026-11-30 确认）

- 每 5 集一环，每 4 环（20 集）一章。
- 每环第 1-4 集：每集 1-2 页插画，每页 1-2 格（单屏 / 上下分屏 / 斜分屏；竖屏不用左右分屏），通关解锁，可在剧情播放器和相册里单独看。
- 每环第 5 集（困难关）：也出 1-2 页插画，格式一样，但**不单独展示**。通关后把本环第 1-5 集的全部插画页按顺序合成一段动态视频，作为奖励。
- 所以一段视频用的插画数量是：前 4 集 4-8 页 + 第 5 集 1-2 页 = **5-10 页**。

### 0.2 视频合成规则（沿用 v01 的做法，见 `docs/DEVLOG.md` 11-28）

GPT 不能直接出视频（用户试过，失败），所以只让它出静帧，再用 ffmpeg 合成"动态漫画"：

| 项  | 规格                                                                                         |
| -- | ------------------------------------------------------------------------------------------ |
| 素材 | 本环全部插画页，按集、按页的顺序，**5-10 张**，每张 1080×1920                                                   |
| 运镜 | 每页 2.5 秒，按分屏类型选：单屏 = 推 / 拉 / 横移；上下分屏 = 从上半屏摇到下半屏；斜分屏 = 从左上块斜移到右下块                          |
| 转场 | 相邻两页 0.25 秒淡入淡出。总长 = 2.5 × N − 0.25 × (N − 1)：5 页约 11.5 秒，10 页约 22.75 秒                    |
| 文字 | 第 5 集那几页的台词、旁白和信封字，用 ffmpeg drawtext 加在画面下方 18% 留白带里（奶白字、墨色描边）；前 4 集的页不加字幕；结尾字卡也用 drawtext |
| 输出 | H.264，无声，静音自动播放，带封面帧，`assets/ch1/story/v0N.mp4` + `v0N-poster.jpg`                         |
| 工具 | `tools/story-video.sh v0N`，按本环页序读 `assets/ch1/story/ch1-XX-pY.webp`                        |

> **拼接要求**：`tools/story-video.sh` 目前写死 5 张、固定 5 种运镜、读 `v0N_s1`~`s5`。要改成：
>
> 1. 支持 **5-10 张**，张数由本环实际插画页数决定；
> 2. 按页序读插画页，不再读单独的视频帧；
> 3. 每页按分屏类型选运镜，淡接的时间点按张数自动算；
> 4. 支持给指定页加 drawtext 字幕和结尾字卡。
>
> 第 1 环的 v01 已经按旧做法（5 张单独关键帧）做完，不返工。

---

人物一致性锁定（先看这一节，比 prompt 更重要）

### 1.1 基准：2026-11-30 重出的第 1-5 集美术

第 1-5 集（`ch1-01-p1` ~ `ch1-05-p2`，共 10 内页）已按 `Lv1-100story1130.md` 的人物设定重出一版。  
**这一版是唯一基准。** 上一版（Nico 薄荷绿衬衫 + 米色长裤，Kira 青绿抹胸 + 心形粉墨镜）全部作废，  
不要再当参考图，也不要再写进 prompt。

判定方法只有一条：**新图里是什么，6-20 集就画什么。**

参考图已存到 `assets-src/ch1/ch1-v2-refs/`（联络表 + 10 张单页切图，272×402，够看造型，不够当母版）。  
拿到 1080×1920 单张母版后同名覆盖，本文不用改。

| 项           | 新版 1-5 集实际画面                         | 6-20 集沿用                                                                              |
| ----------- | ------------------------------------ | ------------------------------------------------------------------------------------- |
| Nico 外套     | 黑色机车皮夹克：立领、斜拉链、肩线硬挺，皮面有明显高光          | 同，全程                                                                                  |
| Nico 内搭     | 黑色圆领打底；第 4 集派对换黑色西装 + 黑衬衫            | 同；第 12-13 集进赌场换深灰西装 + **黑衬衫**；第 14 集扔掉西装外套，第 14-18 集只穿黑衬衫（袖子挽起、沾灰、有撕裂）；第 19 集从车里拿回皮夹克 |
| Nico 下装 / 鞋 | 深色直筒牛仔、黑色皮靴                          | 同                                                                                     |
| Nico 头脸     | 深棕微卷短发（两侧剪短）、浓眉、方下颌、浅胡茬              | 同                                                                                     |
| Kira 头发     | 铜红（copper auburn）长卷发，发量大、偏分、披肩       | 同，日常不扎马尾、不拉直；只有外勤装（第 12-20 集）把卷发松松扎起                                                  |
| Kira 上衣     | 白色罗纹细带短背心                            | 同                                                                                     |
| Kira 下装 / 鞋 | 浅蓝磨边牛仔短裤、白色运动鞋                       | 同                                                                                     |
| Kira 配饰     | 金色大圈耳环（唯一固定配饰）                       | 同；不加墨镜、不加串珠手链                                                                         |
| Kira 脸 / 身体 | 脸颊和鼻梁有浅雀斑；没有纹身（`art-bible.md` 第 8 节） | 同，全程                                                                                  |
| Kira 外勤装    | —                                    | 第 12-20 集（赌场之夜到次日清晨，中途不换）：黑色高领紧身上衣、头发扎起；下装、鞋、耳环不变                                     |
| Kira 礼服     | 第 4 集派对：红色露背长裙                       | 6-20 集没有派对场景，不再出现（要复用就只在第 20 集庆功时）                                                    |
| 肤色          | 两人都偏暖调古铜                             | 同                                                                                     |

**三个细节别丢**：

1. Nico 那件是**机车款**皮夹克（斜拉链 + 立领），不是西装外套，也不是牛仔夹克。第 7 集在黑仓库里它是唯一的高光来源。
2. Kira 的耳环是**大圈**，不是小耳钉。第 10 集碰拳、第 20 集拥抱时，它都是画面里的第二个亮点。
3. 两个人**没有**墨镜、没有心形配饰、没有串珠手链。旧图里那些一律不画。

### 1.2 四个角色的固定描述串（每条 prompt 直接复制粘贴）

```
NICO = 30, dark brown wavy hair cropped short at the sides, thick eyebrows, light stubble,
       square jaw, black leather biker jacket with a stand collar and asymmetric zip over a
       black crew neck tee, dark indigo straight jeans, black leather boots, old scar and a
       gold ring on his right hand, warm tanned skin

KIRA = 24, long copper auburn curly hair with volume, side part, large gold hoop earrings,
       white ribbed cropped tank top, frayed light blue high waisted denim shorts, white
       sneakers, warm tanned skin, light freckles across cheeks and nose, no tattoos,
       amber eyes, dark brows, glossy lips

KIRA_OPS = KIRA but wearing a black high necked fitted tactical top instead of the tank top,
           copper auburn curls tied back in a loose high ponytail, same denim shorts,
           sneakers and gold hoops          （第 12-20 集用这一条）

NICO_SUIT = NICO but in a charcoal suit over a black dress shirt, top button open,
            no biker jacket                   （第 12-13 集）

NICO_NIGHT = NICO without any jacket, black dress shirt with sleeves rolled up, dusty
             and torn at one shoulder, charcoal suit trousers   （第 14-18 集）

VIVIAN = 31, long straight wine red hair slicked back tight to the head, clearly darker
         and straighter than KIRA's copper curls, sharp cold features, tailored white
         suit, bright red pointed high heels, never smiling

LARK = early 50s, slicked back silver hair, black sunglasses, charcoal three piece suit,
       silver tie, perfectly still, unreadable
```

### 1.3 场景锚点（跨页连续，别改）

- **Kira 的车**：淡粉色 1960 年代敞篷车，白色内饰，镀铬前脸。第 6 集首次登场（1-5 集没出现过，别参考旧 p03），出现在第 6、8、12、14、15、16、17、18 集（第 12 集 Kira 在车里监控，第 14 集直接开它冲进大厅）。
- **海滩那辆摩托**：新版 1-5 集海滩停着一辆摩托，那是背景道具，**不是 Kira 的车**。第 8 集起大量镜头依赖敞篷车的后座和后备箱，不要因为新图有摩托就把车换掉。
- **Sol's Sunset 酒吧**：木板封窗、褪色招牌、绿色铁皮屋檐。出现在第 19、20 集。
- **港口**：集装箱 + 吊车 + 钠灯橙黄。出现在第 15-17 集。

---

## 2. 美术规范补充（在 1-5 关规范之上新增三条）

### 2.1 画面里不要有"对话"，但可以有"环境文字"

口径先说清，别做过头：**禁的是对话与旁白，不是招牌。**

**不要出现：**

- 对话气泡、旁白框、字幕条
- 拟声字（BANG / WHOOSH 这类大字）
- 任何剧情要靠它推进的精确文字：便签署名、账本上的名字、短信正文、文件标题
- 水印、AI 生成标识、模型自带角标

**可以有，而且应该有：**

- 霓虹招牌、店名、门牌号、街道牌、车牌
- 报纸刊头与标题、杂志封面、海报
- 瓶标、烟盒、包装、品牌字
- 地标名称、路牌、广告牌

原因很实际：全是空白招牌的街景会假，GTA 那种质感恰恰靠这些环境字撑起来。真正不能交给图的是**剧情文字**——模型会把名字拼错、字母糊成乱码，改起来只能靠 `boxblur` 或 `drawtext` 打补丁（`p16` 的 "CHOO" 和 `v02_s4` 的红字都是这么返工的）。

| 剧情要表达      | 图里怎么处理                         |
| ---------- | ------------------------------ |
| 便签 / 文件夹封面 | 黑色卡纸、金色细边，**署名与名字留空**，后期用代码烧字  |
| 手机短信       | 亮屏 + 界面结构可读（气泡、头像、时间），**正文虚焦** |
| 账本 / 合同    | 表格线、印章、签名笔迹可以画，**条目内容虚焦**      |
| 酒吧 / 赌场招牌  | **正常写英文店名**，可以清晰，越具体越好         |
| 报纸剪报       | 刊头、大标题可以清晰，正文用线条示意             |

新版 1-5 集第 3 集那张便签画出了可读金色字（"Well done, Ghost…"），方向是对的，只是那行字本该由代码层出。6-20 集沿用同样的视觉，但精确文案不交给图。

### 2.2 通用画风后缀（每条 prompt 结尾原样拼上）

```
ART_TAIL = , GTA loading screen style, heavy 3 to 4 px black ink outlines, flat cel shading
with two to three hard edged tones, halftone dot shading, light print grain, glossy specular
highlights on the leather jacket, saturated Miami neon palette of hot pink coral orange sunset
yellow teal and electric violet, warm orange rim light on the right edge of every figure,
artwork fills the canvas edge to edge with no paper border and no white frame, no speech
bubbles, no captions, no subtitles, no sound effect lettering, no watermark,
environmental signage and neon shop lettering are welcome, vertical 9:16, 1080x1920
```

### 2.3 构图留白（游戏 UI 会压上来）

- **上方 22%** 留天空 / 天花板 / 墙面
- **下方 18%** 留地面 / 桌面 / 水面
- 人物脸部不要落在上下这两条带里

---

## 3. 第 2 环（6-10 关）：深入与暴露

**本环任务**：查清文件夹里的东西 → 被伏击 → 逃亡 → 发现 Kira 的秘密 → 结盟  
**情绪曲线**：愤怒 → 惊险 → 喘息 → 揭穿 → 温暖  
**Kira 造型**：全程日常装（白色罗纹背心 + 牛仔短裤 + 金色大圈耳环）。皮夹克始终在 Nico 身上，Kira 不穿

---

### 第6集（关卡6）：档案真相

#### 插画6-1（单屏 Single Screen）

**文件名 Filename**: `ch1-06-p1.png`

**画面描述 Scene Description (中文)**:  
深夜，淡粉色敞篷车停在迈阿密一条僻静的路边，车顶收起。Nico 坐在驾驶座，车门开着，靠车内的顶灯看膝上摊开的黑色文件夹。文件夹里是三样东西：几张剪报（有报纸刊头和照片块，大标题虚焦）、一张监狱档案照、一张 Vivienne 和一个银发男人并肩站着的合影。他的手指捏在合影边缘，指节发白。构图：俯视 45 度，人物在画面中下三分之一，上方是深紫夜空和棕榈剪影。

**Scene Description (English)**:  
Late night, the pale pink convertible parked on a quiet Miami side street, top down. Nico in the driver's seat, door open, reading a black folder spread across his knees by the interior dome light. Inside: several clippings with a printed masthead and out of focus headlines, a prison mugshot, and a photograph of Vivian standing beside a silver haired man in a dark suit. His fingers pinch the edge of that photo, knuckles white. Composition: 45 degree high angle, figure in the lower middle third, dark violet sky and palm silhouettes above.

**AI Prompt**:

```
High angle night shot of NICO sitting in the driver's seat of a pale pink 1960s convertible with the top down, door open, interior dome light casting a small warm pool on his face and hands, a black folder open across his knees holding newspaper clippings with a printed masthead and out of focus headlines, a prison mugshot and a photograph of VIVIAN standing beside LARK, his fingers pinching the edge of that photo with white knuckles, jaw tight, eyes fixed downward, quiet empty Miami side street behind him, dark violet sky and palm silhouettes filling the upper third, mood of cold rage held in, ART_TAIL
```

**旁白 Narration**:

- 中文："五年。我以为你是被逼的。可照片里你在笑。"
- English: "Five years. I told myself you were forced. But you're smiling in that photo."

---

#### 插画6-2（上下分屏 Vertical Split）

**文件名 Filename**: `ch1-06-p2.png`

**上半屏 Top Half**:  
副驾驶座，Kira 侧过身看他，一只手搭在座椅靠背上，表情是小心翼翼的担心（眉头轻皱、嘴唇抿着）。车外路灯的光从她背后打过来，在脸颊边缘勾一条橙线。

下半屏 Bottom Half:  
Nico 把文件夹甩到后座，拧钥匙发动，双手搭在方向盘上，只看前方，下颌绷紧。Kira 的手还悬在半空，没来得及收回。画面右下角是后座上摊开的文件夹，纸页被风掀起。

**AI Prompt**:

```
Vertical split illustration. TOP HALF: KIRA turned sideways in the passenger seat of the pink convertible, one hand on the seat back, careful worried expression with a slight frown and pressed lips, street lamp glow behind her rim lighting her cheek in orange, night street bokeh background. BOTTOM HALF: NICO with both hands on the steering wheel staring straight ahead, jaw clenched, engine just started, the black folder thrown onto the back seat with pages lifting in the wind, KIRA's hand still hanging in the air between them, dashboard glow on his face, ART_TAIL
```


**对话 Dialogue**:

- Kira（轻声，中文）："Nico，我们可以慢一点。"
- Kira (softly, English): "Nico. We can slow down."
- Nico（不看她，中文）："不能慢。她已经在盯着我们了。"
- Nico (not looking at her, English): "We can't. She's already watching us."

**关卡目标 Level Objective**: 追查下一条线索 / Follow the next lead

**Hook**: 照片里 Vivian 为什么会笑？她到底是不是被迫的？

---

### 第7集（关卡7）：仓库伏击

#### 插画7-1（上下分屏 Vertical Split）

**文件名 Filename**: `ch1-07-p1.png`

**上半屏 Top Half**:  
废弃仓库内部，月光从破损的天窗斜切下来，在地面拉出几道亮带。Nico 和 Kira 一前一后贴着集装箱摸进去，Nico 抬手示意停，Kira 半蹲在他身后。四周是生锈的机械、堆叠的木箱、垂下的铁链。

下半屏 Bottom Half:  
同一机位，但灯全部亮起——惨白的工业灯管把整个空间照平。十几个穿黑西装的人从集装箱后面站起来，剪影包围两人。Nico 一只手已经把 Kira 往身后推，脸转向她，嘴张开在喊。

**AI Prompt**:

```
Vertical split illustration. TOP HALF: interior of an abandoned Miami warehouse at night, moonlight cutting through a broken skylight in slanted beams, NICO in his black leather biker jacket moving low along a shipping container with one hand raised in a stop signal, KIRA crouched half behind him, rusted machinery, stacked crates and hanging chains around them, cold blue shadows. BOTTOM HALF: the exact same camera angle now flooded by harsh white industrial lights, a dozen men in black suits standing up from behind the containers as dark silhouettes surrounding them, NICO shoving KIRA behind his back and shouting over his shoulder, ART_TAIL
```

**对话 Dialogue**:

- Nico（吼，中文）："跑！别回头！"
- Nico (shouting, English): "Run! Don't look back!"

---

#### 插画7-2（单屏 Single Screen）

**文件名 Filename**: `ch1-07-p2.png`

**画面描述 Scene Description (中文)**:  
两人在集装箱之间的窄道里狂奔，镜头从侧后方跟拍。Nico 在前拉着 Kira 的手，两人身体前倾。背后的金属箱壁上溅起火花（不是血迹，是金属撞击的橙色火星）。Kira 回头看了一眼，脸上是恐惧，但眼神已经稳住了。地面是湿的，映着火花和灯管的白光。

**Scene Description (English)**:  
The two sprinting through a narrow corridor between shipping containers, camera tracking from behind and to the side. Nico ahead, pulling Kira's hand, both leaning forward mid-stride. Orange sparks burst off the metal container wall behind them. Kira glances back over her shoulder, fear on her face but her eyes already steady. Wet concrete floor reflecting sparks and white tube light.

**AI Prompt**:

```
Dynamic tracking shot from behind and low of NICO and KIRA sprinting through a narrow corridor between shipping containers, bodies leaning forward mid stride, his hand gripping hers, orange sparks bursting off the metal wall behind them, wet concrete floor reflecting the sparks and cold white tube lights, her head turned back over her shoulder with fear in her face but steady eyes, motion blur on the edges, ART_TAIL
```

**关卡目标 Level Objective**: 逃出仓库 / Escape the warehouse

**Hook**: 谁泄露了行踪？他们怎么知道今晚会来？

> **待回收**：第 1 章不揭晓谁泄露了行踪，留给第 2 章（东京）当"内鬼"线。写第 2 章大纲时必须接上。



---

### 第8集（关卡8）：逃亡之夜

#### 插画8-1（上下分屏 Vertical Split）

**文件名 Filename**: `ch1-08-p1.png`

> 11-30 用户：竖屏不用左右分屏（每格只有 540×1920），改成上下分屏。

**上半屏 Top Half**:  
Kira 开车，双手握方向盘，身体前倾，正在过一个大弯。挡风玻璃外是高速公路的护栏和对面车道的车灯拉线。她的表情是专注 + 兴奋，嘴角上扬。风吹得头发全往后飘。从车头斜前方拍，横向构图，车身在格子里拉满。

**下半屏 Bottom Half**:  
Nico 在副驾驶，低头给一把手枪上弹匣（只看到手和枪的侧面，枪口朝下、不指向任何人）。他抬眼看后视镜，眼睛在镜子里，冷静。仪表盘的绿光照在下巴上。近景，后视镜在格子上方，手在下方。

**AI Prompt**:

```
Vertical split illustration. TOP HALF: KIRA driving the pale pink convertible hard through a highway curve at night seen from the front three quarter angle, both hands on the wheel, leaning forward, hair blown straight back, focused excited grin, guardrail and streaks of oncoming headlights, the car filling the panel width. BOTTOM HALF: close shot of NICO in the passenger seat loading a pistol magazine, the gun held muzzle down and pointed at the floor, never at a person, his eyes lifted to the rearview mirror at the top of the panel and visible in the mirror reflection, calm, green dash light under his jaw, ART_TAIL
```

---

#### 插画8-2（单屏 Single Screen）

**文件名 Filename**: `ch1-08-p2.png`

**画面描述 Scene Description (中文)**:  
海边悬崖，凌晨四点。敞篷车停在崖边，车头朝向海。两人坐在车盖上，肩膀几乎靠在一起，中间放着一个空的保温杯。天空是深蓝到橙的第一道渐变线，海面很黑，只有一条银色的月光带。Kira 抱着膝盖，Nico 双手撑在身后。两人都没看对方，都在看海。

**Scene Description (English)**:  
A seaside cliff at four in the morning. The convertible parked at the edge, nose toward the water. The two sitting on the hood, shoulders almost touching, an empty thermos between them. Sky a deep blue to orange gradient at the horizon, the sea nearly black except one silver band of moonlight. Kira hugging her knees, Nico leaning back on both hands. Neither looking at the other, both watching the water.

**AI Prompt**:

```
Wide night shot of a seaside cliff at 4am, dark ocean below, the pale pink convertible parked at the edge facing the water, NICO and KIRA sitting on the hood with shoulders almost touching and an empty thermos between them, she hugging her knees, he leaning back on both hands, both looking out at the sea and not at each other, deep blue to orange gradient on the horizon, a single silver moonlight band on the water, quiet aftermath mood, ART_TAIL
```

**对话 Dialogue**:

- Kira（很轻，中文）："你以前……也这样吗？"
- Kira (very quietly, English): "Was it... always like this? Before?"
- Nico（看着海，中文）："更糟。那时候没人替我踩刹车。"
- Nico (watching the sea, English): "Worse. Back then nobody hit the brakes for me."

**关卡目标 Level Objective**: 找到安全屋 / Reach the safehouse

**Hook**: 五年里他一个人是怎么过来的？Kira 开始真的在意了。

---

### 第9集（关卡9）：Kira 的秘密

#### 插画9-1（单屏 Single Screen）

**文件名 Filename**: `ch1-09-p1.png`

**画面描述 Scene Description (中文)**:  
破旧汽车旅馆房间，凌晨。Nico 坐在书桌前，笔记本电脑的蓝光从下往上打在他脸上。屏幕上是三份并排的文件：一份死亡报告、一份产权收购合同、一张公司注册页。页眉、公司名与印章可读，正文与金额虚焦。他把收购方那一栏放大，手指停在触控板上。旁边桌上摊着 Kira 的身份证和一个旧钥匙扣。窗外霓虹的粉光漏进来，在墙上切出一条。

**Scene Description (English)**:  
A worn motel room before dawn. Nico at a small desk, laptop throwing blue light up onto his face. Three documents side by side on screen: a death certificate with only grid lines and a stamp shape, a property acquisition contract, a corporate filing. He has zoomed into the buyer field, fingers frozen on the trackpad. Beside him on the desk, Kira's ID card and an old keychain. Pink neon from the window cutting a stripe across the wall.

**AI Prompt**:

```
Interior night shot of a cheap motel room before dawn, NICO seated at a small desk lit only by laptop blue light from below, three documents open on screen showing readable letterheads and company names over grid lines and stamps with the body text out of focus, his fingers frozen on the trackpad, KIRA's ID card and an old keychain lying on the desk beside him, his profile tense and unreadable, a stripe of pink neon leaking through the curtain onto the wall, worn wallpaper and a squeaking chair, ART_TAIL
```

**旁白 Narration**:

- 中文："Sol's Sunset。收购方的母公司，三层空壳，最上面那一层是 Lark。"
- English: "Sol's Sunset. Three shells deep, and the top one is Lark."

---

#### 插画9-2（上下分屏 Vertical Split）

**文件名 Filename**: `ch1-09-p2.png`

**上半屏 Top Half**:  
Kira 推门进来，手里拿着两杯咖啡，看到屏幕的瞬间整个人僵住。咖啡杯倾斜，有一滴溅出来。她的表情从放松 → 意识到 → 空白，眼睛睁大。

**下半屏 Bottom Half**:  
Nico 把椅子转过来面对她，坐着，仰头看她。手肘撑在膝上，没有指责的姿态，只是在等。Kira 站在门口，低着头，一只手还握着门把手。

**AI Prompt**:

```
Vertical split illustration. TOP HALF: KIRA frozen in a motel doorway holding two paper coffee cups, one cup tilting with a single drop spilling, her expression shifting from relaxed to caught to blank, eyes widened, laptop glow behind her. BOTTOM HALF: NICO turned in the desk chair facing her, seated and looking up, forearms on his knees, no accusation in his posture, just waiting, KIRA standing in the doorway with her head down and one hand still on the doorknob, dim room, ART_TAIL
```

**对话 Dialogue**:

- Kira（声音发抖，中文）："对不起。我该早点告诉你。"
- Kira (voice shaking, English): "I'm sorry. I should have told you."
- Nico（平静，中文）："你也在找 Lark。"
- Nico (level, English): "You're hunting Lark too."
- Kira（抬头，眼眶红，中文）："……是。那家酒吧是我爸的。"
- Kira (looking up, eyes wet, English): "...Yes. That bar was my father's."
- Nico（中文）："那雇你来试我的人呢？"
- Nico (English): "And whoever hired you to test me?"
- Kira（摇头，中文）："没见过面。钱是现金，便条只签一个字母——V。"
- Kira (shaking her head, English): "Never met them. Cash only. Every note signed with one letter. V."

**关卡目标 Level Objective**: 制定下一步计划 / Plan the next move

**Hook**: 她是利用 Nico，还是真的和他站在一起？答案是"一开始是"。雇她的 V，和游艇上那张卡的 V，是同一个人吗？（第 16 集揭晓）

---

### 第10集（关卡10）：联手承诺（困难关：插画只进视频 v02，不单独展示）

> 第 5 集照常出 2 页插画，格式和第 1-4 集一样。区别只有一点：通关后不在剧情播放器和相册里单独展示，直接和本环第 6-9 集的插画一起合成视频 v02。

#### 插画10-1（单屏 Single Screen）

**文件名 Filename**: `ch1-10-p1.png`

**画面描述 Scene Description (中文)**:  
汽车旅馆房间，窗帘没拉严。两人并排坐在床沿，都是侧面剪影，背后是窗户。窗外霓虹在墙上交替刷过粉色和蓝色，把两人的轮廓勾出两种颜色的边。Kira 手里捏着那个旧钥匙扣（父亲酒吧的钥匙），低着头转它。Nico 坐着，手放在膝上，侧头看她。地板上有两个拉长的影子。

**Scene Description (English)**:  
The motel room, curtains not fully closed. The two sitting side by side on the edge of the bed in pure side profile silhouette against the window. Neon outside sweeps pink and blue across the wall in alternating bands, rimming their outlines in two colors. Kira turning an old keychain in her fingers, head down. Nico sitting with his hands on his knees, turned to look at her. Two long shadows on the floor.

**AI Prompt**:

```
Pure side profile shot of NICO and KIRA sitting side by side on the edge of a motel bed, silhouetted against a half curtained window, pink then blue neon sweeping across the wall in alternating bands and rimming their outlines in two colors, she turning an old keychain in her fingers with her head down, he turned toward her with his hands on his knees, two long shadows stretched across the worn carpet, both faces readable in profile, quiet intimate mood, ART_TAIL
```

**对话 Dialogue**（视频里用代码层字幕）:

- Kira（不看他，中文）："你为什么愿意信我？我骗过你。"
- Kira (not looking at him, English): "Why would you trust me? I lied to you."
- Nico（中文）："因为你说谎的时候，眼睛一直在躲。真骗子不躲。"
- Nico (English): "Because when you lied, you couldn't look at me. Real liars don't flinch."

---

#### 插画10-2（上下分屏 Vertical Split）

**文件名 Filename**: `ch1-10-p2.png`

> 11-30 用户：竖屏不用左右分屏（每格只有 540×1920），改成上下分屏。

**上半屏 Top Half**:  
Kira 转头看他，眼里有泪光但已经在笑（那种笑出来的哭）。她用拇指很快地擦了一下眼角。脸被窗外的粉光照亮一半。胸像，脸在格子中间。

**下半屏 Bottom Half**:  
两只手在画面中央碰拳。Nico 的拳头上有旧疤和那枚金戒指，Kira 的手背干净、指甲是深红色。背景虚化的床单和霓虹。这是整章最重要的一帧，要拍得像握手，不要拍得像庆祝。两只拳头从左右两边伸进来，在格子正中碰上。

**AI Prompt**:

```
Vertical split illustration. TOP HALF: bust shot of KIRA turned toward him, tears shining but already smiling that crying kind of smile, wiping the corner of one eye with her thumb, half her face lit pink by the window neon. BOTTOM HALF: tight close up of two fists entering from left and right and meeting in the center of the panel, his hand with an old scar and a gold ring, her hand bare with dark red nails, blurred bedsheet and neon behind, shot like a handshake between equals rather than a celebration, ART_TAIL
```


**对话 Dialogue**（视频里用代码层字幕）:

- Kira（笑，中文）："搭档？"
- Kira (smiling, English): "Partners?"
- Nico（碰拳，中文）："搭档。但先说清楚——从现在起，你不能再一个人扛。"
- Nico (fist bump, English): "Partners. But one rule. From now on you don't carry it alone."

**关卡目标 Level Objective**: 决定对 Lark 下手 / Decide to move on Lark

**Hook**: 他们终于成为真正的搭档，但 Lark 已经先动手了。

---

## 视频 v02（第 10 关通关奖励）

**文件名 Filename**: `ch1-v02.mp4`  
**素材**：本环全部插画页，按顺序，共 10 页（第 6-9 集 8 页已解锁过，第 10 集 2 页只在这里出现）。不另出视频帧。  
**规格**：见 §0.2。10 页 × 2.5 秒，9 次 0.25 秒淡接，约 22.75 秒。

| 顺序 | 插画页         | 分屏 | 运镜              |
| -- | ----------- | -- | --------------- |
| 1  | `ch1-06-p1` | 单屏 | 推               |
| 2  | `ch1-06-p2` | 上下 | 上 → 下摇          |
| 3  | `ch1-07-p1` | 上下 | 上 → 下摇          |
| 4  | `ch1-07-p2` | 单屏 | 横移              |
| 5  | `ch1-08-p1` | 上下 | 上 → 下摇          |
| 6  | `ch1-08-p2` | 单屏 | 慢推              |
| 7  | `ch1-09-p1` | 单屏 | 推               |
| 8  | `ch1-09-p2` | 上下 | 上 → 下摇          |
| 9  | `ch1-10-p1` | 单屏 | 缓推，加字幕          |
| 10 | `ch1-10-p2` | 上下 | 上 → 下摇，停在碰拳，加字幕 |

**结尾字卡 End Title**：黑屏，霓虹蓝 —— `Trust is a weapon.`  
**配乐 Music**：视频本身无声。若以后加音乐：追逐鼓点，到第 9 页突然掐断，只剩合成器长音。

---

## 4. 第 3 环（11-15 关）：反击与陷阱

**本环任务**：被 Lark 叫去赌场 → 听到"她被逼"的版本 → 砸窗逃 → Vivian 现身  
**情绪曲线**：被逼 → 压迫 → 动摇 → 爆发 → 冷却  
**注意**：第 11 集还是日常装。第 12 集进赌场起是连续的一夜，一直到第 20 集清晨，中途不换衣服：  
Kira 用 `KIRA_OPS`（第 12-20 集）；Nico 第 12-13 集用 `NICO_SUIT`，第 14-18 集用 `NICO_NIGHT`，第 19 集起穿回皮夹克用 `NICO`。

---

### 第11集（关卡11）：Lark 的邀请

#### 插画11-1（单屏 Single Screen）

**文件名 Filename**: `ch1-11-p1.png`

**画面描述 Scene Description (中文)**:  
安全屋桌面特写。Nico 的手举着一部手机，屏幕亮着，是加密聊天界面——气泡结构、头像、时间戳都清楚，正文虚焦。屏幕上方贴着一张刚收到的小照片：Kira 端着两杯咖啡走上汽车旅馆的外廊楼梯（就是他们现在住的这家，当天早上拍的，光线是暖的），照片是从停车场对面长焦偷拍的。手机的冷光照在 Nico 的下半张脸上，可以看到咬紧的咬肌。背景是暗的房间。

**Scene Description (English)**:  
Close shot of a desk in the safehouse. Nico's hand holding up a phone, screen lit, showing an encrypted chat whose bubbles, avatars and timestamps read clearly while the message text stays out of focus. Pinned above it, a small photo just received: Kira climbing the exterior stairs of this very motel with two coffee cups in warm morning light, shot from across the parking lot with a long lens. The cold screen light on the lower half of Nico's face, jaw muscle flexing. Dark room behind.

**AI Prompt**:

```
Tight close up of NICO's hand holding a phone above a motel room desk, screen glowing with an encrypted chat whose bubbles avatars and timestamps read clearly while the message text stays out of focus, a small just received photo pinned above it showing KIRA climbing the exterior stairs of a cheap two story motel with two paper coffee cups in warm morning light shot from across the parking lot with a long lens, cold screen light on the lower half of his face and clenched jaw, dark room behind, threat implied without showing any weapon, ART_TAIL
```

**旁白 Narration**:

- 中文："他知道我们住哪儿。他知道她几点下楼买咖啡。"
- English: "He knows where we sleep. He knows what time she goes down for coffee."

---

#### 插画11-2（上下分屏 Vertical Split）

**文件名 Filename**: `ch1-11-p2.png`

> 11-30 用户：竖屏上左右分屏每格只有 540×1920，又窄又长，两个人的动作排不开，改回上下分屏（和 1-5 集一致）。

**上半屏 Top Half**:  
Kira 一只手抓住 Nico 的小臂，身体前倾，急。她的指甲掐进他的袖子。表情是"别去"。中景，两人的上半身都在格子里，重点是她的脸和抓住他袖子的手。

**下半屏 Bottom Half**:  
Nico 看着她，把她的手从自己手臂上拿下来，但没有松开，握着。他的表情不是冲动，是算过的冷静。近景：两只握着的手压在桌面的赌场平面图上（线条和方块，房间标注小到看不清），他的脸在画面上方。

**AI Prompt**:

```
Vertical split illustration. TOP HALF: medium shot of KIRA gripping NICO's forearm with both urgency and fear, leaning in, nails pressing into his sleeve, face saying don't go, both upper bodies in frame. BOTTOM HALF: close shot of NICO taking her hand off his arm but not letting go of it, their joined hands resting on a casino floor plan spread across the table drawn as lines and blocks with tiny illegible room labels, his face above the hands with a calculated cold expression rather than reckless, ART_TAIL
```

**对话 Dialogue**:

- Kira（急，中文）："这就是个套。他要的就是你走进去。"
- Kira (urgent, English): "It's a trap. All he wants is you walking through that door."
- Nico（中文）："我知道。所以这次我带眼睛进去。"
- Nico (English): "I know. That's why I'm bringing eyes with me."

**关卡目标 Level Objective**: 潜入 Lark 的赌场 / Infiltrate Lark's casino

**Hook**: Lark 手里握着什么，敢这样直接叫人来？

---

### 第12集（关卡12）：赌场潜入

#### 插画12-1（上下分屏 Vertical Split）

**文件名 Filename**: `ch1-12-p1.png`

**上半屏 Top Half**:  
赌场大厅，金碧辉煌。水晶吊灯、红色地毯、绿色赌桌、穿礼服的人群。Nico 穿着深灰西装从人群中穿过，领口松开一颗扣子，表情疏离。镜头略低，人群在他两侧形成通道。屏幕内容虚焦，但筹码面值、酒瓶标签、老虎机上的品牌字照常写，越具体越真。

**下半屏 Bottom Half**:  
赌场对街，淡粉色敞篷车停在棕榈树影里，车篷收起。Kira 坐在驾驶座，戴着耳机，笔记本架在方向盘上，旁边夹着一台小监视器（屏幕是一片雪花和色块）。她穿着黑色高领紧身衣，头发扎起来，一只手按着耳机，嘴唇在动（在对讲）。车里只有屏幕的光，钥匙插着没拔——第 14 集她要直接开这辆车冲进来。

**AI Prompt**:

```
Vertical split illustration. TOP HALF: opulent casino lobby, crystal chandeliers, red carpet, green felt tables and guests in evening wear, NICO_SUIT walking through the crowd, detached expression, low camera angle with the crowd forming a corridor on both sides, chip denominations bottle labels and slot machine brand lettering rendered normally. BOTTOM HALF: across the street at night, the pale pink 1960s convertible parked under palm shadows with the top down, KIRA_OPS in the driver's seat wearing a headset, one hand pressing the earpiece and lips moving, a laptop propped on the steering wheel and a small monitor showing only static and color blocks, keys still in the ignition, the only light coming from the screens, ART_TAIL
```

**对话 Dialogue**:

- Kira（对讲，中文）："二楼走廊三个，电梯口一个。别走正门楼梯。"
- Kira (over comms, English): "Three on the second floor corridor, one at the elevator. Don't take the main stairs."

---

#### 插画12-2（单屏 Single Screen）

**文件名 Filename**: `ch1-12-p2.png`

**画面描述 Scene Description (中文)**:  
Nico 站在旋转楼梯的上半段，仰角拍摄。楼梯是黄铜扶手、暗红地毯。走廊尽头是一扇黑色双开门，门前站着两个黑西装保镖。他们侧身让开路——不是拦住，是请他进去。这个"让开"比"拦住"更吓人。Nico 停了一拍，然后继续走。两侧壁灯的暖光把他的影子拉得很长。

**Scene Description (English)**:  
Nico on the upper flight of a spiral staircase, shot from a low angle. Brass handrail, dark red carpet. At the end of the corridor a pair of tall black double doors with two suited bodyguards in front. They step aside to clear the way — not blocking him, inviting him in. That gesture is more frightening than resistance. Nico pauses a beat, then keeps walking. Warm wall sconces stretch his shadow long.

**AI Prompt**:

```
Low angle shot of NICO_SUIT pausing on the upper flight of a brass and dark red carpeted spiral staircase, a pair of tall black double doors at the end of the corridor with two suited bodyguards standing in front of them, the guards stepping aside to clear the path rather than blocking it, his long shadow thrown up the wall by warm sconces, oppressive corridor, the invitation reading as a threat, ART_TAIL
```

**关卡目标 Level Objective**: 进入 Lark 的办公室 / Enter Lark's office

**Hook**: 门后面等着他的，不是谈判。

---

### 第13集（关卡13）：真相对峙

#### 插画13-1（单屏 Single Screen）

**文件名 Filename**: `ch1-13-p1.png`

**画面描述 Scene Description (中文)**:  
Lark 的办公室。整面落地窗外是迈阿密夜景，城市灯光在玻璃上反出一层。Lark 坐在巨大的办公桌后面，银发梳得一丝不乱，墨镜没摘，暗灰三件套，双手交叠放在桌上，桌上只有一杯威士忌和一张倒扣的照片。他不看 Nico，看的是窗外。Nico 站在房间中间，没有坐下。构图：Lark 占据画面右侧三分之一，Nico 在左侧，中间是空的地毯——这个"空"就是权力差。

**Scene Description (English)**:  
Lark's office. A full wall of floor to ceiling windows with the Miami skyline at night, city lights reflecting faintly on the glass. Lark seated behind a massive desk, silver hair immaculate, sunglasses still on, charcoal three piece suit, hands folded on the desk, only a whisky glass and one face down photograph in front of him. He is not looking at Nico, he is looking out the window. Nico stands in the middle of the room, not sitting. Composition: Lark occupying the right third, Nico the left, an expanse of empty carpet between them — the emptiness is the power gap.

**AI Prompt**:

```
Wide interior shot of LARK seated behind a massive desk in front of a full wall of floor to ceiling windows showing the Miami skyline at night, silver hair immaculate, black sunglasses on, charcoal three piece suit, hands folded, one whisky glass and one face down photograph on the desk, he looks out the window and not at NICO_SUIT who stands in the middle of the room, a wide empty expanse of carpet between them, cold blue city light against warm desk lamp, ART_TAIL
```

**对话 Dialogue**:

- Lark（不看他，中文）："坐。Ghost，你比我预计的难杀一点。"
- Lark (not looking at him, English): "Sit down. Ghost. You're harder to kill than I estimated."
- Nico（站着，中文）："你想说什么。"
- Nico (standing, English): "Say what you brought me here to say."

---

#### 插画13-2（上下分屏 Vertical Split）

**文件名 Filename**: `ch1-13-p2.png`

**上半屏 Top Half**:  
桌面上，一张照片滑过抛光木面，停在画面中央。照片内容：Vivian 被绑在一把金属椅上，头发乱，脸上有伤，眼睛看向镜头（不是恐惧，是恨）。照片边角有折痕，说明被反复看过。

**下半屏 Bottom Half**:  
Nico 已经拿起了照片。他的脸在这一格里占满，表情从冷 → 僵 → 裂。眼睛没有眨。拿照片的手在画面下缘，微微发抖。背景虚化的 Lark 仍然坐着，像在看一件作品。

**AI Prompt**:

```
Vertical split illustration. TOP HALF: a photograph sliding across a polished dark wood desk and stopping in the center of the frame, the photo showing VIVIAN tied to a metal chair, hair disheveled, a bruise on her cheek, looking straight into the lens with hatred rather than fear, creased corners showing it has been handled many times. BOTTOM HALF: NICO_SUIT holding that photograph up, his face filling the frame, expression cracking from cold to frozen to broken, eyes not blinking, the hand holding the photo trembling at the bottom edge of frame, LARK blurred and still seated in the background like a man watching his own work, ART_TAIL
```

**对话 Dialogue**:

- Lark（中文）："五年前我抓了她。给她两条路：你死，或者她替我做事。她选了后面那条。"
- Lark (English): "Five years ago I had her. Two choices: you die, or she works for me. She picked the second one."
- Lark（顿了一下，中文）："你该谢谢她，Ghost。你还活着。"
- Lark (after a pause, English): "You should thank her, Ghost. You're still breathing."

**关卡目标 Level Objective**: 从办公室脱身 / Get out of the office

**Hook**: 第 6 集他断定"你从来没有被迫"——现在这个判断被打碎了。他该恨谁？

---

### 第14集（关卡14）：赌场追逐

#### 插画14-1（斜分屏 Diagonal Split）

**文件名 Filename**: `ch1-14-p1.png`

> 11-30 用户：竖屏不用左右分屏（每格只有 540×1920），改成斜分屏：一条从右上往左下的斜线，把画面切成左上、右下两块。动作是"砸窗 → 跳出去"，斜线本身就是他飞出去的方向。

**左上块 Upper-left**:  
办公室内，红色警报灯亮起，天花板喷淋头开始滴水。Nico 已经把一张椅子砸向落地窗，玻璃上出现放射状裂纹。Lark 坐在画面最左上，一动不动，杯子里的威士忌在震。画面里没有人拿枪对着人。

**右下块 Lower-right**:  
Nico 已经跳到窗外的消防梯平台上，一只手抓栏杆，身体还在转。背后是碎成颗粒的玻璃、红光和迈阿密的夜景。西装外套已经扔了，黑衬衫贴着背。消防梯往下一层，正对着赌场大厅二楼回廊的窗。碎玻璃沿着斜线从左上飞进右下块，把两块连起来。

**AI Prompt**:

```
Diagonal split illustration, one bold slanted divider running from the upper right corner to the lower left corner. UPPER LEFT PANEL: the office under red emergency strobe light, sprinkler heads starting to drip, NICO_SUIT swinging a chair into the floor to ceiling window producing a radial crack spidering outward, LARK in the far upper left still seated and motionless with the whisky trembling in his glass. LOWER RIGHT PANEL: NICO_NIGHT landing on an exterior fire escape platform, one hand on the railing, body still twisting, shards of glass flying across the divider from the upper panel, red light and the Miami skyline behind him, suit jacket gone and black shirt clinging to his back, ART_TAIL
```



---

#### 插画14-2（单屏 Single Screen）
**文件名 Filename**: `ch1-14-p2.png`

**画面描述 Scene Description (中文)**:
赌场大厅正面。淡粉色敞篷车刚刚撞碎玻璃门冲进来，车头扎在大厅中央的赌桌之间，碎玻璃还在空中。Kira 在驾驶座，一只手还搭在方向盘上，回头看。Nico 从消防梯钻回二楼回廊，顺着大楼梯冲下来，从楼梯半腰纵身跳下，落在车后座，一只手撑住座椅靠背。整个大厅的人都在后退，筹码和纸牌飞起来。这是全章最"爽"的一格。

**Scene Description (English)**:
Front view of the casino lobby. The pale pink convertible has just smashed through the glass entrance and is nosed in among the gaming tables, glass still hanging in the air. Kira at the wheel, one hand still on it, looking back. Nico, back inside through the mezzanine window, launching off the grand staircase and landing in the rear seat with one hand braced on the seat back. The whole room recoiling, chips and cards flying. This is the single most exhilarating frame in the chapter.

**AI Prompt**:
```
Wide dynamic shot of a pale pink 1960s convertible bursting through the shattered glass entrance of an opulent casino lobby and nosing in among the gaming tables, glass shards still suspended in the air, KIRA_OPS at the wheel looking back over her shoulder, NICO_NIGHT mid air leaping from the grand staircase into the rear seat with one hand braced on the seat back, guests recoiling, poker chips and cards flying, red alarm light mixing with gold chandelier light, high energy, ART_TAIL
```

**关卡目标 Level Objective**: 甩掉追兵 / Lose the pursuit

**Hook**: 他们冲出来了，但外面等着的是更糟的东西。

---

### 第15集（关卡15）：红色高跟鞋（困难关：插画只进视频 v03，不单独展示）

#### 插画15-1（单屏 Single Screen）
**文件名 Filename**: `ch1-15-p1.png`

**画面描述 Scene Description (中文)**:
港口集装箱区，深夜。两侧是三层高的集装箱，形成一条窄巷。粉色敞篷车被逼停在巷子中间，车头灯照着前方。一辆黑色轿车横在巷口，挡住去路。黑车后门打开。画面焦点在下方：一只红色尖头高跟鞋踏在湿水泥地上，水洼里映出红色。往上是小腿、白色西装裤脚。她的上半身还在车里，只露出手搭在车门上。**这一格不要给她的脸。**

**Scene Description (English)**:
Port container yard, deep night. Three story shipping containers on both sides forming a narrow alley. The pink convertible stopped dead in the middle, headlights forward. A black sedan blocking the mouth of the alley. Its rear door open. The focus is low: one bright red pointed high heel stepping down onto wet concrete, its red reflection in a puddle. Upward: calf, white trouser leg. Her upper body still inside the car, only a hand resting on the door frame. **Do not show her face in this frame.**

**AI Prompt**:
```
Low angle night shot in a port container alley at night, three story shipping containers walling both sides, a pale pink convertible stopped in the middle with headlights on, a black sedan blocking the alley mouth with its rear door open, the focal point low in frame on a single bright red pointed high heel stepping onto wet concrete with its red reflection in a puddle, then a calf and the hem of white trousers, her torso still inside the car with one hand on the door frame, face deliberately out of frame, sodium orange light and wet asphalt, ART_TAIL
```

**旁白 Narration**（视频里用代码层字幕）:
- 中文："五年了，这个脚步声我还认得。"
- English: "Five years, and I still know that footstep."

---

#### 插画15-2（上下分屏 Vertical Split）
**文件名 Filename**: `ch1-15-p2.png`

**上半屏 Top Half**:
Vivian 站在车旁，白西装，酒红直发被港口的夜风吹起一缕。她的表情不是胜利，是一种很难读的疲惫。她的手垂在身侧。

**下半屏 Bottom Half**:
Nico 从车里出来，站在车头灯的光里，逆光，看不清脸，只有一个轮廓。两人之间是十米的湿地面和一道车灯。她身后几个保镖站着，其中一个人抬起了手臂——她侧过头，抬起一只手，示意放下。

**AI Prompt**:
```
Vertical split illustration. TOP HALF: VIVIAN standing beside the black sedan in a tailored white suit, one strand of wine red hair lifted by the port wind, her expression exhausted rather than triumphant, arms at her sides, sodium light on her face. BOTTOM HALF: NICO_NIGHT stepping out of the convertible into the headlight beam, backlit silhouette with his face unreadable, ten meters of wet ground and a shaft of light between them, bodyguards behind her with one raising an arm and VIVIAN turning her head and lifting one hand to stop him, ART_TAIL
```

**对话 Dialogue**（视频里用代码层字幕）:
- Vivian（中文）："好久不见，Ghost。"
- Vivian (English): "Hello, Ghost."
- Nico（中文）："你是来杀我的？"
- Nico (English): "You here to finish it?"
- Vivian（顿了很久，中文）："……我是来让你别去送死的。"
- Vivian (after a long pause, English): "...I'm here so you don't walk into it."

**关卡目标 Level Objective**: 突破港口包围 / Break out of the port

**Hook**: 她站在 Lark 那边，却说"别去送死"。哪一句是真的？

---

## 视频 v03（第 15 关通关奖励）

**文件名 Filename**: `ch1-v03.mp4`
**素材**：本环全部插画页，共 10 页（第 11-14 集 8 页 + 第 15 集 2 页）。
**规格**：见 §0.2，约 22.75 秒。

| 顺序 | 插画页 | 分屏 | 运镜 |
|---|---|---|---|
| 1 | `ch1-11-p1` | 单屏 | 推 |
| 2 | `ch1-11-p2` | 上下 | 上 → 下摇 |
| 3 | `ch1-12-p1` | 上下 | 上 → 下摇 |
| 4 | `ch1-12-p2` | 单屏 | 慢推 |
| 5 | `ch1-13-p1` | 单屏 | 横移 |
| 6 | `ch1-13-p2` | 上下 | 上 → 下摇 |
| 7 | `ch1-14-p1` | 斜分 | 左上 → 右下斜移 |
| 8 | `ch1-14-p2` | 单屏 | 拉回 |
| 9 | `ch1-15-p1` | 单屏 | 往下缓推到高跟鞋，加字幕 |
| 10 | `ch1-15-p2` | 上下 | 上 → 下摇，加字幕 |

**结尾字卡 End Title**：黑屏，霓虹红 —— `The past catches up.`
**配乐 Music**：视频本身无声。若以后加音乐：紧迫合成器 + 心跳鼓点，到第 9 页全部抽掉，只剩高跟鞋的脚步声。

---

## 5. 第 4 环（16-20 关）：摊牌与逃亡

**本环任务**：Vivian 提交易 → 三方混战 → 公路 → 回到酒吧 → 拿到证据
**情绪曲线**：对峙 → 爆发 → 空 → 崩塌 → 释然
**注意**：第 12-20 集是同一夜到次日清晨，服装连续。Nico 第 16-18 集用 `NICO_NIGHT`（黑衬衫，不画血，用灰尘和撕裂），第 19 集起穿回留在车里的皮夹克（`NICO`）；Kira 全环用 `KIRA_OPS`。

---

### 第16集（关卡16）：Vivian 的交易

#### 插画16-1（上下分屏 Vertical Split）
**文件名 Filename**: `ch1-16-p1.png`

> 11-30 用户：竖屏不用左右分屏（每格只有 540×1920），改成上下分屏。

**上半屏 Top Half**:
两人面对面，距离不到一米，侧面中景。Vivian 微微仰头看 Nico（她穿高跟鞋还是矮一点）。她的表情在说一件她已经练过很多遍的话。背景是集装箱和钠灯。

**下半屏 Bottom Half**:
Nico 的侧脸近景，冷笑，嘴角一边扬起，眼睛里没有笑意。他的黑衬衫领口开着，领子有灰。车灯从他侧后方打过来。

**AI Prompt**:
```
Vertical split illustration. TOP HALF: side view medium shot of VIVIAN and NICO_NIGHT facing each other less than a meter apart, she lifts her chin slightly to meet his eyes, delivering a line she has rehearsed many times, white suit catching sodium light, containers behind them. BOTTOM HALF: close up profile of NICO_NIGHT giving a cold one sided smile that never reaches his eyes, black shirt collar open with dust on it, car headlight raking him from behind, ART_TAIL
```

**对话 Dialogue**:
- Vivian（中文）："Lark 要你死。我可以安排你假死，但你得离开迈阿密，永远不回来。"
- Vivian (English): "Lark wants you dead. I can stage it. But you leave Miami and you never come back."
- Nico（冷笑，中文）："然后呢？你继续给他当狗？"
- Nico (cold laugh, English): "And then what. You keep being his dog?"
- Vivian（表情裂了一瞬，中文）："……我没有你以为的那么多选择。"
- Vivian (cracking for a beat, English): "...I don't have the choices you think I have."
- Nico（盯着她，中文）："游艇上那张卡。雇 Kira 的人。打进我旧账户的钱。都是你。"
- Nico (staring at her, English): "The card on the yacht. Whoever hired Kira. The money in my old account. That was all you."
- Vivian（不躲，中文）："……是我。Lark 的东西锁在一个只有 Ghost 打得开的柜子里。我需要你重新拿起工具。我没想到他会这么快发现。"
- Vivian (not looking away, English): "...It was me. Lark keeps everything behind a lock only Ghost can open. I needed you back. I didn't think he'd find out this fast."

---

#### 插画16-2（单屏 Single Screen）
**文件名 Filename**: `ch1-16-p2.png`

**画面描述 Scene Description (中文)**:
第三人闯入构图。Kira 从敞篷车那边走过来，站在 Nico 侧前方半步，双手举着一把手枪，枪口朝上斜指（不指向人）。她的下巴抬着，眼神是"你动他试试"。Vivian 转过来看她，三个人的位置形成一个不等边三角形。Vivian 的表情在这一格里完成了三段变化（惊讶 → 嫉妒 → 苦笑），她的肩膀塌了一点点，因为她看懂了：Nico 身边已经有人了。这一丝嫉妒是第 3 章她嫉妒 Mika 的伏笔，不能删。

**Scene Description (English)**:
A third figure breaks into the composition. Kira walks up from the convertible and stops half a step ahead of Nico's shoulder, both hands raising a pistol angled upward, muzzle pointed at the sky and never at a person. Chin lifted, eyes saying try it. Vivian turns to look at her, the three of them forming a scalene triangle. Vivian's face runs through three states in this single frame (surprise, a flash of jealousy, a bitter smile), and her shoulders drop slightly because she has understood someone else is beside him now.

**AI Prompt**:
```
Three figure standoff shot at a port container alley at night, KIRA_OPS stepping up half a pace ahead of NICO_NIGHT's shoulder with a pistol raised in both hands and the muzzle angled up at the sky never pointing at a person, chin lifted and eyes hard, VIVIAN turned toward her mid expression passing from surprise to a flash of jealousy to a bitter smile with her shoulders dropping, the three bodies forming a scalene triangle across wet ground, sodium light and headlight beams, ART_TAIL
```

**对话 Dialogue**:
- Kira（中文）："他哪儿也不去。"
- Kira (English): "He's not going anywhere."
- Vivian（看着她，再看 Nico，很轻，中文）："……原来是这样。"
- Vivian (looking at her, then at him, very quietly, English): "...So that's how it is."

**关卡目标 Level Objective**: 突破包围 / Break the encirclement

**Hook**: Vivian 那句话不是威胁，是认输，里面还有一点嫉妒。可她没有退路。

---

### 第17集（关卡17）：三方混战

#### 插画17-1（上下分屏 Vertical Split）
**文件名 Filename**: `ch1-17-p1.png`

**上半屏 Top Half**:
港口入口方向，一列车灯成排压过来——十几辆黑色 SUV 正在驶入，灯柱扫过集装箱壁。这是"增援到了"的纯视觉表达，不需要人。

**下半屏 Bottom Half**:
同一时刻，Vivian 已经转过身，背对 Nico，抬起手臂朝自己人那边开火（画面上只看到她的背影、扬起的酒红直发、和枪口的火光把集装箱壁照亮的橙白色反光；画面里没有人被击中、没有血）。她的保镖正在四散找掩体。她侧头，嘴在喊。

**AI Prompt**:
```
Vertical split illustration. TOP HALF: the port entrance filling with a row of headlight beams as a convoy of black SUVs drives in, light pillars sweeping across the corrugated container walls, no people visible, pure visual of reinforcements arriving. BOTTOM HALF: VIVIAN seen from behind with her back to NICO_NIGHT, arm raised, a muzzle flash lighting the container wall in orange white and her straight wine red hair flying, her own bodyguards diving for cover, no one hit and no blood shown, she is turned half toward him and shouting, ART_TAIL
```

**对话 Dialogue**:
- Vivian（喊，中文）："走！这次我拦着！"
- Vivian (shouting, English): "Go! I'll hold them!"

---

#### 插画17-2（单屏 Single Screen）
**文件名 Filename**: `ch1-17-p2.png`

**画面描述 Scene Description (中文)**:
Nico 已经把 Kira 推上车，自己一只脚还在车外，整个上半身扭回去看。背景深处，Vivian 站在两个集装箱之间的通道口，白西装上全是灰，酒红直发被火光从后面照亮。她没有喊，只是看着他，用嘴型说了一个字。这一格的重点是"距离"——他已经在车上，她在二十米外，中间是飞起来的尘土和光。

**Scene Description (English)**:
Nico has already pushed Kira into the car, one foot still outside, his whole upper body twisted back to look. Deep in the background, Vivian stands in the gap between two containers, white suit grey with dust, wine red hair lit from behind by firelight. She is not shouting. She just watches him and mouths one word. The point of this frame is distance — he is already in the car, she is twenty meters away, dust and light rising between them.

**AI Prompt**:
```
Wide dramatic shot of NICO_NIGHT half inside the convertible with one foot still out, upper body twisted back over his shoulder to look behind, and far in the background VIVIAN standing in the gap between two shipping containers in a dust greyed white suit with her straight wine red hair backlit by orange firelight, not shouting, just watching him and mouthing a single word, twenty meters of dust and light between them, the distance itself is the subject, ART_TAIL
```


**旁白 Narration**:
- 中文："她的口型我认得。她说的是：走。"
- English: "I know that mouth shape. She said: go."

**关卡目标 Level Objective**: 逃出港口 / Get out of the port

**Hook**: 她替他们挡了枪。她还活着吗？

---

### 第18集（关卡18）：公路逃亡

#### 插画18-1（单屏 Single Screen）
**文件名 Filename**: `ch1-18-p1.png`

**画面描述 Scene Description (中文)**:
凌晨的跨海公路，六车道空无一人。敞篷车在画面右侧，速度很快，路灯光一根根掠过。Kira 开车，表情是绷着的专注。Nico 在副驾，头靠在座椅靠背上，看着侧后视镜——镜子里是空的路。他没有放松，只是空了。天边有一条很细的蓝。

**Scene Description (English)**:
A six lane causeway before dawn, completely empty. The convertible on the right side of frame at speed, streetlights strobing past. Kira driving with a tight, fixed focus. Nico in the passenger seat with his head against the seat back, watching the side mirror — the mirror shows an empty road. He isn't relaxed, he's empty. A thin blue line on the horizon.

**AI Prompt**:
```
Wide shot of an empty six lane causeway before dawn, pale pink convertible at speed on the right side of frame with streetlights strobing past, KIRA_OPS driving with a tight fixed focus, NICO_NIGHT in the passenger seat with his head back against the seat and his eyes on the side mirror which reflects only empty road, his expression hollow rather than calm, a thin blue line on the horizon, long exposure light streaks, ART_TAIL
```

**对话 Dialogue**:
- Kira（很小声，中文）："你还好吗？"
- Kira (barely audible, English): "Are you okay?"
- Nico（隔了很久，中文）："……不知道。"
- Nico (after a long time, English): "...I don't know."

---

#### 插画18-2（上下分屏 Vertical Split）
**文件名 Filename**: `ch1-18-p2.png`

> 11-30 用户：竖屏不用左右分屏（每格只有 540×1920），改成上下分屏。

**上半屏 Top Half**:
中控台上，手机屏幕亮着，来电界面——头像是一张很旧的合照（模糊），名字位置是一条虚焦色块。手机在震，屏幕的光在挡风玻璃上反出一小块。俯拍，手机在格子中间。

**下半屏 Bottom Half**:
Nico 把手机贴在耳边，脸被屏幕的冷光照亮一半。他的眼睛闭着，眉头紧。背景是车窗外掠过的路灯拉线。Kira 握着方向盘的手在虚焦的前景，手指收紧了。

**AI Prompt**:
```
Vertical split illustration. TOP HALF: high angle shot of a phone lying on the center console with the screen lit by an incoming call, the caller photo a blurred old snapshot and the name field an out of focus color block, the phone vibrating and its glow reflecting on the windshield. BOTTOM HALF: NICO_NIGHT holding the phone to his ear, half his face lit cold by the screen, eyes closed and brow tight, streetlight streaks sliding past the window behind him, KIRA's hands gripping the wheel in the blurred foreground, ART_TAIL
```

**对话 Dialogue**:
- Vivian（电话里，虚弱，中文）："Nico……Sol's Sunset。他在那儿存了东西……密码是……"
- Vivian (on the phone, weak, English): "Nico... Sol's Sunset. He kept everything there... the code is..."
- （信号断了 / the line cuts out）

**关卡目标 Level Objective**: 赶往 Sol's Sunset 酒吧 / Get to Sol's Sunset

**Hook**: 她受伤了。她说的"存了东西"是什么？

---

### 第19集（关卡19）：回到酒吧

#### 插画19-1（单屏 Single Screen）
**文件名 Filename**: `ch1-19-p1.png`

**画面描述 Scene Description (中文)**:
清晨，Sol's Sunset 酒吧的外观。单层木结构，绿色铁皮屋檐生锈，窗户用交叉的木板封住。门口的霓虹招牌还亮着，写着自己的店名（Sol's Sunset），管子坏了一半，字母缺笔断画，铁板锈蚀。招牌下面挂着一串褪色的彩灯。Kira 站在门口，背对镜头，抬头看着招牌。她的影子很长，投在沙地上。Nico 在画面右侧，已经穿回了留在车里的黑色皮夹克，一只手插在兜里，还没走过去。

**Scene Description (English)**:
Early morning, exterior of Sol's Sunset. A single story timber building, rusted green tin awning, windows boarded over with crossed planks, the neon sign above the door still lit, reading **SOL'S SUNSET** in broken letters with half the tubing dead, rust bleeding through the paint. A string of faded bulbs hangs beneath it. Kira stands at the door with her back to camera, looking up at the sign. Her shadow is long on the sand. Nico on the right of frame, back in the black leather biker jacket he left in the car, one hand in his pocket, not yet walking over.

**AI Prompt**:
```
Morning exterior of a single story beachside bar, rusted green tin awning, windows boarded with crossed planks, a rusted neon signboard above the door still reading SOL'S SUNSET in half dead tubing with missing strokes, a string of faded bulbs beneath it, KIRA_OPS standing at the door with her back to camera looking up at the sign, her long shadow on the sand, NICO to the right with one hand in his pocket hesitating, soft low sun and salt haze, melancholy, ART_TAIL
```

**对话 Dialogue**:
- Nico（站在她身后，中文）："准备好了吗？"
- Nico (behind her, English): "Ready?"
- Kira（吸了口气，中文）："……进去吧。"
- Kira (taking a breath, English): "...Let's go in."

---

#### 插画19-2（上下分屏 Vertical Split）
**文件名 Filename**: `ch1-19-p2.png`

**上半屏 Top Half**:
酒吧内部，光从木板缝里射进来，空气里全是灰尘。翻倒的椅子、破的吧台、墙上挂着一张褪色的照片——照片里是一个男人和一个十几岁的女孩在吧台后面，两个人都笑着，**照片的细节模糊，没有文字**。Kira 站在照片下面，仰头，一只手抬起来但没敢碰。光柱正好打在她脚边。

**下半屏 Bottom Half**:
Nico 蹲在吧台后面的地板前，已经掀开了一块活动地板，露出一个老式机械保险柜的圆盘锁。他一手扶柜门，一手搭在转盘上，侧脸，专注。只有一处手电的光。

**AI Prompt**:
```
Vertical split illustration. TOP HALF: interior of an abandoned bar with dust floating in shafts of light through the board gaps, overturned chairs, a broken counter, one faded photograph on the wall showing a man and a teenage girl behind the counter both smiling, the print soft and sun bleached, KIRA_OPS standing beneath it looking up with one hand raised but not touching, a shaft of light landing at her feet. BOTTOM HALF: NICO crouched behind the counter beside an opened floor hatch revealing an old mechanical floor safe with a dial, one hand on the door and the other on the dial, side profile in a single beam of torchlight, total focus, ART_TAIL
```

**对话 Dialogue**:
- Kira（看着地板，中文）："这个柜子是我爸装的。他总说，最值钱的东西要放在最底下那一层。"
- Kira (looking at the floor, English): "My dad put that safe in. He always said the things that matter go on the bottom layer."
- Nico（转着转盘，中文）："Lark 收了酒吧，就接着用这个柜子。他不知道底下还有一层。"
- Nico (working the dial, English): "Lark took the bar and kept using his safe. He never knew there was a layer underneath."

**关卡目标 Level Objective**: 打开保险柜 / Open the safe

**Hook**: 柜子里是 Lark 的账本。那"最底下那一层"里，父亲留了什么？

---

### 第20集（关卡20）：新的开始（困难关：插画只进视频 v04，不单独展示）

#### 插画20-1（单屏 Single Screen）
**文件名 Filename**: `ch1-20-p1.png`

**画面描述 Scene Description (中文)**:
保险柜打开的正面视角。上层是几本皮面账本和一个硬盘，中层是成捆的现金（用纸带捆着，没有字）——这些是 Lark 的。柜底那块钢板被掀起来，露出 Kira 父亲当年做的夹层，里面只有一个牛皮纸信封，贴着一枚旧邮票，正面一行手写字（图里留空，代码烧字）。手电的光斜着打进去，把柜内的金属内壁照出一圈暖色反光。地板上的灰尘被光柱照亮。

**Scene Description (English)**:
Front view into the opened safe. Leather bound ledgers and one hard drive on the upper shelf, banded cash with plain paper bands below — all of it Lark's. The steel floor panel of the safe lifted to reveal a false bottom her father built, holding a single kraft paper envelope with an old postage stamp and one handwritten line on its face (left blank in the image, burned in by code). The torch beam enters at an angle, throwing a warm ring of reflection across the steel interior. Dust in the light beam.

**AI Prompt**:
```
Front view into an opened old mechanical floor safe in an abandoned bar, leather bound ledgers and one hard drive on the upper shelf, stacked banded cash with plain paper bands below, the steel floor panel of the safe lifted to reveal a hidden false bottom compartment holding a single kraft paper envelope with one old postage stamp and one short handwritten line on its face left as a blank area, a torch beam entering at an angle and throwing a warm ring of reflection on the steel interior, floating dust in the beam, ART_TAIL
```

**代码层文字**：信封烧字（手写体）`To Kira, when you're ready`

**旁白 Narration**（视频里用代码层字幕）:
- 中文："账本、现金，和夹层里一封写给她的信。"
- English: "Ledgers. Cash. And under the false bottom, a letter for her."

---

#### 插画20-2（上下分屏 Vertical Split）
**文件名 Filename**: `ch1-20-p2.png`

> 11-30 用户：竖屏不用左右分屏（每格只有 540×1920），改成上下分屏。

**上半屏 Top Half**:
Kira 站在光柱里，手里拿着那张信纸（纸面朝外，**看不到任何字**），低着头读。她的另一只手捂着嘴。眼泪在下巴上挂着一滴。她的肩膀在抖，但姿势是站稳的。全身，光柱从上往下打。

**下半屏 Bottom Half**:
她转身抱住 Nico。这个拥抱是突然的、用力的、脸埋在他肩上的，Nico 的手还悬在半空，还没反应过来，然后落在她背上。光从木板缝里斜着打在他们身上，一条一条的。这是全章最后一格，不要拍脸，拍背和手。

**AI Prompt**:
```
Vertical split illustration. TOP HALF: full figure of KIRA_OPS standing inside a vertical shaft of light holding a sheet of paper facing away from camera with no writing visible, head down reading, her other hand over her mouth, one tear hanging at her chin, shoulders shaking but feet planted. BOTTOM HALF: KIRA_OPS turning and hugging NICO hard and suddenly with her face buried in his shoulder, his hand still lifted in surprise before landing on her back, striped light from the board gaps falling across both of them, shot from behind with faces hidden, ART_TAIL
```

**对话 Dialogue**（视频里用代码层字幕）:
- Kira（哽咽，中文）："谢谢你……陪我走到这儿。"
- Kira (choked, English): "Thank you... for walking me here."
- Nico（低声，中文）："我们还没结束。"
- Nico (low, English): "We're not done yet."

**关卡目标 Level Objective**: 带着证据离开 / Leave with the evidence

**Hook**: 账本上有 Lark 的全部网络。Vivian 生死未卜。第一章结束，第二章：东京。

---

## 视频 v04（第 20 关通关奖励）

**文件名 Filename**: `ch1-v04.mp4`
**素材**：本环全部插画页，共 10 页（第 16-19 集 8 页 + 第 20 集 2 页）。
**规格**：见 §0.2，约 22.75 秒，加两段结尾字卡。

| 顺序 | 插画页 | 分屏 | 运镜 |
|---|---|---|---|
| 1 | `ch1-16-p1` | 上下 | 上 → 下摇 |
| 2 | `ch1-16-p2` | 单屏 | 推 |
| 3 | `ch1-17-p1` | 上下 | 上 → 下摇 |
| 4 | `ch1-17-p2` | 单屏 | 拉回 |
| 5 | `ch1-18-p1` | 单屏 | 横移 |
| 6 | `ch1-18-p2` | 上下 | 上 → 下摇 |
| 7 | `ch1-19-p1` | 单屏 | 慢推 |
| 8 | `ch1-19-p2` | 上下 | 上 → 下摇 |
| 9 | `ch1-20-p1` | 单屏 | 缓推到信封，烧字 + 字幕 |
| 10 | `ch1-20-p2` | 上下 | 上 → 下摇，停在拥抱，加字幕 |

**结尾字卡 End Title**（两段）:
1. 黑屏，霓虹金 —— `Chapter 1 complete.`
2. 停 1 秒后，霓虹粉 —— `The heist continues in Tokyo.`

**配乐 Music**：视频本身无声。若以后加音乐：紧张，到第 7 页转成单把吉他的分解和弦，结尾留一个没解决的和弦。

---

## 附录 A：30 页插画清单

编号 1-24 是第 1-4 集的页，通关解锁、可单独看；编号"—"是第 5 集的页，只合成进视频。

| # | 文件名 | 集 | 分屏 | 内容一句话 |
|---|---|---|---|---|
| 1 | `ch1-06-p1.png` | 6 | 单屏 | 车内，Nico 捏着 Vivian 与 Lark 的合影 |
| 2 | `ch1-06-p2.png` | 6 | 上下 | 她担心看他 / 他甩文件夹发动车 |
| 3 | `ch1-07-p1.png` | 7 | 上下 | 摸进仓库 / 灯全亮被围 |
| 4 | `ch1-07-p2.png` | 7 | 单屏 | 集装箱窄道狂奔，火花溅壁 |
| 5 | `ch1-08-p1.png` | 8 | 上下 | Kira 压弯 / Nico 上弹看后视镜 |
| 6 | `ch1-08-p2.png` | 8 | 单屏 | 悬崖车盖，凌晨四点，并肩看海 |
| 7 | `ch1-09-p1.png` | 9 | 单屏 | 旅馆蓝光，查到空壳收购链 |
| 8 | `ch1-09-p2.png` | 9 | 上下 | 她端着咖啡僵在门口 / 他转身等她说 |
| — | `ch1-10-p1.png` | 10 | 单屏 | 床沿并坐剪影，霓虹刷墙（只进 v02） |
| — | `ch1-10-p2.png` | 10 | 上下 | 她笑着流泪 / 两人碰拳特写（只进 v02） |
| 9 | `ch1-11-p1.png` | 11 | 单屏 | 手机加密信息 + 旅馆楼梯上的偷拍照 |
| 10 | `ch1-11-p2.png` | 11 | 上下 | 她抓他手臂 / 他握住她的手 |
| 11 | `ch1-12-p1.png` | 12 | 上下 | 赌场大厅穿行 / Kira 在敞篷车里监控 |
| 12 | `ch1-12-p2.png` | 12 | 单屏 | 楼梯尽头，保镖让开 |
| 13 | `ch1-13-p1.png` | 13 | 单屏 | Lark 坐桌后，看窗外，权力差 |
| 14 | `ch1-13-p2.png` | 13 | 上下 | 照片滑过桌 / Nico 脸裂开 |
| 15 | `ch1-14-p1.png` | 14 | 斜分 | 砸窗 / 跳消防梯 |
| 16 | `ch1-14-p2.png` | 14 | 单屏 | 敞篷车撞进大厅，他从大楼梯跳进后座 |
| — | `ch1-15-p1.png` | 15 | 单屏 | 红色高跟鞋落地，不给脸（只进 v03） |
| — | `ch1-15-p2.png` | 15 | 上下 | Vivian 站在车旁 / 他逆光走出来（只进 v03） |
| 17 | `ch1-16-p1.png` | 16 | 上下 | 一米内的交易 / 他的冷笑 |
| 18 | `ch1-16-p2.png` | 16 | 单屏 | Kira 举枪，三人三角，Vivian 嫉妒后苦笑 |
| 19 | `ch1-17-p1.png` | 17 | 上下 | 增援车灯成排 / 她转身开火 |
| 20 | `ch1-17-p2.png` | 17 | 单屏 | 二十米距离，她口型说"走" |

| 21 | `ch1-18-p1.png` | 18 | 单屏 | 空无一人的跨海公路，他眼神空 |
| 22 | `ch1-18-p2.png` | 18 | 上下 | 手机来电 / 他闭眼听 |
| 23 | `ch1-19-p1.png` | 19 | 单屏 | 封着木板的酒吧，半坏的 SOL'S SUNSET 霓虹招牌 |
| 24 | `ch1-19-p2.png` | 19 | 上下 | 父亲照片 / 他开地板保险柜 |
| — | `ch1-20-p1.png` | 20 | 单屏 | 柜内账本、现金，柜底夹层的信（只进 v04） |
| — | `ch1-20-p2.png` | 20 | 上下 | 她读信落泪 / 转身抱住他（只进 v04） |

**分屏统计**：单屏 15 页、上下分屏 14 页、斜分屏 1 页（14-1），共 30 页。不用左右分屏。

### A.2 视频用的页

| 视频 | 页数 | 页序 |
|---|---|---|
| `v02`（第 10 关） | 10 | `ch1-06-p1` → `ch1-10-p2` |
| `v03`（第 15 关） | 10 | `ch1-11-p1` → `ch1-15-p2` |
| `v04`（第 20 关） | 10 | `ch1-16-p1` → `ch1-20-p2` |

---

## 附录 B：关卡目标对照（用于 puzzle 提示文案）

| 关 | 集 | 关卡目标 | 环 |
|---|---|---|---|
| 6 | 档案真相 | 追查下一条线索 | 2 |
| 7 | 仓库伏击 | 逃出仓库 | 2 |
| 8 | 逃亡之夜 | 找到安全屋 | 2 |
| 9 | Kira 的秘密 | 制定下一步计划 | 2 |
| 10 | 联手承诺（视频 v02） | 决定对 Lark 下手 | 2 |
| 11 | Lark 的邀请 | 潜入赌场 | 3 |
| 12 | 赌场潜入 | 进入办公室 | 3 |
| 13 | 真相对峙 | 从办公室脱身 | 3 |
| 14 | 赌场追逐 | 甩掉追兵 | 3 |
| 15 | 红色高跟鞋（视频 v03） | 突破港口包围 | 3 |
| 16 | Vivian 的交易 | 突破包围 | 4 |
| 17 | 三方混战 | 逃出港口 | 4 |
| 18 | 公路逃亡 | 赶往酒吧 | 4 |
| 19 | 回到酒吧 | 打开保险柜 | 4 |
| 20 | 新的开始（视频 v04） | 带着证据离开 | 4 |

---

## 附录 C：三点必须知道的差异（否则会返工）

### C1. 旧 27 张母版作废，新版 1-5 集是唯一基准

`assets/ch1/story/` 里的 `p05`-`p16` 加 `v02`-`v04`（共 27 张）属于第一版剧情（Dorian / 日落派对），
人物也是旧造型（薄荷绿衬衫 / 青绿抹胸）。2026-11-30 重出的 `ch1-01-p1`~`ch1-05-p2` 已经取代它。

**结论：6-20 集按本文重出，旧 27 张不再引用，也不再当风格参考。** 拿旧图对照，脸和衣服会瞬间跳回上一版。

### C2. 第 6 集的结论是错的，这是设计

第 6 集 Nico 断定"你不是被逼的"，第 13 集 Lark 才把真相摊开。**这不是大纲矛盾**，是刻意的戏剧反转：他因为愤怒误读了照片。写台词时不要为了"前后一致"把第 6 集改成"她可能被迫"——那会毁掉第 13 集的冲击力。

### C3. 枪的处理

全文出现武器的只有 `07-2`、`08-1`、`14-1`、`16-2`、`17-1` 五张。统一规则：

- 枪口**永远朝上或朝下**，不指向任何人
- 不画血、不画伤口、不画倒下的人
- 第 17 集 Vivian 开火那格，只画**火光映在集装箱壁上**和她的背影，不画子弹、不画目标

这条不只是在过审，也是画风需要——GTA 式加载画面里从来没有血腥。

---

## 附录 D：出图顺序建议（省钱）

1. **先出样张**：每环第一张（`ch1-06-p1`、`ch1-11-p1`、`ch1-16-p1`），验证服装、脸、画风三项。样张不过不批量。
2. **再出同环的另外 9 页插画**（含第 5 集的 2 页）：同一环内背景和光线连续，一起出容易保持一致。
3. 全部出完后跑一次转换与体检，再按 §0.2 用本环的 10 页合成视频。不另出视频帧。

**估计总量**：30 页插画。

---

## 附录 E：与新版 1-5 集的衔接点（不要写出断层）

| 1-5 集结尾状态 | 6 集开场 | 必须对上 |
|---|---|---|
| 第 3 集：游艇保险柜里只有一张黑卡，署名 "V" | 第 6 集：文件夹里是剪报、入狱照、Vivian 与 Lark 的合影 | 两处都是"V 在引他入局"，不是巧合 |
| 第 4 集：Kira 穿红色露背裙混进派对 | 第 6 集：回到白背心 + 牛仔短裤 | 礼服是任务装，不是日常 |
| 第 5 集：保险柜里是现金 + 封面写着三个名字的黑色文件夹 | 第 6 集：他在车里翻这个文件夹 | 内容对得上；封面三行名字留空，文字走代码层 |
| 第 5 集：Kira 举着双手解释"有人想雇你" | 第 6 集：她坐副驾，关系缓和但仍在试探 | 不是刚认识，也还没完全信任 |
| 第 5 集：Nico 说"Vivian…你到底在搞什么" | 第 6 集：旁白"五年。我以为你是被逼的" | 情绪是"被耍了"，不是"想复合" |
| 第 3 集：黑卡署名 V、7 位数定金；Kira 受雇试探 | 第 9 集 Kira 说雇主只签 V；第 16 集 Vivian 承认三件事都是她 | V 线在第 1 章内收口 |
| 第 5 集：视频 v01 已按 5 张单独关键帧做完 | v02-v04 直接用本环 10 页插画合成 | v01 不返工 |

---

**下一步 Next Steps**:

1. 先出三张样张：`ch1-06-p1`、`ch1-11-p1`、`ch1-16-p1`，**与新版 1-5 集并排比对**脸型、皮夹克、发色三项，有一项不像就重出样张。
2. 样张通过后按顺序批量，同一环内连续出，光线和背景才不会跳。
3. 素材落盘沿用 `ch1-06-p1.png` 这套命名（与新版 1-5 集一致），转换与视频沿用 `tools/story-r2.sh`、`tools/story-video.sh`。

---

# 第二章：东京暗网（21-40 关）
# Chapter 2: Tokyo Dark Net (Levels 21-40)
> **版本**：v1.0（2026-11-30）。剧情方向按 `docs/story-v4.md` 第二章，奖励规则、视频合成、分屏规则与第 1 章相同（§0.1、§0.2；竖屏不用左右分屏）。
> **产出**：40 页插画 + 4 段视频。每环第 1-4 集的 8 页通关解锁；第 5 集（第 25、30、35、40 关）的 2 页只合成进视频。
> **文件名**：`ch2-21-p1.png` ~ `ch2-40-p2.png`，视频 `ch2-v01` ~ `ch2-v04`，放 `assets/ch2/story/`。
> **GPT 交付版**：`docs/ch2-gpt-delivery-21-40.md`（所有人物描述已展开，可直接整段复制给 GPT）。

## 6. 第 2 章人物与场景锁定

### 6.1 新角色 Mika Tanaka

| 项 | 设定 |
|---|---|
| 年龄 | 26 岁，明确成年 |
| 外貌 | 混血感、小麦色皮肤；灰绿色大眼配利落眼线、饱满嘴唇、左眼下一颗泪痣；乌黑长发挑染电光紫和青绿，右侧长卷披肩、左侧 undercut 剃短；紫色浅墨镜常压在鼻尖 |
| 服装 | 黑色网纱长袖紧身上衣 + 短款敞开的品红机车夹克、青绿高腰漆皮裤 + 工具腰带、黑色 choker、露指手套、发光腕上终端 |
| 性格 | 冷静、话少、只信数据；说话直接，不会照顾别人情绪 |
| 和 Vivian | 三年前 Vivian 把她的黑客团队卖给了 Lark，她要 Vivian 的下落 |
| 禁止 | 不像真人或任何游戏角色；无纹身；时尚性感可以（和 Kira 同尺度，玩家一眼记住），但不露骨、不内衣、不裸露 |

### 6.2 本章固定描述串（第 1 章的 NICO / KIRA / VIVIAN 继续用，下面是新增和变体）

```
NICO = 30, dark brown wavy hair cropped short at the sides, thick eyebrows, light stubble, square jaw, clean face with no cuts, bruises or scars, black leather biker jacket with a stand collar and asymmetric zip over a black crew neck tee, dark indigo straight jeans, black leather boots, old scar and a gold ring on his right hand, warm tanned skin, adult male proportions

NICO_TUX = the same man as NICO but in a black tuxedo with a black silk shirt and a loose black bow tie, no biker jacket, clean face with no cuts, bruises or scars

KIRA_TOKYO = the same woman as KIRA, same copper auburn curls, freckles and gold hoops, wearing a cropped black satin bomber jacket over the white ribbed tank top, black high waisted cargo shorts over sheer black tights, white sneakers

KIRA_HOST = the same woman as KIRA with her copper auburn curls pinned up, wearing a modest black satin waitstaff uniform with long sleeves and a high collar, gold hoops

MIKA = 26, a striking curvy hacker drawn in the same glamorous Miami neon crime-comic style as Kira, warm light-tan skin, large expressive grey-green eyes with bold winged eyeliner, full glossy lips, a small beauty mark under the left eye; jet-black hair with vivid electric-violet and teal streaks, long sleek and wavy on the right falling past the shoulder, an undercut shaved on the left temple; slim tinted-violet designer glasses worn low on the nose; a fitted black mesh long-sleeve top under a cropped open magenta moto jacket, high-waisted teal vinyl pants with a utility belt, a thin black choker, fingerless gloves, a glowing teal wrist terminal, one hoop-and-chain earring; hourglass athletic figure, confident sultry posture; no tattoos; clearly an adult

VIVIAN_HURT = the same woman as VIVIAN, her white suit soaked grey by rain and torn at one sleeve, left forearm wrapped in a dark silk scarf as a bandage with no blood visible, wine red hair loose and wet, pale and exhausted but standing, red pointed high heels

```

**服装时间线**：第 21-35 集 Kira 用 `KIRA_TOKYO`（东京下雨降温），第 26-29 集拍卖会她用 `KIRA_HOST`、Nico 用 `NICO_TUX`；第 36-40 集回迈阿密，Kira 换回 `KIRA`。NICO 串里加了"脸上没有伤口、淤青、疤痕"——第 1 环出图时 GPT 反复给他画脸伤，用户每次都要求去掉。

### 6.3 画风后缀（第 2 章版）

东京段（第 21-35 集）用 `ART_TAIL_TOKYO`，回迈阿密（第 36-40 集）用 `ART_TAIL_MIAMI`。色板仍是美术规范第 4 节的 7 色，只换环境描述。

```
ART_TAIL_TOKYO = , GTA loading screen style, heavy 3 to 4 px black ink outlines, flat cel shading with two to three hard edged tones, halftone dot shading, light print grain, rainy Tokyo night with wet reflective streets, red paper lanterns and dense neon signage, limited palette of hot pink, coral orange, sunset yellow, teal, sky blue and electric violet plus ink #1A0B2E and cream #FFF4E0, key light from the upper left, warm orange rim light on the right edge of every figure, adult human proportions, artwork fills the canvas edge to edge with no paper border and no white frame, no speech bubbles, no captions, no subtitles, no sound effect lettering, no watermark, environmental signage and neon shop lettering are welcome, vertical 9:16, 1080x1920

ART_TAIL_MIAMI = , GTA loading screen style, heavy 3 to 4 px black ink outlines, flat cel shading with two to three hard edged tones, halftone dot shading, light print grain, Miami neon light, palm silhouettes and sunset gradients, limited palette of hot pink, coral orange, sunset yellow, teal, sky blue and electric violet plus ink #1A0B2E and cream #FFF4E0, key light from the upper left, warm orange rim light on the right edge of every figure, adult human proportions, artwork fills the canvas edge to edge with no paper border and no white frame, no speech bubbles, no captions, no subtitles, no sound effect lettering, no watermark, environmental signage and neon shop lettering are welcome, vertical 9:16, 1080x1920
```

### 6.4 和第 1 章的衔接（不要写出断层）

| 第 1 章留下的 | 第 2 章怎么接 |
|---|---|
| 第 7 集"谁泄露了行踪"（待回收） | 第 24 集 Mika 查出：不是内鬼，是打进 Nico 旧账户的定金被 Lark 的银行标了红 |
| 第 20 集保险柜里的账本和硬盘 | 加密的，第 21 集起找黑客解锁 |
| 第 18 集 Vivian 受伤、生死未卜 | 第 29 集出现她的假死亡证明，第 30 集她受伤现身 |
| 第 16 集 Vivian 的嫉妒 | 第 2 章换成 Kira 对 Mika 的醋意（第 24、28、32 集），第 38 集屋顶和解 |
| 大纲第 100 关 Vivian 还活着 | 第 35 集只拍到她坠河、捞上来一只鞋，没有尸体，留活口 |

### 6.5 场景锚点

- **东京**：雨夜、红灯笼、竖排霓虹招牌、湿地面倒影；虚构店名和公司名（KAGAMI DATA 等）照常画。
- **Mika 的公寓**：墙上贴满便利贴、三块显示器、窗外是电车轨道（第 24、31 集）。
- **拍卖会**：老式日式旅馆，门口一排红灯笼，地下是榻榻米 + 霓虹灯带的拍卖厅（第 26-30 集）。
- **保险库**：银座一座已关门的老百货公司，地下四层，圆门保险柜（第 32-34 集）。
- **Sol's Sunset**：第 37 集起木板拆了一半，成了三人的基地。
- **红色高跟鞋**：第 35 集坠河后只剩一只，第 36 集带回迈阿密，第 39 集放在 Kira 父亲照片旁边。

---

## 7. 第 5 环（21-25 关）：东京潜入

**本环任务**：抵达东京 → 救出 Mika → 解开第一层 → 三人成队
**情绪曲线**：好奇 → 紧张 → 惊险 → 发现 → 温暖

---

### 第21集（关卡21）：雨夜抵达

#### 插画21-1（单屏 Single Screen）
**文件名 Filename**: `ch2-21-p1.png`

**画面描述**:
东京新宿，雨夜的十字路口。Nico 和 Kira 共撑一把透明雨伞站在斑马线中央，身后是层层叠叠的霓虹招牌和红灯笼。Kira 抬头看着满街的灯，嘴角带笑；Nico 看着前方，手插在皮夹克口袋里，另一只手提着装硬盘的小箱子。地面全是倒影。上方留天空与招牌，下方留湿地面。

**AI Prompt**:
```
Wide night shot of NICO and KIRA_TOKYO sharing one clear umbrella in the middle of a rainy Shinjuku style scramble crossing, layers of neon shop signs and red paper lanterns rising behind them, she looks up at the lights with a small smile, he looks straight ahead with one hand in his jacket pocket and the other carrying a small hard case, every surface wet and mirroring the neon, upper part of frame filled by signs and night sky, lower part by wet asphalt, ART_TAIL_TOKYO
```

**对话 Dialogue**:
- Nico（旁白）：“账本拿到了，可它锁着。能开这把锁的人，在东京。” / We have the ledgers. They're locked. The one person who can open them is in Tokyo.

#### 插画21-2（上下分屏 Vertical Split）
**文件名 Filename**: `ch2-21-p2.png`

**画面描述**:
上格：深夜拉面摊，木台面，热气。Kira 打开笔记本，插着从酒吧带出来的硬盘，屏幕是一片加密的色块。Nico 低头吃面。下格：平板特写，一张女人的资料照（挑染长发、紫色浅墨镜、泪痣），名字一栏虚焦；Kira 的手指按在照片上。

**AI Prompt**:
```
Vertical split illustration. TOP HALF: a tiny late night ramen stall with a wooden counter and rising steam, KIRA_TOKYO opening a laptop with a hard drive plugged in, the screen showing only encrypted color blocks, NICO beside her eating noodles. BOTTOM HALF: close up of a tablet showing a file photo of MIKA, the name field out of focus, KIRA's finger tapping the photo, rain and lantern bokeh behind, ART_TAIL_TOKYO
```

**对话 Dialogue**:
- Kira：“Mika Tanaka。东京最好的黑客。三个月前不见了。” / Mika Tanaka. Best hacker in Tokyo. Vanished three months ago.
- Nico：“不是不见了。是被人关起来了。” / She didn't vanish. Someone locked her up.

**关卡目标 Level Objective**: 找到 Mika 的下落 / Find out where Mika is

**Hook**: 谁关了东京最好的黑客？关她的人，和 Lark 有什么关系？

---

### 第22集（关卡22）：镜面大楼

#### 插画22-1（单屏 Single Screen）
**文件名 Filename**: `ch2-22-p1.png`

**画面描述**:
雨中的一栋玻璃幕墙大楼，楼顶的招牌写着虚构公司名 KAGAMI DATA（环境字，照常画）。两架小型安保无人机在楼前巡逻，探照灯扫过雨丝。前景是对面楼顶，Kira 趴在湿漉漉的天台边上用望远镜看，Nico 蹲在她旁边看平板上的楼层图。

**AI Prompt**:
```
Night shot across a rainy street toward a tall mirrored glass data center tower with an invented rooftop sign reading KAGAMI DATA, two small security drones patrolling in front with searchlights cutting through the rain, in the foreground on the opposite rooftop KIRA_TOKYO lying flat at the wet ledge looking through binoculars and NICO crouched beside her studying a floor plan on a tablet, ART_TAIL_TOKYO
```


**对话 Dialogue**:
- Kira：“B3 层没有登记。电梯却每天下去两次。” / Level B3 isn't on any record. But the elevator goes down there twice a day.

#### 插画22-2（上下分屏 Vertical Split）
**文件名 Filename**: `ch2-22-p2.png`

**画面描述**:
上格：数据中心的员工通道，冷白灯管。Nico 穿深灰维修工连体服、戴帽子，推着工具车，低头走过一排服务器柜。下格：天台上的 Kira 按着耳机说话，雨水顺着她的头发往下滴，身后是城市的霓虹。

**AI Prompt**:
```
Vertical split illustration. TOP HALF: a cold white service corridor inside a data center lined with server racks, NICO disguised in a dark grey maintenance jumpsuit and cap pushing a tool cart with his head down, his face clean and calm. BOTTOM HALF: KIRA_TOKYO on the rainy rooftop pressing an earpiece and speaking, rain dripping from her copper curls, city neon behind her, ART_TAIL_TOKYO
```

**对话 Dialogue**:
- Kira：“电梯在你左边。保安换班还有九十秒。” / Elevator's on your left. Guard change in ninety seconds.
- Nico：“够了。” / Plenty.

**关卡目标 Level Objective**: 混进数据中心 / Get inside the data center

**Hook**: B3 层到底关着什么？

---

### 第23集（关卡23）：B3 的玻璃房

#### 插画23-1（上下分屏 Vertical Split）
**文件名 Filename**: `ch2-23-p1.png`

**画面描述**:
上格：B3 走廊尽头一扇厚重的银色牢门，一半是机械转盘锁、一半是电子面板。Nico 半跪着，一只耳朵贴门，手指拨转盘。下格：门开了，里面是一间玻璃房，地上、墙上用马克笔写满了代码。MIKA 盘腿坐在地上，抬头看他，面无表情，一点都不惊讶。

**AI Prompt**:
```
Vertical split illustration. TOP HALF: a heavy silver cell door at the end of a basement corridor, half mechanical dial lock and half electronic keypad, NICO kneeling with one ear against the door and his fingers on the dial. BOTTOM HALF: the door open onto a glass walled room whose walls and floor are covered in hand written code in marker, MIKA sitting cross legged on the floor looking up at him with a completely unimpressed deadpan face, ART_TAIL_TOKYO
```

**对话 Dialogue**:
- Mika：“你迟到了四十一分钟。” / You're forty-one minutes late.
- Nico：“下次提前预约。” / Book ahead next time.

#### 插画23-2（单屏 Single Screen）
**文件名 Filename**: `ch2-23-p2.png`

**画面描述**:
红色警报灯转起来。三人沿着走廊往外跑：Mika 在最前面一边跑一边在手腕上的小终端上敲；Nico 在中间；远处的电梯口，Kira 一只手撑着电梯门在等，一只手招他们快来。没有人拿枪对着人。

**AI Prompt**:
```
Dynamic shot down a basement corridor washed in spinning red alarm light, MIKA running in front while typing on a small wrist terminal, NICO in the middle, at the far end KIRA_TOKYO holding the elevator doors open with one hand and waving them on with the other, motion blur, no weapons pointed at anyone, ART_TAIL_TOKYO
```

**对话 Dialogue**:
- Mika：“左转。十秒后，他们的摄像头全瞎。” / Left. In ten seconds every camera they have goes blind.
- Kira：“快点！门撑不住了！” / Move! I can't hold this door!

**关卡目标 Level Objective**: 带 Mika 出去 / Get Mika out

**Hook**: Mika 出来了。她要的回报是什么？

---

### 第24集（关卡24）：第一层密码

#### 插画24-1（单屏 Single Screen）
**文件名 Filename**: `ch2-24-p1.png`

**画面描述**:
Mika 的藏身处：一间狭窄的公寓，墙上贴满便利贴，三块显示器亮着。硬盘插在主机上，屏幕上的代码瀑布刚停下。Mika 叼着一个饭团转过椅子；Nico 站在她身后，Kira 靠在门框上。窗外是电车轨道和雨。


**AI Prompt**:
```
Interior of a cramped Tokyo apartment with walls covered in sticky notes, three glowing monitors, a hard drive plugged into a tower pc and a waterfall of code just stopping on screen, MIKA turning her chair around with a rice ball in her mouth, NICO standing behind her, KIRA_TOKYO leaning in the doorway, a train track and rain outside the window, ART_TAIL_TOKYO
```

**对话 Dialogue**:
- Mika：“第一层解开了。顺便告诉你们：迈阿密那次伏击，不是有人出卖。” / First layer's open. And for the record, that ambush in Miami? Nobody sold you out.
- Mika：“是那笔定金。钱打进旧账户的那一刻，Lark 的银行就标了红。” / It was the deposit. The second it hit your old account, Lark's bank flagged it.

#### 插画24-2（上下分屏 Vertical Split）
**文件名 Filename**: `ch2-24-p2.png`

**画面描述**:
上格：显示器特写，一张黑色电子邀请函的界面，金色细边，文字虚焦（剧情文字走代码层），上面有一盏红灯笼的图案。下格：Mika 推了推眼镜，看着 Nico；Kira 在后面抱着手臂，眉毛挑起来，有一点不爽。

**AI Prompt**:
```
Vertical split illustration. TOP HALF: close up of a monitor showing a black digital invitation card with a thin gold border and a red paper lantern emblem, all of its text out of focus. BOTTOM HALF: MIKA pushing up her glasses and looking straight at NICO, KIRA_TOKYO behind them with her arms crossed and one eyebrow raised, a little annoyed, ART_TAIL_TOKYO
```

**对话 Dialogue**:
- Mika：“Lark 在东京办地下拍卖，卖别人的秘密。我帮你们进去。条件只有一个——” / Lark runs an underground auction here. He sells other people's secrets. I'll get you in. One condition.
- Mika：“告诉我 Vivian Cross 在哪儿。” / Tell me where Vivian Cross is.
- Kira：“……她说话一直这么直接？” / ...Is she always this direct?

**关卡目标 Level Objective**: 拿到拍卖会的邀请 / Get an invitation to the auction

**Hook**: Mika 为什么要找 Vivian？

---

### 第25集（关卡25）：三人小队（困难关：插画只进视频 ch2-v01，不单独展示）

#### 插画25-1（单屏 Single Screen）
**文件名 Filename**: `ch2-25-p1.png`

**画面描述**:
雨夜的小巷，两侧是居酒屋的红灯笼和竖排招牌。三人并排往镜头走来：Kira 和 Nico 共撑一把伞，Mika 撑着自己的透明伞走在最右边，和他们隔半步。地上的水洼里是三个人的倒影。远处巷口有一个模糊的黑雨衣人影。

**AI Prompt**:
```
Low wide shot of a narrow rainy Tokyo alley lined with izakaya red lanterns and vertical shop signs, NICO and KIRA_TOKYO sharing an umbrella and MIKA under her own clear umbrella half a step apart on the right, all three walking toward camera, their reflections in the puddles, a blurred figure in a black raincoat at the far end of the alley, ART_TAIL_TOKYO
```

**对话 Dialogue**（视频里用代码层字幕）:
- Kira：“有人跟着我们。” / We've got a tail.

#### 插画25-2（上下分屏 Vertical Split）
**文件名 Filename**: `ch2-25-p2.png`

**画面描述**:
上格：人行天桥上，Mika 放出一架手掌大的无人机，无人机的灯在雨里划出一道光，远处黑雨衣的人抬头看。下格：甩掉之后，屋檐下。Kira 把一把备用伞递给 Mika，Mika 看了一秒才接过去，嘴角动了一下。

**AI Prompt**:
```
Vertical split illustration. TOP HALF: on a pedestrian bridge MIKA releasing a palm sized drone whose light streaks through the rain, a figure in a black raincoat far below looking up and losing them. BOTTOM HALF: under a shop awning, KIRA_TOKYO holding out a spare umbrella to MIKA, MIKA pausing a beat before taking it, the faintest smile at one corner of her mouth, ART_TAIL_TOKYO
```

**对话 Dialogue**（视频里用代码层字幕）:
- Kira：“欢迎入伙。” / Welcome to the crew.
- Mika：“……暂时的。” / ...Temporarily.

**关卡目标 Level Objective**: 甩掉跟踪的人 / Shake the tail

**Hook**: 三个人成了一队。可 Mika 的条件，Nico 还没回答。

---

## 视频 ch2-v01（第 25 关通关奖励）

**文件名**：`ch2-v01.mp4`
**素材**：本环全部插画页，共 10 页（第 21-24 集 8 页 + 第 25 集 2 页）。规格见 §0.2，约 24 秒。

| 顺序 | 插画页 | 分屏 | 运镜 |
|---|---|---|---|
| 1 | `ch2-21-p1` | 单屏 | 推 |
| 2 | `ch2-21-p2` | 上下 | 上 → 下摇 |
| 3 | `ch2-22-p1` | 单屏 | 拉回 |
| 4 | `ch2-22-p2` | 上下 | 上 → 下摇 |
| 5 | `ch2-23-p1` | 上下 | 上 → 下摇 |
| 6 | `ch2-23-p2` | 单屏 | 横移 |
| 7 | `ch2-24-p1` | 单屏 | 推 |
| 8 | `ch2-24-p2` | 上下 | 上 → 下摇 |
| 9 | `ch2-25-p1` | 单屏 | 拉回，加字幕 |
| 10 | `ch2-25-p2` | 上下 | 上 → 下摇，加字幕 |

**结尾字卡**：`Three is a crew.`

---

## 8. 第 6 环（26-30 关）：地下拍卖会

**本环任务**：变装混入 → 黑掉监控 → 拍下 13 号 → 假死证明 → Vivian 现身
**情绪曲线**：优雅 → 压迫 → 博弈 → 崩溃 → 震动

---

### 第26集（关卡26）：收藏家

#### 插画26-1（单屏 Single Screen）
**文件名 Filename**: `ch2-26-p1.png`

**画面描述**:
银座一间安静的西装店，深色木柜和黄铜镜框。Nico 穿着黑色礼服站在三面镜前，Kira 站在他面前帮他系领结，手指停在他领口，两人离得很近。镜子里是三个角度的他们。

**AI Prompt**:
```
Interior of a quiet upscale Tokyo tailor shop with dark wood cabinets and brass framed mirrors, NICO_TUX standing before a three way mirror while KIRA_HOST, still in her cropped black bomber over the uniform, ties his bow tie, her fingers resting at his collar, the two of them very close, the mirrors showing them from three angles, ART_TAIL_TOKYO
```

**对话 Dialogue**:
- Kira：“今晚你是香港来的收藏家。” / Tonight you're a collector from Hong Kong.
- Nico：“我收藏什么？” / What do I collect?
- Kira：“别人的把柄。” / Other people's leverage.

#### 插画26-2（上下分屏 Vertical Split）
**文件名 Filename**: `ch2-26-p2.png`

**画面描述**:
上格：停在后巷的一辆白色小货车里，Mika 坐在两台笔记本中间，屏幕的光照着她的眼镜。下格：拍卖会的入口——一座老式日式旅馆，门口一排红灯笼，穿黑西装的门卫撑着黑伞，一辆辆黑色轿车停下。

**AI Prompt**:
```
Vertical split illustration. TOP HALF: inside a small white kei truck parked in a back lane, MIKA sitting between two open laptops with the screen glow reflected in her glasses. BOTTOM HALF: the entrance of an old traditional Japanese inn hosting the auction, a row of red paper lanterns at the gate, doormen in black suits holding black umbrellas, black sedans pulling up in the rain, ART_TAIL_TOKYO
```

**对话 Dialogue**:
- Mika：“邀请函生效了。你的名字叫 Mr. Lau。” / Invitation's live. Your name is Mr. Lau.

**关卡目标 Level Objective**: 混进拍卖会 / Get into the auction

**Hook**: 这场拍卖会卖的，到底是谁的秘密？

---

### 第27集（关卡27）：拍卖厅

#### 插画27-1（单屏 Single Screen）
**文件名 Filename**: `ch2-27-p1.png`

**画面描述**:
旅馆地下的拍卖厅：榻榻米和霓虹混在一起，戴半脸面具的买家坐成几排，台上的拍卖师背后是一块大屏（拍品内容虚焦）。Nico 坐在第二排，手里拿着号牌，表情疏离。墙角有监控摄像头。

**AI Prompt**:
```
Interior of an underground auction hall beneath a traditional inn mixing tatami floors with neon light strips, rows of bidders wearing half face masks, an auctioneer on a low stage in front of a large screen whose content is out of focus, NICO_TUX seated in the second row holding a bidding paddle with a detached expression, security cameras in the corners, ART_TAIL_TOKYO
```

**对话 Dialogue**:
- Nico（旁白）：“一屋子人，每个都是来买别人命的。” / A room full of people, every one of them here to buy someone else's life.

#### 插画27-2（上下分屏 Vertical Split）
**文件名 Filename**: `ch2-27-p2.png`

**画面描述**:
上格：Kira 穿着侍应生制服端着清酒托盘弯腰上酒，另一只手把一枚纽扣大小的装置按在矮桌底下。下格：Mika 的屏幕特写，监控画面的格子一格一格变黑。

**AI Prompt**:
```
Vertical split illustration. TOP HALF: KIRA_HOST bending to serve sake from a lacquer tray while her other hand presses a button sized device under a low table. BOTTOM HALF: close up of MIKA's screen showing a grid of security camera feeds going black one tile at a time, her gloved fingers on the keyboard at the edge, ART_TAIL_TOKYO
```

**对话 Dialogue**:
- Mika：“七号、八号，没了。还剩一个。” / Seven and eight, gone. One left.
- Kira：“交给我。” / Leave it to me.

**关卡目标 Level Objective**: 黑掉监控 / Kill the cameras

**Hook**: 最后一个摄像头对着的，是哪一件拍品？

---

### 第28集（关卡28）：第 13 号拍品

#### 插画28-1（上下分屏 Vertical Split）
**文件名 Filename**: `ch2-28-p1.png`

**画面描述**:
上格：大屏上是 13 号拍品：一只玻璃盒，里面是一个黑色文件袋，标签虚焦。下格：Nico 举起号牌；对面一个戴金色面具的买家也举牌，两人隔着人群对视。

**AI Prompt**:
```
Vertical split illustration. TOP HALF: the auction screen showing lot 13, a sealed glass case holding a black document pouch with its label out of focus. BOTTOM HALF: NICO_TUX raising his bidding paddle while across the room a bidder in a gold half mask raises theirs, the two locking eyes over the crowd, ART_TAIL_TOKYO
```

**对话 Dialogue**:
- 拍卖师：“13 号，起拍价五千万。” / Lot thirteen. Opening at fifty million.
- Mika：“出价的时机很完美。你比我想的冷静。” / Perfect timing on that bid. You're calmer than I expected.

#### 插画28-2（单屏 Single Screen）
**文件名 Filename**: `ch2-28-p2.png`

**画面描述**:
落槌。Nico 放下号牌，前排的人纷纷回头看他。背景里，端着托盘的 Kira 站在柱子边，听着耳机里 Mika 夸他，嘴微微撅起来，翻了个小白眼。

**AI Prompt**:
```
NICO_TUX lowering his paddle as the hammer falls, bidders in the front rows turning around to look at him, in the background KIRA_HOST standing by a wooden pillar with her tray, listening to her earpiece and giving a small pout and an eye roll, ART_TAIL_TOKYO
```

**对话 Dialogue**:
- Kira：““很冷静”……她当然这么觉得。” / "Calmer than expected." Of course she thinks so.

**关卡目标 Level Objective**: 拍下 13 号拍品 / Win lot 13

**Hook**: 他花了五千万买下的，是什么？

---

### 第29集（关卡29）：死亡证明

#### 插画29-1（单屏 Single Screen）
**文件名 Filename**: `ch2-29-p1.png`

**画面描述**:
旅馆后间，一盏纸灯。Nico 打开 13 号文件袋：里面是一张死亡证明（表格线和印章可见，名字与日期虚焦，剧情文字走代码层），夹着一张照片——一只红色尖头高跟鞋躺在雨地上。Nico 的手僵住。

**AI Prompt**:
```
Interior of a small back room lit by one paper lamp, NICO_TUX opening the black document pouch from lot 13, inside a death certificate with visible grid lines and an official stamp but the name and date out of focus, clipped to it a photograph of a single red pointed high heel lying on wet ground, his hands frozen, ART_TAIL_TOKYO
```

**对话 Dialogue**:
- Nico（旁白）：“Vivian Cross。死亡日期：三天前。” / Vivian Cross. Date of death: three days ago.

#### 插画29-2（上下分屏 Vertical Split）
**文件名 Filename**: `ch2-29-p2.png`

**画面描述**:
上格：Nico 一拳砸在矮桌上，纸页飞起来，表情是压不住的痛。下格：Kira 冲进来抓住他的手臂；耳机里 Mika 的声音很冷静。

**AI Prompt**:
```
Vertical split illustration. TOP HALF: NICO_TUX slamming his fist onto the low table, papers flying up, pain he can't hold back on his face, no wounds on his face. BOTTOM HALF: KIRA_HOST rushing in and grabbing his arm with both hands, an earpiece glowing at her ear, ART_TAIL_TOKYO
```

**对话 Dialogue**:
- Mika：“纸是假的。水印是上周才印的。” / The paper's fake. That watermark was printed last week.
- Kira：“Nico，听见了吗？是假的。” / Nico. You hear that? It's fake.

**关卡目标 Level Objective**: 离开拍卖会 / Get out of the auction

**Hook**: 如果她没死，为什么有人要花五千万让他相信她死了？

---

### 第30集（关卡30）：灯笼下的人（困难关：插画只进视频 ch2-v02，不单独展示）

#### 插画30-1（上下分屏 Vertical Split）
**文件名 Filename**: `ch2-30-p1.png`

> 12-01 用户：第 29 集还在后间看死亡证明，第 30 集直接跳到雨巷里见到真人，接不上。改成 Mika 先发现屋外有热源，催他们去看是谁，两人冲出去，才发现是 Vivian。

**画面描述**:
上格：还是第 29 集那间后间，纸灯下死亡证明散在矮桌上。Kira 一手按着耳机，抬头看向通往后巷的纸拉门；Nico 已经站起来，转身朝门口。耳机发出青绿色的光，表示 Mika 在说话。
下格：Nico 一把拉开拉门，和 Kira 一起冲进雨巷。巷子尽头一盏红灯笼下，有个女人靠墙站着。脸在阴影里看不清，只看得到被雨淋湿的白西装下摆，和一只红色尖头高跟鞋。

**AI Prompt**:
```
Vertical split illustration. TOP HALF: the same small back room lit by one paper lamp, the death certificate scattered on the low table, KIRA_HOST pressing one hand to her glowing teal earpiece and looking sharply at the sliding paper door to the back alley, NICO_TUX already on his feet and turning toward the door. BOTTOM HALF: NICO_TUX shoving the sliding door open and rushing into the rainy back alley with KIRA_HOST right behind him, at the far end under a single red paper lantern a woman leaning against the wall with her face hidden in shadow, only the rain soaked hem of a white suit and one red pointed high heel lit by the lantern, ART_TAIL_TOKYO
```

**对话 Dialogue**（视频里用代码层字幕）:
- Mika（耳机）："屋外有热源。一个人，就在后巷。快去看看是谁。" / Heat signature outside. One person, in the back alley. Go see who it is. Now.
- Nico："跟紧我。" / Stay close.

#### 插画30-2（上下分屏 Vertical Split）
**文件名 Filename**: `ch2-30-p2.png`

**画面描述**:
上格：灯笼下的女人抬起头。是 Vivian：白西装被雨淋成灰色，一只前臂缠着深色丝巾（不画血），湿发贴在脸上。同一时间，Mika 从巷口跑进来（她一直在外面的车里盯着），在 Nico 身后停住，眼神像刀，盯着 Vivian。
下格：Vivian 没看 Mika，只看着 Nico，低声说出 Lark 的计划。Kira 跟到门口，用手挡着雨。

**AI Prompt**:
```
Vertical split illustration. TOP HALF: under a single red paper lantern in the rainy back alley VIVIAN_HURT lifting her head, lantern light on her pale wet face, no blood, while MIKA runs in from the mouth of the alley and stops just behind NICO_TUX, glasses streaked with rain, eyes hard as knives, fixed on VIVIAN. BOTTOM HALF: VIVIAN_HURT ignoring MIKA and looking only at NICO_TUX, speaking low and urgent, KIRA_HOST in the open back door of the inn shielding her eyes from the rain, ART_TAIL_TOKYO
```

**对话 Dialogue**（视频里用代码层字幕）:
- Nico（旁白）："死亡证明上的人，站在我面前。" / The woman on that death certificate was standing in front of me.
- Mika："是你。" / You.
- Vivian："Lark 要在迈阿密清场。所有碰过账本的人，一个不留。" / Lark is cleaning house in Miami. Everyone who's touched those ledgers. No exceptions.

**关卡目标 Level Objective**: 突破旅馆的包围 / Break out of the inn

**Hook**: Vivian 还活着。可 Mika 恨她。

---

## 视频 ch2-v02（第 30 关通关奖励）

**文件名**：`ch2-v02.mp4`
**素材**：本环全部插画页，共 10 页（第 26-29 集 8 页 + 第 30 集 2 页）。规格见 §0.2，约 24 秒。

| 顺序 | 插画页 | 分屏 | 运镜 |
|---|---|---|---|
| 1 | `ch2-26-p1` | 单屏 | 推 |
| 2 | `ch2-26-p2` | 上下 | 上 → 下摇 |
| 3 | `ch2-27-p1` | 单屏 | 拉回 |
| 4 | `ch2-27-p2` | 上下 | 上 → 下摇 |
| 5 | `ch2-28-p1` | 上下 | 上 → 下摇 |
| 6 | `ch2-28-p2` | 单屏 | 横移 |
| 7 | `ch2-29-p1` | 单屏 | 推 |
| 8 | `ch2-29-p2` | 上下 | 上 → 下摇 |
| 9 | `ch2-30-p1` | 上下 | 上 → 下摇，加字幕 |
| 10 | `ch2-30-p2` | 上下 | 上 → 下摇，加字幕 |

**结尾字卡**：`Ghosts don't stay buried.`

---

## 9. 第 7 环（31-35 关）：Vivian 的救赎

**本环任务**：旧账对质 → 百货公司地下 → 名单 → 断后 → 坠河
**情绪曲线**：对立 → 默契 → 冰冷 → 撕裂 → 失去

---

### 第31集（关卡31）：旧账

#### 插画31-1（上下分屏 Vertical Split）
**文件名 Filename**: `ch2-31-p1.png`

**画面描述**:
上格：Mika 的公寓，Vivian 坐在椅子上，Mika 站在她面前，指着她，手里没有任何武器。下格：Kira 插到两人中间，双手举起。

**AI Prompt**:
```
Vertical split illustration. TOP HALF: inside MIKA's cramped apartment, VIVIAN_HURT seated on a chair, MIKA standing over her pointing a finger at her face, no weapon in her hand, monitors glowing behind. BOTTOM HALF: KIRA_TOKYO stepping between them with both hands raised, ART_TAIL_TOKYO
```

**对话 Dialogue**:
- Mika：“三年前，你把我的团队卖给了 Lark。” / Three years ago you sold my crew to Lark.
- Vivian：“我卖的是名字。你的命，是我留的。” / I sold names. Your life was the one I kept off the list.
- Kira：“够了。都给我坐下。” / Enough. Both of you, sit.

#### 插画31-2（单屏 Single Screen）
**文件名 Filename**: `ch2-31-p2.png`

**画面描述**:
公寓的小阳台，雨。Nico 和 Vivian 隔着一臂距离站着，都看着下面的电车轨道。没有靠近。

**AI Prompt**:
```
Narrow apartment balcony in the rain at night, NICO and VIVIAN_HURT standing an arm's length apart, both looking down at the train tracks below rather than at each other, neon reflected in the wet railing, distance between them, ART_TAIL_TOKYO
```

**对话 Dialogue**:
- Vivian：“东京有他的保险库。名单在里面——所有给他干活的人。” / He has a vault in Tokyo. The list is in it. Everyone who works for him.
- Nico：“包括你。” / Including you.
- Vivian：“包括我。” / Including me.

**关卡目标 Level Objective**: 制定保险库计划 / Plan the vault job

**Hook**: 保险库在哪？Vivian 这次说的是真话吗？

---

### 第32集（关卡32）：百货公司的地下

#### 插画32-1（单屏 Single Screen）
**文件名 Filename**: `ch2-32-p1.png`

**画面描述**:
银座一座已经关门的老百货公司，雨夜。四个人站在对面楼顶：Nico、Kira、Mika、Vivian，看着百货公司楼顶的旧招牌（虚构店名，环境字照常画）。

**AI Prompt**:
```
Night wide shot across Ginza style streets in the rain toward an old closed department store with a vintage rooftop sign bearing an invented store name, on the opposite rooftop NICO, KIRA_TOKYO, MIKA and VIVIAN_HURT standing in a line looking at it, ART_TAIL_TOKYO
```

**对话 Dialogue**:
- Vivian：“地下四层。电梯不到，楼梯被封了。” / Fourth basement. The elevator doesn't go there and the stairs are sealed.

#### 插画32-2（上下分屏 Vertical Split）
**文件名 Filename**: `ch2-32-p2.png`

**画面描述**:
上格：Mika 拆开一块门禁面板，接线。下格：Nico 和 Mika 肩并肩低头看平面图，Kira 在前景抱着手臂看着他们俩。

**AI Prompt**:
```
Vertical split illustration. TOP HALF: MIKA prying open an access control panel and splicing wires with steady gloved hands. BOTTOM HALF: NICO and MIKA shoulder to shoulder studying a blueprint, KIRA_TOKYO in the foreground with her arms crossed watching the two of them, ART_TAIL_TOKYO
```

**对话 Dialogue**:
- Kira：“你们俩挺合拍。” / You two are in sync.
- Nico：“她开门，你带我们出去。少一个都不行。” / She opens the doors. You get us out. We don't work without either of you.

**关卡目标 Level Objective**: 打开外门 / Open the outer door

**Hook**: 地下四层里锁着的，只有名单吗？

---

### 第33集（关卡33）：名单

#### 插画33-1（单屏 Single Screen）
**文件名 Filename**: `ch2-33-p1.png`

**画面描述**:
地下四层的保险库：一排排老式保管箱，中间一个巨大的圆门保险柜。Nico 跪在圆门前转转盘，Vivian 在他旁边举着手电。

**AI Prompt**:
```
Interior of a vault four floors under a department store, rows of old safe deposit boxes and a massive round vault door in the center, NICO kneeling in front of the round door working the dial, VIVIAN_HURT beside him holding a flashlight, dust in the beam, ART_TAIL_TOKYO
```

**对话 Dialogue**:
- Nico：“十九年前的锁。他从来不换锁。” / This lock is nineteen years old. He never changes his locks.

#### 插画33-2（上下分屏 Vertical Split）
**文件名 Filename**: `ch2-33-p2.png`

**画面描述**:
上格：圆门打开，里面只有一本黑色皮面名册和一个硬盘。下格：Vivian 翻到最后一页（条目虚焦，代码层烧字），看着一行字，表情很平静。

**AI Prompt**:
```
Vertical split illustration. TOP HALF: the round vault door swung open revealing only one thin black leather register and a hard drive on a steel shelf. BOTTOM HALF: VIVIAN_HURT holding the register open at its last page, the entries out of focus, one line crossed through with a single ruled line, her face eerily calm, ART_TAIL_TOKYO
```

**对话 Dialogue**:
- Vivian：“我的名字在最后一页。下面画了一条线。” / My name's on the last page. There's a line under it.
- Nico：“什么意思？” / Meaning?
- Vivian：“意思是，我已经被处理掉了。” / Meaning I've already been taken care of.

**关卡目标 Level Objective**: 带走名单 / Take the list

**Hook**: 被划掉的人，还能活多久？

---

### 第34集（关卡34）：断后

#### 插画34-1（单屏 Single Screen）
**文件名 Filename**: `ch2-34-p1.png`

**画面描述**:
百货公司一楼的停用扶梯，警报红光。一群穿黑雨衣的人从上方的扶梯涌下来（看不清脸，没有人举枪对着人）。Vivian 把三个人往侧边的员工出口推。

**AI Prompt**:
```
Interior of a closed department store ground floor under red alarm light, a crowd of men in black raincoats pouring down the stopped escalators above with faces in shadow and no weapons pointed at anyone, VIVIAN_HURT pushing NICO, KIRA_TOKYO and MIKA toward a side staff exit, ART_TAIL_TOKYO
```

**对话 Dialogue**:
- Vivian：“员工通道，直走到底！” / Staff corridor, straight to the end!

#### 插画34-2（上下分屏 Vertical Split）
**文件名 Filename**: `ch2-34-p2.png`

**画面描述**:
上格：员工通道里，Vivian 一个人转身往回走，红色高跟鞋踩在地上。下格：门口，Kira 拉着 Nico 的手，Nico 回头看。

**AI Prompt**:
```
Vertical split illustration. TOP HALF: in a narrow staff corridor VIVIAN_HURT turning around alone and walking back toward the red light, her red high heels striking the floor. BOTTOM HALF: at the exit door KIRA_TOKYO gripping NICO's hand and pulling, NICO looking back over his shoulder, MIKA already outside in the rain, ART_TAIL_TOKYO
```

**对话 Dialogue**:
- Vivian：“走。这次换我挡。” / Go. This time I'm the one who stays.
- Nico：“Vivian——” / Vivian—

**关卡目标 Level Objective**: 冲出百货公司 / Get out of the department store

**Hook**: 她要一个人挡多久？

---

### 第35集（关卡35）：红色高跟鞋（困难关：插画只进视频 ch2-v03，不单独展示）

#### 插画35-1（单屏 Single Screen）
**文件名 Filename**: `ch2-35-p1.png`

**画面描述**:
运河上的一座石桥，雨夜，远景。Vivian 一个人站在桥中央，背后一道白光闪过（看不到枪，看不到人）。她的身体往后倒，越过石栏，往下面的运河坠落。没有血。

**AI Prompt**:
```
Distant wide night shot of a stone bridge over a dark Tokyo canal in heavy rain, VIVIAN_HURT alone in the middle of the bridge, a sharp white flash of light behind her with no gun or shooter visible, her body tipping backward over the stone railing toward the water below, no blood, red lanterns blurred along the canal, ART_TAIL_TOKYO
```

**对话 Dialogue**（视频里用代码层字幕）:
- Vivian：“这次……我终于做对了。” / This time... I finally got it right.

#### 插画35-2（单屏 Single Screen）
**文件名 Filename**: `ch2-35-p2.png`

**画面描述**:
特写：一只红色尖头高跟鞋躺在湿石板上，雨点打在鞋面，旁边水洼里是红灯笼的倒影。画面右边一只男人的手伸进来（金戒指，手背旧疤），停在半空。

**AI Prompt**:
```
Extreme close up of a single red pointed high heel lying on wet stone pavement by the canal, raindrops striking it, a red lantern reflected in the puddle beside it, a man's hand with a gold ring and an old scar on the back reaching in from the right edge and stopping in mid air, ART_TAIL_TOKYO
```

**对话 Dialogue**（视频里用代码层字幕）:
- Nico（旁白）：“河里没有找到她。只找到这只鞋。” / They never found her in the river. Only this shoe.

**关卡目标 Level Objective**: 甩掉追兵 / Lose the pursuers

**Hook**: Vivian 死了吗？没有尸体。

---

## 视频 ch2-v03（第 35 关通关奖励）

**文件名**：`ch2-v03.mp4`
**素材**：本环全部插画页，共 10 页（第 31-34 集 8 页 + 第 35 集 2 页）。规格见 §0.2，约 24 秒。

| 顺序 | 插画页 | 分屏 | 运镜 |
|---|---|---|---|
| 1 | `ch2-31-p1` | 上下 | 上 → 下摇 |
| 2 | `ch2-31-p2` | 单屏 | 推 |
| 3 | `ch2-32-p1` | 单屏 | 拉回 |
| 4 | `ch2-32-p2` | 上下 | 上 → 下摇 |
| 5 | `ch2-33-p1` | 单屏 | 横移 |
| 6 | `ch2-33-p2` | 上下 | 上 → 下摇 |
| 7 | `ch2-34-p1` | 单屏 | 推 |
| 8 | `ch2-34-p2` | 上下 | 上 → 下摇 |
| 9 | `ch2-35-p1` | 单屏 | 拉回，加字幕 |
| 10 | `ch2-35-p2` | 单屏 | 横移，加字幕 |

**结尾字卡**：`She chose.`

---

## 10. 第 8 环（36-40 关）：复仇起航

**本环任务**：回迈阿密 → 酒吧机房 → 两个女生 → 找到岛 → 出发
**情绪曲线**：空 → 重启 → 和解 → 锁定 → 决心

---

### 第36集（关卡36）：回到迈阿密

#### 插画36-1（单屏 Single Screen）
**文件名 Filename**: `ch2-36-p1.png`

**画面描述**:
夜航的飞机机舱。Nico 靠窗坐着，膝上放着一个透明袋子，里面是那只红色高跟鞋。Kira 靠在他肩上睡着了。过道另一边，Mika 还醒着，笔记本的光照着她的眼镜，她回头看了他们一眼。

**AI Prompt**:
```
Interior of a dim night flight cabin, NICO in the window seat with a clear evidence bag holding the red high heel on his lap, KIRA_TOKYO asleep on his shoulder, across the aisle MIKA still awake with laptop light on her glasses glancing back at them, ART_TAIL_TOKYO
```

**对话 Dialogue**:
- Nico（旁白）：“我带着她的一只鞋回家。另一只，留在东京的河里。” / I flew home with one of her shoes. The other one stayed in a Tokyo river.

#### 插画36-2（上下分屏 Vertical Split）
**文件名 Filename**: `ch2-36-p2.png`

**画面描述**:
上格：迈阿密机场停车场，清晨的粉橙天空，Kira 那辆淡粉色敞篷车停在棕榈树下。下格：Mika 站在大太阳下，一身黑，眯着眼抬手挡太阳；Kira 戴回日常装，笑着把车钥匙在指头上转。

**AI Prompt**:
```
Vertical split illustration. TOP HALF: Miami airport parking lot at dawn under a pink and orange sky, KIRA's pale pink 1960s convertible parked under palm trees. BOTTOM HALF: MIKA standing in bright Miami sunlight all in black, squinting and shading her eyes with one hand, KIRA back in her everyday KIRA outfit grinning and spinning the car keys on one finger, ART_TAIL_MIAMI
```

**对话 Dialogue**:
- Mika：“……太亮了。” / ...It's too bright.
- Kira：“欢迎来到迈阿密。” / Welcome to Miami.

**关卡目标 Level Objective**: 回到迈阿密 / Get back to Miami

**Hook**: 回到迈阿密，Lark 的清场开始了吗？

---

### 第37集（关卡37）：酒吧里的机房

#### 插画37-1（单屏 Single Screen）
**文件名 Filename**: `ch2-37-p1.png`

**画面描述**:
Sol's Sunset 酒吧，木板已经拆掉一半，阳光一条条照进来。Mika 把设备摆满了旧吧台，线缆垂到地上；Kira 在墙边用袖子擦父亲那张旧照片上的灰。

**AI Prompt**:
```
Interior of the Sol's Sunset beach bar with half of the window boards removed and striped sunlight falling in, MIKA laying out laptops, an antenna and cables across the old wooden bar counter, KIRA in the background wiping dust off the faded family photograph on the wall with her sleeve, ART_TAIL_MIAMI
```

**对话 Dialogue**:
- Kira：“我爸要是知道这里变成了机房……” / If my dad knew this place turned into a server room...
- Mika：“他会觉得 Wi-Fi 太差。” / He'd say the Wi-Fi is terrible.

#### 插画37-2（上下分屏 Vertical Split）
**文件名 Filename**: `ch2-37-p2.png`

**画面描述**:
上格：笔记本屏幕上的声波图和一串跳动的线路图。下格：Mika 戴着耳机，眼睛睁大，第一次露出惊讶的表情。

**AI Prompt**:
```
Vertical split illustration. TOP HALF: a laptop screen showing an audio waveform and a pulsing routing diagram, labels out of focus. BOTTOM HALF: MIKA wearing big headphones, eyes wide behind her glasses, showing surprise for the first time, one hand frozen above the keyboard, ART_TAIL_MIAMI
```

**对话 Dialogue**:
- Mika：“我进去了。Lark 的私人线路。” / I'm in. Lark's private line.

**关卡目标 Level Objective**: 黑进 Lark 的通讯 / Hack Lark's comms

**Hook**: 线路那头，Lark 在和谁说话？

---

### 第38集（关卡38）：屋顶上的汽水

#### 插画38-1（上下分屏 Vertical Split）
**文件名 Filename**: `ch2-38-p1.png`

**画面描述**:
上格：夜里，Kira 一个人坐在酒吧的铁皮屋顶上看海。Mika 拿着两瓶汽水从梯子爬上来。下格：两人并排坐着，Mika 递过一瓶，眼睛看着别处。

**AI Prompt**:
```
Vertical split illustration. TOP HALF: night, KIRA alone on the rusted green tin roof of the beach bar looking at the ocean, MIKA climbing up a ladder holding two soda bottles. BOTTOM HALF: the two sitting side by side on the roof, MIKA handing over a bottle while looking away, moonlight on the sea, ART_TAIL_MIAMI
```

**对话 Dialogue**:
- Mika：“我不擅长这种事。……他看你的时候，和看我不一样。” / I'm bad at this. ...He looks at you differently than he looks at me.
- Kira：“（笑）你这是在安慰我？” / (laughing) Are you trying to comfort me?
- Mika：“是在陈述事实。” / I'm stating a fact.

#### 插画38-2（单屏 Single Screen）
**文件名 Filename**: `ch2-38-p2.png`

**画面描述**:
第二天，三人围在吧台前，台面上铺着一张佛罗里达外海的岛屿海图，Mika 的平板压在一角，Nico 的手按在图上。

**AI Prompt**:
```
Interior of the beach bar the next morning, NICO, KIRA and MIKA gathered around the bar counter over a spread nautical chart of islands off the Florida coast, MIKA's tablet pinning one corner, NICO's hand flat on the chart, warm striped sunlight, ART_TAIL_MIAMI
```

**对话 Dialogue**:
- Nico：“他的电话绕了半个世界。可总有一个地方要落地。” / His calls bounce around half the world. But they have to land somewhere.

**关卡目标 Level Objective**: 找出 Lark 的位置 / Find where Lark is

**Hook**: Lark 藏在哪座岛上？

---

### 第39集（关卡39）：私人岛屿

#### 插画39-1（单屏 Single Screen）
**文件名 Filename**: `ch2-39-p1.png`

**画面描述**:
平板特写：卫星图上的一座小岛被红点标出，Nico 的食指按在红点上。屏幕的反光里能看到三个人的脸。

**AI Prompt**:
```
Close up of a tablet showing a satellite map with one small island marked by a pulsing red dot, NICO's index finger pressing on the dot, the faint reflections of three faces on the glass, ART_TAIL_MIAMI
```

**对话 Dialogue**:
- Mika：“所有通话，最后都绕回这里。” / Every call ends up routing back here.

#### 插画39-2（上下分屏 Vertical Split）
**文件名 Filename**: `ch2-39-p2.png`

**画面描述**:
上格：长焦远景，海上的私人岛屿：白色别墅、直升机坪、巡逻的保镖。下格：Nico 把装着红色高跟鞋的透明袋，放在吧台的架子上，挨着 Kira 父亲的旧照片。

**AI Prompt**:
```
Vertical split illustration. TOP HALF: telephoto view across the sea of a private island with a white modernist villa, a helipad and patrolling guards, heat haze. BOTTOM HALF: NICO setting the clear bag with the red high heel on the bar shelf right next to the faded photograph of KIRA's father, KIRA watching beside him, ART_TAIL_MIAMI
```

**对话 Dialogue**:
- Nico：“两个人欠我们的。一起还。” / Two people he owes. He pays for both.

**关卡目标 Level Objective**: 规划登岛 / Plan the landing

**Hook**: 登岛之后，还能全身而退吗？

---

### 第40集（关卡40）：是时候结束了（困难关：插画只进视频 ch2-v04，不单独展示）

#### 插画40-1（单屏 Single Screen）
**文件名 Filename**: `ch2-40-p1.png`

**画面描述**:
黄昏，一艘白色快艇驶向海上的小岛剪影。三人站在甲板上：Nico 在中间，Kira 在左，Mika 在右，风吹起头发，船尾拉出白色浪花。

**AI Prompt**:
```
Golden hour wide shot of a white speedboat cutting toward the silhouette of a small island at sea, NICO in the center of the deck with KIRA on his left and MIKA on his right, wind in their hair, a long white wake behind, sunset gradient sky, ART_TAIL_MIAMI
```

**对话 Dialogue**（视频里用代码层字幕）:
- Nico（旁白）：“一个刚出狱的锁匠，一个小偷，一个黑客。他从来没把我们放在眼里。” / A safecracker fresh out of prison, a pickpocket and a hacker. He never once took us seriously.

#### 插画40-2（上下分屏 Vertical Split）
**文件名 Filename**: `ch2-40-p2.png`

**画面描述**:
上格：Nico 的脸，夕阳的橙色轮廓光。下格：Kira 和 Mika 的手搭在船栏上，两人同时点头。

**AI Prompt**:
```
Vertical split illustration. TOP HALF: close up of NICO's face lit by orange sunset rim light, eyes fixed on the island ahead, calm and resolved, no wounds on his face. BOTTOM HALF: KIRA's and MIKA's hands resting side by side on the boat rail, both of them nodding at the same time, sea spray, ART_TAIL_MIAMI
```

**对话 Dialogue**（视频里用代码层字幕）:
- Nico：“是时候结束了。” / Time to end this.

**关卡目标 Level Objective**: 出发去岛 / Set out for the island

**Hook**: 第二章结束。登岛之后，他们会发现 Lark 的钱早已流向欧洲。

---

## 视频 ch2-v04（第 40 关通关奖励）

**文件名**：`ch2-v04.mp4`
**素材**：本环全部插画页，共 10 页（第 36-39 集 8 页 + 第 40 集 2 页）。规格见 §0.2，约 24 秒。

| 顺序 | 插画页 | 分屏 | 运镜 |
|---|---|---|---|
| 1 | `ch2-36-p1` | 单屏 | 推 |
| 2 | `ch2-36-p2` | 上下 | 上 → 下摇 |
| 3 | `ch2-37-p1` | 单屏 | 拉回 |
| 4 | `ch2-37-p2` | 上下 | 上 → 下摇 |
| 5 | `ch2-38-p1` | 上下 | 上 → 下摇 |
| 6 | `ch2-38-p2` | 单屏 | 横移 |
| 7 | `ch2-39-p1` | 单屏 | 推 |
| 8 | `ch2-39-p2` | 上下 | 上 → 下摇 |
| 9 | `ch2-40-p1` | 单屏 | 拉回，加字幕 |
| 10 | `ch2-40-p2` | 上下 | 上 → 下摇，加字幕 |

**结尾字卡**：`Chapter 2 complete.` → `The money moves to Europe.`

---

## 附录 F：第 2 章 40 页插画清单

| 文件名 | 集 | 分屏 | 内容一句话 | 展示 |
|---|---|---|---|---|
| `ch2-21-p1.png` | 21 | 单屏 | 雨夜路口，两人共撑一把伞 | 解锁 |
| `ch2-21-p2.png` | 21 | 上下 | 拉面摊打开硬盘 / Mika 的资料照 | 解锁 |
| `ch2-22-p1.png` | 22 | 单屏 | 对面楼顶，望远镜看镜面大楼 | 解锁 |
| `ch2-22-p2.png` | 22 | 上下 | 维修工混进去 / 天台上的耳机指挥 | 解锁 |
| `ch2-23-p1.png` | 23 | 上下 | 撬开牢门 / 玻璃房里写满代码的 Mika | 解锁 |
| `ch2-23-p2.png` | 23 | 单屏 | 红色警报中三人狂奔 | 解锁 |
| `ch2-24-p1.png` | 24 | 单屏 | 公寓里解开第一层 | 解锁 |
| `ch2-24-p2.png` | 24 | 上下 | 邀请函 / Mika 开条件，Kira 不爽 | 解锁 |
| `ch2-25-p1.png` | 25 | 单屏 | 三人雨夜走巷子 | 只进视频 |
| `ch2-25-p2.png` | 25 | 上下 | 无人机甩掉跟踪 / Kira 递伞 | 只进视频 |
| `ch2-26-p1.png` | 26 | 单屏 | 西装店系领结 | 解锁 |
| `ch2-26-p2.png` | 26 | 上下 | 小货车里的 Mika / 红灯笼旅馆门口 | 解锁 |
| `ch2-27-p1.png` | 27 | 单屏 | 戴面具的买家和拍卖台 | 解锁 |
| `ch2-27-p2.png` | 27 | 上下 | 侍应生放装置 / 监控一格格变黑 | 解锁 |
| `ch2-28-p1.png` | 28 | 上下 | 13 号拍品 / 两人对拍 | 解锁 |
| `ch2-28-p2.png` | 28 | 单屏 | 落槌，背景里 Kira 吃醋 | 解锁 |
| `ch2-29-p1.png` | 29 | 单屏 | 死亡证明和红高跟鞋的照片 | 解锁 |
| `ch2-29-p2.png` | 29 | 上下 | 砸桌 / Kira 抓住他 | 解锁 |
| `ch2-30-p1.png` | 30 | 上下 | Mika 报热源 → 冲进雨巷看到人影 | 只进视频 |
| `ch2-30-p2.png` | 30 | 上下 | Mika 认出她 / Vivian 说出清场计划 | 只进视频 |
| `ch2-31-p1.png` | 31 | 上下 | Mika 质问 / Kira 拦架 | 解锁 |
| `ch2-31-p2.png` | 31 | 单屏 | 阳台上一臂的距离 | 解锁 |
| `ch2-32-p1.png` | 32 | 单屏 | 四人在楼顶看百货公司 | 解锁 |
| `ch2-32-p2.png` | 32 | 上下 | 拆门禁 / Kira 吃醋，Nico 回她 | 解锁 |
| `ch2-33-p1.png` | 33 | 单屏 | 圆门保险柜 | 解锁 |
| `ch2-33-p2.png` | 33 | 上下 | 黑色名册 / 她的名字被划线 | 解锁 |
| `ch2-34-p1.png` | 34 | 单屏 | 黑雨衣涌下扶梯 | 解锁 |
| `ch2-34-p2.png` | 34 | 上下 | Vivian 转身回去 / Kira 拉走 Nico | 解锁 |
| `ch2-35-p1.png` | 35 | 单屏 | 石桥上她往后倒 | 只进视频 |
| `ch2-35-p2.png` | 35 | 单屏 | 雨里的红色高跟鞋 | 只进视频 |
| `ch2-36-p1.png` | 36 | 单屏 | 夜航机舱 | 解锁 |
| `ch2-36-p2.png` | 36 | 上下 | 粉色敞篷车 / Mika 被太阳晒到 | 解锁 |
| `ch2-37-p1.png` | 37 | 单屏 | 旧吧台上摆满设备 | 解锁 |
| `ch2-37-p2.png` | 37 | 上下 | 声波图 / Mika 第一次惊讶 | 解锁 |
| `ch2-38-p1.png` | 38 | 上下 | 屋顶上两个女生 | 解锁 |
| `ch2-38-p2.png` | 38 | 单屏 | 吧台上的海图 | 解锁 |
| `ch2-39-p1.png` | 39 | 单屏 | 卫星图上的红点 | 解锁 |
| `ch2-39-p2.png` | 39 | 上下 | 岛屿远景 / 高跟鞋放在父亲照片旁 | 解锁 |
| `ch2-40-p1.png` | 40 | 单屏 | 甲板上三人驶向小岛 | 只进视频 |
| `ch2-40-p2.png` | 40 | 上下 | Nico 的脸 / 两人点头 | 只进视频 |

**分屏统计**：单屏 21 页、上下分屏 19 页、斜分屏 0 页，共 40 页。

## 附录 G：第 2 章关卡目标对照

| 关 | 集 | 关卡目标 |
|---|---|---|
| 21 | 雨夜抵达 | 找到 Mika 的下落 |
| 22 | 镜面大楼 | 混进数据中心 |
| 23 | B3 的玻璃房 | 带 Mika 出去 |
| 24 | 第一层密码 | 拿到拍卖会的邀请 |
| 25 | 三人小队（视频） | 甩掉跟踪的人 |
| 26 | 收藏家 | 混进拍卖会 |
| 27 | 拍卖厅 | 黑掉监控 |
| 28 | 第 13 号拍品 | 拍下 13 号拍品 |
| 29 | 死亡证明 | 离开拍卖会 |
| 30 | 灯笼下的人（视频） | 突破旅馆的包围 |
| 31 | 旧账 | 制定保险库计划 |
| 32 | 百货公司的地下 | 打开外门 |
| 33 | 名单 | 带走名单 |
| 34 | 断后 | 冲出百货公司 |
| 35 | 红色高跟鞋（视频） | 甩掉追兵 |
| 36 | 回到迈阿密 | 回到迈阿密 |
| 37 | 酒吧里的机房 | 黑进 Lark 的通讯 |
| 38 | 屋顶上的汽水 | 找出 Lark 的位置 |
| 39 | 私人岛屿 | 规划登岛 |
| 40 | 是时候结束了（视频） | 出发去岛 |


---

# 第 3 章：欧洲迷局（41-60 关）· 剧情大纲（12-03 草案）。分镜已写好，见 `docs/ch3-storyboard-41-60.md`

> 女主设定见 `docs/ch3-character.md`（Margaux Delorme，巴黎艺术品伪造师）。
> 承接第 40 集的钩子："登岛之后，他们会发现 Lark 的钱早已流向欧洲。"
> 对照 `docs/story-v4.md` 第三章：保留"巴黎银行劫案 / Kira 吃醋 / 柏林地堡 / Kira 冲动差点害死 Mika / 两人和解 / Nico 向 Kira 表白"。阿姆斯特丹删掉（一章两座城够了）。

## 和原大纲不一样的地方

| 原大纲 | 现在 | 为什么 |
|---|---|---|
| Kira 吃 Mika 的醋 | Kira 吃 **Margaux** 的醋；Mika 和 Margaux 互相看不顺眼 | 第 38 集 Kira 和 Mika 已经在屋顶和解，再吵一遍会倒退 |
| 第三章女主"待定" | Margaux：伪造师，帮三人把假画送进金库 | 劫案要有一个只有她能做的活 |
| Vivian 第 3 章"嫉妒 Mika" | 第 50 集金库里一幅新画暗示她还活着，第 52 集本人露面，看到 Nico 身边又多了一个女人 | 回收第 35 集"没有尸体"，也回收第 16 集埋的嫉妒 |
| （12-03 用户）| 第 50 集不再用"捡到另一只红鞋"；第 52 集起 Vivian 不再缠绷带（`VIVIAN_HURT` 只用到第 35 集）；第 57 集不重复第 38 集的屋顶汽水，用户选了「学开车」 | 丢鞋太牵强；人设统一；情节不重复 |

## 第 9 环（41-45 关）：空岛与巴黎

| 集 | 标题 | 剧情 | 关卡目标 | 钩子 |
|---|---|---|---|---|
| 41 | 空岛 | 三人摸上 Lark 的私人岛，别墅里人去楼空。保险柜开着，里面只剩一本巴黎 ATELIER VAUBAN 卖画画室的图录 | 搜遍别墅 | 他早就知道我们要来？ |
| 42 | 蒙马特 | 图录里的画都出自同一个修画工作室。三人到巴黎，推开工作室的门：Margaux 正在给一幅"名画"补最后一笔 | 找到工作室 | 这个女人，是 Lark 的人吗？ |
| 43 | 假画师 | Margaux 承认：Lark 用她的假画洗钱，真画押在银行金库。她愿意帮忙，条件是救出被扣护照的妹妹 | 谈条件 | 能信一个靠骗人吃饭的人吗？ |
| 44 | 售画之夜 | 卖画画室的预约看画会上，Margaux 挽着 Nico 的胳膊装成一对；耳机里 Kira 一句话都不说。Mika 黑进了画室的成交系统 | 混进画室 | Kira 为什么沉默？ |
| 45（视频） | 第一笔 | 画室库房里成功换走一幅画，Margaux 摸到画框夹层里的追踪器，Lark 的人也发现了，四人跳上一辆小车冲进雨夜的石板路 | 带着画逃走 | 追踪器是谁放的？ |

## 第 10 环（46-50 关）：金库与醋意

| 集 | 标题 | 剧情 | 关卡目标 | 钩子 |
|---|---|---|---|---|
| 46 | 屋顶 | 巴黎屋顶上，Kira 质问 Margaux；Margaux 笑说"我只偷画，不偷人"。Mika 查出追踪器是画室自带的，不是 Margaux 放的 | 查追踪器 | Kira 会道歉吗？ |
| 47 | 画中画 | Margaux 画了一幅假画，画布夹层里藏着 Mika 的芯片。计划：让银行把假画当真画收进金库 | 做出"钥匙" | 银行会验画吗？ |
| 48 | 地下金库 | Nico 和 Kira 扮成运画工人进银行地下室，Nico 开锁，Kira 望风。两人在金库里吵了一架，又在警报响前一秒和好 | 打开金库 | 金库里到底有什么？ |
| 49 | 账本 | 金库里不只有画，还有 Lark 在欧洲的全部账本。最后一页写着：下一笔钱，在柏林交割 | 拿走账本 | 柏林等着他们的是谁？ |
| 50（视频） | 新画像 | 撤离前，Nico 在金库最里面看到一幅盖着布的新画：Vivian 的肖像，颜料还没干透，右下角签着 "M.D."，日期是上周。Margaux 的脸一下子白了 | 甩掉追兵 | Vivian 还活着？Margaux 早就认识她？ |

## 第 11 环（51-55 关）：柏林

| 集 | 标题 | 剧情 | 关卡目标 | 钩子 |
|---|---|---|---|---|
| 51 | 夜车 | 四人坐夜车去柏林。Margaux 的妹妹被关在柏林一座旧地堡改的数据中心里 | 上车 | 地堡里还有谁？ |
| 52 | Vivian | 柏林车站，Vivian 主动现身，一身干净的白西装，看不出受过伤。Margaux 承认：那幅画是 Vivian 上周找她画的，"给 Lark 看的遗像"，好让 Lark 以为她死了。Vivian 说她要报仇。她看了一眼 Margaux，又看 Kira，苦笑 | 听她说完 | 这次她说的是真话吗？ |
| 53 | 五个人 | 不信也得用：只有 Vivian 知道地堡的布局。Mika 坚决反对，因为三年前就是 Vivian 出卖了她的团队 | 定计划 | Mika 会不会单干？ |
| 54 | 地堡 | 夜袭地堡。Kira 看到 Vivian 和 Nico 单独说话，赌气提前冲进去 | 突破外墙 | Kira 冲得太快了 |
| 55（视频） | 闸门 | Kira 的冲动触发了闸门，Mika 被关在快要灌水的机房里。Kira 回身硬撬闸门，Vivian 替她挡住守卫 | 救出 Mika | 所有人都出来了吗？ |

## 第 12 环（56-60 关）：和解与表白

| 集 | 标题 | 剧情 | 关卡目标 | 钩子 |
|---|---|---|---|---|
| 56 | 大吵 | 安全屋里，Mika 全身湿透，第一次冲 Kira 发火；Kira 也吼回去。Nico 站在中间，不知道站哪边 | 冷静下来 | 这个队还能走下去吗？ |
| 57 | 学开车 | 清晨，柏林郊外一座空荡的停车场。Mika 从没开过车，Kira 把车钥匙扔给她："你不是说什么都能算出来吗？"Mika 一脚油门撞倒一排锥桶，两人笑到停不下来。Mika："这比黑进银行难。"Kira："那你以后的车，我来开。" | 和解 | Margaux 的妹妹呢？ |
| 58 | 妹妹 | Margaux 用一幅假画换回妹妹的护照。分别前她对 Kira 说："他看你的眼神，我画不出来。" | 换回护照 | Lark 下一步去哪？ |
| 59 | 表白 | 天亮前，Nico 在柏林墙遗址旁对 Kira 说出心里话。Kira 吻了他的脸颊："等打完这一仗再说。" | 说出口 | Lark 的回信到了 |
| 60（视频） | 回家 | Mika 截到 Lark 的电话：他要回迈阿密，清理所有知道真相的人。Margaux 带着妹妹留在欧洲。Nico、Kira、Mika 坐上回迈阿密的飞机，Vivian 坐在最后一排 | 起飞 | 第三章结束。Lark 回到迈阿密，第四章的清场开始了 |

## 视频（每环第 5 集通关后播放，规则同前两章：本环全部插画页合成）

| 视频 | 关卡 | 结尾字卡 |
|---|---|---|
| ch3-v01 | 45 | Every forgery needs a buyer. |
| ch3-v02 | 50 | Some faces never dry. |
| ch3-v03 | 55 | Too fast, too close. |
| ch3-v04 | 60 | Chapter 3 complete. |
