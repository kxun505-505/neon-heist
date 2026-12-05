/*
 * 章节：每 20 关一章，每章一个背景、一个陪玩角色。
 * 奖励按 5 关一组循环：前 4 关每关解锁 1 张照片，第 5 关是困难关，解锁 1 段视频。
 * 所以每章 16 张照片 + 4 段视频。背景：通关上一章全部 20 关后，才解锁下一章（和它的背景）。
 * 素材路径为 null 表示还没做，界面会显示 Coming soon。正式图到了，把占位换成 tools/assets.sh 生成的文件。
 */
(function (root) {
  'use strict';
  const PER_CHAPTER = 20, SET = 5; // 5 关一组：4 张照片 + 1 段视频

  // 第 2 章起的陪玩角色都还是占位：同一个轮廓（用第 1 章的，关卡按它避让生成）+ ch2 的占位立绘。
  // 正式设定和立绘做好一章，就把那一章的 girl 换成真数据，其他章继续共用这个。
  const PLACEHOLDER_GIRL = {
        name: 'Coming soon',
        side: 'right',
        mask: [[0.296, 0.581], [0.248, 0.69], [0.184, 0.707], [0.16, 0.721], [0.112, 0.804], [0.091, 0.898], [0.109, 0.952], [0.125, 0.951], [0.126, 0.893], [0.112, 0.811]],
        expr: ['idle', 'happy', 'surprised', 'wink', 'pout', 'thinking', 'blink'].reduce((o, e) => { o[e] = 'assets/ch2/girl/' + e + '.svg'; return o; }, {}),
        lines: {
          greet: {
            en: ['Welcome to the city. Lights are on, let\'s play.'], ja: ['街へようこそ。ネオンが点いたわ、始めよう。'], ko: ['도시에 온 걸 환영해. 불 켜졌어, 시작하자.'],
            pt: ['Bem-vindo à cidade. As luzes acenderam, vamos jogar.'], zh: ['欢迎来到霓虹城，灯亮了，开始吧。'], ru: ['Добро пожаловать в город. Огни горят, играем.'],
          },
          stuck: {
            en: ['Take a breath. Which one is really free?'], ja: ['深呼吸。本当に動けるのはどれ？'], ko: ['숨 한번 쉬고. 진짜 풀린 건 뭘까?'],
            pt: ['Respira. Qual está livre de verdade?'], zh: ['深呼吸，哪个才是真正能动的？'], ru: ['Выдохни. Какое кольцо по-настоящему свободно?'],
          },
          combo: { en: ['Smooth!'], ja: ['なめらか！'], ko: ['깔끔해!'], pt: ['Suave!'], zh: ['漂亮！'], ru: ['Чисто!'] },
          clear: { en: ['City lights, cleared.'], ja: ['街の灯り、クリア。'], ko: ['도시 불빛, 클리어.'], pt: ['Luzes da cidade, limpas.'], zh: ['霓虹，搞定。'], ru: ['Огни города — пройдено.'] },
          video: { en: ['New video unlocked.'], ja: ['新しい動画が解放されたよ。'], ko: ['새 영상이 열렸어.'], pt: ['Novo vídeo liberado.'], zh: ['解锁了一段新视频。'], ru: ['Новое видео открыто.'] },
          hint: { en: ['Here, watch.'], ja: ['ほら、見てて。'], ko: ['자, 봐봐.'], pt: ['Olha aqui.'], zh: ['看这里。'], ru: ['Смотри.'] },
        },
      };

  // 第 3 章陪玩 Margaux Delorme（设定见 docs/ch3-character.md）。12-03 用户定：趴在屏幕底部、托腮、脸略转向屏幕的姿势，9 张表情。
  // 母版 assets-src/ch3/girl-v2/final_lean/，只改脸（tools/face-patch-lean.js），身体和 idle 完全一样。台词是草案，用户没确认前可改。
  const MARGAUX_GIRL = {
    name: 'Margaux Delorme',
    side: 'right',
    mask: [[0.425, 0.701], [0.268, 0.8], [0.207, 0.863], [0.168, 0.906], [0.14, 0.915], [0.123, 0.941], [0.109, 0.946], [0.123, 0.946], [0.152, 0.907], [0.02, 0.886]], // tools/assets.sh ch3 算出
    expr: ['idle', 'blink', 'happy', 'surprised', 'wink', 'pout', 'thinking', 'smirk', 'excited'].reduce((o, e) => { o[e] = 'assets/ch3/girl/' + e + '.webp'; return o; }, {}),
    lines: {
      "reelOpen": {
        "en": [
          "Gallery is open. Choose a piece.",
          "Which scene shall we hang again?"
        ],
        "ja": [
          "ギャラリーは開いてる。一枚選んで。",
          "どの場面をもう一度飾る？"
        ],
        "ko": [
          "갤러리 열었어. 한 점 골라.",
          "어떤 장면을 다시 걸어 볼까?"
        ],
        "pt": [
          "A galeria está aberta. Escolhe uma peça.",
          "Qual cena vamos pendurar de novo?"
        ],
        "zh": [
          "画廊开门了，挑一幅。",
          "想把哪一幕再挂一次？"
        ],
        "ru": [
          "Галерея открыта. Выбери работу.",
          "Какую сцену повесим снова?"
        ]
      },
      "reelEmpty": {
        "en": [
          "The walls are bare. Clear a level first."
        ],
        "ja": [
          "壁はまだ空っぽ。まず1レベルクリアして。"
        ],
        "ko": [
          "벽이 비었어. 먼저 한 판 깨."
        ],
        "pt": [
          "As paredes estão vazias. Passa um nível primeiro."
        ],
        "zh": [
          "墙上还是空的。先过一关。"
        ],
        "ru": [
          "Стены пока пусты. Сначала пройди уровень."
        ]
      },
      "reelSoon": {
        "en": [
          "Still drying. Give the paint a little time."
        ],
        "ja": [
          "まだ乾いてない。絵の具にもう少し時間をあげて。"
        ],
        "ko": [
          "아직 덜 말랐어. 물감에 시간을 좀 줘."
        ],
        "pt": [
          "Ainda está secando. Dá um tempo pra tinta."
        ],
        "zh": [
          "颜料还没干，再给我点时间。"
        ],
        "ru": [
          "Ещё сохнет. Дай краске немного времени."
        ]
      },
      "reelTip": {
        "en": [
          "Want an encore? Tap me."
        ],
        "ja": [
          "もう一度見たい？ 私をタップ。"
        ],
        "ko": [
          "앙코르 원해? 나를 탭해."
        ],
        "pt": [
          "Quer bis? Me toca."
        ],
        "zh": [
          "想再看一遍？点我。"
        ],
        "ru": [
          "Хочешь бис? Нажми на меня."
        ]
      },
      "greet": {
        "en": [
          "Bonjour, mon chéri. Shall we steal something beautiful?",
          "Golden light, quiet roofs. A perfect night for a small crime."
        ],
        "ja": [
          "ボンジュール、ダーリン。何か綺麗なものを盗みに行く？",
          "金色の光、静かな屋根。ちょっとした罪にぴったりの夜ね。"
        ],
        "ko": [
          "봉쥬르, 자기야. 예쁜 걸 하나 훔쳐 볼까?",
          "황금빛 노을, 조용한 지붕. 작은 범죄에 딱 좋은 밤이야."
        ],
        "pt": [
          "Bonjour, mon chéri. Vamos roubar algo bonito?",
          "Luz dourada, telhados quietos. Noite perfeita pra um pequeno crime."
        ],
        "zh": [
          "你好呀，亲爱的。去偷点漂亮的东西吧？",
          "金色的光，安静的屋顶。最适合干点小坏事的夜晚。"
        ],
        "ru": [
          "Bonjour, mon chéri. Украдём что-нибудь красивое?",
          "Золотой свет, тихие крыши. Идеальная ночь для маленького преступления."
        ]
      },
      "stuck": {
        "en": [
          "Every masterpiece has a wrong stroke. Try again.",
          "You are staring at it. The free ring is shy.",
          "Step back. Paintings look better from a distance.",
          "Darling, that one is a forgery. Pick another."
        ],
        "ja": [
          "どんな名画にも、間違えた一筆はあるの。もう一度。",
          "そんなに見つめても。自由な輪は恥ずかしがり屋よ。",
          "一歩下がって。絵は離れて見たほうが綺麗。",
          "ダーリン、それは偽物。別のを選んで。"
        ],
        "ko": [
          "모든 명화에는 잘못 그은 한 획이 있어. 다시 해 봐.",
          "그렇게 쳐다보기만 해? 풀리는 링은 수줍음이 많아.",
          "한 걸음 물러서 봐. 그림은 멀리서 봐야 예뻐.",
          "자기야, 그건 위작이야. 다른 걸 골라."
        ],
        "pt": [
          "Toda obra-prima tem um traço errado. Tenta de novo.",
          "Você está encarando. O anel livre é tímido.",
          "Dá um passo atrás. Quadros ficam melhores de longe.",
          "Querido, esse é falsificado. Escolhe outro."
        ],
        "zh": [
          "每幅名画都有一笔画错，再来。",
          "别盯着它了，能动的那个很害羞。",
          "退一步，画要站远了看才好看。",
          "亲爱的，那个是赝品，换一个。"
        ],
        "ru": [
          "В каждом шедевре есть неверный мазок. Попробуй ещё.",
          "Ты на него уставился. Свободное кольцо стеснительное.",
          "Отойди на шаг. Картины лучше смотрятся издали.",
          "Дорогой, это подделка. Выбери другое."
        ]
      },
      "combo": {
        "en": [
          "Oh là là. You have good hands.",
          "Two at once. Très élégant.",
          "Bravo. That was a brushstroke."
        ],
        "ja": [
          "あら、いい手ね。",
          "一度に二つ。とてもエレガント。",
          "ブラボー。今のは筆さばきね。"
        ],
        "ko": [
          "어머, 손이 좋네.",
          "한 번에 두 개. 아주 우아해.",
          "브라보. 방금 건 붓질이었어."
        ],
        "pt": [
          "Oh là là. Você tem boas mãos.",
          "Dois de uma vez. Très élégant.",
          "Bravo. Isso foi uma pincelada."
        ],
        "zh": [
          "哇哦，你的手真巧。",
          "一次两个，真优雅。",
          "漂亮，刚才那下像一笔画。"
        ],
        "ru": [
          "Oh là là. У тебя хорошие руки.",
          "Сразу два. Très élégant.",
          "Браво. Это был мазок кисти."
        ]
      },
      "comboBig": {
        "en": [
          "A whole gallery falls down. Magnifique!",
          "You are painting with fire, darling.",
          "Encore! Do that again, I will frame it."
        ],
        "ja": [
          "ギャラリーが丸ごと崩れた。マニフィーク！",
          "ダーリン、火で絵を描いてるみたい。",
          "アンコール！ もう一度、額に入れるから。"
        ],
        "ko": [
          "갤러리가 통째로 무너졌어. 마니피크!",
          "자기야, 불로 그림을 그리네.",
          "앙코르! 한 번 더 해 줘, 액자에 넣을게."
        ],
        "pt": [
          "A galeria inteira desabou. Magnifique!",
          "Você está pintando com fogo, querido.",
          "Bis! Faz de novo, eu emolduro."
        ],
        "zh": [
          "整座画廊都塌了。太棒了！",
          "亲爱的，你是在用火作画。",
          "再来一次！我要把它裱起来。"
        ],
        "ru": [
          "Вся галерея рухнула. Magnifique!",
          "Ты рисуешь огнём, дорогой.",
          "Бис! Повтори, я вставлю это в раму."
        ]
      },
      "hint": {
        "en": [
          "Look closer. The forgery is always in the details.",
          "Here. One small trick, just for you.",
          "I am not cheating. I am curating."
        ],
        "ja": [
          "よく見て。贋作は必ず細部にある。",
          "ほら。あなただけに、小さなコツ。",
          "ズルじゃないの。キュレーションよ。"
        ],
        "ko": [
          "더 자세히 봐. 위작은 늘 디테일에 있어.",
          "자, 너한테만 알려 주는 작은 요령.",
          "반칙 아니야. 큐레이션이야."
        ],
        "pt": [
          "Olha mais de perto. A falsificação está sempre nos detalhes.",
          "Toma. Um truquezinho só pra você.",
          "Não estou trapaceando. Estou fazendo curadoria."
        ],
        "zh": [
          "再看仔细点，破绽都在细节里。",
          "给，只教你一个小窍门。",
          "我不是作弊，我是在策展。"
        ],
        "ru": [
          "Присмотрись. Подделка всегда в деталях.",
          "Держи. Маленький секрет только для тебя.",
          "Я не жульничаю. Я курирую."
        ]
      },
      "story": {
        "en": [
          "I painted this part myself. Want to see?",
          "A new scene is framed. Come look.",
          "Do not skip this one. It took me a whole night."
        ],
        "ja": [
          "この場面は私が自分で描いたの。見る？",
          "新しい場面を額に入れたわ。見に来て。",
          "これは飛ばさないで。一晩かけたんだから。"
        ],
        "ko": [
          "이 장면은 내가 직접 그렸어. 볼래?",
          "새 장면을 액자에 넣었어. 보러 와.",
          "이건 넘기지 마. 밤새 걸렸어."
        ],
        "pt": [
          "Pintei esta parte eu mesma. Quer ver?",
          "Uma cena nova foi emoldurada. Vem olhar.",
          "Não pula essa. Levei a noite toda."
        ],
        "zh": [
          "这一段是我亲手画的，要看吗？",
          "新的一幕裱好了，来看看。",
          "这段别跳过，我画了一整晚。"
        ],
        "ru": [
          "Эту часть я нарисовала сама. Хочешь посмотреть?",
          "Новая сцена в раме. Иди смотри.",
          "Не пропускай. Я работала над ней всю ночь."
        ]
      },
      "video": {
        "en": [
          "The whole gallery, just for you.",
          "Hard level cleared. Tonight, the private screening."
        ],
        "ja": [
          "ギャラリーまるごと、あなただけに。",
          "難関クリア。今夜は特別上映会よ。"
        ],
        "ko": [
          "갤러리 전체를 너한테만 보여 줄게.",
          "어려운 판 클리어. 오늘 밤은 비공개 상영회야."
        ],
        "pt": [
          "A galeria inteira, só pra você.",
          "Nível difícil concluído. Hoje, sessão privada."
        ],
        "zh": [
          "整个画廊，只给你一个人看。",
          "困难关过了。今晚是私人放映。"
        ],
        "ru": [
          "Вся галерея только для тебя.",
          "Сложный уровень пройден. Сегодня закрытый показ."
        ]
      },
      "clean": {
        "en": [
          "No mistakes, no hints. Almost suspicious.",
          "A flawless line. I may cry. Almost.",
          "Perfect. Who taught you to move like that?"
        ],
        "ja": [
          "ミスなし、ヒントなし。ちょっと怪しいくらい。",
          "完璧な線。泣きそう。ほとんどね。",
          "完璧。誰にそんな動きを教わったの？"
        ],
        "ko": [
          "실수도 힌트도 없네. 좀 수상할 정도야.",
          "흠 없는 선이야. 울 뻔했어. 거의.",
          "완벽해. 누가 그렇게 움직이는 법을 가르쳤어?"
        ],
        "pt": [
          "Sem erros, sem dicas. Quase suspeito.",
          "Uma linha perfeita. Quase chorei.",
          "Perfeito. Quem te ensinou a se mover assim?"
        ],
        "zh": [
          "没失误，没提示，简直可疑。",
          "一条完美的线，我差点哭了。",
          "完美。谁教你这样动手的？"
        ],
        "ru": [
          "Ни ошибок, ни подсказок. Почти подозрительно.",
          "Безупречная линия. Я почти заплакала.",
          "Идеально. Кто научил тебя так двигаться?"
        ]
      },
      "clear": {
        "en": [
          "Bravo. Signed, sealed, stolen.",
          "Another one for the collection.",
          "Done. Elegant, if I say so myself.",
          "Next canvas, darling."
        ],
        "ja": [
          "ブラボー。署名よし、封印よし、頂いたわ。",
          "コレクションがまたひとつ増えた。",
          "完了。自分で言うのもなんだけど、エレガント。",
          "次のキャンバスへ、ダーリン。"
        ],
        "ko": [
          "브라보. 서명, 봉인, 훔치기 완료.",
          "컬렉션이 또 하나 늘었어.",
          "끝. 내가 말하기 좀 그렇지만 우아했어.",
          "다음 캔버스로, 자기야."
        ],
        "pt": [
          "Bravo. Assinado, lacrado, roubado.",
          "Mais uma pra coleção.",
          "Pronto. Elegante, se me permite dizer.",
          "Próxima tela, querido."
        ],
        "zh": [
          "漂亮。签名、封存、到手。",
          "收藏又多了一件。",
          "搞定。我自己说，挺优雅的。",
          "下一块画布，亲爱的。"
        ],
        "ru": [
          "Браво. Подписано, запечатано, украдено.",
          "Ещё одна в коллекцию.",
          "Готово. Элегантно, если позволите.",
          "Следующий холст, дорогой."
        ]
      }
    },
  };

  root.RRChapters = {
    PER_CHAPTER, SET,
    // 第 n 关（从 0 数）的奖励：{ kind: 'photo' | 'video', i: 在本章里的序号 }
    // 剧情标题：先找本章 titles[n][lang]，没有就用英文
    titleOf(n, lang) {
      const ch = this.list[Math.floor(n / PER_CHAPTER)], t = ch && ch.titles && ch.titles[n];
      return t ? t[lang] || t.en : '';
    },
    rewardAt(n) {
      // 有剧情的关卡，奖励是剧情（插画或视频）
      const ch = this.list[Math.floor(n / PER_CHAPTER)];
      if (ch && ch.story && ch.story[n]) return { kind: 'story', i: n };
      const c = n % PER_CHAPTER, set = Math.floor(c / SET), pos = c % SET;
      return pos < SET - 1 ? { kind: 'photo', i: set * (SET - 1) + pos } : { kind: 'video', i: set };
    },
    isHard: (n) => n % SET === SET - 1,
    list: [
      {
        id: 'ch1',
        name: 'SUNSET COAST',
        bg: 0, // 日落海岸
        girl: {
          name: 'Kira Sol',
          side: 'right',
          // 立绘轮廓：10 条等高横带，每条 [左, 右]（占立绘宽度的比例，7 个表情取并集）。棋盘会避开这块地方。
          // 由 tools/assets.sh ch1 算出；换立绘后重新跑一遍，把输出贴到这里。
          mask: [[0.296, 0.598], [0.248, 0.69], [0.184, 0.711], [0.16, 0.779], [0.112, 0.868], [0.091, 0.933], [0.109, 0.952], [0.125, 0.951], [0.126, 0.893], [0.112, 0.811]], // 11-28 加了 smirk、excited 后重算
          expr: {
            idle: 'assets/ch1/girl/idle.webp',
            happy: 'assets/ch1/girl/happy.webp',
            surprised: 'assets/ch1/girl/surprised.webp',
            wink: 'assets/ch1/girl/wink.webp',
            pout: 'assets/ch1/girl/pout.webp',
            thinking: 'assets/ch1/girl/thinking.webp',
            smirk: 'assets/ch1/girl/smirk.webp', // 2 连消（11-28 新加）
            excited: 'assets/ch1/girl/excited.webp', // 4 连消以上（11-28 新加）
            blink: 'assets/ch1/girl/blink.webp', // 可选：没有就不眨眼
          },
          // 台词：英文为原文，其余为翻译。分组对应触发情境。
          lines: {
            reelOpen: {
              en: ['Which part do you want to relive?', 'We went through all of this together.'],
              ja: ['どの場面をもう一度見る？', '全部、私たちが一緒に経験したことよ。'],
              ko: ['어느 장면을 다시 볼래?', '이거 전부 우리가 같이 겪은 거야.'],
              pt: ['Qual parte você quer reviver?', 'A gente passou por tudo isso junto.'],
              zh: ['想重温哪一段？', '这些都是我们一起经历的。'],
              ru: ['Какой момент хочешь пережить снова?', 'Мы прошли через всё это вместе.'],
            },
            reelEmpty: {
              en: ['Clear a few levels. Our story\'s just getting started.'],
              ja: ['何レベルかクリアして。私たちの物語はこれからよ。'],
              ko: ['몇 판만 깨 봐. 우리 이야기는 이제 시작이야.'],
              pt: ['Passa uns níveis. Nossa história está só começando.'],
              zh: ['先过几关，我们的故事才刚开始。'],
              ru: ['Пройди пару уровней. Наша история только начинается.'],
            },
            reelSoon: {
              en: ['The next part\'s still being written.'],
              ja: ['続きはまだ書いてる途中。'],
              ko: ['다음 이야기는 아직 쓰는 중이야.'],
              pt: ['A próxima parte ainda está sendo escrita.'],
              zh: ['后面的故事还在写。'],
              ru: ['Продолжение ещё пишется.'],
            },
            reelTip: {
              en: ['Want to see the story again? Just tap me.'],
              ja: ['ストーリーをもう一度見たい？ 私をタップして。'],
              ko: ['스토리 다시 보고 싶어? 나를 탭해.'],
              pt: ['Quer ver a história de novo? É só me tocar.'],
              zh: ['想重看剧情？点我就行。'],
              ru: ['Хочешь пересмотреть сюжет? Просто нажми на меня.'],
            },
            greet: {
              en: ["Hey, new face. I'm Kira. Let's see what you've got.", "Sunset's in twenty minutes. Think you can keep up?"],
              ja: ['はじめまして、キラよ。お手並み拝見ね。', '日没まであと20分。ついてこられる？'],
              ko: ['안녕, 처음 보는 얼굴이네. 난 키라야. 실력 좀 볼까?', '해 지기까지 20분. 따라올 수 있겠어?'],
              pt: ['Oi, cara nova. Eu sou a Kira. Mostra do que você é capaz.', 'O pôr do sol é em vinte minutos. Acha que me acompanha?'],
              zh: ['嗨，生面孔。我是 Kira，让我看看你的本事。', '还有二十分钟日落，你跟得上吗？'],
              ru: ['Привет, новенький. Я Кира. Покажи, на что способен.', 'До заката двадцать минут. Успеешь за мной?'],
            },
            stuck: {
              en: ["Taking your sweet time, huh? I'm getting a tan over here.", "Staring at it won't make it fall apart, hotshot.", "Try the one that isn't holding anybody. Trust me.", 'Cute frown. Now turn something.', "Need a hand? I'm right here. Just saying.", 'Even my old convertible starts faster than this.'],
              ja: ['ずいぶんのんびりね。こっちは日焼けしちゃう。', 'にらんでも勝手にはほどけないわよ、エースさん。', '誰もつかんでないリングから試して。信じて。', 'しかめっ面もかわいいけど、そろそろ回して。', '手伝おうか？ すぐ横にいるけど。', '私のオンボロのオープンカーのほうが早く動くわ。'],
              ko: ['느긋하네? 나 여기서 다 타겠어.', '쳐다본다고 저절로 풀리진 않아, 에이스.', '아무것도 안 잡고 있는 링부터 해 봐. 믿어 봐.', '찡그린 얼굴 귀엽네. 이제 좀 돌려 봐.', '도와줄까? 나 바로 옆에 있는데. 그냥 말해 보는 거야.', '내 낡은 오픈카도 이것보단 빨리 출발해.'],
              pt: ['Sem pressa, né? Já estou ficando bronzeada aqui.', 'Ficar encarando não vai desmontar nada, craque.', 'Tenta aquele que não está prendendo ninguém. Confia.', 'Essa careta é fofa. Agora gira alguma coisa.', 'Precisa de uma mão? Estou bem aqui. Só dizendo.', 'Até meu conversível velho arranca mais rápido que isso.'],
              zh: ['慢慢来是吧？我都快晒黑了。', '盯着看它也不会自己散开的，高手。', '试试那个没扣着别人的环，信我。', '皱眉挺可爱的。现在转点什么吧。', '要帮忙吗？我就在这儿。随口一说。', '我那辆老敞篷车启动都比这快。'],
              ru: ['Не торопишься, да? Я тут уже загораю.', 'Если смотреть, само не развалится, ас.', 'Попробуй то кольцо, которое никого не держит. Поверь мне.', 'Милая хмурость. А теперь покрути что-нибудь.', 'Помочь? Я рядом. Просто говорю.', 'Даже мой старый кабриолет заводится быстрее.'],
            },
            combo: {
              en: ['Whoa! Do that again!', 'Okay, okay, I see you!', 'That was hot. The move, I mean.', 'Chain reaction! My kind of player.', 'Keep that energy, sunshine!', "Now we're cruising!"],
              ja: ['わお！ もう一回やって！', 'はいはい、見てたわよ！', '今のアツかった。プレーの話よ。', '連鎖！ 私好みのプレイヤーね。', 'その勢いよ、サンシャイン！', 'これぞクルージング！'],
              ko: ['와! 한 번 더 해 봐!', '좋아, 좋아, 봤어!', '방금 그거 화끈했어. 플레이 말이야.', '연쇄 반응! 내 스타일이야.', '그 기세 유지해, 선샤인!', '이제야 달리는구나!'],
              pt: ['Uau! Faz de novo!', 'Tá bom, tá bom, tô vendo!', 'Isso foi quente. A jogada, digo.', 'Reação em cadeia! Meu tipo de jogador.', 'Mantém essa energia, raio de sol!', 'Agora sim estamos voando!'],
              zh: ['哇！再来一次！', '好好好，看到你了！', '刚才那下真辣。我是说那一手。', '连锁反应！我喜欢的玩家类型。', '保持这股劲，小太阳！', '这才叫兜风！'],
              ru: ['Ого! Сделай так ещё!', 'Ладно, ладно, вижу тебя!', 'Это было горячо. В смысле, ход.', 'Цепная реакция! Мой тип игрока.', 'Держи этот темп, солнышко!', 'Вот теперь мы мчим!'],
            },
            // 2 连（smirk 得意坏笑）
            combo2: {
              en: ['Smooth, boss.', 'Not bad. Keep going.', 'Look at you go.', 'Two in a row? Showing off for me?'],
              ja: ['スムーズね、ボス。', '悪くない。続けて。', 'やるじゃない。', '2連続？ 私にいいとこ見せたいの？'],
              ko: ['깔끔하네, 보스.', '나쁘지 않아. 계속해.', '제법인데?', '두 개 연속? 나한테 자랑하는 거야?'],
              pt: ['Suave, chefe.', 'Nada mal. Continua.', 'Olha só você.', 'Dois seguidos? Se exibindo pra mim?'],
              zh: ['漂亮，boss。', '不赖，继续。', '哟，手挺快。', '连着两个？在我面前显摆？'],
              ru: ['Чисто, босс.', 'Неплохо. Продолжай.', 'Смотри-ка, разогнался.', 'Два подряд? Красуешься передо мной?'],
            },
            // 4 连以上，或一次飞走 2 个以上（excited 兴奋欢呼）
            comboBig: {
              en: ["YES! Now that's a heist!", "Whoa, whoa! Everything's falling apart!", "That's my boss!", "Okay, I'm officially impressed!"],
              ja: ['やった！ これぞ大仕事！', 'わわっ！ 全部ほどけてく！', 'さすが私のボス！', 'オッケー、正式に感心したわ！'],
              ko: ['좋았어! 이게 진짜 한탕이지!', '와, 와! 전부 풀려 나가!', '역시 내 보스야!', '좋아, 이건 인정이다!'],
              pt: ['ISSO! Isso sim é um assalto!', 'Uau, uau! Tá tudo desmontando!', 'Esse é o meu chefe!', 'Tá bom, oficialmente impressionada!'],
              zh: ['太棒了！这才叫干一票！', '哇哇哇！全散了！', '这才是我的 boss！', '好吧，我正式服了！'],
              ru: ['ДА! Вот это налёт!', 'Ого-го! Всё разваливается!', 'Вот это мой босс!', 'Ладно, я официально впечатлена!'],
            },
            // 过关时没用提示、没碰壁（wink）
            clean: {
              en: ['Clean. No noise, no mess. I like it.', 'Not a single wrong move. Who taught you?', 'Smooth as my getaway.'],
              ja: ['きれいね。音も散らかりもなし。好きよ。', '一手も間違えなかった。誰に習ったの？', '私の逃走運転並みにスムーズ。'],
              ko: ['깔끔해. 소리도, 흔적도 없고. 마음에 들어.', '실수 하나 없네. 누구한테 배웠어?', '내 도주 운전만큼 부드러운데.'],
              pt: ['Limpo. Sem barulho, sem bagunça. Gostei.', 'Nenhum movimento errado. Quem te ensinou?', 'Suave como a minha fuga.'],
              zh: ['干净利落，没声没响。我喜欢。', '一步都没错。谁教你的？', '跟我开车跑路一样顺。'],
              ru: ['Чисто. Ни шума, ни следов. Мне нравится.', 'Ни одного лишнего движения. Кто тебя учил?', 'Гладко, как мой отрыв от погони.'],
            },
            // 过关解锁了新剧情（wink）
            story: {
              en: ['Want to know what happened that night?', "Our story's not done yet, boss.", "Don't skip this part.", 'You were there for this part. Remember?'],
              ja: ['あの夜、あのあとどうなったか知りたい？', '私たちの物語はまだ終わってないよ、ボス。', 'ここは飛ばさないで。', 'この場面、あなたもいたでしょ。覚えてる？'],
              ko: ['그날 밤 그 뒤에 어떻게 됐는지 궁금해?', '우리 이야기는 아직 안 끝났어, 보스.', '이 부분은 넘기지 마.', '이 장면, 너도 거기 있었잖아. 기억나?'],
              pt: ['Quer saber o que aconteceu depois naquela noite?', 'Nossa história ainda não acabou, chefe.', 'Não pula essa parte.', 'Você estava lá nessa parte. Lembra?'],
              zh: ['想知道那晚后来怎样了？', '我们的故事还没完呢，boss。', '这段可别跳过。', '这段你也在场。还记得吗？'],
              ru: ['Хочешь узнать, что было дальше той ночью?', 'Наша история ещё не закончилась, босс.', 'Эту часть не пропускай.', 'Ты ведь тоже был там. Помнишь?'],
            },
            clear: {
              en: ['Not bad, rookie. Not bad at all.', 'You make it look easy. I like that.', "Another one? You're spoiling me.", 'Smooth. You owe me a smoothie next round.', "That wink? Yeah, that one's for you.", 'Stick around. It only gets better from here.'],
              ja: ['やるじゃない、ルーキー。', '簡単そうにやるのね。そういうの好き。', 'また？ 甘やかしすぎよ。', 'スムーズね。次はスムージーおごってね。', 'このウインク？ そう、あなたにね。', 'まだ帰らないで。ここからもっと楽しくなるから。'],
              ko: ['나쁘지 않네, 신입. 전혀 나쁘지 않아.', '쉬워 보이게 하네. 그런 거 좋아.', '또 깼어? 나 너무 챙겨 주는 거 아냐?', '깔끔해. 다음 판엔 스무디 한 잔 사.', '이 윙크? 응, 너한테 하는 거야.', '가지 마. 여기서부터 더 재밌어지거든.'],
              pt: ['Nada mal, novato. Nada mal mesmo.', 'Você faz parecer fácil. Gosto disso.', 'Mais uma? Assim você me mima.', 'Liso. Você me deve um smoothie na próxima.', 'Essa piscadinha? É, foi pra você.', 'Fica por aqui. Daqui pra frente só melhora.'],
              zh: ['不赖嘛新手，真不赖。', '你让这看起来很简单。我喜欢。', '又一关？你太宠我了。', '漂亮。下一关你欠我一杯冰沙。', '这个眨眼？对，是给你的。', '别走，后面更精彩。'],
              ru: ['Неплохо, новичок. Совсем неплохо.', 'У тебя всё выглядит легко. Мне нравится.', 'Ещё один? Ты меня балуешь.', 'Гладко. С тебя смузи в следующем раунде.', 'Это подмигивание? Да, оно тебе.', 'Не уходи. Дальше будет только лучше.'],
            },
            video: {
              en: ["Let's watch these last few days together.", 'Hard level. You earned this.'],
              ja: ['この数日のこと、一緒に見よう。', '難関クリア。これはあなたへのご褒美。'],
              ko: ['요 며칠 동안의 이야기, 같이 보자.', '어려운 판이었지. 이건 네가 받을 자격이 있어.'],
              pt: ['Vamos ver juntos a história desses últimos dias.', 'Nível difícil. Você mereceu isso.'],
              zh: ['这几天的故事我们一起看', '困难关，这是你应得的。'],
              ru: ['Давай вместе посмотрим, что было в эти дни.', 'Сложный уровень. Ты это заслужил.'],
            },
            hint: {
              en: ['Psst… watch my finger.', "Fine, I'll help. Just this once.", 'Follow me, sunshine.'],
              ja: ['ねえ……私の指を見て。', 'しょうがないわね、今回だけよ。', 'ついてきて、サンシャイン。'],
              ko: ['쉿… 내 손가락 봐.', '알았어, 도와줄게. 이번만이야.', '따라와, 선샤인.'],
              pt: ['Psiu… olha o meu dedo.', 'Tá bom, eu ajudo. Só desta vez.', 'Me segue, raio de sol.'],
              zh: ['嘘……看我手指。', '好吧，帮你，就这一次。', '跟我来，小太阳。'],
              ru: ['Псст… смотри на мой палец.', 'Ладно, помогу. Только в этот раз.', 'За мной, солнышко.'],
            },
          },
        },
        // 16 张照片：第 1-4、6-9、11-14、16-19 关；4 段视频：第 5、10、15、20 关（困难关）
        // 照片 1-8 和视频 1-2 先用占位，其余还没做（显示 Coming soon）
        photos: [1, 2, 3, 4, 5, 6, 7, 8].map((k) => 'assets/ch1/photo' + k + '.svg').concat(Array(8).fill(null)),
        videos: ['assets/ch1/video1.mp4', 'assets/ch1/video2.mp4', null, null],
        /*
         * 剧情（docs/story.md）：键是全局关卡序号（从 0 数）。普通关 pages（1-2 页插画），困难关 video。
         * 气泡由游戏叠加：who 是说话的人（决定尾巴方向），at 是位置：tr 右上、tl 左上、bl 左下、br 右下、c 中间（贴在物件上的字，没有尾巴）。
         * 插画到了之前用占位图（.svg），换成 tools/assets.sh 转出来的 .webp 即可。video 为 null 时播放 poster 占位画面。
         */
        // 12-01 过关弹窗的剧情格：每集标题（docs/ch1-storyboard-06-40.md）和缩略图取景 [图, 纵向位置%]
        titles: {
          0: { en: 'Beach Encounter', ja: '浜辺の出会い', ko: '해변의 만남', pt: 'Encontro na Praia', zh: '海滩邂逅', ru: 'Встреча на пляже' },
          1: { en: 'Dockside Wager', ja: '埠頭の賭け', ko: '부두의 내기', pt: 'Aposta no Cais', zh: '码头赌局', ru: 'Ставка на причале' },
          2: { en: 'The Mystery Job', ja: '謎の依頼', ko: '수상한 의뢰', pt: 'O Trabalho Misterioso', zh: '神秘委托', ru: 'Таинственный заказ' },
          3: { en: 'Casing the Party', ja: 'パーティーの下見', ko: '파티 정찰', pt: 'Sondando a Festa', zh: '派对踩点', ru: 'Разведка на вечеринке' },
          4: { en: 'Panic in the Study', ja: '書斎の恐怖', ko: '서재의 공포', pt: 'Pânico no Escritório', zh: '书房惊魂', ru: 'Ужас в кабинете' },
          5: { en: 'The File\'s Truth', ja: 'ファイルの真実', ko: '파일의 진실', pt: 'A Verdade do Arquivo', zh: '档案真相', ru: 'Правда из досье' },
          6: { en: 'Warehouse Ambush', ja: '倉庫の待ち伏せ', ko: '창고 매복', pt: 'Emboscada no Galpão', zh: '仓库伏击', ru: 'Засада на складе' },
          7: { en: 'Night on the Run', ja: '逃亡の夜', ko: '도주의 밤', pt: 'Noite de Fuga', zh: '逃亡之夜', ru: 'Ночь в бегах' },
          8: { en: 'Kira\'s Secret', ja: 'Kiraの秘密', ko: 'Kira의 비밀', pt: 'O Segredo de Kira', zh: 'Kira 的秘密', ru: 'Тайна Kira' },
          9: { en: 'Partners', ja: '手を組む約束', ko: '함께하는 약속', pt: 'Parceiros', zh: '联手承诺', ru: 'Партнёры' },
          10: { en: 'Lark\'s Invitation', ja: 'Larkの招待', ko: 'Lark의 초대', pt: 'O Convite de Lark', zh: 'Lark 的邀请', ru: 'Приглашение Lark' },
          11: { en: 'Into the Casino', ja: 'カジノ潜入', ko: '카지노 잠입', pt: 'Infiltração no Cassino', zh: '赌场潜入', ru: 'Проникновение в казино' },
          12: { en: 'Face to Face', ja: '真実の対決', ko: '진실의 대면', pt: 'Cara a Cara', zh: '真相对峙', ru: 'Лицом к лицу' },
          13: { en: 'Casino Chase', ja: 'カジノ追跡', ko: '카지노 추격', pt: 'Perseguição no Cassino', zh: '赌场追逐', ru: 'Погоня в казино' },
          14: { en: 'Red Heels', ja: '赤いハイヒール', ko: '빨간 하이힐', pt: 'Saltos Vermelhos', zh: '红色高跟鞋', ru: 'Красные каблуки' },
          15: { en: 'Vivian\'s Deal', ja: 'Vivianの取引', ko: 'Vivian의 거래', pt: 'O Acordo de Vivian', zh: 'Vivian 的交易', ru: 'Сделка Vivian' },
          16: { en: 'Three-Way Fight', ja: '三つ巴', ko: '삼파전', pt: 'Fogo Cruzado', zh: '三方混战', ru: 'Схватка трёх сторон' },
          17: { en: 'Highway Escape', ja: 'ハイウェイ逃走', ko: '고속도로 탈출', pt: 'Fuga na Estrada', zh: '公路逃亡', ru: 'Побег по трассе' },
          18: { en: 'Back to the Bar', ja: 'バーへ戻る', ko: '다시 바로', pt: 'De Volta ao Bar', zh: '回到酒吧', ru: 'Назад в бар' },
          19: { en: 'A New Start', ja: '新しい始まり', ko: '새로운 시작', pt: 'Um Novo Começo', zh: '新的开始', ru: 'Новое начало' },
        },
        // 单屏取中上部；上下分屏取上半格中间，避开中间的分割线
        thumbs: {
          0: ['assets/ch1/story/ch1-01-p1.webp', 50],
          1: ['assets/ch1/story/ch1-02-p2.webp', 12],
          2: ['assets/ch1/story/ch1-03-p1.webp', 15],
          3: ['assets/ch1/story/ch1-04-p1.webp', 12],
          4: ['assets/ch1/story/thumb-05.webp', 10], // 困难关：用只进视频的那一页做封面
          5: ['assets/ch1/story/ch1-06-p1.webp', 15],
          6: ['assets/ch1/story/ch1-07-p2.webp', 22],
          7: ['assets/ch1/story/ch1-08-p2.webp', 30],
          8: ['assets/ch1/story/ch1-09-p1.webp', 25],
          9: ['assets/ch1/story/thumb-10.webp', 30], // 困难关：用只进视频的那一页做封面
          10: ['assets/ch1/story/ch1-11-p1.webp', 20],
          11: ['assets/ch1/story/ch1-12-p2.webp', 12],
          12: ['assets/ch1/story/ch1-13-p1.webp', 30],
          13: ['assets/ch1/story/ch1-14-p2.webp', 30],
          14: ['assets/ch1/story/thumb-15.webp', 88], // 困难关：用只进视频的那一页做封面
          15: ['assets/ch1/story/ch1-16-p2.webp', 12],
          16: ['assets/ch1/story/ch1-17-p2.webp', 28],
          17: ['assets/ch1/story/ch1-18-p1.webp', 60],
          18: ['assets/ch1/story/ch1-19-p1.webp', 35],
          19: ['assets/ch1/story/thumb-20.webp', 80], // 困难关：用只进视频的那一页做封面
        },
        story: {
          // 第 1 环（docs/Lv1-100story1130.md，11-30 v6 图）：海滩邂逅 → 码头赌局 → 游艇上的 V → 派对踩点；第 5 集的 2 页只在视频 v01 里
          0: { pages: [
            { img: 'assets/ch1/story/ch1-01-p1.webp', bubbles: [
            { who: 'nico', at: 'tl', en: 'Five years. When the prison gates closed, I thought I\'d never see this ocean again.', ja: '5年だ。監獄の扉が閉まった時、この海はもう二度と見られないと思った。', ko: '5년이다. 감옥 문이 닫힐 때, 다시는 이 바다를 못 볼 줄 알았다.', pt: 'Cinco anos. Quando os portões da prisão fecharam, achei que nunca mais veria este mar.', zh: '五年了。监狱的铁门关上时，我以为这辈子再也看不到这片海。', ru: 'Пять лет. Когда за мной закрылись ворота тюрьмы, я думал, что больше не увижу этот океан.' },
            ] },
            { img: 'assets/ch1/story/ch1-01-p2.webp', bubbles: [
            { who: 'nico', at: 'c', en: 'Not my problem... whatever, I\'m bored anyway.', ja: '俺には関係ない……まあいい、どうせ暇だ。', ko: '내 알 바 아니지… 뭐, 어차피 심심했어.', pt: 'Não é problema meu... tanto faz, tô entediado mesmo.', zh: '不关我事……算了，反正也无聊。', ru: 'Не моё дело… ладно, всё равно скучно.' },
            ] },
          ] },
          1: { pages: [
            { img: 'assets/ch1/story/ch1-02-p1.webp', bubbles: [
            { who: 'kira', at: 'c', en: 'Thanks, stranger. I\'m Kira.', ja: 'ありがと、見知らぬ人。私はKira。', ko: '고마워, 낯선 사람. 난 Kira야.', pt: 'Valeu, estranho. Eu sou a Kira.', zh: '谢了，陌生人。我叫 Kira。', ru: 'Спасибо, незнакомец. Я Kira.' },
            { who: 'kira', at: 'bl', en: 'You got moves. Done this before?', ja: 'いい動きね。前にもやってた？', ko: '몸놀림 좋던데. 해 본 적 있어?', pt: 'Você leva jeito. Já fez isso antes?', zh: '你手法不错，以前干过？', ru: 'Ловко двигаешься. Уже занимался этим?' },
            { who: 'nico', at: 'br', en: '...Long time ago.', ja: '……ずっと昔にな。', ko: '……아주 오래전에.', pt: '...Faz muito tempo.', zh: '……很久以前。', ru: '…Давным-давно.' },
            ] },
            { img: 'assets/ch1/story/ch1-02-p2.webp', bubbles: [
            { who: 'kira', at: 'bl', en: 'That boat\'s safe has a 6-digit code. Bet you can\'t crack it in 3 minutes. You lose, you buy me dinner. I lose, I bring you a big job.', ja: 'あの船の金庫は6桁の暗証番号。3分で開けられないほうに賭ける。負けたら夕食おごって。私が負けたら大きな仕事を持ってくる。', ko: '저 배 금고 비밀번호는 6자리야. 3분 안에 못 연다에 걸게. 네가 지면 저녁 사. 내가 지면 큰 건 하나 물어다 줄게.', pt: 'O cofre daquele barco tem senha de 6 dígitos. Aposto que você não abre em 3 minutos. Se perder, me paga um jantar. Se eu perder, te trago um trabalho grande.', zh: '那艘船的保险柜密码是 6 位数，我赌你 3 分钟打不开。你输了请我吃饭，我输了带你接个大单。', ru: 'У сейфа на той яхте шестизначный код. Спорим, за 3 минуты не вскроешь? Проиграешь — с тебя ужин. Проиграю я — приведу тебе крупное дело.' },
            ] },
          ] },
          2: { pages: [
            { img: 'assets/ch1/story/ch1-03-p1.webp', bubbles: [
            { who: 'note', at: 'br', en: 'Well done, Ghost. Interested in a big job? — V', ja: 'よくやった、Ghost。大きな仕事に興味は？ —— V', ko: '잘했어, Ghost. 큰 건에 관심 있나? —— V', pt: 'Bom trabalho, Ghost. Interessado num trabalho grande? — V', zh: '干得漂亮，Ghost。有兴趣接个大单吗？—— V', ru: 'Отлично, Ghost. Интересует крупное дело? — V' },
            ] },
            { img: 'assets/ch1/story/ch1-03-p2.webp', bubbles: [
            { who: 'kira', at: 'c', en: 'Hear me out. Someone wants to hire you. They asked me to test if you\'ve still got it.', ja: '聞いて。あなたを雇いたい人がいるの。腕が落ちてないか、私に試させたのよ。', ko: '들어 봐. 널 고용하고 싶은 사람이 있어. 실력이 녹슬지 않았는지 시험해 보래.', pt: 'Me escuta. Alguém quer te contratar. Pediram pra eu testar se você ainda tem o dom.', zh: '听我说完。有人想雇你，他们让我先测试你还有没有以前的本事。', ru: 'Выслушай. Кто-то хочет тебя нанять. Меня попросили проверить, не растерял ли ты хватку.' },
            { who: 'nico', at: 'c', en: 'Who.', ja: '誰だ。', ko: '누구지.', pt: 'Quem.', zh: '谁。', ru: 'Кто.' },
            { who: 'kira', at: 'bl', en: 'A big player. Seven figures. First deposit is already in your old account.', ja: '大物よ。7桁の報酬。手付金はもうあなたの古い口座に入ってる。', ko: '거물이야. 7자리 보수. 첫 착수금은 벌써 네 옛 계좌에 들어갔어.', pt: 'Um peixe grande. Sete dígitos. O primeiro depósito já tá na sua conta antiga.', zh: '一个大人物。报酬 7 位数。第一笔定金已经在你的旧账户了。', ru: 'Крупный игрок. Семизначная сумма. Первый аванс уже на твоём старом счёте.' },
            { who: 'nico', at: 'br', en: '...I\'m listening.', ja: '……聞こう。', ko: '……듣고 있어.', pt: '...Tô ouvindo.', zh: '……我听着。', ru: '…Слушаю.' },
            ] },
          ] },
          3: { pages: [
            { img: 'assets/ch1/story/ch1-04-p1.webp', bubbles: [
            ] },
            { img: 'assets/ch1/story/ch1-04-p2.webp', bubbles: [
            { who: 'kira', at: 'c', en: 'Target\'s in the third-floor study. Old mechanical safe. You\'ve got 10 minutes.', ja: 'ターゲットは3階の書斎。古い機械式の金庫。時間は10分。', ko: '타깃은 3층 서재. 구식 기계식 금고야. 10분 줄게.', pt: 'O alvo tá no escritório do terceiro andar. Cofre mecânico antigo. Você tem 10 minutos.', zh: '目标在三楼书房，保险柜是老式机械锁。你有 10 分钟。', ru: 'Цель — кабинет на третьем этаже. Старый механический сейф. У тебя 10 минут.' },
            { who: 'nico', at: 'c', en: 'How many guards?', ja: '護衛は何人だ？', ko: '경호원은 몇 명이야?', pt: 'Quantos seguranças?', zh: '保镖几个？', ru: 'Сколько охраны?' },
            { who: 'kira', at: 'br', en: 'Four. Don\'t worry, I\'ll distract them... my way.', ja: '4人。心配しないで、私が引きつける……私のやり方でね。', ko: '넷. 걱정 마, 내가 따돌릴게… 내 방식대로.', pt: 'Quatro. Relaxa, eu distraio eles... do meu jeito.', zh: '四个。放心，我会帮你引开他们……用我的方式。', ru: 'Четверо. Не волнуйся, я их отвлеку… по-своему.' },
            ] },
          ] },
          4: { video: 'assets/ch1/story/v01.mp4', poster: 'assets/ch1/story/v01-poster.jpg' },
          // 第 2 环（docs/ch1-storyboard-06-40.md v1.3，11-30 出图）：车内档案 → 仓库伏击 → 逃亡之夜 → Kira 的秘密；第 10 集的 2 页只在视频 v02 里
          5: { pages: [
            { img: 'assets/ch1/story/ch1-06-p1.webp', bubbles: [
            { who: 'nico', at: 'c', en: 'Five years. I told myself you were forced. But you\'re smiling in that photo.', ja: '5年。お前は無理やりだったと思ってた。でも写真のお前は笑ってる。', ko: '5년. 네가 억지로 그런 거라 믿었어. 그런데 사진 속 넌 웃고 있네.', pt: 'Cinco anos. Eu dizia a mim mesmo que te obrigaram. Mas você está sorrindo nessa foto.', zh: '五年。我以为你是被逼的。可照片里你在笑。', ru: 'Пять лет. Я убеждал себя, что тебя заставили. Но на этом фото ты улыбаешься.' },
            ] },
            { img: 'assets/ch1/story/ch1-06-p2.webp', bubbles: [
            { who: 'kira', at: 'c', en: 'Nico. We can slow down.', ja: 'Nico、ゆっくりでいいよ。', ko: 'Nico, 천천히 해도 돼.', pt: 'Nico. A gente pode ir com calma.', zh: 'Nico，我们可以慢一点。', ru: 'Nico. Можно не торопиться.' },
            { who: 'nico', at: 'br', en: 'We can\'t. She\'s already watching us.', ja: '無理だ。あいつはもう俺たちを見てる。', ko: '안 돼. 그녀는 이미 우릴 지켜보고 있어.', pt: 'Não dá. Ela já está de olho na gente.', zh: '不能慢。她已经在盯着我们了。', ru: 'Нельзя. Она уже следит за нами.' },
            ] },
          ] },
          6: { pages: [
            { img: 'assets/ch1/story/ch1-07-p1.webp', bubbles: [
            { who: 'nico', at: 'c', en: 'Run! Don\'t look back!', ja: '走れ！振り向くな！', ko: '뛰어! 뒤돌아보지 마!', pt: 'Corre! Não olha pra trás!', zh: '跑！别回头！', ru: 'Беги! Не оглядывайся!' },
            ] },
            { img: 'assets/ch1/story/ch1-07-p2.webp', bubbles: [
            ] },
          ] },
          7: { pages: [
            { img: 'assets/ch1/story/ch1-08-p1.webp', bubbles: [
            ] },
            { img: 'assets/ch1/story/ch1-08-p2.webp', bubbles: [
            { who: 'kira', at: 'tr', en: 'Was it... always like this? Before?', ja: '前も……いつもこんな感じだったの？', ko: '예전에도… 늘 이랬어?', pt: 'Era sempre... assim? Antes?', zh: '你以前……也这样吗？', ru: 'Раньше… всегда так было?' },
            { who: 'nico', at: 'tl', en: 'Worse. Back then nobody hit the brakes for me.', ja: 'もっとひどかった。あの頃は誰もブレーキを踏んでくれなかった。', ko: '더 심했지. 그땐 아무도 날 위해 브레이크를 밟아 주지 않았어.', pt: 'Pior. Naquela época ninguém pisava no freio por mim.', zh: '更糟。那时候没人替我踩刹车。', ru: 'Хуже. Тогда никто не жал за меня на тормоз.' },
            ] },
          ] },
          8: { pages: [
            { img: 'assets/ch1/story/ch1-09-p1.webp', bubbles: [
            { who: 'nico', at: 'tl', en: 'Sol\'s Sunset. Three shells deep, and the top one is Lark.', ja: 'Sol\'s Sunset。ペーパー会社が3層、一番上はLarkだ。', ko: 'Sol\'s Sunset. 껍데기 회사 세 겹, 맨 위는 Lark야.', pt: 'Sol\'s Sunset. Três empresas de fachada, e a do topo é do Lark.', zh: 'Sol\'s Sunset。收购方背后三层空壳，最上面那一层是 Lark。', ru: 'Sol\'s Sunset. Три подставные фирмы, а на самом верху — Lark.' },
            ] },
            { img: 'assets/ch1/story/ch1-09-p2.webp', bubbles: [
            { who: 'kira', at: 'tl', en: 'I\'m sorry. I should have told you.', ja: 'ごめん。もっと早く言うべきだった。', ko: '미안해. 진작 말했어야 했는데.', pt: 'Desculpa. Eu devia ter te contado.', zh: '对不起。我该早点告诉你。', ru: 'Прости. Надо было сказать раньше.' },
            { who: 'nico', at: 'c', en: 'You\'re hunting Lark too.', ja: 'お前もLarkを追ってるんだな。', ko: '너도 Lark를 쫓고 있구나.', pt: 'Você também está atrás do Lark.', zh: '你也在找 Lark。', ru: 'Ты тоже охотишься на Lark.' },
            { who: 'kira', at: 'c', en: '...Yes. That bar was my father\'s.', ja: '……うん。あのバーは父のだった。', ko: '……응. 그 바는 아빠 거였어.', pt: '...Sim. Aquele bar era do meu pai.', zh: '……是。那家酒吧是我爸的。', ru: '…Да. Тот бар был моего отца.' },
            { who: 'nico', at: 'bl', en: 'And whoever hired you to test me?', ja: 'じゃあ、俺を試せと雇ったのは？', ko: '그럼 날 시험하라고 고용한 사람은?', pt: 'E quem te contratou pra me testar?', zh: '那雇你来试我的人呢？', ru: 'А кто нанял тебя проверить меня?' },
            { who: 'kira', at: 'br', en: 'Never met them. Cash only. Every note signed with one letter. V.', ja: '会ったことない。いつも現金で、メモの署名はひと文字だけ。V。', ko: '만난 적 없어. 늘 현금이었고, 쪽지엔 한 글자만 적혀 있었어. V.', pt: 'Nunca vi. Só dinheiro vivo. Todo bilhete assinado com uma letra. V.', zh: '没见过面。只给现金，便条只签一个字母——V。', ru: 'Никогда не видела. Только наличные. Каждая записка подписана одной буквой. V.' },
            ] },
          ] },
          9: { video: 'assets/ch1/story/v02.mp4', poster: 'assets/ch1/story/v02-poster.jpg' },
          // 第 3 环（docs/ch1-storyboard-06-40.md v1.3，12-01 出图）：Lark 的邀请 → 赌场潜入 → 真相对峙 → 赌场追逐；第 15 集的 2 页只在视频 v03 里
          10: { pages: [
            { img: 'assets/ch1/story/ch1-11-p1.webp', bubbles: [
            ] },
            { img: 'assets/ch1/story/ch1-11-p2.webp', bubbles: [
            { who: 'kira', at: 'tr', en: 'It\'s a trap. All he wants is you walking through that door.', ja: '罠だよ。あいつはあなたがあのドアをくぐるのを待ってるだけ。', ko: '함정이야. 그가 원하는 건 네가 그 문으로 걸어 들어가는 것뿐이야.', pt: 'É uma armadilha. Ele só quer que você passe por aquela porta.', zh: '这就是个套。他要的就是你走进去。', ru: 'Это ловушка. Ему нужно только, чтобы ты вошёл в ту дверь.' },
            { who: 'nico', at: 'bl', en: 'I know. That\'s why I\'m bringing eyes with me.', ja: 'わかってる。だから今回は目を連れていく。', ko: '알아. 그래서 이번엔 눈을 데려가는 거야.', pt: 'Eu sei. Por isso vou levar olhos comigo.', zh: '我知道。所以这次我带眼睛进去。', ru: 'Знаю. Поэтому в этот раз я беру с собой глаза.' },
            ] },
          ] },
          11: { pages: [
            { img: 'assets/ch1/story/ch1-12-p1.webp', bubbles: [
            { who: 'kira', at: 'br', en: 'Three on the second floor corridor, one at the elevator. Don\'t take the main stairs.', ja: '2階の廊下に3人、エレベーター前に1人。正面の階段は使わないで。', ko: '2층 복도에 셋, 엘리베이터 앞에 하나. 정면 계단은 쓰지 마.', pt: 'Três no corredor do segundo andar, um no elevador. Não pega a escada principal.', zh: '二楼走廊三个，电梯口一个。别走正门楼梯。', ru: 'Трое в коридоре второго этажа, один у лифта. Не иди по главной лестнице.' },
            ] },
            { img: 'assets/ch1/story/ch1-12-p2.webp', bubbles: [
            ] },
          ] },
          12: { pages: [
            { img: 'assets/ch1/story/ch1-13-p1.webp', bubbles: [
            { who: 'lark', at: 'tr', en: 'Sit down. Ghost. You\'re harder to kill than I estimated.', ja: '座れ。Ghost。思っていたより殺しにくい男だ。', ko: '앉아. Ghost. 생각보다 죽이기 힘든 놈이군.', pt: 'Senta. Ghost. Você é mais difícil de matar do que eu calculei.', zh: '坐。Ghost，你比我预计的难杀一点。', ru: 'Садись. Ghost. Тебя оказалось труднее убить, чем я рассчитывал.' },
            { who: 'nico', at: 'bl', en: 'Say what you brought me here to say.', ja: '呼び出した用件を言え。', ko: '날 부른 이유나 말해.', pt: 'Fala o que você me trouxe aqui pra dizer.', zh: '你想说什么。', ru: 'Говори, зачем позвал.' },
            ] },
            { img: 'assets/ch1/story/ch1-13-p2.webp', bubbles: [
            { who: 'lark', at: 'c', en: 'Five years ago I had her. Two choices: you die, or she works for me. She picked the second one.', ja: '5年前、俺は彼女を捕まえた。選択肢は二つ。お前が死ぬか、彼女が俺のために働くか。彼女は後者を選んだ。', ko: '5년 전 내가 그녀를 잡았지. 선택지는 둘. 네가 죽거나, 그녀가 날 위해 일하거나. 그녀는 뒤엣것을 골랐어.', pt: 'Cinco anos atrás eu peguei ela. Duas escolhas: você morre, ou ela trabalha pra mim. Ela escolheu a segunda.', zh: '五年前我抓了她。给她两条路：你死，或者她替我做事。她选了后面那条。', ru: 'Пять лет назад она была у меня. Два варианта: ты умираешь или она работает на меня. Она выбрала второе.' },
            { who: 'lark', at: 'br', en: 'You should thank her, Ghost. You\'re still breathing.', ja: '彼女に感謝しろ、Ghost。お前はまだ息をしている。', ko: '그녀한테 고마워해, Ghost. 넌 아직 숨 쉬고 있잖아.', pt: 'Você devia agradecer a ela, Ghost. Você ainda está respirando.', zh: '你该谢谢她，Ghost。你还活着。', ru: 'Скажи ей спасибо, Ghost. Ты всё ещё дышишь.' },
            ] },
          ] },
          13: { pages: [
            { img: 'assets/ch1/story/ch1-14-p1.webp', bubbles: [
            ] },
            { img: 'assets/ch1/story/ch1-14-p2.webp', bubbles: [
            ] },
          ] },
          14: { video: 'assets/ch1/story/v03.mp4', poster: 'assets/ch1/story/v03-poster.jpg' },
          // 第 4 环：Vivian 的交易 → 三方混战 → 公路逃亡 → 回到酒吧；第 20 集的 2 页只在视频 v04 里
          15: { pages: [
            { img: 'assets/ch1/story/ch1-16-p1.webp', bubbles: [
            { who: 'vivian', at: 'tr', en: 'Lark wants you dead. I can stage it. But you leave Miami and you never come back.', ja: 'Larkはあなたを殺したがってる。死んだことにはできる。でもマイアミを出て、二度と戻らないで。', ko: 'Lark는 네가 죽길 원해. 죽은 척은 만들어 줄 수 있어. 대신 마이애미를 떠나서 다신 돌아오지 마.', pt: 'O Lark te quer morto. Eu posso forjar isso. Mas você sai de Miami e nunca mais volta.', zh: 'Lark 要你死。我可以安排你假死，但你得离开迈阿密，永远不回来。', ru: 'Lark хочет твоей смерти. Я могу её инсценировать. Но ты уедешь из Майами и не вернёшься.' },
            { who: 'nico', at: 'tl', en: 'And then what. You keep being his dog?', ja: 'それで？ お前はあいつの犬を続けるのか？', ko: '그다음엔? 넌 계속 그놈 개로 살고?', pt: 'E depois? Você continua sendo o cachorro dele?', zh: '然后呢？你继续给他当狗？', ru: 'А дальше что? Ты так и будешь его собакой?' },
            { who: 'vivian', at: 'c', en: '...I don\'t have the choices you think I have.', ja: '……私には、あなたが思うほど選択肢はないの。', ko: '……난 네 생각만큼 선택지가 많지 않아.', pt: '...Eu não tenho as escolhas que você acha que eu tenho.', zh: '……我没有你以为的那么多选择。', ru: '…У меня нет того выбора, который ты себе представляешь.' },
            { who: 'nico', at: 'bl', en: 'The card on the yacht. Whoever hired Kira. The money in my old account. That was all you.', ja: 'ヨットのカード。Kiraを雇った奴。俺の古い口座の金。全部お前だ。', ko: '요트의 카드. Kira를 고용한 사람. 내 옛 계좌로 들어온 돈. 전부 너였어.', pt: 'O cartão no iate. Quem contratou a Kira. O dinheiro na minha conta antiga. Foi tudo você.', zh: '游艇上那张卡。雇 Kira 的人。打进我旧账户的钱。都是你。', ru: 'Карточка на яхте. Тот, кто нанял Kira. Деньги на моём старом счёте. Это всё ты.' },
            { who: 'vivian', at: 'br', en: '...It was me. Lark keeps everything behind a lock only Ghost can open. I needed you back. I didn\'t think he\'d find out this fast.', ja: '……私よ。Larkは全部、Ghostにしか開けられない鍵の向こうにしまってる。あなたが必要だった。こんなに早くばれるとは思わなかった。', ko: '……나야. Lark는 모든 걸 Ghost만 열 수 있는 자물쇠 뒤에 숨겨 뒀어. 네가 돌아와야 했어. 이렇게 빨리 들킬 줄은 몰랐어.', pt: '...Fui eu. O Lark guarda tudo atrás de uma fechadura que só o Ghost abre. Eu precisava de você de volta. Não achei que ele descobriria tão rápido.', zh: '……是我。Lark 的东西锁在一个只有 Ghost 打得开的柜子里。我需要你重新拿起工具。我没想到他会这么快发现。', ru: '…Это была я. Lark держит всё за замком, который может открыть только Ghost. Мне нужно было тебя вернуть. Я не думала, что он узнает так быстро.' },
            ] },
            { img: 'assets/ch1/story/ch1-16-p2.webp', bubbles: [
            { who: 'kira', at: 'tr', en: 'He\'s not going anywhere.', ja: '彼はどこにも行かない。', ko: '그는 아무 데도 안 가.', pt: 'Ele não vai a lugar nenhum.', zh: '他哪儿也不去。', ru: 'Он никуда не уедет.' },
            { who: 'vivian', at: 'br', en: '...So that\'s how it is.', ja: '……そういうこと。', ko: '……그런 거였구나.', pt: '...Então é assim.', zh: '……原来是这样。', ru: '…Вот, значит, как.' },
            ] },
          ] },
          16: { pages: [
            { img: 'assets/ch1/story/ch1-17-p1.webp', bubbles: [
            { who: 'vivian', at: 'br', en: 'Go! I\'ll hold them!', ja: '行って！ ここは私が止める！', ko: '가! 내가 막을게!', pt: 'Vai! Eu seguro eles!', zh: '走！这次我拦着！', ru: 'Уходи! Я их задержу!' },
            ] },
            { img: 'assets/ch1/story/ch1-17-p2.webp', bubbles: [
            ] },
          ] },
          17: { pages: [
            { img: 'assets/ch1/story/ch1-18-p1.webp', bubbles: [
            { who: 'kira', at: 'tr', en: 'Are you okay?', ja: '大丈夫？', ko: '괜찮아?', pt: 'Você está bem?', zh: '你还好吗？', ru: 'Ты в порядке?' },
            { who: 'nico', at: 'tl', en: '...I don\'t know.', ja: '……わからない。', ko: '……모르겠어.', pt: '...Não sei.', zh: '……不知道。', ru: '…Не знаю.' },
            ] },
            { img: 'assets/ch1/story/ch1-18-p2.webp', bubbles: [
            { who: 'vivian', at: 'c', en: 'Nico... Sol\'s Sunset. He kept everything there... the code is...', ja: 'Nico……Sol\'s Sunset。あいつはそこに全部……暗証番号は……', ko: 'Nico… Sol\'s Sunset. 그가 거기에 다 보관했어… 비밀번호는…', pt: 'Nico... Sol\'s Sunset. Ele guardou tudo lá... a senha é...', zh: 'Nico……Sol\'s Sunset。他在那儿存了东西……密码是……', ru: 'Nico… Sol\'s Sunset. Он хранил там всё… код…' },
            { who: 'caption', at: 'bl', en: 'THE LINE CUTS OUT', ja: '通話が切れた', ko: '통화가 끊겼다', pt: 'A LIGAÇÃO CAIU', zh: '信号断了', ru: 'СВЯЗЬ ОБОРВАЛАСЬ' },
            ] },
          ] },
          18: { pages: [
            { img: 'assets/ch1/story/ch1-19-p1.webp', bubbles: [
            { who: 'nico', at: 'tl', en: 'Ready?', ja: '準備はいいか？', ko: '준비됐어?', pt: 'Pronta?', zh: '准备好了吗？', ru: 'Готова?' },
            { who: 'kira', at: 'tr', en: '...Let\'s go in.', ja: '……入ろう。', ko: '……들어가자.', pt: '...Vamos entrar.', zh: '……进去吧。', ru: '…Заходим.' },
            ] },
            { img: 'assets/ch1/story/ch1-19-p2.webp', bubbles: [
            { who: 'kira', at: 'c', en: 'My dad put that safe in. He always said the things that matter go on the bottom layer.', ja: 'この金庫は父が付けたの。大事なものは一番下の段に入れろって、いつも言ってた。', ko: '그 금고는 아빠가 설치했어. 소중한 건 맨 아래 칸에 넣으라고 늘 말했지.', pt: 'Meu pai instalou esse cofre. Ele sempre dizia que o que importa fica na camada de baixo.', zh: '这个柜子是我爸装的。他总说，最值钱的东西要放在最底下那一层。', ru: 'Этот сейф ставил мой отец. Он всегда говорил: самое важное — на нижнем слое.' },
            { who: 'nico', at: 'bl', en: 'Lark took the bar and kept using his safe. He never knew there was a layer underneath.', ja: 'Larkはバーを奪って、この金庫を使い続けた。下にもう一段あるとは知らずに。', ko: 'Lark는 바를 빼앗고 그 금고를 계속 썼지. 아래에 한 칸이 더 있는 줄은 몰랐어.', pt: 'O Lark ficou com o bar e continuou usando o cofre. Nunca soube que havia uma camada embaixo.', zh: 'Lark 收了酒吧，就接着用这个柜子。他不知道底下还有一层。', ru: 'Lark забрал бар и продолжал пользоваться сейфом. Он так и не узнал, что под ним есть ещё слой.' },
            ] },
          ] },
          19: { video: 'assets/ch1/story/v04.mp4', poster: 'assets/ch1/story/v04-poster.jpg' },
        },
      },
      // 后面几章还没做关卡和角色，先占位：界面上显示为锁住的章节和背景
      {
        id: 'ch2',
        name: 'TOKYO RAIN',
        bg: 9, // 东京湾黄昏（12-03 用户放弃富士山，选了 C；之前试过富士 6-8、东京雨夜 5、霓虹夜城）
        // 第 2 章陪玩 Mika（设定见 docs/ch2-character.md，11-30 接入 9 张表情）
        girl: {
          name: 'Mika Tanaka',
          side: 'right',
          mask: [[0.302, 0.659], [0.206, 0.735], [0.127, 0.742], [0.093, 0.741], [0.012, 0.904], [0.01, 0.942], [0.016, 0.986], [0.046, 1.0], [0.084, 0.972], [0.1, 0.836]], // tools/assets.sh ch2 算出
          // 12-03：旧 blink 和 idle 没对齐，每次眨眼整个人跳一下。重出：本机 Codex 只改脸部裁切 → 只把两只眼睛羽化贴回 idle，
          // 眼睛以外的像素和 idle 完全一样（母版 assets-src/ch2/girl/blink.png，旧的是 blink.old-1203.png）
          expr: ['idle', 'blink', 'happy', 'surprised', 'wink', 'pout', 'thinking', 'smirk', 'excited'].reduce((o, e) => { o[e] = 'assets/ch2/girl/' + e + '.webp'; return o; }, {}),
          lines: {
            reelOpen: {
              en: ['Every file\'s here. Pick one.', 'Which recording do you want to replay?'],
              ja: ['ファイルは全部ここ。選んで。', 'どの記録を再生する？'],
              ko: ['파일은 전부 여기 있어. 골라.', '어떤 기록을 다시 볼래?'],
              pt: ['Todos os arquivos estão aqui. Escolhe um.', 'Qual gravação você quer rever?'],
              zh: ['档案都在这。挑一个。', '想回放哪一段？'],
              ru: ['Все файлы здесь. Выбирай.', 'Какую запись воспроизвести?'],
            },
            reelEmpty: {
              en: ['Nothing decrypted yet. Clear a level first.'],
              ja: ['まだ何も復号してない。まず1レベルクリアして。'],
              ko: ['아직 해독된 게 없어. 먼저 한 판 깨.'],
              pt: ['Nada descriptografado ainda. Passa um nível primeiro.'],
              zh: ['还没解密出东西。先过一关。'],
              ru: ['Пока ничего не расшифровано. Сначала пройди уровень.'],
            },
            reelSoon: {
              en: ['Still decrypting. Give me a little more time.'],
              ja: ['まだ復号中。もう少し時間をちょうだい。'],
              ko: ['아직 해독 중이야. 조금만 더 기다려.'],
              pt: ['Ainda descriptografando. Me dá mais um tempo.'],
              zh: ['档案还在解密，再给我点时间。'],
              ru: ['Ещё расшифровываю. Дай мне немного времени.'],
            },
            reelTip: {
              en: ['Need a replay? Tap me.'],
              ja: ['リプレイが必要？ 私をタップ。'],
              ko: ['다시 보고 싶어? 나를 탭해.'],
              pt: ['Precisa rever? Me toca.'],
              zh: ['要回放剧情，点我。'],
              ru: ['Нужен повтор? Нажми на меня.'],
            },
            greet: {
              en: ["Mika. I handle the locks you can't see. Try to keep up, operator.", "Rain's at 94% humidity. Perfect for quiet work. Let's begin."],
              ja: ['ミカよ。見えない鍵は私の担当。ついてきて、オペレーター。', '湿度94%。静かな仕事には最適ね。始めましょう。'],
              ko: ['미카야. 안 보이는 자물쇠는 내 담당이지. 잘 따라와, 오퍼레이터.', '습도 94%. 조용히 일하기 딱 좋아. 시작하자.'],
              pt: ['Mika. Eu cuido das fechaduras que você não vê. Tenta acompanhar, operador.', 'Umidade de 94%. Perfeito pra um trabalho silencioso. Vamos começar.'],
              zh: ['我是 Mika。看不见的锁归我管。跟上，操作员。', '湿度 94%，适合安静干活。开始吧。'],
              ru: ['Мика. Я вскрываю замки, которых ты не видишь. Не отставай, оператор.', 'Влажность 94%. Идеально для тихой работы. Начнём.'],
            },
            stuck: {
              en: ["You've rotated that one eleven times. It hasn't changed its mind.", "Statistically, the free ring is not the one you're staring at.", 'I could hack this faster. Just saying.', 'Pause. Breathe. Re-run the logic.', 'Your strategy has a bug.', "Kira would have guessed by now. Don't tell her I said that."],
              ja: ['その輪、もう11回も回してる。考えは変わらないみたい。', '統計的に言うと、動かせる輪はあなたが見つめてるそれじゃない。', 'ハッキングしたほうが早いけど。言ってみただけ。', '止まって。深呼吸。ロジックを再実行。', 'あなたの作戦、バグがあるわ。', 'キラならもう当ててるわね。私が言ったのは内緒。'],
              ko: ['그 링 벌써 열한 번 돌렸어. 마음 안 바뀐대.', '통계적으로, 풀리는 링은 네가 노려보는 그게 아니야.', '내가 해킹하는 게 더 빠르겠다. 그냥 하는 말이야.', '멈춰. 숨 쉬고. 로직 다시 돌려.', '네 전략에 버그 있어.', '키라였으면 벌써 찍어서 맞혔을걸. 내가 그랬다고 말하지 마.'],
              pt: ['Você já girou esse onze vezes. Ele não mudou de ideia.', 'Estatisticamente, o anel livre não é esse que você está encarando.', 'Eu hackeava isso mais rápido. Só dizendo.', 'Pausa. Respira. Roda a lógica de novo.', 'Sua estratégia tem um bug.', 'A Kira já teria chutado certo. Não conta que eu disse isso.'],
              zh: ['那个环你转了十一次了。它没改主意。', '从统计上说，能动的不是你盯着的那个。', '我黑进去都比这快。随口一说。', '停。呼吸。重新跑一遍逻辑。', '你的策略有个 bug。', 'Kira 早就蒙对了。别告诉她是我说的。'],
              ru: ['Ты крутил это кольцо одиннадцать раз. Оно не передумало.', 'Статистически свободное кольцо — не то, на которое ты смотришь.', 'Я бы взломала быстрее. Просто говорю.', 'Пауза. Вдох. Перезапусти логику.', 'В твоей стратегии баг.', 'Кира бы уже угадала. Не говори ей, что я это сказала.'],
            },
            combo2: {
              en: ['Efficient.', 'Two for one. Acceptable.', 'Clean execution.', 'Logged.'],
              ja: ['効率的ね。', '一度に二つ。合格。', 'きれいな実行。', '記録した。'],
              ko: ['효율적이네.', '한 번에 둘. 합격.', '깔끔한 실행.', '기록했어.'],
              pt: ['Eficiente.', 'Dois por um. Aceitável.', 'Execução limpa.', 'Registrado.'],
              zh: ['有效率。', '一次两个。可以接受。', '执行干净。', '记下了。'],
              ru: ['Эффективно.', 'Два за раз. Приемлемо.', 'Чистое исполнение.', 'Записала.'],
            },
            combo: {
              en: ['Wait. Do that again. I want the data.', 'That was... not in my model.', 'Chain detected. Impressive.', "Okay. I'm paying attention now."],
              ja: ['待って。もう一回。データが欲しい。', '今のは……私のモデルになかった。', '連鎖を検出。やるわね。', 'わかった。ちゃんと見てる。'],
              ko: ['잠깐. 다시 해 봐. 데이터 좀 뽑게.', '방금 건… 내 모델에 없었어.', '연쇄 감지. 인상적이야.', '좋아. 이제 제대로 보고 있어.'],
              pt: ['Espera. Faz de novo. Eu quero os dados.', 'Isso... não estava no meu modelo.', 'Corrente detectada. Impressionante.', 'Tá. Agora eu estou prestando atenção.'],
              zh: ['等等，再来一次。我要数据。', '这……不在我的模型里。', '检测到连锁。厉害。', '好吧。我现在认真看了。'],
              ru: ['Стоп. Повтори. Мне нужны данные.', 'Этого... не было в моей модели.', 'Обнаружена цепочка. Впечатляет.', 'Ладно. Теперь я слежу внимательно.'],
            },
            comboBig: {
              en: ['Cascade failure! In the best way!', 'You just broke my prediction. Nice.', "Whole system down. That's my kind of move.", 'Recording this for later study.'],
              ja: ['連鎖崩壊！ 最高のやつ！', '私の予測を破ったわね。いいじゃない。', 'システム全停止。私好みの手口。', '録画しとく。あとで研究するから。'],
              ko: ['연쇄 붕괴! 최고의 방식으로!', '방금 내 예측을 깼어. 멋져.', '시스템 전부 다운. 이게 내 스타일이지.', '녹화해 둘게. 나중에 연구하게.'],
              pt: ['Falha em cascata! Do melhor jeito!', 'Você acabou de quebrar minha previsão. Boa.', 'Sistema inteiro caiu. Esse é o meu tipo de jogada.', 'Gravando isso pra estudar depois.'],
              zh: ['级联崩溃！最好的那种！', '你刚打破了我的预测。漂亮。', '整个系统都倒了。这才是我喜欢的手法。', '录下来，回头研究。'],
              ru: ['Каскадный сбой! В лучшем смысле!', 'Ты только что сломал мой прогноз. Круто.', 'Вся система легла. Вот это в моём стиле.', 'Записываю, потом изучу.'],
            },
            hint: {
              en: ['Fine. Patch incoming.', "Follow the cursor. Don't ask questions.", "I'm not helping. I'm optimizing."],
              ja: ['いいわ。パッチを送る。', 'カーソルについてきて。質問はなし。', '助けてるんじゃない。最適化してるの。'],
              ko: ['알았어. 패치 들어간다.', '커서 따라와. 묻지 말고.', '돕는 거 아니야. 최적화하는 거지.'],
              pt: ['Tá bom. Patch a caminho.', 'Segue o cursor. Sem perguntas.', 'Não estou ajudando. Estou otimizando.'],
              zh: ['好吧。补丁来了。', '跟着光标走。别问。', '我不是在帮你。我是在优化。'],
              ru: ['Ладно. Патч уже в пути.', 'Следуй за курсором. Без вопросов.', 'Я не помогаю. Я оптимизирую.'],
            },
            story: {
              en: ['New file decrypted. Go read it.', "Pulled tonight's footage from the drive. Want to see?", "A video I decrypted with care. Don't skip it, decryption took me ages."],
              ja: ['新しいファイルを復号した。読んで。', '今夜の映像、ドライブから引き出したの。見たい？', '丁寧に復号した映像よ。飛ばさないで、すごく時間かかったんだから。'],
              ko: ['새 파일 해독 완료. 가서 읽어 봐.', '오늘 밤 영상, 드라이브에서 꺼내 왔어. 볼래?', '내가 공들여 해독한 영상이야. 넘기지 마, 해독 오래 걸렸거든.'],
              pt: ['Arquivo novo descriptografado. Vai ler.', 'Tirei as imagens de hoje à noite do drive. Quer ver?', 'Um vídeo que eu descriptografei com cuidado. Não pula, demorou muito.'],
              zh: ['新文件解密了。去看吧。', '今晚的录像我从硬盘里调出来了。想看吗？', '我精心解密的视频，别跳过，解密花了我好久。'],
              ru: ['Новый файл расшифрован. Иди читай.', 'Достала с диска сегодняшнюю запись. Хочешь посмотреть?', 'Видео, которое я бережно расшифровала. Не пропускай, это заняло у меня кучу времени.'],
            },
            video: {
              en: ["Hard level cleared. I compiled a video. You're welcome.", 'That one was tough. So the reward runs longer.'],
              ja: ['難関クリア。動画を編集しといた。どういたしまして。', '今のは手強かった。だからご褒美も長めよ。'],
              ko: ['어려운 판 클리어. 영상 하나 편집했어. 천만에.', '그거 힘들었지. 그래서 보상도 길어.'],
              pt: ['Nível difícil concluído. Montei um vídeo. De nada.', 'Essa foi difícil. Então a recompensa é mais longa.'],
              zh: ['困难关过了。我剪了段视频。不客气。', '那关很难。所以奖励也长一点。'],
              ru: ['Сложный уровень пройден. Я смонтировала видео. Не за что.', 'Было тяжело. Поэтому и награда длиннее.'],
            },
            clean: {
              en: ["Zero errors. I calculated it — you're above average.", "Flawless run. I'll pretend I'm not impressed.", 'No hints, no mistakes. Who trained you?'],
              ja: ['エラーゼロ。計算したけど、あなたは平均以上。', '完璧ね。感心してないふりしとく。', 'ヒントなし、ミスなし。誰に鍛えられたの？'],
              ko: ['오류 제로. 계산해 봤는데, 평균 이상이야.', '완벽한 플레이. 안 놀란 척할게.', '힌트도, 실수도 없네. 누가 가르쳤어?'],
              pt: ['Zero erros. Eu calculei: você está acima da média.', 'Execução perfeita. Vou fingir que não fiquei impressionada.', 'Sem dicas, sem erros. Quem te treinou?'],
              zh: ['零失误。我算过了，你高于平均水平。', '完美通关。我会假装没被惊到。', '没提示，没失误。谁教你的？'],
              ru: ['Ноль ошибок. Я посчитала: ты выше среднего.', 'Безупречно. Сделаю вид, что не впечатлена.', 'Ни подсказок, ни ошибок. Кто тебя учил?'],
            },
            clear: {
              en: ['Lock open. Next target.', 'Done. Took longer than I estimated, but done.', 'Access granted.', "Good. Keep moving, the rain won't wait."],
              ja: ['ロック解除。次のターゲット。', '完了。予想より時間かかったけど、完了。', 'アクセス許可。', 'いいわ。進んで、雨は待ってくれない。'],
              ko: ['잠금 해제. 다음 목표.', '끝. 예상보다 오래 걸렸지만, 끝.', '접근 승인.', '좋아. 계속 가, 비는 안 기다려 줘.'],
              pt: ['Fechadura aberta. Próximo alvo.', 'Feito. Demorou mais do que estimei, mas feito.', 'Acesso liberado.', 'Bom. Continua, a chuva não espera.'],
              zh: ['锁开了。下一个目标。', '完成了。比我估计的久，但完成了。', '权限已获取。', '很好。继续走，雨不会等人。'],
              ru: ['Замок открыт. Следующая цель.', 'Готово. Дольше, чем я рассчитывала, но готово.', 'Доступ получен.', 'Хорошо. Двигайся, дождь ждать не будет.'],
            },
          },
        },
        titles: {
          20: { en: 'Rainy Arrival', ja: '雨の夜の到着', ko: '비 오는 밤의 도착', pt: 'Chegada na Chuva', zh: '雨夜抵达', ru: 'Прибытие в дождь' },
          21: { en: 'The Mirror Tower', ja: '鏡のビル', ko: '거울 빌딩', pt: 'A Torre Espelhada', zh: '镜面大楼', ru: 'Зеркальная башня' },
          22: { en: 'The Glass Room on B3', ja: 'B3のガラス部屋', ko: 'B3의 유리방', pt: 'A Sala de Vidro no B3', zh: 'B3 的玻璃房', ru: 'Стеклянная комната на B3' },
          23: { en: 'The First Layer', ja: '第1層の暗号', ko: '첫 번째 암호', pt: 'A Primeira Camada', zh: '第一层密码', ru: 'Первый слой' },
          24: { en: 'A Crew of Three', ja: '三人のチーム', ko: '3인조', pt: 'Equipe de Três', zh: '三人小队', ru: 'Команда из трёх' },
          25: { en: 'The Collector', ja: 'コレクター', ko: '수집가', pt: 'O Colecionador', zh: '收藏家', ru: 'Коллекционер' },
          26: { en: 'The Auction Hall', ja: 'オークション会場', ko: '경매장', pt: 'O Salão do Leilão', zh: '拍卖厅', ru: 'Аукционный зал' },
          27: { en: 'Lot 13', ja: '13番の出品', ko: '13번 경매품', pt: 'Lote 13', zh: '第 13 号拍品', ru: 'Лот 13' },
          28: { en: 'Death Certificate', ja: '死亡証明書', ko: '사망 증명서', pt: 'Certidão de Óbito', zh: '死亡证明', ru: 'Свидетельство о смерти' },
          29: { en: 'Under the Lantern', ja: '提灯の下の人', ko: '등불 아래의 사람', pt: 'Sob a Lanterna', zh: '灯笼下的人', ru: 'Под фонарём' },
          30: { en: 'Old Debts', ja: '古い貸し借り', ko: '묵은 빚', pt: 'Contas Antigas', zh: '旧账', ru: 'Старые счёты' },
          31: { en: 'Beneath the Store', ja: 'デパートの地下', ko: '백화점 지하', pt: 'Sob a Loja', zh: '百货公司的地下', ru: 'Под универмагом' },
          32: { en: 'The List', ja: '名簿', ko: '명단', pt: 'A Lista', zh: '名单', ru: 'Список' },
          33: { en: 'Rear Guard', ja: 'しんがり', ko: '후방 엄호', pt: 'Ficando para Trás', zh: '断后', ru: 'Прикрытие' },
          34: { en: 'The Red Heel', ja: '赤いハイヒール', ko: '빨간 하이힐', pt: 'O Salto Vermelho', zh: '红色高跟鞋', ru: 'Красная туфля' },
          35: { en: 'Back to Miami', ja: 'マイアミへ帰る', ko: '다시 마이애미로', pt: 'De Volta a Miami', zh: '回到迈阿密', ru: 'Снова в Майами' },
          36: { en: 'Server Room in the Bar', ja: 'バーの中のサーバールーム', ko: '바 안의 서버실', pt: 'Servidores no Bar', zh: '酒吧里的机房', ru: 'Серверная в баре' },
          37: { en: 'Soda on the Roof', ja: '屋上のソーダ', ko: '옥상 위의 탄산수', pt: 'Refrigerante no Terraço', zh: '屋顶上的汽水', ru: 'Газировка на крыше' },
          38: { en: 'The Private Island', ja: 'プライベートアイランド', ko: '개인 섬', pt: 'A Ilha Particular', zh: '私人岛屿', ru: 'Частный остров' },
          39: { en: 'Time to End This', ja: '終わらせる時', ko: '끝낼 시간', pt: 'Hora de Acabar com Isso', zh: '是时候结束了', ru: 'Пора с этим покончить' },
        },
        thumbs: {
          20: ['assets/ch2/story/ch2-21-p1.webp', 30],
          21: ['assets/ch2/story/ch2-22-p1.webp', 30],
          22: ['assets/ch2/story/ch2-23-p2.webp', 30],
          23: ['assets/ch2/story/ch2-24-p1.webp', 30],
          24: ['assets/ch2/story/thumb-25.webp', 30],
          25: ['assets/ch2/story/ch2-26-p1.webp', 30],
          26: ['assets/ch2/story/ch2-27-p1.webp', 30],
          27: ['assets/ch2/story/ch2-28-p2.webp', 30],
          28: ['assets/ch2/story/ch2-29-p1.webp', 30],
          29: ['assets/ch2/story/thumb-30.webp', 30],
          30: ['assets/ch2/story/ch2-31-p2.webp', 30],
          31: ['assets/ch2/story/ch2-32-p1.webp', 30],
          32: ['assets/ch2/story/ch2-33-p1.webp', 30],
          33: ['assets/ch2/story/ch2-34-p1.webp', 30],
          34: ['assets/ch2/story/thumb-35.webp', 30],
          35: ['assets/ch2/story/ch2-36-p1.webp', 30],
          36: ['assets/ch2/story/ch2-37-p1.webp', 30],
          37: ['assets/ch2/story/ch2-38-p2.webp', 30],
          38: ['assets/ch2/story/ch2-39-p1.webp', 30],
          39: ['assets/ch2/story/thumb-40.webp', 30],
        },
        // 12-02：第 21-40 集剧情（docs/ch1-storyboard-06-40.md 第 7-10 节），困难关只放视频
        story: {
          20: { pages: [
            { img: 'assets/ch2/story/ch2-21-p1.webp', bubbles: [
            { who: 'nico', at: 'tl', en: 'We have the ledgers. They\'re locked. The one person who can open them is in Tokyo.', ja: '帳簿は手に入れた。だが鍵がかかってる。開けられる人間は東京にいる。', ko: '장부는 손에 넣었어. 그런데 잠겨 있지. 열 수 있는 사람은 도쿄에 있어.', pt: 'Pegamos os livros. Estão trancados. A única pessoa que pode abri-los está em Tóquio.', zh: '账本拿到了，可它锁着。能开这把锁的人，在东京。', ru: 'Бухгалтерия у нас. Но она заперта. Единственный, кто её откроет, — в Токио.' },
            ] },
            { img: 'assets/ch2/story/ch2-21-p2.webp', bubbles: [
            { who: 'kira', at: 'tr', en: 'Mika Tanaka. Best hacker in Tokyo. Vanished three months ago.', ja: 'Mika Tanaka。東京一のハッカー。3か月前に消えた。', ko: 'Mika Tanaka. 도쿄 최고의 해커. 석 달 전에 사라졌어.', pt: 'Mika Tanaka. A melhor hacker de Tóquio. Sumiu há três meses.', zh: 'Mika Tanaka。东京最好的黑客。三个月前不见了。', ru: 'Mika Tanaka. Лучший хакер Токио. Пропала три месяца назад.' },
            { who: 'nico', at: 'bl', en: 'She didn\'t vanish. Someone locked her up.', ja: '消えたんじゃない。誰かに閉じ込められたんだ。', ko: '사라진 게 아니야. 누가 가둔 거지.', pt: 'Ela não sumiu. Alguém a trancou.', zh: '不是不见了。是被人关起来了。', ru: 'Она не пропала. Её кто-то запер.' },
            ] },
          ] },
          21: { pages: [
            { img: 'assets/ch2/story/ch2-22-p1.webp', bubbles: [
            { who: 'kira', at: 'tr', en: 'Level B3 isn\'t on any record. But the elevator goes down there twice a day.', ja: 'B3は記録にない。なのにエレベーターは毎日2回そこへ下りる。', ko: 'B3층은 기록에 없어. 그런데 엘리베이터는 매일 두 번 거기로 내려가.', pt: 'O nível B3 não existe em nenhum registro. Mas o elevador desce lá duas vezes por dia.', zh: 'B3 层没有登记。电梯却每天下去两次。', ru: 'Уровня B3 нет ни в одном документе. Но лифт спускается туда дважды в день.' },
            ] },
            { img: 'assets/ch2/story/ch2-22-p2.webp', bubbles: [
            { who: 'kira', at: 'tr', en: 'Elevator\'s on your left. Guard change in ninety seconds.', ja: 'エレベーターは左。警備の交代まで90秒。', ko: '엘리베이터는 왼쪽. 경비 교대까지 90초.', pt: 'Elevador à sua esquerda. Troca de guarda em noventa segundos.', zh: '电梯在你左边。保安换班还有九十秒。', ru: 'Лифт слева. Смена охраны через девяносто секунд.' },
            { who: 'nico', at: 'bl', en: 'Plenty.', ja: '十分だ。', ko: '충분해.', pt: 'Sobra tempo.', zh: '够了。', ru: 'Хватит с запасом.' },
            ] },
          ] },
          22: { pages: [
            { img: 'assets/ch2/story/ch2-23-p1.webp', bubbles: [
            { who: 'mika', at: 'tr', en: 'You\'re forty-one minutes late.', ja: '41分遅刻よ。', ko: '41분 늦었어.', pt: 'Você está quarenta e um minutos atrasado.', zh: '你迟到了四十一分钟。', ru: 'Ты опоздал на сорок одну минуту.' },
            { who: 'nico', at: 'bl', en: 'Book ahead next time.', ja: '次は予約してくれ。', ko: '다음엔 예약해 둬.', pt: 'Da próxima vez, marca hora.', zh: '下次提前预约。', ru: 'В следующий раз запишись заранее.' },
            ] },
            { img: 'assets/ch2/story/ch2-23-p2.webp', bubbles: [
            { who: 'mika', at: 'tl', en: 'Left. In ten seconds every camera they have goes blind.', ja: '左へ。10秒後、奴らのカメラは全部目が見えなくなる。', ko: '왼쪽. 10초 뒤면 저놈들 카메라는 전부 먹통이야.', pt: 'Esquerda. Em dez segundos todas as câmeras deles ficam cegas.', zh: '左转。十秒后，他们的摄像头全瞎。', ru: 'Налево. Через десять секунд все их камеры ослепнут.' },
            { who: 'kira', at: 'br', en: 'Move! I can\'t hold this door!', ja: '急いで！ ドアがもたない！', ko: '빨리! 문이 못 버텨!', pt: 'Anda! Não consigo segurar essa porta!', zh: '快点！门撑不住了！', ru: 'Быстрее! Я не удержу дверь!' },
            ] },
          ] },
          23: { pages: [
            { img: 'assets/ch2/story/ch2-24-p1.webp', bubbles: [
            { who: 'mika', at: 'tl', en: 'First layer\'s open. And for the record, that ambush in Miami? Nobody sold you out.', ja: '第1層は解けた。ついでに言うと、マイアミの待ち伏せは誰の裏切りでもない。', ko: '첫 번째 층은 풀렸어. 그리고 말해 두는데, 마이애미 매복은 누가 팔아넘긴 게 아니야.', pt: 'A primeira camada abriu. E só pra constar: aquela emboscada em Miami? Ninguém te entregou.', zh: '第一层解开了。顺便告诉你们：迈阿密那次伏击，不是有人出卖。', ru: 'Первый слой открыт. И к слову: та засада в Майами? Никто вас не сдавал.' },
            { who: 'mika', at: 'br', en: 'It was the deposit. The second it hit your old account, Lark\'s bank flagged it.', ja: 'あの前金よ。古い口座に入った瞬間、Larkの銀行がフラグを立てた。', ko: '그 선금이야. 네 옛 계좌에 들어온 순간 Lark의 은행이 표시를 했지.', pt: 'Foi o depósito. No segundo em que caiu na sua conta antiga, o banco do Lark marcou.', zh: '是那笔定金。钱打进旧账户的那一刻，Lark 的银行就标了红。', ru: 'Дело в задатке. Как только он упал на твой старый счёт, банк Lark его отметил.' },
            ] },
            { img: 'assets/ch2/story/ch2-24-p2.webp', bubbles: [
            { who: 'mika', at: 'tr', en: 'Lark runs an underground auction here. He sells other people\'s secrets. I\'ll get you in. One condition.', ja: 'Larkはここで地下オークションをやってる。他人の秘密を売ってるの。中に入れてあげる。条件はひとつ。', ko: 'Lark는 여기서 지하 경매를 열어. 남의 비밀을 팔지. 들어가게 해 줄게. 조건은 하나.', pt: 'O Lark faz um leilão clandestino aqui. Vende segredos dos outros. Eu ponho vocês lá dentro. Uma condição.', zh: 'Lark 在东京办地下拍卖，卖别人的秘密。我帮你们进去。条件只有一个——', ru: 'Lark проводит здесь подпольный аукцион. Продаёт чужие секреты. Я проведу вас. Одно условие.' },
            { who: 'mika', at: 'c', en: 'Tell me where Vivian Cross is.', ja: 'Vivian Crossの居場所を教えて。', ko: 'Vivian Cross가 어디 있는지 말해.', pt: 'Me diz onde está a Vivian Cross.', zh: '告诉我 Vivian Cross 在哪儿。', ru: 'Скажи, где Vivian Cross.' },
            { who: 'kira', at: 'bl', en: '...Is she always this direct?', ja: '……彼女、いつもこんなにストレート？', ko: '……쟤 원래 이렇게 직설적이야?', pt: '...Ela é sempre tão direta assim?', zh: '……她说话一直这么直接？', ru: '…Она всегда такая прямолинейная?' },
            ] },
          ] },
          24: { video: 'assets/ch2/story/ch2-v01.mp4', poster: 'assets/ch2/story/ch2-v01-poster.jpg' },
          25: { pages: [
            { img: 'assets/ch2/story/ch2-26-p1.webp', bubbles: [
            { who: 'kira', at: 'tr', en: 'Tonight you\'re a collector from Hong Kong.', ja: '今夜のあなたは香港から来たコレクター。', ko: '오늘 밤 넌 홍콩에서 온 수집가야.', pt: 'Hoje à noite você é um colecionador de Hong Kong.', zh: '今晚你是香港来的收藏家。', ru: 'Сегодня ты коллекционер из Гонконга.' },
            { who: 'nico', at: 'tl', en: 'What do I collect?', ja: '何を集めてる？', ko: '뭘 모으는데?', pt: 'Eu coleciono o quê?', zh: '我收藏什么？', ru: 'И что я коллекционирую?' },
            { who: 'kira', at: 'br', en: 'Other people\'s leverage.', ja: '他人の弱み。', ko: '남의 약점.', pt: 'As fraquezas dos outros.', zh: '别人的把柄。', ru: 'Чужой компромат.' },
            ] },
            { img: 'assets/ch2/story/ch2-26-p2.webp', bubbles: [
            { who: 'mika', at: 'bl', en: 'Invitation\'s live. Your name is Mr. Lau.', ja: '招待状は有効。あなたの名前はMr. Lau。', ko: '초대장 활성화됐어. 네 이름은 Mr. Lau야.', pt: 'O convite está valendo. Seu nome é Mr. Lau.', zh: '邀请函生效了。你的名字叫 Mr. Lau。', ru: 'Приглашение активно. Тебя зовут мистер Лау.' },
            ] },
          ] },
          26: { pages: [
            { img: 'assets/ch2/story/ch2-27-p1.webp', bubbles: [
            { who: 'nico', at: 'tl', en: 'A room full of people, every one of them here to buy someone else\'s life.', ja: '部屋中の人間が、誰かの人生を買いに来ている。', ko: '방 안 가득한 사람들, 하나같이 남의 목숨을 사러 왔지.', pt: 'Uma sala cheia de gente, todos aqui pra comprar a vida de outra pessoa.', zh: '一屋子人，每个都是来买别人命的。', ru: 'Полный зал, и каждый пришёл купить чужую жизнь.' },
            ] },
            { img: 'assets/ch2/story/ch2-27-p2.webp', bubbles: [
            { who: 'mika', at: 'tr', en: 'Seven and eight, gone. One left.', ja: '7番と8番、消えた。残りはひとつ。', ko: '7번, 8번 끝. 하나 남았어.', pt: 'Sete e oito, fora. Falta um.', zh: '七号、八号，没了。还剩一个。', ru: 'Седьмой и восьмой — всё. Остался один.' },
            { who: 'kira', at: 'bl', en: 'Leave it to me.', ja: '任せて。', ko: '나한테 맡겨.', pt: 'Deixa comigo.', zh: '交给我。', ru: 'Предоставь это мне.' },
            ] },
          ] },
          27: { pages: [
            { img: 'assets/ch2/story/ch2-28-p1.webp', bubbles: [
            { who: 'caption', at: 'tl', en: 'LOT 13. OPENING AT FIFTY MILLION.', ja: '13番。開始価格5000万。', ko: '13번. 시작가 5천만.', pt: 'LOTE 13. LANCE INICIAL: CINQUENTA MILHÕES.', zh: '13 号，起拍价五千万。', ru: 'ЛОТ 13. СТАРТ — ПЯТЬДЕСЯТ МИЛЛИОНОВ.' },
            { who: 'mika', at: 'br', en: 'Perfect timing on that bid. You\'re calmer than I expected.', ja: '入札のタイミングは完璧。思ったより冷静ね。', ko: '입찰 타이밍 완벽해. 생각보다 침착하네.', pt: 'Lance no tempo perfeito. Você é mais calmo do que eu esperava.', zh: '出价的时机很完美。你比我想的冷静。', ru: 'Идеально выбрал момент. Ты спокойнее, чем я думала.' },
            ] },
            { img: 'assets/ch2/story/ch2-28-p2.webp', bubbles: [
            { who: 'kira', at: 'tr', en: '"Calmer than expected." Of course she thinks so.', ja: '「思ったより冷静」……そりゃ彼女はそう思うでしょうね。', ko: '"생각보다 침착하네"…… 쟤는 당연히 그렇게 생각하겠지.', pt: '"Mais calmo do que eu esperava." Claro que ela acha isso.', zh: '“很冷静”……她当然这么觉得。', ru: '«Спокойнее, чем я думала». Ну конечно, она так считает.' },
            ] },
          ] },
          28: { pages: [
            { img: 'assets/ch2/story/ch2-29-p1.webp', bubbles: [
            { who: 'nico', at: 'tl', en: 'Vivian Cross. Date of death: three days ago.', ja: 'Vivian Cross。死亡日：3日前。', ko: 'Vivian Cross. 사망일: 사흘 전.', pt: 'Vivian Cross. Data da morte: três dias atrás.', zh: 'Vivian Cross。死亡日期：三天前。', ru: 'Vivian Cross. Дата смерти: три дня назад.' },
            ] },
            { img: 'assets/ch2/story/ch2-29-p2.webp', bubbles: [
            { who: 'mika', at: 'tr', en: 'The paper\'s fake. That watermark was printed last week.', ja: 'その書類は偽物。透かしは先週印刷されたもの。', ko: '그 서류 가짜야. 워터마크가 지난주에 찍힌 거야.', pt: 'O papel é falso. Essa marca d\'água foi impressa semana passada.', zh: '纸是假的。水印是上周才印的。', ru: 'Бумага поддельная. Водяной знак напечатан на прошлой неделе.' },
            { who: 'kira', at: 'bl', en: 'Nico. You hear that? It\'s fake.', ja: 'Nico、聞こえた？ 偽物だって。', ko: 'Nico, 들었어? 가짜래.', pt: 'Nico. Ouviu? É falso.', zh: 'Nico，听见了吗？是假的。', ru: 'Nico. Слышишь? Это подделка.' },
            ] },
          ] },
          29: { video: 'assets/ch2/story/ch2-v02.mp4', poster: 'assets/ch2/story/ch2-v02-poster.jpg' },
          30: { pages: [
            { img: 'assets/ch2/story/ch2-31-p1.webp', bubbles: [
            { who: 'mika', at: 'tl', en: 'Three years ago you sold my crew to Lark.', ja: '3年前、あなたは私のチームをLarkに売った。', ko: '3년 전에 넌 내 팀을 Lark한테 팔았어.', pt: 'Três anos atrás você vendeu minha equipe pro Lark.', zh: '三年前，你把我的团队卖给了 Lark。', ru: 'Три года назад ты сдала мою команду Lark.' },
            { who: 'vivian', at: 'tr', en: 'I sold names. Your life was the one I kept off the list.', ja: '売ったのは名前だけ。あなたの命はリストから外しておいた。', ko: '내가 판 건 이름이야. 네 목숨은 내가 명단에서 뺐어.', pt: 'Eu vendi nomes. A sua vida foi a que eu deixei fora da lista.', zh: '我卖的是名字。你的命，是我留的。', ru: 'Я продала имена. Твою жизнь я из списка вычеркнула.' },
            { who: 'kira', at: 'bl', en: 'Enough. Both of you, sit.', ja: 'もういい。二人とも座って。', ko: '그만. 둘 다 앉아.', pt: 'Chega. As duas, sentem.', zh: '够了。都给我坐下。', ru: 'Хватит. Обе — сели.' },
            ] },
            { img: 'assets/ch2/story/ch2-31-p2.webp', bubbles: [
            { who: 'vivian', at: 'tl', en: 'He has a vault in Tokyo. The list is in it. Everyone who works for him.', ja: '彼は東京に金庫を持ってる。リストはそこ。彼のために働く全員の。', ko: '그는 도쿄에 금고가 있어. 명단이 그 안에 있지. 그를 위해 일하는 모든 사람.', pt: 'Ele tem um cofre em Tóquio. A lista está lá. Todo mundo que trabalha pra ele.', zh: '东京有他的保险库。名单在里面——所有给他干活的人。', ru: 'У него в Токио хранилище. Список там. Все, кто на него работает.' },
            { who: 'nico', at: 'tr', en: 'Including you.', ja: 'お前も含めて。', ko: '너도 포함해서.', pt: 'Inclusive você.', zh: '包括你。', ru: 'Включая тебя.' },
            { who: 'vivian', at: 'br', en: 'Including me.', ja: '私も含めて。', ko: '나도 포함해서.', pt: 'Inclusive eu.', zh: '包括我。', ru: 'Включая меня.' },
            ] },
          ] },
          31: { pages: [
            { img: 'assets/ch2/story/ch2-32-p1.webp', bubbles: [
            { who: 'vivian', at: 'tl', en: 'Fourth basement. The elevator doesn\'t go there and the stairs are sealed.', ja: '地下4階。エレベーターは行かないし、階段は封鎖されてる。', ko: '지하 4층. 엘리베이터는 안 가고, 계단은 막혀 있어.', pt: 'Quarto subsolo. O elevador não vai até lá e a escada está lacrada.', zh: '地下四层。电梯不到，楼梯被封了。', ru: 'Четвёртый подземный этаж. Лифт туда не ходит, лестница заварена.' },
            ] },
            { img: 'assets/ch2/story/ch2-32-p2.webp', bubbles: [
            { who: 'kira', at: 'tr', en: 'You two are in sync.', ja: '二人、息が合ってるね。', ko: '너희 둘 호흡 잘 맞네.', pt: 'Vocês duas estão em sintonia.', zh: '你们俩挺合拍。', ru: 'Вы двое на одной волне.' },
            { who: 'nico', at: 'bl', en: 'She opens the doors. You get us out. We don\'t work without either of you.', ja: '彼女がドアを開けて、お前が俺たちを連れ出す。どっちが欠けても成り立たない。', ko: '쟤는 문을 열고, 넌 우릴 빼내. 둘 중 하나라도 없으면 안 돼.', pt: 'Ela abre as portas. Você tira a gente de lá. Sem qualquer uma de vocês, não funciona.', zh: '她开门，你带我们出去。少一个都不行。', ru: 'Она открывает двери. Ты нас выводишь. Без любой из вас ничего не выйдет.' },
            ] },
          ] },
          32: { pages: [
            { img: 'assets/ch2/story/ch2-33-p1.webp', bubbles: [
            { who: 'nico', at: 'tl', en: 'This lock is nineteen years old. He never changes his locks.', ja: '19年前の錠だ。あいつは錠を絶対に替えない。', ko: '19년 된 자물쇠야. 그는 자물쇠를 절대 안 바꿔.', pt: 'Essa fechadura tem dezenove anos. Ele nunca troca as fechaduras.', zh: '十九年前的锁。他从来不换锁。', ru: 'Этому замку девятнадцать лет. Он никогда не меняет замки.' },
            ] },
            { img: 'assets/ch2/story/ch2-33-p2.webp', bubbles: [
            { who: 'vivian', at: 'tr', en: 'My name\'s on the last page. There\'s a line under it.', ja: '私の名前は最後のページ。下に線が引いてある。', ko: '내 이름은 마지막 장에 있어. 밑에 줄이 그어져 있고.', pt: 'Meu nome está na última página. Tem uma linha embaixo.', zh: '我的名字在最后一页。下面画了一条线。', ru: 'Моё имя на последней странице. Под ним черта.' },
            { who: 'nico', at: 'tl', en: 'Meaning?', ja: 'どういう意味だ？', ko: '무슨 뜻이야?', pt: 'O que significa?', zh: '什么意思？', ru: 'Что это значит?' },
            { who: 'vivian', at: 'br', en: 'Meaning I\'ve already been taken care of.', ja: '私はもう始末済みってこと。', ko: '나는 이미 처리됐다는 뜻이지.', pt: 'Significa que eu já fui resolvida.', zh: '意思是，我已经被处理掉了。', ru: 'Значит, со мной уже разобрались.' },
            ] },
          ] },
          33: { pages: [
            { img: 'assets/ch2/story/ch2-34-p1.webp', bubbles: [
            { who: 'vivian', at: 'tr', en: 'Staff corridor, straight to the end!', ja: '従業員通路、突き当たりまで真っすぐ！', ko: '직원 통로, 끝까지 직진!', pt: 'Corredor de funcionários, direto até o fim!', zh: '员工通道，直走到底！', ru: 'Служебный коридор, прямо до конца!' },
            ] },
            { img: 'assets/ch2/story/ch2-34-p2.webp', bubbles: [
            { who: 'vivian', at: 'tr', en: 'Go. This time I\'m the one who stays.', ja: '行って。今度は私が残る番。', ko: '가. 이번엔 내가 남을 차례야.', pt: 'Vai. Desta vez sou eu que fico.', zh: '走。这次换我挡。', ru: 'Уходи. В этот раз остаюсь я.' },
            { who: 'nico', at: 'bl', en: 'Vivian—', ja: 'Vivian——', ko: 'Vivian——', pt: 'Vivian—', zh: 'Vivian——', ru: 'Vivian—' },
            ] },
          ] },
          34: { video: 'assets/ch2/story/ch2-v03.mp4', poster: 'assets/ch2/story/ch2-v03-poster.jpg' },
          35: { pages: [
            { img: 'assets/ch2/story/ch2-36-p1.webp', bubbles: [
            { who: 'nico', at: 'tl', en: 'I flew home with one of her shoes. The other one stayed in a Tokyo river.', ja: '彼女の靴を片方だけ持って帰った。もう片方は東京の川の底だ。', ko: '그녀의 구두 한 짝을 들고 돌아왔어. 다른 한 짝은 도쿄의 강에 남았지.', pt: 'Voltei pra casa com um dos sapatos dela. O outro ficou num rio de Tóquio.', zh: '我带着她的一只鞋回家。另一只，留在东京的河里。', ru: 'Я улетел домой с одной её туфлей. Вторая осталась в реке Токио.' },
            ] },
            { img: 'assets/ch2/story/ch2-36-p2.webp', bubbles: [
            { who: 'mika', at: 'tr', en: '...It\'s too bright.', ja: '……まぶしすぎる。', ko: '……너무 눈부셔.', pt: '...Está claro demais.', zh: '……太亮了。', ru: '…Слишком ярко.' },
            { who: 'kira', at: 'bl', en: 'Welcome to Miami.', ja: 'マイアミへようこそ。', ko: '마이애미에 온 걸 환영해.', pt: 'Bem-vinda a Miami.', zh: '欢迎来到迈阿密。', ru: 'Добро пожаловать в Майами.' },
            ] },
          ] },
          36: { pages: [
            { img: 'assets/ch2/story/ch2-37-p1.webp', bubbles: [
            { who: 'kira', at: 'tl', en: 'If my dad knew this place turned into a server room...', ja: '父さんがここがサーバールームになったって知ったら……', ko: '아빠가 여기가 서버실이 된 걸 알면……', pt: 'Se o meu pai soubesse que isso virou uma sala de servidores...', zh: '我爸要是知道这里变成了机房……', ru: 'Если бы папа знал, что тут теперь серверная…' },
            { who: 'mika', at: 'br', en: 'He\'d say the Wi-Fi is terrible.', ja: 'Wi-Fiがひどいって言うわね。', ko: '와이파이가 형편없다고 하시겠지.', pt: 'Ia dizer que o Wi-Fi é péssimo.', zh: '他会觉得 Wi-Fi 太差。', ru: 'Сказал бы, что Wi-Fi ужасный.' },
            ] },
            { img: 'assets/ch2/story/ch2-37-p2.webp', bubbles: [
            { who: 'mika', at: 'bl', en: 'I\'m in. Lark\'s private line.', ja: '入った。Larkの専用回線。', ko: '들어갔어. Lark의 개인 회선이야.', pt: 'Entrei. A linha particular do Lark.', zh: '我进去了。Lark 的私人线路。', ru: 'Я внутри. Личная линия Lark.' },
            ] },
          ] },
          37: { pages: [
            { img: 'assets/ch2/story/ch2-38-p1.webp', bubbles: [
            { who: 'mika', at: 'tl', en: 'I\'m bad at this. ...He looks at you differently than he looks at me.', ja: 'こういうの苦手なの。……彼、あなたを見る目は私を見る目と違う。', ko: '난 이런 거 못해. ……그가 널 보는 눈은 날 보는 눈이랑 달라.', pt: 'Sou ruim nisso. ...Ele olha pra você de um jeito diferente de como olha pra mim.', zh: '我不擅长这种事。……他看你的时候，和看我不一样。', ru: 'Я в этом не сильна. …Он смотрит на тебя не так, как на меня.' },
            { who: 'kira', at: 'tr', en: '(laughing) Are you trying to comfort me?', ja: '（笑）慰めてくれてるの？', ko: '(웃으며) 지금 나 위로하는 거야?', pt: '(rindo) Você está tentando me consolar?', zh: '（笑）你这是在安慰我？', ru: '(смеясь) Ты меня утешаешь?' },
            { who: 'mika', at: 'bl', en: 'I\'m stating a fact.', ja: '事実を述べてるだけ。', ko: '사실을 말하는 거야.', pt: 'Estou constatando um fato.', zh: '是在陈述事实。', ru: 'Я констатирую факт.' },
            ] },
            { img: 'assets/ch2/story/ch2-38-p2.webp', bubbles: [
            { who: 'nico', at: 'tl', en: 'His calls bounce around half the world. But they have to land somewhere.', ja: 'あいつの電話は世界の半分を経由する。でもどこかには着地する。', ko: '그의 통화는 세상 절반을 돌아다녀. 하지만 어딘가엔 떨어지게 돼 있어.', pt: 'As ligações dele rodam meio mundo. Mas uma hora precisam pousar.', zh: '他的电话绕了半个世界。可总有一个地方要落地。', ru: 'Его звонки облетают полмира. Но где-то им приходится приземляться.' },
            ] },
          ] },
          38: { pages: [
            { img: 'assets/ch2/story/ch2-39-p1.webp', bubbles: [
            { who: 'mika', at: 'tl', en: 'Every call ends up routing back here.', ja: '全部の通話が、最後はここに戻ってくる。', ko: '모든 통화가 결국 여기로 돌아와.', pt: 'Toda ligação acaba voltando pra cá.', zh: '所有通话，最后都绕回这里。', ru: 'Все звонки в итоге сходятся сюда.' },
            ] },
            { img: 'assets/ch2/story/ch2-39-p2.webp', bubbles: [
            { who: 'nico', at: 'bl', en: 'Two people he owes. He pays for both.', ja: 'あいつには借りが二人分ある。まとめて払わせる。', ko: '그가 빚진 사람은 둘. 둘 다 갚게 할 거야.', pt: 'Ele deve a duas pessoas. Vai pagar pelas duas.', zh: '两个人欠我们的。一起还。', ru: 'Он должен за двоих. Заплатит за обоих.' },
            ] },
          ] },
          39: { video: 'assets/ch2/story/ch2-v04.mp4', poster: 'assets/ch2/story/ch2-v04-poster.jpg' },
        },
        // 占位图：照片 1-16（第 21-24、26-29、31-34、36-39 关）；视频还没做
        photos: Array.from({ length: 16 }, (_, k) => 'assets/ch2/photo' + (k + 1) + '.svg'),
        videos: Array(4).fill(null),
      },
      // 12-03 用户：第 3 章改名 PARIS GOLD（剧情在巴黎）。背景暂时还是 2 号金色海滩
      {
        id: 'ch3', name: 'PARIS GOLD', bg: 2, girl: MARGAUX_GIRL,
        // 12-05：第 41-60 集剧情（docs/ch3-storyboard-41-60.md），40 页插画 + 4 段视频，6 语对白，每集标题和缩略图。困难关（45、50、55、60）只放视频。
        titles: {
          40: { en: 'The Empty Island', ja: '空っぽの島', ko: '텅 빈 섬', pt: 'A Ilha Vazia', zh: '空岛', ru: 'Пустой остров' },
          41: { en: 'Montmartre', ja: 'モンマルトル', ko: '몽마르트르', pt: 'Montmartre', zh: '蒙马特', ru: 'Монмартр' },
          42: { en: 'The Forger', ja: '贋作師', ko: '위작가', pt: 'A Falsificadora', zh: '假画师', ru: 'Мастер подделок' },
          43: { en: 'Sale Night', ja: '売り立ての夜', ko: '판매의 밤', pt: 'Noite de Venda', zh: '售画之夜', ru: 'Вечер продажи' },
          44: { en: 'First Stroke', ja: '最初の一筆', ko: '첫 번째 붓질', pt: 'A Primeira Pincelada', zh: '第一笔', ru: 'Первый мазок' },
          45: { en: 'The Rooftop', ja: '屋上', ko: '옥상', pt: 'O Terraço', zh: '屋顶', ru: 'Крыша' },
          46: { en: 'Painting Within a Painting', ja: '絵の中の絵', ko: '그림 속의 그림', pt: 'Quadro dentro do Quadro', zh: '画中画', ru: 'Картина в картине' },
          47: { en: 'The Vault Below', ja: '地下金庫', ko: '지하 금고', pt: 'O Cofre Subterrâneo', zh: '地下金库', ru: 'Подземное хранилище' },
          48: { en: 'The Ledgers', ja: '帳簿', ko: '장부', pt: 'Os Livros-Caixa', zh: '账本', ru: 'Бухгалтерские книги' },
          49: { en: 'A New Portrait', ja: '新しい肖像', ko: '새 초상화', pt: 'Um Novo Retrato', zh: '新画像', ru: 'Новый портрет' },
          50: { en: 'The Night Train', ja: '夜行列車', ko: '야간열차', pt: 'O Trem Noturno', zh: '夜车', ru: 'Ночной поезд' },
          51: { en: 'Vivian', ja: 'Vivian', ko: 'Vivian', pt: 'Vivian', zh: 'Vivian', ru: 'Vivian' },
          52: { en: 'Five of Us', ja: '五人', ko: '다섯 사람', pt: 'Nós Cinco', zh: '五个人', ru: 'Нас пятеро' },
          53: { en: 'The Bunker', ja: '地下壕', ko: '벙커', pt: 'O Bunker', zh: '地堡', ru: 'Бункер' },
          54: { en: 'The Floodgate', ja: '水門', ko: '수문', pt: 'A Comporta', zh: '闸门', ru: 'Шлюз' },
          55: { en: 'The Big Fight', ja: '大げんか', ko: '큰 싸움', pt: 'A Grande Briga', zh: '大吵', ru: 'Большая ссора' },
          56: { en: 'Driving Lesson', ja: '運転レッスン', ko: '운전 연습', pt: 'Aula de Direção', zh: '学开车', ru: 'Урок вождения' },
          57: { en: 'The Sister', ja: '妹', ko: '동생', pt: 'A Irmã', zh: '妹妹', ru: 'Сестра' },
          58: { en: 'Say It', ja: '言葉にする', ko: '말하기', pt: 'Dizer em Voz Alta', zh: '表白', ru: 'Сказать вслух' },
          59: { en: 'Homecoming', ja: '帰郷', ko: '귀환', pt: 'A Volta para Casa', zh: '回家', ru: 'Возвращение' },
        },
        thumbs: {
          40: ['assets/ch3/story/ch3-41-p1.webp', 30],
          41: ['assets/ch3/story/ch3-42-p1.webp', 30],
          42: ['assets/ch3/story/ch3-43-p1.webp', 30],
          43: ['assets/ch3/story/ch3-44-p1.webp', 30],
          44: ['assets/ch3/story/thumb-45.webp', 30],
          45: ['assets/ch3/story/ch3-46-p1.webp', 30],
          46: ['assets/ch3/story/ch3-47-p2.webp', 30],
          47: ['assets/ch3/story/ch3-48-p1.webp', 25],
          48: ['assets/ch3/story/ch3-49-p1.webp', 30],
          49: ['assets/ch3/story/thumb-50.webp', 30],
          50: ['assets/ch3/story/ch3-51-p1.webp', 30],
          51: ['assets/ch3/story/ch3-52-p1.webp', 30],
          52: ['assets/ch3/story/ch3-53-p1.webp', 30],
          53: ['assets/ch3/story/ch3-54-p2.webp', 30],
          54: ['assets/ch3/story/thumb-55.webp', 30],
          55: ['assets/ch3/story/ch3-56-p1.webp', 30],
          56: ['assets/ch3/story/ch3-57-p1.webp', 30],
          57: ['assets/ch3/story/ch3-58-p1.webp', 20],
          58: ['assets/ch3/story/ch3-59-p1.webp', 30],
          59: ['assets/ch3/story/thumb-60.webp', 30],
        },
        story: {
          40: { pages: [
            { img: 'assets/ch3/story/ch3-41-p1.webp', bubbles: [
            { who: 'kira', at: 'tr', en: 'Too quiet.', ja: '静かすぎる。', ko: '너무 조용해.', pt: 'Quieto demais.', zh: '太安静了。', ru: 'Слишком тихо.' },
            ] },
            { img: 'assets/ch3/story/ch3-41-p2.webp', bubbles: [
            { who: 'mika', at: 'tl', en: 'The coffee\'s still hot. He just left.', ja: 'コーヒーがまだ温かい。さっきまでいたのよ。', ko: '커피가 아직 뜨거워. 방금 떠났어.', pt: 'O café ainda está quente. Ele acabou de sair.', zh: '咖啡还是热的。他刚走。', ru: 'Кофе ещё горячий. Он только что ушёл.' },
            { who: 'nico', at: 'bl', en: 'He knew we were coming.', ja: '俺たちが来るのを知ってたんだ。', ko: '우리가 올 걸 알고 있었어.', pt: 'Ele sabia que a gente vinha.', zh: '他知道我们要来。', ru: 'Он знал, что мы придём.' },
            ] },
          ] },
          41: { pages: [
            { img: 'assets/ch3/story/ch3-42-p1.webp', bubbles: [
            { who: 'nico', at: 'tl', en: 'Every painting in this catalogue passed through this shop.', ja: 'このカタログの絵は、全部この店を通ってる。', ko: '이 도록에 실린 그림은 전부 이 가게를 거쳤어.', pt: 'Toda pintura deste catálogo passou por esta loja.', zh: '图录里的画，全是这一家修的。', ru: 'Каждая картина из этого каталога прошла через эту мастерскую.' },
            ] },
            { img: 'assets/ch3/story/ch3-42-p2.webp', bubbles: [
            { who: 'margaux', at: 'tr', en: 'Bonjour. Don\'t stand in the doorway, your shadows are ruining my painting.', ja: 'Bonjour。戸口に立たないで、あなたたちの影で絵が台無しよ。', ko: 'Bonjour. 문간에 서 있지 마요, 당신들 그림자가 내 그림을 망치고 있으니까.', pt: 'Bonjour. Não fiquem na porta, as sombras de vocês estão estragando meu quadro.', zh: 'Bonjour。别站在门口，影子会弄脏我的画。', ru: 'Bonjour. Не стойте в дверях, ваши тени портят мою картину.' },
            { who: 'margaux', at: 'br', en: 'This one is genuine. For another ten minutes, anyway.', ja: 'この絵は本物よ。あと十分だけはね。', ko: '이 그림은 진품이에요. 앞으로 십 분 동안은요.', pt: 'Este é genuíno. Pelo menos pelos próximos dez minutos.', zh: '这幅是真迹。至少再过十分钟它是。', ru: 'Эта — подлинник. По крайней мере ещё минут десять.' },
            ] },
          ] },
          42: { pages: [
            { img: 'assets/ch3/story/ch3-43-p1.webp', bubbles: [
            { who: 'margaux', at: 'tr', en: 'Lark\'s money gets clean through my paintings. The real ones go to the bank as collateral. The fakes hang in the Vauban studio and keep selling, again and again, to his own people.', ja: 'Larkの金は、私の絵で洗われてるの。本物は担保として銀行へ。偽物はVauban画室に掛けられて、彼自身の仲間に何度も売られ続ける。', ko: 'Lark의 돈은 내 그림으로 세탁돼요. 진품은 담보로 은행에 가고, 위작은 Vauban 화실에 걸려서 그의 사람들에게 계속 되팔리죠.', pt: 'O dinheiro do Lark é lavado pelas minhas pinturas. As verdadeiras vão para o banco como garantia. As falsas ficam no ateliê Vauban, sendo vendidas de novo e de novo para o pessoal dele.', zh: 'Lark 的钱，是我的画洗白的。真画押给银行，假画挂在 Vauban 画室里，一遍一遍地卖给他自己的人。', ru: 'Деньги Lark отмываются через мои картины. Настоящие уходят в банк под залог. Подделки висят в студии Vauban и продаются снова и снова его же людям.' },
            ] },
            { img: 'assets/ch3/story/ch3-43-p2.webp', bubbles: [
            { who: 'margaux', at: 'tr', en: 'I\'ll help you. One condition: my sister Élodie\'s passport is in his drawer.', ja: '手を貸すわ。条件はひとつ。妹のÉlodieのパスポートが、彼の引き出しの中にあるの。', ko: '도와드리죠. 조건은 하나, 제 동생 Élodie의 여권이 그의 서랍 속에 있어요.', pt: 'Eu ajudo vocês. Uma condição: o passaporte da minha irmã Élodie está na gaveta dele.', zh: '我帮你们。条件：我妹妹 Élodie 的护照在他手里。', ru: 'Я помогу. Одно условие: паспорт моей сестры Élodie лежит у него в ящике.' },
            { who: 'nico', at: 'tl', en: 'Is that the truth?', ja: '本当のことか？', ko: '사실이야?', pt: 'Isso é verdade?', zh: '你说的是真话？', ru: 'Это правда?' },
            { who: 'margaux', at: 'br', en: 'Darling, in my line of work, the truth is the forgery.', ja: 'ダーリン、私の仕事では、本当のことこそ偽物なの。', ko: '자기, 내 일에서는 진실이 오히려 위작이야.', pt: 'Querido, no meu ramo, a verdade é que é a falsificação.', zh: '亲爱的，我这一行，真话才是赝品。', ru: 'Дорогой, в моём ремесле правда — это подделка.' },
            ] },
          ] },
          43: { pages: [
            { img: 'assets/ch3/story/ch3-44-p1.webp', bubbles: [
            { who: 'margaux', at: 'tr', en: 'Smile, darling. Tonight we\'re a couple.', ja: '笑って、ダーリン。今夜の私たちは恋人同士よ。', ko: '웃어요, 자기. 오늘 밤 우린 연인이야.', pt: 'Sorria, querido. Hoje à noite somos um casal.', zh: 'Darling，笑一下。今晚我们是一对。', ru: 'Улыбнись, дорогой. Сегодня мы пара.' },
            ] },
            { img: 'assets/ch3/story/ch3-44-p2.webp', bubbles: [
            { who: 'mika', at: 'tl', en: 'I own their sales system. Kira, why so quiet?', ja: '向こうの取引システムは私が掌握した。Kira、どうして黙ってるの？', ko: '저쪽 거래 시스템은 내가 장악했어. Kira, 왜 말이 없어?', pt: 'Assumi o sistema de vendas deles. Kira, por que tão calada?', zh: '他们的成交系统我接管了。Kira，你怎么不说话？', ru: 'Их систему продаж я взяла под контроль. Kira, почему ты молчишь?' },
            { who: 'kira', at: 'br', en: 'I\'m watching the door.', ja: 'ドアを見張ってるの。', ko: '문을 보고 있어.', pt: 'Estou vigiando a porta.', zh: '我在看门口。', ru: 'Слежу за дверью.' },
            ] },
          ] },
          44: { video: 'assets/ch3/story/ch3-v01.mp4', poster: 'assets/ch3/story/ch3-v01-poster.jpg' },
          45: { pages: [
            { img: 'assets/ch3/story/ch3-46-p1.webp', bubbles: [
            { who: 'kira', at: 'tr', en: 'How did a tracker end up in your frame?', ja: 'どうして追跡器があなたの額縁に入ってたの？', ko: '어떻게 추적기가 네 액자 안에 있었던 거야?', pt: 'Como um rastreador foi parar na sua moldura?', zh: '追踪器怎么会在你的画框里？', ru: 'Как жучок оказался в твоей раме?' },
            ] },
            { img: 'assets/ch3/story/ch3-46-p2.webp', bubbles: [
            { who: 'mika', at: 'tl', en: 'The tracker belongs to the Vauban studio. The serial matches. It wasn\'t her.', ja: '追跡器はVauban画室のもの。シリアルが一致した。彼女じゃない。', ko: '추적기는 Vauban 화실 거야. 일련번호가 맞아. 그녀가 아니야.', pt: 'O rastreador é do ateliê Vauban. O número de série bate. Não foi ela.', zh: '追踪器是 Vauban 画室自己的。序列号对得上。不是她。', ru: 'Жучок принадлежит студии Vauban. Серийный номер совпал. Это не она.' },
            { who: 'margaux', at: 'br', en: 'You asked, darling, with your eyes. I steal paintings. Not people.', ja: '目で訊いたでしょ、ダーリン。私が盗むのは絵。人じゃないわ。', ko: '눈으로 물었잖아, 자기. 난 그림을 훔치지, 사람을 훔치진 않아.', pt: 'Você perguntou, querida, com os olhos. Eu roubo quadros. Não pessoas.', zh: '你问了，亲爱的，用你的眼睛。我只偷画，不偷人。', ru: 'Ты спросила, дорогая, глазами. Я краду картины. Не людей.' },
            ] },
          ] },
          46: { pages: [
            { img: 'assets/ch3/story/ch3-47-p1.webp', bubbles: [
            { who: 'margaux', at: 'tr', en: 'The bank checks paperwork, not paint. Get the paper right and nobody cares what\'s true.', ja: '銀行が調べるのは書類で、絵じゃない。書類さえ合ってれば、真実なんて誰も気にしない。', ko: '은행이 확인하는 건 서류지 그림이 아니야. 서류만 맞으면 진실이 뭔지 아무도 신경 안 써.', pt: 'O banco confere papelada, não tinta. Acerte o papel e ninguém liga pro que é verdade.', zh: '银行验的是纸，不是画。纸对了，真假无所谓。', ru: 'Банк проверяет бумаги, а не краску. Если бумаги в порядке, никому нет дела до правды.' },
            { who: 'mika', at: 'bl', en: 'The chip\'s in the lining. The moment it\'s in their vault, I\'m in their door system.', ja: 'チップは裏張りの中。絵が金庫室に入った瞬間、私は向こうのドアシステムに入れる。', ko: '칩은 안감 속에 있어. 그림이 금고에 들어가는 순간, 난 저쪽 출입 시스템에 들어가.', pt: 'O chip está no forro. No instante em que estiver no cofre, entro no sistema de portas deles.', zh: '芯片在夹层里。画一进金库，我就进了他们的门禁。', ru: 'Чип в подкладке. Как только картина окажется в их хранилище, я окажусь в их системе дверей.' },
            ] },
            { img: 'assets/ch3/story/ch3-47-p2.webp', bubbles: [
            { who: 'kira', at: 'tr', en: 'Which one\'s the real one?', ja: 'どれが本物？', ko: '어느 게 진짜야?', pt: 'Qual é a verdadeira?', zh: '哪张是真的？', ru: 'Какая из них настоящая?' },
            { who: 'margaux', at: 'br', en: 'Good question.', ja: 'いい質問ね。', ko: '좋은 질문이야.', pt: 'Boa pergunta.', zh: '问得好。', ru: 'Хороший вопрос.' },
            ] },
          ] },
          47: { pages: [
            { img: 'assets/ch3/story/ch3-48-p1.webp', bubbles: [
            { who: 'nico', at: 'tl', en: 'Relax your face. We\'re just movers.', ja: '顔の力を抜け。俺たちはただの運び屋だ。', ko: '표정 풀어. 우린 그냥 짐 나르는 사람이야.', pt: 'Relaxa essa cara. Somos só carregadores.', zh: '表情放松。我们只是搬运工。', ru: 'Расслабь лицо. Мы просто грузчики.' },
            ] },
            { img: 'assets/ch3/story/ch3-48-p2.webp', bubbles: [
            { who: 'kira', at: 'tr', en: 'You were too convincing tonight.', ja: '今夜のあなた、演技が上手すぎた。', ko: '오늘 밤 너 너무 그럴듯하더라.', pt: 'Você foi convincente demais hoje.', zh: '你今晚演得太像了。', ru: 'Ты сегодня был слишком убедителен.' },
            { who: 'nico', at: 'tl', en: 'That was an act.', ja: 'あれは演技だ。', ko: '그건 연기였어.', pt: 'Foi atuação.', zh: '那是演的。', ru: 'Это была игра.' },
            { who: 'kira', at: 'br', en: 'I know. I just hate it.', ja: 'わかってる。それでも嫌なの。', ko: '알아. 그래도 싫어.', pt: 'Eu sei. Só odeio isso.', zh: '我知道。我就是不爽。', ru: 'Знаю. Просто ненавижу это.' },
            { who: 'nico', at: 'bl', en: 'It\'s open. Go.', ja: '開いた。行くぞ。', ko: '열렸어. 가.', pt: 'Abriu. Vai.', zh: '门开了。走。', ru: 'Открыто. Пошли.' },
            ] },
          ] },
          48: { pages: [
            { img: 'assets/ch3/story/ch3-49-p1.webp', bubbles: [
            { who: 'nico', at: 'tl', en: 'All of his money ran through this one room.', ja: 'あいつの金は、全部この一室を通ってる。', ko: '그의 돈은 전부 이 방 하나를 거쳐 갔어.', pt: 'Todo o dinheiro dele passou por esta única sala.', zh: '他所有的钱，都从这一间屋子里过。', ru: 'Все его деньги прошли через эту одну комнату.' },
            ] },
            { img: 'assets/ch3/story/ch3-49-p2.webp', bubbles: [
            { who: 'kira', at: 'tr', en: 'The last page... the next payment settles in Berlin.', ja: '最後のページ……次の支払いは、ベルリンで決済される。', ko: '마지막 장…… 다음 거래 대금은 베를린에서 결제돼.', pt: 'Última página... o próximo pagamento é liquidado em Berlim.', zh: '最后一页……下一笔钱，在柏林交割。', ru: 'Последняя страница… следующий платёж пройдёт в Берлине.' },
            ] },
          ] },
          49: { video: 'assets/ch3/story/ch3-v02.mp4', poster: 'assets/ch3/story/ch3-v02-poster.jpg' },
          50: { pages: [
            { img: 'assets/ch3/story/ch3-51-p1.webp', bubbles: [
            { who: 'nico', at: 'tl', en: 'Board. We\'ll be in Berlin by morning.', ja: '乗れ。朝にはベルリンだ。', ko: '타. 아침이면 베를린이야.', pt: 'Embarquem. Amanhã de manhã estamos em Berlim.', zh: '上车。天亮就到柏林。', ru: 'Садимся. К утру будем в Берлине.' },
            ] },
            { img: 'assets/ch3/story/ch3-51-p2.webp', bubbles: [
            { who: 'margaux', at: 'tr', en: 'Élodie is in an old Berlin bunker. Now it\'s Lark\'s data center. She authenticates paintings for them.', ja: 'Élodieはベルリンの古い防空壕にいる。今はLarkのデータセンターよ。彼らのために絵の真贋を鑑定させられてる。', ko: 'Élodie는 베를린의 낡은 방공호에 있어. 지금은 Lark의 데이터 센터지. 그들을 위해 그림을 감정하고 있어.', pt: 'A Élodie está num velho bunker em Berlim. Agora é o centro de dados do Lark. Ela autentica quadros para eles.', zh: 'Élodie 在柏林一座旧防空洞里，现在是 Lark 的数据中心。她替他们鉴定画。', ru: 'Élodie в старом берлинском бункере. Теперь это дата-центр Lark. Она проверяет подлинность картин для них.' },
            { who: 'mika', at: 'tl', en: 'Your paintings fool people. They don\'t fool data.', ja: 'あなたの絵は人は騙せても、データは騙せない。', ko: '네 그림은 사람은 속여도 데이터는 못 속여.', pt: 'Suas pinturas enganam pessoas. Não enganam dados.', zh: '你的画骗得了人，骗不了数据。', ru: 'Твои картины обманывают людей. Данные они не обманут.' },
            { who: 'margaux', at: 'br', en: 'The day data can\'t fool the eye, you\'ll understand art.', ja: 'データが目を騙せなくなる日が来たら、あなたにも芸術がわかるわ。', ko: '데이터가 눈을 속이지 못하게 되는 날, 넌 예술이 뭔지 알게 될 거야.', pt: 'No dia em que os dados não enganarem o olho, você vai entender o que é arte.', zh: '数据骗不过眼睛的那天，你就懂什么叫艺术了。', ru: 'В тот день, когда данные не смогут обмануть глаз, ты поймёшь, что такое искусство.' },
            ] },
          ] },
          51: { pages: [
            { img: 'assets/ch3/story/ch3-52-p1.webp', bubbles: [
            { who: 'nico', at: 'tl', en: '...Vivian.', ja: '……Vivian。', ko: '……Vivian.', pt: '...Vivian.', zh: '……Vivian。', ru: '…Vivian.' },
            ] },
            { img: 'assets/ch3/story/ch3-52-p2.webp', bubbles: [
            { who: 'vivian', at: 'tr', en: 'I ordered that portrait. A memorial for Lark\'s eyes. So he\'d think I was dead.', ja: 'あの絵を注文したのは私。Larkに見せる遺影よ。私が死んだと思わせるために。', ko: '그 그림은 내가 주문했어. Lark의 눈을 속일 영정이야. 내가 죽었다고 믿게 하려고.', pt: 'Fui eu que encomendei aquele retrato. Um retrato fúnebre para os olhos do Lark. Para ele achar que eu estava morta.', zh: '那幅画是我订的。给 Lark 看的遗像。让他以为我死了。', ru: 'Тот портрет заказала я. Поминальный портрет для глаз Lark. Чтобы он думал, что я мертва.' },
            { who: 'margaux', at: 'tr', en: 'I didn\'t tell you because she paid double.', ja: '黙ってたのは、彼女が倍払ってくれたからよ。', ko: '말 안 한 건 저 여자가 두 배로 냈기 때문이야.', pt: 'Não contei porque ela pagou o dobro.', zh: '我没说，因为她付了双倍。', ru: 'Я не сказала, потому что она заплатила вдвое.' },
            { who: 'vivian', at: 'br', en: 'There\'s always someone beside him. I won\'t fight for it this time.', ja: '彼の隣にはいつも誰かがいる。今回は争わないわ。', ko: '그의 곁에는 늘 누군가 있어. 이번엔 다투지 않을게.', pt: 'Sempre há alguém ao lado dele. Desta vez não vou brigar por isso.', zh: '他身边总有人。这回我不争。', ru: 'Рядом с ним всегда кто-то есть. В этот раз я не буду бороться.' },
            { who: 'nico', at: 'bl', en: 'Your shoe is in Miami. On the shelf at the bar.', ja: 'お前の靴はマイアミだ。バーの棚にある。', ko: '네 구두는 마이애미에 있어. 바 선반 위에.', pt: 'Seu sapato está em Miami. Na prateleira do bar.', zh: '你的鞋在迈阿密，放在酒吧的架子上。', ru: 'Твоя туфля в Майами. На полке в баре.' },
            { who: 'vivian', at: 'br', en: 'Keep it. I\'ll come for it.', ja: '持っていて。取りに戻るわ。', ko: '가지고 있어. 내가 가지러 갈 테니까.', pt: 'Fique com ele. Eu volto pra buscar.', zh: '留着。我会回去拿。', ru: 'Оставь. Я за ней вернусь.' },
            ] },
          ] },
          52: { pages: [
            { img: 'assets/ch3/story/ch3-53-p1.webp', bubbles: [
            { who: 'vivian', at: 'tr', en: 'The outer wall has three layers. Only I know which one is paper.', ja: '外壁は三層。どれが紙みたいに薄いか、知ってるのは私だけ。', ko: '외벽은 세 겹이야. 어느 겹이 종이처럼 얇은지는 나만 알아.', pt: 'A parede externa tem três camadas. Só eu sei qual delas é de papel.', zh: '外墙有三层。只有我知道哪一层是纸糊的。', ru: 'Внешняя стена в три слоя. Только я знаю, какой из них бумажный.' },
            ] },
            { img: 'assets/ch3/story/ch3-53-p2.webp', bubbles: [
            { who: 'mika', at: 'tl', en: 'We searched that bridge in Tokyo for three days. You were alive and said nothing.', ja: '東京のあの橋、三日間探した。あなたは生きてたのに、何も言わなかった。', ko: '도쿄 그 다리를 사흘 동안 뒤졌어. 넌 살아 있으면서 아무 말도 안 했지.', pt: 'Procuramos naquela ponte em Tóquio por três dias. Você estava viva e não disse nada.', zh: '东京那座桥，我们找了你三天。你活着，却一声不吭。', ru: 'Мы три дня обыскивали тот мост в Токио. Ты была жива и молчала.' },
            { who: 'mika', at: 'bl', en: 'I need some air.', ja: '外の空気を吸ってくる。', ko: '바람 좀 쐬고 올게.', pt: 'Preciso de ar.', zh: '我出去透口气。', ru: 'Мне нужно подышать.' },
            ] },
          ] },
          53: { pages: [
            { img: 'assets/ch3/story/ch3-54-p1.webp', bubbles: [
            { who: 'kira', at: 'tr', en: 'Take your time, you two.', ja: 'ごゆっくり、お二人さん。', ko: '둘이서 천천히 얘기해.', pt: 'Fiquem à vontade, vocês dois.', zh: '你们慢慢聊。', ru: 'Не торопитесь, вы двое.' },
            ] },
            { img: 'assets/ch3/story/ch3-54-p2.webp', bubbles: [
            { who: 'nico', at: 'tl', en: 'Kira, wait—', ja: 'Kira、待て——', ko: 'Kira, 잠깐——', pt: 'Kira, espera——', zh: 'Kira，等等——', ru: 'Kira, подожди——' },
            ] },
          ] },
          54: { video: 'assets/ch3/story/ch3-v03.mp4', poster: 'assets/ch3/story/ch3-v03-poster.jpg' },
          55: { pages: [
            { img: 'assets/ch3/story/ch3-56-p1.webp', bubbles: [
            { who: 'mika', at: 'tl', en: 'Your jealousy almost drowned me.', ja: 'あなたの嫉妬で、危うく溺れ死ぬところだった。', ko: '네 질투 때문에 하마터면 물에 빠져 죽을 뻔했어.', pt: 'O seu ciúme quase me afogou.', zh: '你的醋，差点淹死我。', ru: 'Твоя ревность чуть меня не утопила.' },
            { who: 'kira', at: 'tr', en: 'I was trying to save you!', ja: '助けようとしたのよ！', ko: '구하려고 했잖아!', pt: 'Eu estava tentando te salvar!', zh: '我也想救你！', ru: 'Я пыталась тебя спасти!' },
            { who: 'mika', at: 'bl', en: 'Start by saving yourself from your temper!', ja: 'まず自分の癇癪から自分を救いなさい！', ko: '먼저 네 성질부터 구해 봐!', pt: 'Comece se salvando do seu gênio!', zh: '先救救你自己的脾气！', ru: 'Для начала спаси себя от собственного характера!' },
            ] },
            { img: 'assets/ch3/story/ch3-56-p2.webp', bubbles: [
            { who: 'nico', at: 'tl', en: '...', ja: '……', ko: '……', pt: '...', zh: '……', ru: '…' },
            ] },
          ] },
          56: { pages: [
            { img: 'assets/ch3/story/ch3-57-p1.webp', bubbles: [
            { who: 'kira', at: 'tr', en: 'Didn\'t you say you can calculate anything?', ja: '何でも計算できるって言ってなかった？', ko: '뭐든 계산할 수 있다고 하지 않았어?', pt: 'Você não disse que calcula qualquer coisa?', zh: '你不是说什么都能算出来吗？', ru: 'Разве ты не говорила, что можешь всё просчитать?' },
            ] },
            { img: 'assets/ch3/story/ch3-57-p2.webp', bubbles: [
            { who: 'mika', at: 'tl', en: 'This is harder than hacking a bank.', ja: '銀行をハッキングするより難しい。', ko: '은행 해킹보다 어려워.', pt: 'Isso é mais difícil que hackear um banco.', zh: '这比黑进银行难。', ru: 'Это сложнее, чем взломать банк.' },
            { who: 'kira', at: 'br', en: 'Then from now on, I\'ll drive for you.', ja: 'じゃあこれからは、私があなたの運転手ね。', ko: '그럼 앞으로 네 차는 내가 몰게.', pt: 'Então de agora em diante, eu dirijo pra você.', zh: '那以后你的车，我来开。', ru: 'Тогда отныне за руль сажусь я.' },
            ] },
          ] },
          57: { pages: [
            { img: 'assets/ch3/story/ch3-58-p1.webp', bubbles: [
            { who: 'margaux', at: 'tr', en: 'My finest work. He\'ll hang it on his wall for a hundred years and no one will ever know.', ja: '私の最高傑作よ。彼は百年この壁に飾るでしょうけど、誰も気づかない。', ko: '내 최고의 작품이야. 그는 그걸 백 년 동안 벽에 걸어 둘 텐데, 아무도 모를 거야.', pt: 'Minha melhor obra. Ele vai pendurá-la na parede por cem anos e ninguém jamais saberá.', zh: '这是我最好的作品。他会把它挂在墙上一百年，没人看得出。', ru: 'Моя лучшая работа. Он будет вешать её на стену сто лет, и никто никогда не узнает.' },
            ] },
            { img: 'assets/ch3/story/ch3-58-p2.webp', bubbles: [
            { who: 'margaux', at: 'tr', en: 'The way he looks at you? I could never paint that.', ja: '彼があなたを見るあの眼差し？ あれは私には描けないわ。', ko: '그가 너를 보는 눈빛? 그건 난 절대 못 그려.', pt: 'O jeito que ele olha pra você? Isso eu nunca conseguiria pintar.', zh: '他看你的眼神，我画不出来。', ru: 'Как он на тебя смотрит? Этого мне никогда не нарисовать.' },
            ] },
          ] },
          58: { pages: [
            { img: 'assets/ch3/story/ch3-59-p1.webp', bubbles: [
            { who: 'nico', at: 'tl', en: 'I\'m not good at saying these things.', ja: 'こういうことを言うのは苦手なんだ。', ko: '이런 말은 잘 못 해.', pt: 'Não sou bom em dizer essas coisas.', zh: '我不是个会说这些话的人。', ru: 'Я не мастер говорить такие вещи.' },
            ] },
            { img: 'assets/ch3/story/ch3-59-p2.webp', bubbles: [
            { who: 'nico', at: 'tl', en: 'If I\'m still standing after this fight, you\'re the first person I want to tell.', ja: 'この戦いのあとも俺が立っていたら、真っ先に話したいのはお前だ。', ko: '이 싸움이 끝나고도 내가 서 있다면, 제일 먼저 말하고 싶은 사람은 너야.', pt: 'Se eu ainda estiver de pé depois dessa luta, você é a primeira pessoa a quem quero contar.', zh: '如果打完这一仗我还站着，你是我第一个想告诉的人。', ru: 'Если после этой схватки я ещё буду стоять на ногах, ты первая, кому я захочу сказать.' },
            { who: 'kira', at: 'br', en: 'Tell me when it\'s over.', ja: '終わってから聞かせて。', ko: '다 끝나고 말해 줘.', pt: 'Me conta quando acabar.', zh: '等打完这一仗再说。', ru: 'Скажешь, когда всё закончится.' },
            ] },
          ] },
          59: { video: 'assets/ch3/story/ch3-v04.mp4', poster: 'assets/ch3/story/ch3-v04-poster.jpg' },
        },
        photos: Array(16).fill(null), videos: Array(4).fill(null),
      },
      { id: 'ch4', name: 'BAYOU DUSK', bg: 3, girl: PLACEHOLDER_GIRL, photos: Array(16).fill(null), videos: Array(4).fill(null) },
      // 第 5 章（第 81-100 关）：100 关 = 5 章，补上第 5 章。背景复用霓虹城，角色继续用占位
      { id: 'ch5', name: 'MIDNIGHT RUN', bg: 1, girl: PLACEHOLDER_GIRL, photos: Array(16).fill(null), videos: Array(4).fill(null) },
    ],
  };
})(typeof window !== 'undefined' ? window : globalThis);
