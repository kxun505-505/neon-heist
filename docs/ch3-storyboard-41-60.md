# NEON HEIST 第三章 41-60 关完整分镜交付文档

# Chapter 3 Levels 41-60 Complete Storyboard Delivery Document

> **版本 Version**: v1.0（2026-12-03 起草，格式照 `ch1-storyboard-06-60.md` 第 2 章）
> **剧情依据**: 同目录 `ch1-storyboard-06-60.md` 末尾「第 3 章：欧洲迷局 · 剧情大纲」（12-03 草案）。每集标题、关卡目标、钩子、视频字卡都沿用那份大纲，没改。
> **女主**: Margaux Delorme，设定见 `docs/ch3-character.md`（设定图 v6）。
> **交付目标**: GPT 出图。本文只是分镜；GPT 交付包（提示词展开版）等用户确认分镜后再做。
> **规格**: 竖屏 9:16，1080×1920。每集 2 页，共 40 页插画 + 4 段视频。
> **奖励规则、视频合成规则、文字规则、构图留白**：和第 1、2 章完全一样，见 `ch1-storyboard-06-60.md` §0、§2。简记：
> - 每环第 1-4 集插画解锁可单独看；第 5 集（45、50、55、60）插画只进视频。
> - 一段视频 = 本环 10 页，每页 2.5 秒，相邻页 0.25 秒淡接，约 24 秒。
> - 画面里不要对话气泡、旁白、字幕、拟声字；招牌、店名、车牌、刊头照常画。剧情文字走代码层。
> - 上方 22%、下方 18% 留白，脸不要落进这两条带。
> - 竖屏只用单屏和上下分屏，不用左右分屏。
> - 没有人拿枪对着人；没有血。

---

## 0. 本章几处我自己定的细节（不对就说）

| 项 | 定法 | 为什么 |
|---|---|---|
| Margaux 的妹妹 | **Élodie Delorme，24 岁**，明确成年。长直发扎低马尾、圆框眼镜、灰色宽松针织开衫；肤色和姐姐一样的蜂蜜色。在柏林地堡里替 Lark 鉴定画 | 要和 Margaux 一眼分开；大纲没给名字 |
| Margaux 怎么画画 | 画面里她**用指尖直接蘸颜料抹**，不拿笔、不拿刮刀 | 设定里"所有图手上不拿任何笔"，又要拍到伪造师画画；指尖本来就沾颜料，正好 |
| Margaux 的礼服（第 44-45 集） | 祖母绿丝绒长袖及地长裙，高领，端庄；耳坠不变 | 她的主色是祖母绿；高领长袖守住尺度 |
| 虚构名字 | 卖画的画室 ATELIER VAUBAN（12-03 用户：拍卖行改成一个卖画的画室，只接待预约客人，看画、谈价、成交，没有拍卖槌和竞价）；银行 BANQUE ST-ORLAN；地堡数据中心 SPREE DATA；Margaux 的工作室 ATELIER DELORME | 都不是真实公司 |
| 第 55 集 Margaux 的妹妹 | 地堡里没救出来。第 58 集 Lark 的信使约 Margaux 换人，她用一幅假画换回妹妹和护照 | 大纲第 56-58 集的钩子都在问"妹妹呢" |
| 第 52 集那只红鞋 | Nico 说鞋在迈阿密酒吧架子上，Vivian 说"留着，我会回去拿" | 回收第 36、39 集的鞋，不重复"捡到另一只" |
| 第 57 集的车 | 租来的奶白色小两门掀背车 | Kira 的粉色敞篷车在迈阿密 |

---

## 1. 第 3 章人物与场景锁定

### 1.1 固定描述串（每条 prompt 直接复制粘贴）

下面 `NICO`、`KIRA`、`VIVIAN`、`MIKA` 四条和第 1、2 章逐字相同，要和前两章一眼对得上；新增的是服装变体和两位新角色。

```
NICO = 30, dark brown wavy hair cropped short at the sides, thick eyebrows, light stubble, square jaw, clean face with no cuts, bruises or scars, black leather biker jacket with a stand collar and asymmetric zip over a black crew neck tee, dark indigo straight jeans, black leather boots, old scar and a gold ring on his right hand, warm tanned skin, adult male proportions

KIRA = 24, long copper auburn curly hair with volume, side part, large gold hoop earrings, white ribbed cropped tank top, frayed light blue high waisted denim shorts, white sneakers, warm tanned skin, light freckles across cheeks and nose, no tattoos, amber eyes, dark brows, glossy lips

VIVIAN = 31, long straight wine red hair slicked back tight to the head, clearly darker and straighter than KIRA's copper curls, sharp cold features, tailored white suit, bright red pointed high heels, never smiling

MIKA = 26, a striking curvy hacker drawn in the same glamorous Miami neon crime-comic style as Kira, warm light-tan skin, large expressive grey-green eyes with bold winged eyeliner, full glossy lips, a small beauty mark under the left eye; jet-black hair with vivid electric-violet and teal streaks, long sleek and wavy on the right falling past the shoulder, an undercut shaved on the left temple; slim tinted-violet designer glasses worn low on the nose; a fitted black mesh long-sleeve top under a cropped open magenta moto jacket, high-waisted teal vinyl pants with a utility belt, a thin black choker, fingerless gloves, a glowing teal wrist terminal, one hoop-and-chain earring; hourglass athletic figure, confident sultry posture; no tattoos; clearly an adult
```

```
KIRA_PARIS = the same woman as KIRA, same copper auburn curls, freckles and gold hoops, wearing a cropped cream trench jacket over the white ribbed tank top, dark high waisted jeans instead of the shorts, white sneakers

KIRA_VAN = KIRA_PARIS with a small headset on one ear and her curls pinned up loosely, a black hoodie under the cream jacket          （第 44-45 集）

KIRA_MOVER = the same woman as KIRA in a grey art-handler work coverall with the sleeves rolled up, a flat cap, her copper curls tucked under it, gold hoops, white sneakers          （第 48-50 集）

KIRA_BERLIN = the same woman as KIRA, same copper auburn curls, freckles and gold hoops, wearing a cropped navy puffer jacket over the white ribbed tank top, dark high waisted jeans, white sneakers, her breath visible in the cold          （第 51-60 集）

MIKA_COAT = the same woman as MIKA with a long charcoal wool coat worn open over her usual outfit, everything else unchanged          （第 42-60 集，欧洲天冷）

MIKA_SOAKED = MIKA_COAT after being caught in a flood, hair plastered to her face and neck, coat and top dripping wet, glasses fogged          （第 55-56 集）

NICO_TUX = the same man as NICO but in a black tuxedo with a black silk shirt and a loose black bow tie, no biker jacket, clean face with no cuts, bruises or scars          （第 44-45 集）

NICO_MOVER = the same man as NICO in a grey art-handler work coverall with the sleeves rolled up and a flat cap, clean face          （第 48-50 集）

NICO_COAT = the same man as NICO with a charcoal wool overcoat worn open over the black biker jacket, collar up against the cold          （第 51-60 集）

VIVIAN_CLEAN = the same woman as VIVIAN, wine red hair slicked back, a spotless tailored white suit without a mark or tear, no bandage, no wounds, bright red pointed high heels, pale and composed, never smiling          （第 50 集画像和第 52-60 集；她不再缠绷带）

MARGAUX = Margaux Delorme, an original adult woman, 29, a glamorous Parisian art forger drawn in the same Miami neon crime-comic style as Kira and Mika; heart-shaped face, high cheekbones, small pointed chin, very large wide-set deep green eyes, thin straight brows, matte russet-brown lips, a small beauty mark just above the right corner of her mouth, a lazy knowing half-smile; warm honey medium tan skin, no freckles; glossy dark brown chin-length curly hair with blunt bangs cut at the brows, the ends curling outward in small curls close against her neck, bare neck showing, nothing on her head; small emerald teardrop earrings; a plain matte gold-yellow cotton crew-neck T-shirt tucked into high-waisted light blue straight-leg jeans to the ankle, a thin gold chain belt, black pointed ankle boots, a thin gold bracelet on the left wrist, a smudge of colored paint on the fingertips of her right hand; tall slim hourglass figure; her hands are always empty, never holding a brush, pen or pencil; no tattoos

MARGAUX_GALA = MARGAUX in a floor length emerald green velvet gown with long sleeves and a high neckline, modest and elegant, her gold chain belt worn at the waist over the gown, emerald teardrop earrings, same hair and face          （第 44-45 集）

ELODIE = Élodie Delorme, an original adult woman, 24, Margaux's younger sister; the same warm honey skin and heart-shaped face but softer, round wire-frame glasses, long straight dark brown hair tied in a low ponytail, an oversized grey knit cardigan over a white shirt, dark trousers, flat shoes, ink-stained cuffs, tired but gentle eyes; no resemblance to any real person
```

**服装时间线**：

| 集 | NICO | KIRA | MIKA | 其他 |
|---|---|---|---|---|
| 41 | NICO | KIRA | MIKA | 迈阿密外海的私人岛，傍晚 |
| 42-43 | NICO | KIRA_PARIS | MIKA_COAT | MARGAUX 日常装 |
| 44-45 | NICO_TUX | KIRA_VAN | MIKA_COAT | MARGAUX_GALA |
| 46-47 | NICO | KIRA_PARIS | MIKA_COAT | MARGAUX |
| 48-50 | NICO_MOVER | KIRA_MOVER | MIKA_COAT | MARGAUX 在车里看画面 |
| 51-54 | NICO_COAT | KIRA_BERLIN | MIKA_COAT | MARGAUX 外加一件驼色长大衣（敞开，里面还是金色 T 恤）；第 52 集起 VIVIAN_CLEAN |
| 55-56 | NICO_COAT | KIRA_BERLIN | MIKA_SOAKED | |
| 57-60 | NICO_COAT | KIRA_BERLIN | MIKA_COAT | |

### 1.2 画风后缀

第 41 集（岛）用第 2 章的 `ART_TAIL_MIAMI`（逐字照 `ch1-storyboard-06-60.md` §6.3）。第 42-50 集用 `ART_TAIL_PARIS`，第 51-60 集用 `ART_TAIL_BERLIN`。色板在原 7 色上加了本章主色祖母绿和香槟金。

```
ART_TAIL_PARIS = , GTA loading screen style, heavy 3 to 4 px black ink outlines, flat cel shading with two to three hard edged tones, halftone dot shading, light print grain, Paris golden hour light with cream limestone Haussmann facades, zinc rooftops, wrought iron balconies, warm street lamp glow and wet cobblestones at night, limited palette of champagne gold #E8C67A, emerald green #1F9E6E, hot pink, coral orange, sunset yellow, teal and electric violet plus ink #1A0B2E and cream #FFF4E0, key light from the upper left, warm orange rim light on the right edge of every figure, adult human proportions, artwork fills the canvas edge to edge with no paper border and no white frame, no speech bubbles, no captions, no subtitles, no sound effect lettering, no watermark, environmental signage and shop lettering are welcome, vertical 9:16, 1080x1920

ART_TAIL_BERLIN = , GTA loading screen style, heavy 3 to 4 px black ink outlines, flat cel shading with two to three hard edged tones, halftone dot shading, light print grain, cold Berlin night or dawn with steel blue concrete, sodium orange street lamps, graffiti murals and sharp neon accents, limited palette of steel blue, teal, electric violet, hot pink, sodium orange and champagne gold plus ink #1A0B2E and cream #FFF4E0, key light from the upper left, warm orange rim light on the right edge of every figure, adult human proportions, artwork fills the canvas edge to edge with no paper border and no white frame, no speech bubbles, no captions, no subtitles, no sound effect lettering, no watermark, environmental signage and shop lettering are welcome, vertical 9:16, 1080x1920
```

### 1.3 和第 2 章的衔接

| 第 2 章留下的 | 第 3 章怎么接 |
|---|---|
| 第 40 集钩子：Lark 的钱早已流向欧洲 | 第 41 集岛上人去楼空，只剩一本巴黎 ATELIER VAUBAN 画室的售画图录 |
| 第 35 集红鞋，第 36、39 集带回酒吧放在 Kira 父亲照片旁 | 第 52 集 Nico 说鞋在酒吧；Vivian："留着，我会回去拿" |
| 第 38 集 Kira 和 Mika 在屋顶和解 | 第 3 章不再重复吵：Kira 吃的是 Margaux 的醋，Mika 和 Margaux 互相看不顺眼；第 56 集那场大吵是因为 Kira 冲动，不是旧账 |
| 第 31 集 Mika 当面质问 Vivian | 第 53 集 Mika 的理由换成"桥上找了你三天，你活着却没出声" |
| 第 35 集 Vivian 坠河没有尸体 | 第 50 集画像暗示她还活着，第 52 集本人现身 |
| 第 16 集 Vivian 的嫉妒 | 第 52 集她看到 Nico 身边又多了人，只苦笑一下，不再争 |

### 1.4 场景锚点

- **岛**（第 41 集）：白色现代主义别墅，直升机坪；人去楼空，草坪喷头还在转，咖啡还是热的。
- **蒙马特工作室 ATELIER DELORME**（第 42-47 集）：楼梯街尽头的一楼门面，金色招牌；里面画架林立，窗边一张圆桌，墙上挂着一排"名画"。
- **售画画室 ATELIER VAUBAN**（第 44-45 集）：玛黑区一栋老宅一层改的卖画画室，只接待预约客人。前厅是镀金墙面和水晶吊灯，墙上挂着标好价的画，客人站在画前和画室的人谈价；里间是库房，堆着没挂出来的画。Lark 的假画就挂在这里，一遍一遍地卖给他自己的空壳买家。
- **银行 BANQUE ST-ORLAN 地下金库**（第 48-50 集）：装卸口、货梯、一排排钢制保管门、软包装画架。
- **夜车和柏林**（第 51-60 集）：夜车是深蓝车厢配金色窗光；柏林安全屋是克罗伊茨贝格风格的旧工厂阁楼；地堡 SPREE DATA 是灰色混凝土碉堡，冷蓝泛光灯。
- **老墙遗址**（第 59 集）：一段保留下来的旧围墙，涂满彩色壁画。

---

## 2. 第 9 环（41-45 关）：空岛与巴黎

**本环任务**：空岛 → 找到伪造师 → 谈条件 → 混进售画画室 → 带着画逃走
**情绪曲线**：落空 → 好奇 → 试探 → 暗涌 → 惊险
**Kira 的暗线**：第 44 集她开始沉默

---

### 第41集（关卡41）：空岛

#### 插画41-1（单屏 Single Screen）
**文件名 Filename**: `ch3-41-p1.png`

**画面描述**:
傍晚，私人岛屿。白色现代别墅的大门敞开，门口台阶上落着几片被风吹来的棕榈叶。草坪的喷头还在转，泳池水面映着橙粉色的天空。Nico、Kira、Mika 从远处沙滩小路走来，摆着随时能动手的警觉姿势，但周围一个人也没有，直升机坪空着。前景是棕榈叶的剪影。

**AI Prompt**:
```
Wide dusk shot of a private island white modernist villa with its front door standing wide open, lawn sprinklers still turning and the infinity pool mirroring an orange and pink sky, an empty helipad beyond, NICO, KIRA and MIKA walking up the path from the beach in alert postures, nobody else anywhere, palm frond silhouettes framing the foreground, upper part of frame filled by sunset sky, lower part by lawn and path, ART_TAIL_MIAMI
```

**对话 Dialogue**:
- Kira：“太安静了。” / Too quiet.

#### 插画41-2（上下分屏 Vertical Split）
**文件名 Filename**: `ch3-41-p2.png`

**画面描述**:
上格：别墅书房，墙里的保险柜门大敞着，里面空空的，只有一只还冒着热气的咖啡杯放在桌上。Mika 蹲在桌边看杯子。下格：特写，Nico 的手从保险柜最下层拿出一本厚实的光面图录，封面是一幅金色画框的画，下面印着清晰的 ATELIER VAUBAN · PARIS（环境字照常画）。Kira 站在他身后，看着封面。

**AI Prompt**:
```
Vertical split illustration. TOP HALF: a study inside the villa with a wall safe standing wide open and empty, a single cup of coffee still steaming on the desk, MIKA crouching beside the desk looking at the cup. BOTTOM HALF: close up of NICO's hand with the gold ring lifting a thick glossy painting sales catalogue out of the bottom of the safe, the cover showing a painting in an ornate gold frame and a clear printed title ATELIER VAUBAN PARIS, KIRA standing behind him looking at it, ART_TAIL_MIAMI
```

**对话 Dialogue**:
- Mika：“咖啡还是热的。他刚走。” / The coffee's still hot. He just left.
- Nico：“他知道我们要来。” / He knew we were coming.

**关卡目标 Level Objective**: 搜遍别墅 / Search the villa

**Hook**: 他早就知道我们要来？

---

### 第42集（关卡42）：蒙马特

#### 插画42-1（单屏 Single Screen）
**文件名 Filename**: `ch3-42-p1.png`

**画面描述**:
巴黎蒙马特，黄金时刻。一条陡峭的石阶街，远处山顶是一座白色圆顶教堂的剪影。街尽头一间小小的门面，金色招牌写着 ATELIER DELORME · RESTAURATION（环境字）。Nico、Kira、Mika 站在门口，Nico 手里拿着那本图录对照门牌，Mika 抬头看招牌，Kira 对远处的圆顶教堂多看了一眼。

**AI Prompt**:
```
Golden hour view of a steep Montmartre stair street with cream limestone buildings and wrought iron balconies, a white domed basilica silhouetted on the hill far behind, a small ground floor shopfront at the end of the street with a gold sign reading ATELIER DELORME RESTAURATION, NICO holding the painting sales catalogue and checking the door number, MIKA_COAT looking up at the sign, KIRA_PARIS glancing back at the dome, long warm shadows on the steps, ART_TAIL_PARIS
```

**对话 Dialogue**:
- Nico：“图录里的画，全是这一家修的。” / Every painting in this catalogue passed through this shop.

#### 插画42-2（上下分屏 Vertical Split）
**文件名 Filename**: `ch3-42-p2.png`

**画面描述**:
上格：门被推开。画室里挤满画架和半成品的"名画"，金色夕光从天窗洒下。MARGAUX 背对门站在一幅大画前，用一根沾着颜料的手指在画布上抹最后一笔。下格：她偏过头，从刘海下看他们，半边嘴角翘起；Mika 在她身后抱着手臂，Kira 站在 Nico 身边看着她。

**AI Prompt**:
```
Vertical split illustration. TOP HALF: a crowded sunlit art restoration studio full of easels and half finished old master style paintings, a skylight pouring golden light, MARGAUX standing with her back mostly to the door in front of a large canvas, adding one last stroke by smudging paint with a bare fingertip, no brush in her hand. BOTTOM HALF: MARGAUX turning her head to look at the visitors from under her blunt bangs with one corner of her mouth lifted, MIKA_COAT behind with arms crossed and KIRA_PARIS beside NICO studying her, ART_TAIL_PARIS
```

**对话 Dialogue**:
- Margaux：“Bonjour。别站在门口，影子会弄脏我的画。” / Bonjour. Don't stand in the doorway, your shadows are ruining my painting.
- Margaux：“这幅是真迹。至少再过十分钟它是。” / This one is genuine. For another ten minutes, anyway.

**关卡目标 Level Objective**: 找到工作室 / Find the studio

**Hook**: 这个女人，是 Lark 的人吗？

---

### 第43集（关卡43）：假画师

#### 插画43-1（单屏 Single Screen）
**文件名 Filename**: `ch3-43-p1.png`

**画面描述**:
画室窗边的圆桌，傍晚。桌上摊开那本图录，几只小咖啡杯。Margaux 坐在桌沿，用指尖点着图录里的一幅画，神情慵懒；Nico 倾身看；Mika 在桌子另一头开着笔记本，瞪着她；Kira 靠在窗边，抱着手臂看窗外。窗外是蒙马特的屋顶和渐暗的粉紫天空。

**AI Prompt**:
```
Interior of the studio at dusk, a round table by the window with the open sales catalogue of the Vauban studio and small espresso cups, MARGAUX perched on the table edge tapping a painting in the catalogue with a bare fingertip and looking lazily amused, NICO leaning in to look, MIKA_COAT at the far end of the table glaring at her over a laptop, KIRA_PARIS leaning on the window frame with her arms crossed looking outside, Montmartre rooftops and a pink violet sky beyond the glass, ART_TAIL_PARIS
```

**对话 Dialogue**:
- Margaux：“Lark 的钱，是我的画洗白的。真画押给银行，假画挂在 Vauban 画室里，一遍一遍地卖给他自己的人。” / Lark's money gets clean through my paintings. The real ones go to the bank as collateral. The fakes hang in the Vauban studio and keep selling, again and again, to his own people.

#### 插画43-2（上下分屏 Vertical Split）
**文件名 Filename**: `ch3-43-p2.png`

**画面描述**:
上格：画架上别着一张小小的、边角磨旧的照片：一个戴圆框眼镜、扎低马尾的年轻女人在塞纳河边笑。下格：Margaux 的脸近景，笑容还在，眼睛里却没有笑意。

**AI Prompt**:
```
Vertical split illustration. TOP HALF: a small worn photograph pinned to the side of an easel showing a young woman with round wire frame glasses and a low ponytail laughing beside the Seine, soft focus. BOTTOM HALF: close up of MARGAUX's face, the lazy half smile still in place while her large green eyes are completely serious, warm lamp light on her cheek, ART_TAIL_PARIS
```

**对话 Dialogue**:
- Margaux：“我帮你们。条件：我妹妹 Élodie 的护照在他手里。” / I'll help you. One condition: my sister Élodie's passport is in his drawer.
- Nico：“你说的是真话？” / Is that the truth?
- Margaux：“亲爱的，我这一行，真话才是赝品。” / Darling, in my line of work, the truth is the forgery.

**关卡目标 Level Objective**: 谈条件 / Strike a deal

**Hook**: 能信一个靠骗人吃饭的人吗？

---

### 第44集（关卡44）：售画之夜

#### 插画44-1（单屏 Single Screen）
**文件名 Filename**: `ch3-44-p1.png`

**画面描述**:
ATELIER VAUBAN 画室的前厅，今晚是预约客人的看画会。镀金墙面，水晶吊灯，墙上一幅幅标着价牌的画，衣香鬓影的客人站在画前低声谈价。MARGAUX_GALA 挽着 NICO_TUX 的手臂，向镜头方向走来，她侧头对他说着什么，笑得很自然；Nico 目视前方。背景里一位画室经理站在一幅聚光灯下的画旁。

**AI Prompt**:
```
Gilded front room of a private painting sales studio on a viewing night, crystal chandeliers, walls hung with framed paintings each with a small price card, elegantly dressed guests murmuring in front of them and blurred in the background, MARGAUX_GALA walking toward camera with her hand resting lightly on the arm of NICO_TUX, she leans her head toward him murmuring and smiling like a real couple, he looks straight ahead composed, a studio manager in a dark suit standing beside a spotlit painting far behind them, a small gold sign reading ATELIER VAUBAN above the doorway, ART_TAIL_PARIS
```

**对话 Dialogue**:
- Margaux：“Darling，笑一下。今晚我们是一对。” / Smile, darling. Tonight we're a couple.

#### 插画44-2（上下分屏 Vertical Split）
**文件名 Filename**: `ch3-44-p2.png`

**画面描述**:
上格：停在街角的黑色面包车内。Mika 面前三块屏幕，画室的成交屏（价牌和收款系统）被她接管，价格数字在跳；她回头看。下格：车厢另一头，Kira 戴着耳机，目光钉在一块小屏幕上（画面是 Margaux 挽着 Nico），一个字也不说，手指把耳机线绕紧。

**AI Prompt**:
```
Vertical split illustration. TOP HALF: inside a parked black van, MIKA_COAT in front of three glowing monitors showing the studio's live sales terminal with price tags and payment numbers flickering under her control, glancing back over her shoulder. BOTTOM HALF: KIRA_VAN at the other end of the van with a headset on, eyes locked on a small monitor showing MARGAUX_GALA on NICO_TUX's arm, her lips pressed shut, winding the headset cord tight around one finger, ART_TAIL_PARIS
```

**对话 Dialogue**:
- Mika：“他们的成交系统我接管了。Kira，你怎么不说话？” / I own their sales system. Kira, why so quiet?
- Kira：“我在看门口。” / I'm watching the door.

**关卡目标 Level Objective**: 混进画室 / Get into the studio

**Hook**: Kira 为什么沉默？

---

### 第45集（关卡45）：第一笔（困难关：插画只进视频 ch3-v01，不单独展示）

#### 插画45-1（上下分屏 Vertical Split）
**文件名 Filename**: `ch3-45-p1.png`

**画面描述**:
上格：画室里间的库房，昏黄的灯，一排排靠墙立着的画。Margaux 和 Nico 要换走的那幅裱着金边的小河景挂在墙上，Margaux 伸手把它取下，拿在手里掂了掂，皱起眉；她的指尖沿着画框背面摸到一处硬硬的凸起，停住。Nico 站在她身边，手里拎着准备换上的那幅复制品。下格：框背面的特写，一枚小圆片嵌在木框夹层里，红灯一闪一闪；库房门外远处，两个黑大衣的人同时转过头，一个人手里的小屏幕也亮起红点。

**AI Prompt**:
```
Vertical split illustration. TOP HALF: a dim back storeroom of a painting studio with rows of canvases leaning on the wall, MARGAUX_GALA lifting a small gold framed river landscape off its hook and weighing it in her hands with a frown, the fingertips of her other hand stopped on a hard bump along the back of the frame, NICO_TUX beside her holding the identical looking replacement. BOTTOM HALF: close up of the back of the frame where a tiny round tracker disc embedded in the wooden lining blinks red, and far beyond the storeroom door two men in black overcoats turning their heads together, one of them holding a small screen that has lit up with a red dot, ART_TAIL_PARIS
```

**对话 Dialogue**（视频里用代码层字幕）:
- Margaux：“等一下。这个框比它该有的重。” / Wait. This frame is heavier than it should be.
- Nico：“什么意思？” / Meaning?
- Margaux：“里面有东西。……有人在听着它。” / There's something inside. ...Someone is listening to it.

#### 插画45-2（单屏 Single Screen）
**文件名 Filename**: `ch3-45-p2.png`

**画面描述**:
雨夜的巴黎石板街，一辆奶白色小两门掀背车冲过镜头，车尾灯拖出红色的光。车里：Kira 握着方向盘咬牙，Nico 在副驾回头，Mika 和 Margaux 挤在后座，中间夹着那幅画，两人互相瞪着。

**AI Prompt**:
```
Dynamic night shot of a small cream colored French compact hatchback racing down a rainy cobblestone Paris street, red tail lights streaking, the windows showing KIRA_VAN gripping the wheel with her teeth set, NICO_TUX twisted in the front passenger seat looking back, MIKA_COAT and MARGAUX_GALA squeezed in the back seat with a wrapped painting between them glaring at each other, wet reflections, motion blur, no weapons, ART_TAIL_PARIS
```

**对话 Dialogue**（视频里用代码层字幕）:
- Kira：“坐稳。” / Hold on.
- Mika：“你的画，比我的电脑还重。” / Your painting weighs more than my laptop.

**关卡目标 Level Objective**: 带着画逃走 / Escape with the painting

**Hook**: 追踪器是谁放的？

---

## 视频 ch3-v01（第 45 关通关奖励）

**文件名**：`ch3-v01.mp4`
**素材**：本环全部插画页，共 10 页（第 41-44 集 8 页 + 第 45 集 2 页）。规格见 `ch1-storyboard-06-60.md` §0.2，约 24 秒。

| 顺序 | 插画页 | 分屏 | 运镜 |
|---|---|---|---|
| 1 | `ch3-41-p1` | 单屏 | 推 |
| 2 | `ch3-41-p2` | 上下 | 上 → 下摇 |
| 3 | `ch3-42-p1` | 单屏 | 拉回 |
| 4 | `ch3-42-p2` | 上下 | 上 → 下摇 |
| 5 | `ch3-43-p1` | 单屏 | 横移 |
| 6 | `ch3-43-p2` | 上下 | 上 → 下摇 |
| 7 | `ch3-44-p1` | 单屏 | 推 |
| 8 | `ch3-44-p2` | 上下 | 上 → 下摇 |
| 9 | `ch3-45-p1` | 上下 | 上 → 下摇，加字幕 |
| 10 | `ch3-45-p2` | 单屏 | 拉回，加字幕 |

**结尾字卡**：`Every forgery needs a buyer.`

---

## 3. 第 10 环（46-50 关）：金库与醋意

**本环任务**：查清追踪器 → 做出"钥匙" → 进金库 → 拿账本 → 看到那幅画
**情绪曲线**：刺痛 → 专注 → 紧张 → 默契 → 寒意

---

### 第46集（关卡46）：屋顶

#### 插画46-1（单屏 Single Screen）
**文件名 Filename**: `ch3-46-p1.png`

**画面描述**:
巴黎的屋顶，傍晚，锌板屋面和一排排烟囱管。远处铁塔的剪影。Kira 站着，挡在 Margaux 面前质问；Margaux 悠闲地坐在一根烟囱上，晃着脚，一手撑着下巴，指尖沾着一点祖母绿色颜料。Nico 站在远处栏杆旁，没有插话。

**AI Prompt**:
```
Paris rooftop at sunset with zinc roof slopes and rows of chimney pots, the Eiffel Tower silhouetted far away, KIRA_PARIS standing with her fists on her hips confronting MARGAUX who sits relaxed on a chimney pot swinging one boot, her chin on one hand and a smudge of emerald paint on her fingertips, NICO standing apart at the railing not interfering, golden light, upper frame filled by sky, ART_TAIL_PARIS
```

**对话 Dialogue**:
- Kira：“追踪器怎么会在你的画框里？” / How did a tracker end up in your frame?

#### 插画46-2（上下分屏 Vertical Split）
**文件名 Filename**: `ch3-46-p2.png`

**画面描述**:
上格：Mika 用镊子夹着那枚小圆片，接在笔记本上，屏幕上亮着一个小小的 AV 标志（Vauban 画室徽记，虚构）。下格：Margaux 看着 Kira，眉毛一挑，嘴角翘起；Kira 瞪着她，但眼神里有一点点心虚。

**AI Prompt**:
```
Vertical split illustration. TOP HALF: close up of MIKA_COAT holding a tiny round tracker disc in tweezers and wiring it to a laptop, the screen showing a small invented AV emblem of the Vauban studio. BOTTOM HALF: MARGAUX looking at KIRA_PARIS with one eyebrow raised and one corner of her mouth lifted, KIRA glaring back but with a flicker of embarrassment, ART_TAIL_PARIS
```

**对话 Dialogue**:
- Mika：“追踪器是 Vauban 画室自己的。序列号对得上。不是她。” / The tracker belongs to the Vauban studio. The serial matches. It wasn't her.
- Margaux：“你问了，亲爱的，用你的眼睛。我只偷画，不偷人。” / You asked, darling, with your eyes. I steal paintings. Not people.

**关卡目标 Level Objective**: 查追踪器 / Trace the tracker

**Hook**: Kira 会道歉吗？

---

### 第47集（关卡47）：画中画

#### 插画47-1（上下分屏 Vertical Split）
**文件名 Filename**: `ch3-47-p1.png`

**画面描述**:
上格：深夜的画室，一盏台灯。Margaux 对着偷来的那幅画，在旁边的另一块空白画布上，用指尖一点一点抹出同样的河景，两只手沾满颜料，没有拿任何工具。下格：Mika 把画布背面撕开一条缝，把一枚比指甲还小的芯片夹进画框夹层，Margaux 靠在她肩后看。

**AI Prompt**:
```
Vertical split illustration. TOP HALF: late night in the studio under one desk lamp, MARGAUX copying the stolen river landscape onto a blank canvas beside it by smudging paint with her bare fingertips, both hands colored with paint and nothing in them, the original and the copy side by side on twin easels. BOTTOM HALF: MIKA_COAT carefully peeling open the back of the stretched canvas and slipping a chip smaller than a fingernail into the lining with tweezers, MARGAUX leaning over her shoulder to watch, ART_TAIL_PARIS
```

**对话 Dialogue**:
- Margaux：“银行验的是纸，不是画。纸对了，真假无所谓。” / The bank checks paperwork, not paint. Get the paper right and nobody cares what's true.
- Mika：“芯片在夹层里。画一进金库，我就进了他们的门禁。” / The chip's in the lining. The moment it's in their vault, I'm in their door system.

#### 插画47-2（单屏 Single Screen）
**文件名 Filename**: `ch3-47-p2.png`

**画面描述**:
两幅一模一样的河景并排立在两个画架上。Nico 和 Kira 并排站在前面，都皱眉看，分不出哪张是真的。Margaux 站在两幅画中间，抱着手臂，满脸得意。Mika 在一旁翻白眼。

**AI Prompt**:
```
Two identical river landscape paintings standing side by side on twin easels in the studio, NICO and KIRA_PARIS standing in front frowning as they try to tell which is the real one, MARGAUX standing between the easels with her arms crossed looking extremely pleased with herself, MIKA_COAT at the edge of the frame rolling her eyes, warm lamp light, ART_TAIL_PARIS
```

**对话 Dialogue**:
- Kira：“哪张是真的？” / Which one's the real one?
- Margaux：“问得好。” / Good question.

**关卡目标 Level Objective**: 做出"钥匙" / Make the key

**Hook**: 银行会验画吗？

---

### 第48集（关卡48）：地下金库

#### 插画48-1（上下分屏 Vertical Split）
**文件名 Filename**: `ch3-48-p1.png`

**画面描述**:
上格：BANQUE ST-ORLAN 的装卸口，清晨。NICO_MOVER 和 KIRA_MOVER 推着一辆装着木箱的平板车，门口保安低头在登记表上划勾。下格：货梯里，两人并肩站着，灯在往下一层层亮。

**AI Prompt**:
```
Vertical split illustration. TOP HALF: the loading dock of a stone bank building with a discreet sign reading BANQUE ST-ORLAN, NICO_MOVER and KIRA_MOVER pushing a flat trolley with a wooden crate toward a uniformed guard who is looking down to tick a clipboard, early morning light. BOTTOM HALF: inside a freight elevator the two of them standing shoulder to shoulder staring at the floor indicator lights counting downward, ART_TAIL_PARIS
```

**对话 Dialogue**:
- Nico：“表情放松。我们只是搬运工。” / Relax your face. We're just movers.

#### 插画48-2（上下分屏 Vertical Split）
**文件名 Filename**: `ch3-48-p2.png`

**画面描述**:
上格：金库走廊，两侧是一排排钢制保管门。Nico 蹲在其中一扇的转盘锁前，Kira 抱着手电压低声音质问他，手指戳着他的肩。下格：一圈红色警报灯突然亮起，Kira 一把抓住 Nico 的手，两人一起冲进刚刚打开的钢门。

**AI Prompt**:
```
Vertical split illustration. TOP HALF: a vault corridor lined with steel deposit doors, NICO_MOVER crouching at a dial lock and KIRA_MOVER holding a flashlight and jabbing a finger at his shoulder while she whispers fiercely. BOTTOM HALF: a spinning red alarm light switching on above the corridor, KIRA_MOVER grabbing NICO_MOVER's hand and pulling him through a steel door that has just swung open, ART_TAIL_PARIS
```

**对话 Dialogue**:
- Kira：“你今晚演得太像了。” / You were too convincing tonight.
- Nico：“那是演的。” / That was an act.
- Kira：“我知道。我就是不爽。” / I know. I just hate it.
- Nico：“门开了。走。” / It's open. Go.

**关卡目标 Level Objective**: 打开金库 / Open the vault

**Hook**: 金库里到底有什么？

---

### 第49集（关卡49）：账本

#### 插画49-1（单屏 Single Screen）
**文件名 Filename**: `ch3-49-p1.png`

**画面描述**:
金库深处：高高的软包装画架上立着一排排用软布包好的名画，钢架上叠着几十本黑色硬皮账本。Nico 和 Kira 的手电光在架子间扫过，灰尘在光里漂。两个人看着满墙的东西，都愣住了。

**AI Prompt**:
```
Deep inside a bank vault, tall padded racks holding rows of paintings wrapped in soft cloth and steel shelves stacked with dozens of black hardcover ledgers, two flashlight beams sweeping between the racks with dust floating in them, NICO_MOVER and KIRA_MOVER standing small in the aisle, both of them stunned, upper part of frame filled by vault ceiling, ART_TAIL_PARIS
```

**对话 Dialogue**:
- Nico：“他所有的钱，都从这一间屋子里过。” / All of his money ran through this one room.

#### 插画49-2（上下分屏 Vertical Split）
**文件名 Filename**: `ch3-49-p2.png`

**画面描述**:
上格：一本账本翻开到最后一页，表格线、印章和一个小小的熊形徽记，条目虚焦。下格：Kira 举着手机拍每一页，Nico 把账本一本本塞进平板车的木箱夹层里，上面盖着软布。

**AI Prompt**:
```
Vertical split illustration. TOP HALF: close up of a black ledger opened to its last page, ruled columns, a purple stamp with a small bear emblem, all entries out of focus. BOTTOM HALF: KIRA_MOVER photographing page after page with her phone while NICO_MOVER slips the ledgers one by one into the false bottom of the work crate and lays soft cloth over them, ART_TAIL_PARIS
```

**对话 Dialogue**:
- Kira：“最后一页……下一笔钱，在柏林交割。” / The last page... the next payment settles in Berlin.

**关卡目标 Level Objective**: 拿走账本 / Take the ledgers

**Hook**: 柏林等着他们的是谁？

---

### 第50集（关卡50）：新画像（困难关：插画只进视频 ch3-v02，不单独展示）

#### 插画50-1（单屏 Single Screen）
**文件名 Filename**: `ch3-50-p1.png`

**画面描述**:
金库最里面，一幅盖着一半布的大油画立在画架上：Vivian，白西装，酒红发，画框的右上角系着一条细黑丝带。Nico 站在画前，一动不动。背后红色警报灯一圈圈扫过，Kira 在拉他的袖子，远处走廊有手电光在晃。

**AI Prompt**:
```
Deep in a bank vault, a large oil portrait on an easel with its cloth half pulled away, the portrait showing VIVIAN_CLEAN in a white suit with slicked back wine red hair and a thin black mourning ribbon tied to the top corner of the gold frame, NICO standing motionless in front of it in NICO_MOVER overalls, KIRA_MOVER tugging at his sleeve behind him, a red alarm light sweeping the walls and distant flashlight beams in the corridor, ART_TAIL_PARIS
```

**对话 Dialogue**（视频里用代码层字幕）:
- Kira：“Nico！他们来了！” / Nico! They're coming!

#### 插画50-2（上下分屏 Vertical Split）
**文件名 Filename**: `ch3-50-p2.png`

**画面描述**:
上格：画像右下角的特写：一道还发亮的新鲜颜料，旁边两个字母 "M.D." 的签名，Nico 的拇指蹭过颜料，指腹沾上了湿颜料。下格：面包车里，监视屏幕的光照在 Margaux 脸上，她的脸一下子白了，眼睛睁大；Mika 侧头看她。

**AI Prompt**:
```
Vertical split illustration. TOP HALF: extreme close up of the bottom right corner of an oil portrait with a glossy wet signature of two letters M.D., NICO's thumb with the gold ring smearing the still wet paint, a smear of wine red on his thumb. BOTTOM HALF: inside the black van, the light of a monitor on MARGAUX's face as it drains pale, her large green eyes wide and her lips parted, MIKA_COAT turning her head to look at her, ART_TAIL_PARIS
```

**对话 Dialogue**（视频里用代码层字幕）:
- Nico：“颜料还没干。” / The paint isn't dry.
- Margaux：“那是我的签名。” / That's my signature.

**关卡目标 Level Objective**: 甩掉追兵 / Lose the pursuers

**Hook**: Vivian 还活着？Margaux 早就认识她？

---

## 视频 ch3-v02（第 50 关通关奖励）

**文件名**：`ch3-v02.mp4`
**素材**：本环全部插画页，共 10 页（第 46-49 集 8 页 + 第 50 集 2 页）。规格见 `ch1-storyboard-06-60.md` §0.2，约 24 秒。

| 顺序 | 插画页 | 分屏 | 运镜 |
|---|---|---|---|
| 1 | `ch3-46-p1` | 单屏 | 推 |
| 2 | `ch3-46-p2` | 上下 | 上 → 下摇 |
| 3 | `ch3-47-p1` | 上下 | 上 → 下摇 |
| 4 | `ch3-47-p2` | 单屏 | 拉回 |
| 5 | `ch3-48-p1` | 上下 | 上 → 下摇 |
| 6 | `ch3-48-p2` | 上下 | 上 → 下摇 |
| 7 | `ch3-49-p1` | 单屏 | 横移 |
| 8 | `ch3-49-p2` | 上下 | 上 → 下摇 |
| 9 | `ch3-50-p1` | 单屏 | 推，加字幕 |
| 10 | `ch3-50-p2` | 上下 | 上 → 下摇，加字幕 |

**结尾字卡**：`Some faces never dry.`

---

## 4. 第 11 环（51-55 关）：柏林

**本环任务**：上夜车 → Vivian 现身 → 五个人结盟 → 夜袭地堡 → 救 Mika
**情绪曲线**：赶路 → 震动 → 不信任 → 赌气 → 惊险

---

### 第51集（关卡51）：夜车

#### 插画51-1（单屏 Single Screen）
**文件名 Filename**: `ch3-51-p1.png`

**画面描述**:
巴黎东站的月台，深夜。一列深蓝色的夜车，车窗一格格亮着金色的光，蒸汽似的白雾贴着地面。Nico、Kira、Mika 拖着行李往车厢走，Margaux 走在最后，怀里抱着一个用布包起来的小画框。

**AI Prompt**:
```
Night platform of a big Paris railway station under an iron and glass canopy, a long deep blue sleeper train with rows of glowing gold windows and white mist hugging the rail bed, NICO_COAT, KIRA_BERLIN and MIKA_COAT pulling bags toward a carriage door, MARGAUX in her gold T-shirt and a long camel coat walking last and hugging a small cloth wrapped frame to her chest, ART_TAIL_PARIS
```

**对话 Dialogue**:
- Nico：“上车。天亮就到柏林。” / Board. We'll be in Berlin by morning.

#### 插画51-2（上下分屏 Vertical Split）
**文件名 Filename**: `ch3-51-p2.png`

**画面描述**:
上格：卧铺包厢，上铺 Mika 盘腿敲笔记本，下铺 Kira 靠着 Nico 的肩，Margaux 坐在对面看着他们，然后移开视线。下格：深夜的过道，Margaux 一个人靠着车窗，窗外灯火往后飞，她手里捏着 Élodie 的那张小照片。

**AI Prompt**:
```
Vertical split illustration. TOP HALF: a small sleeper compartment, MIKA_COAT cross legged on the top bunk typing on a laptop, KIRA_BERLIN on the lower bench leaning her head on NICO_COAT's shoulder, MARGAUX seated opposite looking at them and then looking away. BOTTOM HALF: the dim corridor at night, MARGAUX alone leaning against the train window with city lights streaking past, holding a small worn photograph of ELODIE in both hands, ART_TAIL_PARIS
```

**对话 Dialogue**:
- Margaux：“Élodie 在柏林一座旧防空洞里，现在是 Lark 的数据中心。她替他们鉴定画。” / Élodie is in an old Berlin bunker. Now it's Lark's data center. She authenticates paintings for them.
- Mika：“你的画骗得了人，骗不了数据。” / Your paintings fool people. They don't fool data.
- Margaux：“数据骗不过眼睛的那天，你就懂什么叫艺术了。” / The day data can't fool the eye, you'll understand art.

**关卡目标 Level Objective**: 上车 / Board the train

**Hook**: 地堡里还有谁？

---

### 第52集（关卡52）：Vivian

#### 插画52-1（单屏 Single Screen）
**文件名 Filename**: `ch3-52-p1.png`

**画面描述**:
柏林中央火车站清晨，巨大的玻璃穹顶，冷蓝的天光。四人拖着行李走下月台，站台尽头，VIVIAN_CLEAN 一个人站在一根钢柱旁，一身雪白的西装，红色高跟鞋，像一滴红点落在灰蓝色里。

**AI Prompt**:
```
Early morning in a vast Berlin station concourse under a huge glass roof with cold blue daylight, NICO_COAT, KIRA_BERLIN, MIKA_COAT and MARGAUX stepping off a platform with luggage, at the far end beside a steel pillar VIVIAN_CLEAN standing alone in a spotless white suit and bright red heels, a single sharp spot of white and red in the grey blue space, commuters blurred around her, ART_TAIL_BERLIN
```

**对话 Dialogue**:
- Nico：“……Vivian。” / ...Vivian.

#### 插画52-2（上下分屏 Vertical Split）
**文件名 Filename**: `ch3-52-p2.png`

**画面描述**:
上格：Vivian 和 Nico 对视，Margaux 低着头站在一旁，手里拿着那幅用布包着的小画框。下格：Vivian 的眼睛慢慢从 Margaux 移到 Kira，嘴角带出一个苦涩的、很淡的笑；Kira 微微眯眼。

**AI Prompt**:
```
Vertical split illustration. TOP HALF: VIVIAN_CLEAN and NICO_COAT facing each other across a short distance in the station, MARGAUX standing slightly aside with her eyes lowered. BOTTOM HALF: close up of VIVIAN_CLEAN's cold eyes moving from MARGAUX to KIRA_BERLIN with a faint bitter half smile, KIRA narrowing her eyes in return, ART_TAIL_BERLIN
```

**对话 Dialogue**:
- Vivian：“那幅画是我订的。给 Lark 看的遗像。让他以为我死了。” / I ordered that portrait. A memorial for Lark's eyes. So he'd think I was dead.
- Margaux：“我没说，因为她付了双倍。” / I didn't tell you because she paid double.
- Vivian：“他身边总有人。这回我不争。” / There's always someone beside him. I won't fight for it this time.
- Nico：“你的鞋在迈阿密，放在酒吧的架子上。” / Your shoe is in Miami. On the shelf at the bar.
- Vivian：“留着。我会回去拿。” / Keep it. I'll come for it.

**关卡目标 Level Objective**: 听她说完 / Hear her out

**Hook**: 这次她说的是真话吗？

---

### 第53集（关卡53）：五个人

#### 插画53-1（单屏 Single Screen）
**文件名 Filename**: `ch3-53-p1.png`

**画面描述**:
柏林一间旧工厂改的阁楼安全屋，高窗，砖墙，铁管。长桌上摊着一张地堡的手绘平面图，五个人围着：Vivian 站着，手指点在图上；Nico 和 Kira 并肩看；Margaux 坐在窗台上，晃着腿；Mika 站在桌子最远的一角，双手插在大衣口袋里。

**AI Prompt**:
```
Interior of a converted factory loft safe house in Berlin with tall industrial windows, brick walls and exposed pipes, a long table covered with a hand drawn floor plan of a bunker, VIVIAN_CLEAN standing and pointing at the plan with one finger, NICO_COAT and KIRA_BERLIN shoulder to shoulder studying it, MARGAUX sitting on the window sill swinging one boot, MIKA_COAT standing in the farthest corner with both hands in her coat pockets, cold blue daylight from the windows, ART_TAIL_BERLIN
```

**对话 Dialogue**:
- Vivian：“外墙有三层。只有我知道哪一层是纸糊的。” / The outer wall has three layers. Only I know which one is paper.

#### 插画53-2（上下分屏 Vertical Split）
**文件名 Filename**: `ch3-53-p2.png`

**画面描述**:
上格：Mika 和 Vivian 隔着桌子对视，没有人拿武器，Mika 的手指按在桌面上。下格：Mika 抱着笔记本包走向门口，Nico 的手抬到一半，没有叫住她。

**AI Prompt**:
```
Vertical split illustration. TOP HALF: MIKA_COAT and VIVIAN_CLEAN facing each other across the plan on the table, MIKA's fingertips pressed flat on the table, no weapons anywhere, tension in the cold light. BOTTOM HALF: MIKA_COAT walking toward the loft door with her laptop bag over one shoulder, NICO_COAT in the foreground with one hand raised halfway as if to stop her but not calling out, ART_TAIL_BERLIN
```

**对话 Dialogue**:
- Mika：“东京那座桥，我们找了你三天。你活着，却一声不吭。” / We searched that bridge in Tokyo for three days. You were alive and said nothing.
- Mika：“我出去透口气。” / I need some air.

**关卡目标 Level Objective**: 定计划 / Make the plan

**Hook**: Mika 会不会单干？

---

### 第54集（关卡54）：地堡

#### 插画54-1（上下分屏 Vertical Split）
**文件名 Filename**: `ch3-54-p1.png`

**画面描述**:
上格：夜里，灰色混凝土地堡的外墙，冷蓝泛光灯，铁丝网，墙头上写着 SPREE DATA（环境字，虚构）。远处的暗处，Vivian 和 Nico 站得很近，在低声说话，看不清表情。下格：前景一根柱子后面，Kira 看着他们，手里攥着一把剪线钳，指节发白。

**AI Prompt**:
```
Vertical split illustration. TOP HALF: a night time gray concrete bunker with cold blue floodlights, razor fencing and an invented sign reading SPREE DATA, in the dark foreground VIVIAN_CLEAN and NICO_COAT standing close together talking in low voices, their faces unreadable. BOTTOM HALF: KIRA_BERLIN half hidden behind a concrete pillar staring at them, her knuckles white around a pair of bolt cutters, ART_TAIL_BERLIN
```

**对话 Dialogue**:
- Kira：“你们慢慢聊。” / Take your time, you two.

#### 插画54-2（单屏 Single Screen）
**文件名 Filename**: `ch3-54-p2.png`

**画面描述**:
Kira 一个人跑过空旷的地面，冲向外墙，剪线钳已经咬住铁丝网；泛光灯正在转向她。远处，Nico 伸出手，嘴型在喊她，Vivian 在他身后一动不动，Margaux 抬手捂住额头。

**AI Prompt**:
```
Wide night shot of KIRA_BERLIN sprinting alone across an open concrete yard toward the bunker's outer wall, bolt cutters already biting through the wire fence, a floodlight swinging around to catch her, far behind her NICO_COAT reaching out one arm and shouting her name, VIVIAN_CLEAN standing motionless beside him and MARGAUX pressing a hand to her forehead, ART_TAIL_BERLIN
```

**对话 Dialogue**:
- Nico：“Kira，等等——” / Kira, wait—

**关卡目标 Level Objective**: 突破外墙 / Breach the outer wall

**Hook**: Kira 冲得太快了。

---

### 第55集（关卡55）：闸门（困难关：插画只进视频 ch3-v03，不单独展示）

#### 插画55-1（上下分屏 Vertical Split）
**文件名 Filename**: `ch3-55-p1.png`

**画面描述**:
上格：地堡里的通道，Kira 的脚踩上地上一块不起眼的压力板，一道厚重的钢制闸门从头顶砸下来，把她和机房隔成两边。下格：闸门另一边的机房：成排的服务器，水从头顶的管口哗哗涌进来，已经没过膝盖；Mika 把笔记本高举过头，另一只手用力拍着玻璃窗，MIKA_SOAKED。

**AI Prompt**:
```
Vertical split illustration. TOP HALF: a concrete bunker corridor, KIRA_BERLIN's boot landing on an unnoticed floor plate while a massive steel floodgate slams down from the ceiling splitting the corridor, sparks and dust. BOTTOM HALF: the sealed server hall on the far side, rows of server racks with water gushing from ceiling pipes already knee deep, MIKA_SOAKED holding her laptop high above her head with one hand and pounding on the glass panel of the gate with the other, ART_TAIL_BERLIN
```

**对话 Dialogue**（视频里用代码层字幕）:
- Kira：“Mika！！” / Mika!!

#### 插画55-2（上下分屏 Vertical Split）
**文件名 Filename**: `ch3-55-p2.png`

**画面描述**:
上格：Kira 咬着牙，用一根钢撬杠别进闸门底部的缝里，整个人往下压，手臂青筋毕现。下格：走廊另一头，Vivian 用肩膀抵着一扇防火门，门外是几个拿手电的守卫的剪影（没有人举枪），她的红色高跟鞋踩在积水里，白西装被溅湿。

**AI Prompt**:
```
Vertical split illustration. TOP HALF: KIRA_BERLIN with her teeth set driving a steel pry bar into the gap at the bottom of the floodgate and throwing her whole weight on it, the veins in her forearms showing. BOTTOM HALF: farther down the corridor VIVIAN_CLEAN pressing her shoulder against a fire door while the silhouettes of several guards with flashlights push from the other side, no weapons raised, her red heels standing in a spreading puddle and her white suit splashed, ART_TAIL_BERLIN
```

**对话 Dialogue**（视频里用代码层字幕）:
- Kira：“撑住！我马上到！” / Hold on! I'm coming!
- Vivian：“快一点。我挡不了太久。” / Make it quick. I can't hold this long.

**关卡目标 Level Objective**: 救出 Mika / Rescue Mika

**Hook**: 所有人都出来了吗？

---

## 视频 ch3-v03（第 55 关通关奖励）

**文件名**：`ch3-v03.mp4`
**素材**：本环全部插画页，共 10 页（第 51-54 集 8 页 + 第 55 集 2 页）。规格见 `ch1-storyboard-06-60.md` §0.2，约 24 秒。

| 顺序 | 插画页 | 分屏 | 运镜 |
|---|---|---|---|
| 1 | `ch3-51-p1` | 单屏 | 推 |
| 2 | `ch3-51-p2` | 上下 | 上 → 下摇 |
| 3 | `ch3-52-p1` | 单屏 | 拉回 |
| 4 | `ch3-52-p2` | 上下 | 上 → 下摇 |
| 5 | `ch3-53-p1` | 单屏 | 横移 |
| 6 | `ch3-53-p2` | 上下 | 上 → 下摇 |
| 7 | `ch3-54-p1` | 上下 | 上 → 下摇 |
| 8 | `ch3-54-p2` | 单屏 | 推 |
| 9 | `ch3-55-p1` | 上下 | 上 → 下摇，加字幕 |
| 10 | `ch3-55-p2` | 上下 | 上 → 下摇，加字幕 |

**结尾字卡**：`Too fast, too close.`

---

## 5. 第 12 环（56-60 关）：和解与表白

**本环任务**：大吵 → 学开车和解 → 换回妹妹 → 说出口 → 回家
**情绪曲线**：爆发 → 释怀 → 温柔 → 心动 → 不安

---

### 第56集（关卡56）：大吵

#### 插画56-1（单屏 Single Screen）
**文件名 Filename**: `ch3-56-p1.png`

**画面描述**:
安全屋，天快亮。MIKA_SOAKED 浑身滴水站在中间，积水在地板上漫开，她指着 Kira，Kira 也回吼，两人几乎额头抵着额头；Nico 站在两人之间，两手举起想拉开又不知该拉谁。背景里 Vivian 靠在门框上，Margaux 在窗边，手里捏着一张小小的学生证，没有看他们。

**AI Prompt**:
```
Interior of the Berlin loft safe house at first light, MIKA_SOAKED dripping water onto the floorboards pointing a finger at KIRA_BERLIN who shouts right back with their faces inches apart, NICO_COAT standing between them with both hands raised not knowing whom to hold back, in the background VIVIAN_CLEAN leaning in the doorway and MARGAUX at the window turned away holding a small student ID card in her fingers, cold blue dawn light, ART_TAIL_BERLIN
```

**对话 Dialogue**:
- Mika：“你的醋，差点淹死我。” / Your jealousy almost drowned me.
- Kira：“我也想救你！” / I was trying to save you!
- Mika：“先救救你自己的脾气！” / Start by saving yourself from your temper!

#### 插画56-2（上下分屏 Vertical Split）
**文件名 Filename**: `ch3-56-p2.png`

**画面描述**:
上格：Mika 的脸近景，湿发贴在脸颊上，眼镜起了雾，眼神锋利，嘴唇发抖。下格：Kira 的脸近景，牙关咬紧，眼睛红红的，一滴水（不是血）挂在睫毛上，别过脸去。

**AI Prompt**:
```
Vertical split illustration. TOP HALF: close up of MIKA_SOAKED's face with wet hair stuck to her cheek, fogged glasses and furious eyes, her lip trembling. BOTTOM HALF: close up of KIRA_BERLIN's face with her jaw clenched and glossy reddened eyes, a single drop of water on her lashes, turning her face away, ART_TAIL_BERLIN
```

**对话 Dialogue**:
- Nico：“……”（他一个字也说不出来。）/ ...(He can't find a single word.)

**关卡目标 Level Objective**: 冷静下来 / Cool down

**Hook**: 这个队还能走下去吗？

---

### 第57集（关卡57）：学开车

#### 插画57-1（单屏 Single Screen）
**文件名 Filename**: `ch3-57-p1.png`

**画面描述**:
清晨，柏林郊外一座空荡荡的停车场，天边泛着粉橙色，地上画着褪色的白线，一排橙色锥桶整整齐齐站在前方。一辆奶白色小两门掀背车停着，Kira 站在副驾驶这一侧，把一串车钥匙抛向空中，Mika 站在驾驶位门边，抬手去接，表情怀疑。

**AI Prompt**:
```
Dawn in a huge empty suburban parking lot outside Berlin, a pink and orange horizon, faded white lines on the asphalt, a neat row of orange traffic cones standing ahead, a small cream colored compact hatchback parked in the middle, KIRA_BERLIN standing beside it tossing a set of car keys into the air toward MIKA_COAT who stands by the driver's door raising one hand to catch them with a skeptical look, ART_TAIL_BERLIN
```

**对话 Dialogue**:
- Kira：“你不是说什么都能算出来吗？” / Didn't you say you can calculate anything?

#### 插画57-2（上下分屏 Vertical Split）
**文件名 Filename**: `ch3-57-p2.png`

**画面描述**:
上格：Mika 坐在驾驶位上，双手死死握着方向盘，眼睛睁得很大，眼镜歪了，小车一头冲进锥桶阵，橙色锥桶四散飞起。下格：两人都笑倒了：Mika 头往后仰，笑得眯起眼睛；Kira 弯着腰一手扶着车头，笑得直不起身。

**AI Prompt**:
```
Vertical split illustration. TOP HALF: MIKA_COAT behind the wheel gripping it with both hands, eyes wide and glasses crooked, the little cream hatchback ploughing into a row of orange traffic cones that fly in all directions. BOTTOM HALF: MIKA_COAT head thrown back laughing with her eyes squeezed shut and KIRA_BERLIN bent over with one hand on the car hood laughing so hard she can't stand straight, warm dawn rim light, ART_TAIL_BERLIN
```

**对话 Dialogue**:
- Mika：“这比黑进银行难。” / This is harder than hacking a bank.
- Kira：“那以后你的车，我来开。” / Then from now on, I'll drive for you.

**关卡目标 Level Objective**: 和解 / Make up

**Hook**: Margaux 的妹妹呢？

---

### 第58集（关卡58）：妹妹

#### 插画58-1（上下分屏 Vertical Split）
**文件名 Filename**: `ch3-58-p1.png`

**画面描述**:
上格：柏林高架铁路桥下的小咖啡馆，早晨。Margaux 和一个戴帽子、米色风衣的男人（信使，脸被帽檐遮住）隔着一张小桌，她把一幅用牛皮纸包好的画推过去，他递过来一本小小的护照。下格：路边停着一辆黑色轿车，车门开了，Élodie 走下来，抱着一只旧帆布包，看见姐姐，愣在原地。

**AI Prompt**:
```
Vertical split illustration. TOP HALF: a small cafe under an elevated Berlin railway arch in the morning, MARGAUX across a tiny table from a man in a beige trench coat and brimmed hat whose face is hidden by the hat brim, she pushes a brown paper wrapped painting toward him while he slides a small passport across to her. BOTTOM HALF: a black sedan at the curb with its door open, ELODIE stepping out clutching an old canvas bag, freezing on the pavement as she sees her sister, ART_TAIL_BERLIN
```

**对话 Dialogue**:
- Margaux：“这是我最好的作品。他会把它挂在墙上一百年，没人看得出。” / My finest work. He'll hang it on his wall for a hundred years and no one will ever know.

#### 插画58-2（上下分屏 Vertical Split）
**文件名 Filename**: `ch3-58-p2.png`

**画面描述**:
上格：姐妹相拥，Margaux 的蜂蜜色卷发和 Élodie 的深棕直发靠在一起，Élodie 的眼镜被撞得歪了。下格：Margaux 抬起头，隔着肩膀看向路对面的 Kira，神情第一次没有演，很柔和；Kira 愣了一下，站在 Nico 身边。

**AI Prompt**:
```
Vertical split illustration. TOP HALF: MARGAUX and ELODIE locked in a tight embrace on the pavement, MARGAUX's curls against ELODIE's straight dark hair, ELODIE's round glasses knocked crooked. BOTTOM HALF: MARGAUX lifting her head and looking over her shoulder across the street toward KIRA_BERLIN with an unguarded soft expression, KIRA standing beside NICO_COAT looking a little startled, morning light, ART_TAIL_BERLIN
```

**对话 Dialogue**:
- Margaux：“他看你的眼神，我画不出来。” / The way he looks at you? I could never paint that.

**关卡目标 Level Objective**: 换回护照 / Get the passport back

**Hook**: Lark 下一步去哪？

---

### 第59集（关卡59）：表白

#### 插画59-1（单屏 Single Screen）
**文件名 Filename**: `ch3-59-p1.png`

**画面描述**:
天亮前，柏林。一段保留下来的旧围墙，涂满了彩色壁画，路灯在冷空气里晕开。Nico 和 Kira 面对面站着，呼出的白气交在一起，隔着半步。远处是城市的天际线，天边刚透出一点橙。

**AI Prompt**:
```
Before dawn in Berlin, a surviving stretch of an old city wall covered in colorful murals with street lamps haloed in the cold air, NICO_COAT and KIRA_BERLIN standing face to face half a step apart, their white breath mingling, the city skyline behind them and the first thin line of orange on the horizon, upper part of frame filled by sky, ART_TAIL_BERLIN
```

**对话 Dialogue**:
- Nico：“我不是个会说这些话的人。” / I'm not good at saying these things.

#### 插画59-2（上下分屏 Vertical Split）
**文件名 Filename**: `ch3-59-p2.png`

**画面描述**:
上格：Nico 的侧脸近景，严肃又温柔，天边的橙色光描在他的下颌上。下格：Kira 闭着眼，踮脚吻在 Nico 的脸颊上，Nico 愣住；画面右上角很远的长椅上，Mika 一个人坐着，手机的光照亮她的脸，她低头看着屏幕，神情变了。

**AI Prompt**:
```
Vertical split illustration. TOP HALF: close up of NICO_COAT's profile, serious and tender, orange dawn light tracing his jaw. BOTTOM HALF: KIRA_BERLIN with her eyes closed rising on tiptoe to kiss NICO on the cheek, NICO frozen in surprise, and far away on a bench in the upper right of the frame MIKA_COAT sitting alone with a phone lighting her face, looking down at the screen with her expression changing, ART_TAIL_BERLIN
```

**对话 Dialogue**:
- Nico：“如果打完这一仗我还站着，你是我第一个想告诉的人。” / If I'm still standing after this fight, you're the first person I want to tell.
- Kira：“等打完这一仗再说。” / Tell me when it's over.

**关卡目标 Level Objective**: 说出口 / Say it

**Hook**: Lark 的回信到了。

---

### 第60集（关卡60）：回家（困难关：插画只进视频 ch3-v04，不单独展示）

#### 插画60-1（上下分屏 Vertical Split）
**文件名 Filename**: `ch3-60-p1.png`

**画面描述**:
上格：长椅上，Mika 的笔记本屏幕里是一段电话录音的声波，她抬起脸，脸色发白。下格：Nico 和 Kira 蹲在她面前，三个人围着屏幕，Kira 一手捂着嘴。

**AI Prompt**:
```
Vertical split illustration. TOP HALF: MIKA_COAT on a park bench at dawn with a laptop on her knees, the screen showing an audio waveform of a recorded phone call, her face lifted and gone pale. BOTTOM HALF: NICO_COAT and KIRA_BERLIN crouching in front of her, all three heads gathered around the glowing screen, KIRA covering her mouth with one hand, ART_TAIL_BERLIN
```

**对话 Dialogue**（视频里用代码层字幕）:
- Mika：“他订了回迈阿密的机票。他要清理所有知道真相的人。” / He's booked a flight home to Miami. He's going to clean up everyone who knows the truth.

#### 插画60-2（上下分屏 Vertical Split）
**文件名 Filename**: `ch3-60-p2.png`

**画面描述**:
上格：机场路边，清晨。Margaux 和 Élodie 站在一辆出租车旁，朝镜头挥手；Margaux 指尖沾着一点颜料，对着镜头飞了一个吻。下格：飞机客舱，从后往前看：前面三排靠窗，Nico、Kira、Mika 并肩坐着；最后一排，VIVIAN_CLEAN 一个人靠着舷窗，白西装在昏暗的舱灯下发亮，没有表情。

**AI Prompt**:
```
Vertical split illustration. TOP HALF: an airport curbside at dawn, MARGAUX and ELODIE standing beside a taxi waving toward camera, MARGAUX blowing a kiss from her paint stained fingertips, her long camel coat open over her gold T-shirt. BOTTOM HALF: the interior of a dim airplane cabin seen from the back, NICO_COAT, KIRA_BERLIN and MIKA_COAT sitting together by the windows several rows ahead, and in the very last row VIVIAN_CLEAN alone against the window in her white suit, glowing under the cabin light, expressionless, ART_TAIL_BERLIN
```

**对话 Dialogue**（视频里用代码层字幕）:
- Margaux：“Au revoir。别想我，想我的画。” / Au revoir. Don't miss me. Miss my paintings.

**关卡目标 Level Objective**: 起飞 / Take off

**Hook**: 第三章结束。Lark 回到迈阿密，第四章的清场开始了。

---

## 视频 ch3-v04（第 60 关通关奖励）

**文件名**：`ch3-v04.mp4`
**素材**：本环全部插画页，共 10 页（第 56-59 集 8 页 + 第 60 集 2 页）。规格见 `ch1-storyboard-06-60.md` §0.2，约 24 秒。

| 顺序 | 插画页 | 分屏 | 运镜 |
|---|---|---|---|
| 1 | `ch3-56-p1` | 单屏 | 推 |
| 2 | `ch3-56-p2` | 上下 | 上 → 下摇 |
| 3 | `ch3-57-p1` | 单屏 | 拉回 |
| 4 | `ch3-57-p2` | 上下 | 上 → 下摇 |
| 5 | `ch3-58-p1` | 上下 | 上 → 下摇 |
| 6 | `ch3-58-p2` | 上下 | 上 → 下摇 |
| 7 | `ch3-59-p1` | 单屏 | 横移 |
| 8 | `ch3-59-p2` | 上下 | 上 → 下摇 |
| 9 | `ch3-60-p1` | 上下 | 上 → 下摇，加字幕 |
| 10 | `ch3-60-p2` | 上下 | 上 → 下摇，加字幕 |

**结尾字卡**：`Chapter 3 complete.` → `Lark is coming home.`

---

## 附录 A：第 3 章 40 页插画清单

| 文件名 | 集 | 分屏 | 内容一句话 | 展示 |
|---|---|---|---|---|
| `ch3-41-p1.png` | 41 | 单屏 | 傍晚空岛，大门敞开，喷头还在转 | 解锁 |
| `ch3-41-p2.png` | 41 | 上下 | 空保险柜和热咖啡 / Vauban 画室的图录 | 解锁 |
| `ch3-42-p1.png` | 42 | 单屏 | 蒙马特石阶街尽头的工作室 | 解锁 |
| `ch3-42-p2.png` | 42 | 上下 | 指尖抹最后一笔的 Margaux / 回头 | 解锁 |
| `ch3-43-p1.png` | 43 | 单屏 | 圆桌上的图录，五个人各占一角 | 解锁 |
| `ch3-43-p2.png` | 43 | 上下 | 妹妹的旧照片 / Margaux 认真的眼睛 | 解锁 |
| `ch3-44-p1.png` | 44 | 单屏 | 画室前厅，Margaux 挽着 Nico | 解锁 |
| `ch3-44-p2.png` | 44 | 上下 | 车里接管成交系统 / Kira 沉默盯着屏幕 | 解锁 |
| `ch3-45-p1.png` | 45 | 上下 | 库房里摸到画框夹层 / 追踪器闪红灯 | 只进视频 |
| `ch3-45-p2.png` | 45 | 单屏 | 雨夜石板路上的小车狂奔 | 只进视频 |
| `ch3-46-p1.png` | 46 | 单屏 | 巴黎屋顶，Kira 质问 Margaux | 解锁 |
| `ch3-46-p2.png` | 46 | 上下 | 镊子夹着追踪器 / "我只偷画，不偷人" | 解锁 |
| `ch3-47-p1.png` | 47 | 上下 | 指尖画假画 / 芯片塞进夹层 | 解锁 |
| `ch3-47-p2.png` | 47 | 单屏 | 两幅一模一样的河景 | 解锁 |
| `ch3-48-p1.png` | 48 | 上下 | 装卸口扮搬运工 / 货梯往下 | 解锁 |
| `ch3-48-p2.png` | 48 | 上下 | 金库走廊里吵 / 警报下握住手 | 解锁 |
| `ch3-49-p1.png` | 49 | 单屏 | 软包画架和一架子账本 | 解锁 |
| `ch3-49-p2.png` | 49 | 上下 | 最后一页的熊形印章 / 偷拍账本 | 解锁 |
| `ch3-50-p1.png` | 50 | 单屏 | 警报里 Vivian 的新画像 | 只进视频 |
| `ch3-50-p2.png` | 50 | 上下 | 拇指抹过湿颜料 / Margaux 脸白了 | 只进视频 |
| `ch3-51-p1.png` | 51 | 单屏 | 夜车月台 | 解锁 |
| `ch3-51-p2.png` | 51 | 上下 | 包厢里四人 / 过道里看照片的 Margaux | 解锁 |
| `ch3-52-p1.png` | 52 | 单屏 | 柏林车站里一身白的 Vivian | 解锁 |
| `ch3-52-p2.png` | 52 | 上下 | 对视 / 苦笑着看向 Kira | 解锁 |
| `ch3-53-p1.png` | 53 | 单屏 | 阁楼里五个人围着地堡平面图 | 解锁 |
| `ch3-53-p2.png` | 53 | 上下 | Mika 对 Vivian / Mika 走向门口 | 解锁 |
| `ch3-54-p1.png` | 54 | 上下 | 地堡外墙，Vivian 和 Nico 低声说话 / Kira 攥着剪线钳 | 解锁 |
| `ch3-54-p2.png` | 54 | 单屏 | Kira 独自冲向外墙 | 解锁 |
| `ch3-55-p1.png` | 55 | 上下 | 闸门砸下 / 灌水的机房里的 Mika | 只进视频 |
| `ch3-55-p2.png` | 55 | 上下 | Kira 撬闸门 / Vivian 顶住防火门 | 只进视频 |
| `ch3-56-p1.png` | 56 | 单屏 | 安全屋里的大吵 | 解锁 |
| `ch3-56-p2.png` | 56 | 上下 | Mika 的怒脸 / Kira 红着眼别过脸 | 解锁 |
| `ch3-57-p1.png` | 57 | 单屏 | 空停车场上抛钥匙 | 解锁 |
| `ch3-57-p2.png` | 57 | 上下 | 撞飞锥桶 / 两人笑倒 | 解锁 |
| `ch3-58-p1.png` | 58 | 上下 | 铁路桥下换假画 / Élodie 下车 | 解锁 |
| `ch3-58-p2.png` | 58 | 上下 | 姐妹相拥 / Margaux 看向 Kira | 解锁 |
| `ch3-59-p1.png` | 59 | 单屏 | 壁画旧墙前面对面 | 解锁 |
| `ch3-59-p2.png` | 59 | 上下 | Nico 的侧脸 / 吻在脸颊 + 远处 Mika 看手机 | 解锁 |
| `ch3-60-p1.png` | 60 | 上下 | 声波图 / 三人围着屏幕 | 只进视频 |
| `ch3-60-p2.png` | 60 | 上下 | 路边挥手的 Margaux / 机舱最后一排的 Vivian | 只进视频 |

**分屏统计**：单屏 16 页、上下分屏 24 页、斜分屏 0 页，共 40 页。

## 附录 B：第 3 章关卡目标对照

| 关 | 集 | 关卡目标 |
|---|---|---|
| 41 | 空岛 | 搜遍别墅 |
| 42 | 蒙马特 | 找到工作室 |
| 43 | 假画师 | 谈条件 |
| 44 | 售画之夜 | 混进画室 |
| 45 | 第一笔（视频） | 带着画逃走 |
| 46 | 屋顶 | 查追踪器 |
| 47 | 画中画 | 做出"钥匙" |
| 48 | 地下金库 | 打开金库 |
| 49 | 账本 | 拿走账本 |
| 50 | 新画像（视频） | 甩掉追兵 |
| 51 | 夜车 | 上车 |
| 52 | Vivian | 听她说完 |
| 53 | 五个人 | 定计划 |
| 54 | 地堡 | 突破外墙 |
| 55 | 闸门（视频） | 救出 Mika |
| 56 | 大吵 | 冷静下来 |
| 57 | 学开车 | 和解 |
| 58 | 妹妹 | 换回护照 |
| 59 | 表白 | 说出口 |
| 60 | 回家（视频） | 起飞 |

## 附录 C：出图顺序建议（省钱）

1. 先出每环的第 1 集两页（41、46、51、56），确认 Margaux、Élodie 和新服装变体都像设定图，再批量出。
2. Margaux 的脸最容易偏：每条有她的 prompt 都附 `assets-src/ch3/margaux_sheet_v6.png`。
3. 第 55、56 集 Mika 浑身湿透，是本章最容易画出过度裸露的两页：prompt 里一律写"coat and top dripping wet"，出图后逐张检查。
4. 视频用的 4 环各 10 页，按本文顺序合成，工具同第 1、2 章（`tools/story-video.sh`）。
