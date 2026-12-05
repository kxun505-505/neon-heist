/*
 * 界面文字（6 种语言）。默认英文；玩家在 Settings → Language 里切换，选择存在 localStorage。
 * 关卡名保持英文（像招牌一样不翻译），每关的提示语按语言显示。
 */
(function (root) {
  'use strict';
  const KEY = 'neonloops-lang';

  const D = {
    en: {
      _name: 'English', play: 'Play', viewAll: 'View all',
      reelSwipe: 'Swipe left for earlier · Tap a cover to play', reelLock: 'Clear level {n} to unlock, or buy it for {m}', reelBuy: 'Buy now · {m}', reelNeed: 'Need {m} more',
      storyNextEp: 'Next episode', storySubRedeem: 'Subscribe to watch the next episode', storyRedeem: 'Subscribe ›', storyComing: 'Coming soon',
      storyBack: 'Back',
      // 12-04 引导道具 + HEIST PASS 订阅页
      hintOut: 'Out of hints. Clear a chapter for 1 more, or subscribe for unlimited.', hintOutBtn: 'Subscribe ›', subTag: 'MONTHLY · CANCEL ANYTIME',
      subSub: 'Monthly pass · cancel anytime', subSubOn: 'Active · thank you!', subNew: 'New story · Watch first',
      subP1: 'All story videos unlocked', subP1s: 'New episodes open to you first', subP2: 'Unlimited hints',
      subP2s: 'Hints you earn keep piling up', subP3: 'No ads', subP3s: 'Nothing gets in your way',
      subPer: 'per month', subAuto: 'Auto-renews monthly · cancel anytime', subCta: 'Subscribe',
      subBusy: 'Processing…', subActive: 'Subscribed', subUntil: 'Active until {d}',
      subManage: 'Manage subscription', subRestore: 'Restore purchases', subRestoreOk: 'Subscription restored',
      subRestoreNone: 'No subscription found', subTerms: 'Terms of Use', subPrivacy: 'Privacy Policy',
      subFine: 'Payment is charged to your Apple ID at purchase. The subscription renews every month at {p} unless you cancel at least 24 hours before the end of the current period. Manage or cancel it in your Apple ID settings. When it ends, unlimited hints and the video unlock stop; hints you have earned stay.', subSand: 'Test purchase. You will not be charged.', subWelcome: 'HEIST PASS is on. Welcome!',
      subEnded: 'HEIST PASS ended. Hints are back to normal.', subFail: 'The purchase did not go through', giftTitle: 'Chapter reward',
      giftSub: 'Hint item',
      newVideo: 'New episode video unlocked!', newBg: 'New background unlocked!', videoN: 'Video {n}', bgLocked: 'Clear all {n} levels of {c}', progressN: '{a}/{b} cleared', hardVideo: 'Hard level · Video',
      take: 'Take', storyAuto: 'Auto-play story after each level', levelClear: 'LEVEL {n} CLEAR', watchStory: 'Watch story ▶', watched: 'Watched', tapToWatch: 'Tap to watch', replayStory: 'Rewatch', storySoon: 'Next chapter of the story is coming', storyVideo: 'Video', tagNew: 'NEW STORY', tagNewVideo: 'NEW EPISODE', clearWord: 'CLEAR', tapToRead: 'Tap to read', pagesN: '{n} pages', tapToPlay: 'Tap to play', pickLevel: 'Choose level', vivNo: "Vivian doesn't take orders.", bgUse: 'Set as background', bgUsing: 'Background', bgFollow: 'Background follows the chapter', bgAll: 'Every level now uses {c}', newN: 'NEW {n}', reelContinue: 'Continue', reelLatest: 'Latest', reelPlayAll: 'Play all', reelCount: '{a}/{b} unlocked', levelN: 'Level {n}', needNet: 'Connect to the internet to see this part of the story', storyToggle: 'Story after each level', newStory: 'New story unlocked!', story: 'Story', episodeN: 'Episode {n}', levelsRange: 'Levels {a}–{b}', storyContinue: 'Continue story', storyPlay: 'Watch', skip: 'Skip', tapNext: 'Tap to continue', storyLocked: 'Clear level {n}', storyNew: 'NEW', album: 'Story', newPhoto: 'New story unlocked!', tapToView: 'Tap to view', comingSoon: 'Coming soon', unlockAt: 'Clear level {n}', videoLocked: 'Clear the hard level', photoN: 'Episode {n}', video: 'Video',
      level: 'LEVEL', hard: 'HARD', settings: 'Settings', music: 'Music', sound: 'Sound', vibration: 'Vibration',
      language: 'Language', home: 'Home', restart: 'Restart', hint: 'Hint', subtitle: 'Sunset Coast · Demo',
      background: 'Background', next: 'Next ›', retry: 'Retry', toLevels: 'Levels', moves: 'Moves: {n}',
      demoDone: 'Demo Complete!', wins: ['Nice!', 'Great!', 'Awesome!', 'Superb!'], musicSoon: 'Music is coming soon',
      how: 'Drag a ring to turn it. Turn its gap onto a clamp to slip it out. When every clamp on a piece is loose, it flies off. Clear the board to win.',
      tipOwner: 'It still holds {n} rings. Free those first.', tipClosed: 'Closed rings never turn. Free the rings on it.',
      tipBar: 'Bars only slide along their length.', tipHint: 'Follow the hand.', tipDead: 'Dead end. Tap Restart and try again.',
      bgs: ['Sunset Coast', 'Neon City', 'Golden Beach', 'Bayou Dusk'],
      tips: [
        'Drag the ring without a stem. Turn its gap onto the clamp.',
        'A ring that still holds others is locked. Free the rings it holds first.',
        'Closed rings never turn. Knobs on a ring can bump into things.',
        'The bridge in the middle is held from both sides. Pick a side.',
        'Hard: empty clamps left behind can block the way.',
        'Lots of rings. Peel them off from the outside in.',
        'Free the rings at the tips of the branches first. Mind the knobs.',
        'Two closed rings hold up the tower. Take it apart from the top.',
        'New: bars slide only along their length. Slide one out of its silver sleeve.',
        'Hard: work out what blocks what before you move.',
        '', '', // 第 11、12 关没有提示
        'New: a big ring holds pieces inside. They can only leave through its gap.',
      ],
    },
    ja: {
      _name: '日本語', play: 'プレイ', viewAll: 'すべて見る',
      reelSwipe: '左へスワイプで前の話 · タップで再生', reelLock: 'レベル {n} クリアで解放。{m} で購入もできます', reelBuy: '{m} で購入', reelNeed: 'あと {m} 足りません',
      storyNextEp: '次のエピソード', storySubRedeem: 'サブスク登録で次のエピソードを見られます', storyRedeem: '登録する ›', storyComing: '近日更新',
      storyBack: '戻る',
      // 12-04 引导道具 + HEIST PASS 订阅页
      hintOut: 'ヒントがなくなりました。1章クリアで1個、サブスクなら無制限。', hintOutBtn: '登録する ›', subTag: '月額 · いつでも解約OK',
      subSub: '月額パス · いつでも解約OK', subSubOn: '利用中 · ありがとう！', subNew: '新ストーリー · いち早く視聴',
      subP1: 'ストーリー動画をすべて解放', subP1s: '新エピソードをいち早く視聴', subP2: 'ヒント無制限',
      subP2s: '獲得したヒントはたまり続けます', subP3: '広告なし', subP3s: 'じゃまするものはありません',
      subPer: '月', subAuto: '毎月自動更新 · いつでも解約OK', subCta: '登録する',
      subBusy: '処理中…', subActive: '登録中', subUntil: '{d} まで有効',
      subManage: 'サブスクの管理', subRestore: '購入を復元', subRestoreOk: 'サブスクを復元しました',
      subRestoreNone: 'サブスクが見つかりません', subTerms: '利用規約', subPrivacy: 'プライバシーポリシー',
      subFine: '購入確定時に Apple ID に請求されます。現在の期間が終わる24時間前までに解約しない限り、毎月 {p} で自動更新されます。管理・解約は Apple ID の設定から。終了すると、ヒント無制限と動画の解放は止まりますが、獲得済みのヒントは残ります。', subSand: 'テスト購入です。課金されません。', subWelcome: 'HEIST PASS 開始！ ようこそ！',
      subEnded: 'HEIST PASS が終了しました。ヒントは通常に戻ります。', subFail: '購入できませんでした', giftTitle: '章クリア報酬',
      giftSub: 'ヒントアイテム',
      newVideo: 'ストーリー動画を解放！', newBg: '新しい背景を解放！', videoN: 'ムービー {n}', bgLocked: '{c} の全{n}レベルをクリア', progressN: '{a}/{b} クリア', hardVideo: 'ハード · ムービー',
      take: '今回の稼ぎ', storyAuto: 'クリア後にストーリーを自動再生', levelClear: 'レベル {n} クリア', watchStory: 'ストーリーを見る ▶', watched: '視聴済み', tapToWatch: 'タップで見る', replayStory: 'もう一度見る', storySoon: 'この先のストーリーは制作中', storyVideo: 'ムービー', tagNew: '新ストーリー', tagNewVideo: '新エピソード', clearWord: 'クリア', tapToRead: 'タップして読む', pagesN: '{n}ページ', tapToPlay: 'タップして再生', pickLevel: 'レベルを選ぶ', vivNo: 'Vivian は誰の指示も聞かない。', bgUse: '背景にする', bgUsing: '背景に設定中', bgFollow: '背景は章ごとに戻しました', bgAll: 'すべてのレベルが {c} の背景に', newN: 'NEW {n}', reelContinue: '続きから', reelLatest: '最新', reelPlayAll: 'まとめて再生', reelCount: '{a}/{b} 解放', levelN: 'レベル {n}', needNet: 'このストーリーはネットにつなぐと見られます', storyToggle: 'クリアごとにストーリーを見る', newStory: '新しいストーリーを解放！', story: 'ストーリー', episodeN: '第{n}話', levelsRange: 'レベル {a}–{b}', storyContinue: '続きを見る', storyPlay: '見る', skip: 'スキップ', tapNext: 'タップで次へ', storyLocked: 'レベル{n}をクリア', storyNew: 'NEW', album: 'ストーリー', newPhoto: '新しいストーリーを解放！', tapToView: 'タップで見る', comingSoon: '近日公開', unlockAt: 'レベル{n}をクリア', videoLocked: 'ハードレベルをクリア', photoN: '第{n}話', video: 'ムービー',
      level: 'レベル', hard: 'ハード', settings: '設定', music: '音楽', sound: '効果音', vibration: '振動',
      language: '言語', home: 'ホーム', restart: 'やり直す', hint: 'ヒント', subtitle: 'サンセットコースト · 体験版',
      background: '背景', next: '次へ ›', retry: 'もう一度', toLevels: 'レベル', moves: '操作回数：{n}',
      demoDone: '体験版クリア！', wins: ['ナイス！', 'グレート！', 'すごい！', '最高！'], musicSoon: '音楽は近日追加予定',
      how: 'リングをドラッグして回します。すき間を留め具に合わせると外れます。パーツの留め具がすべて外れると飛んでいきます。全部なくなればクリア。',
      tipOwner: 'まだ {n} 本のリングを留めています。先にそちらを外して。', tipClosed: '閉じたリングは回りません。付いているリングを先に外して。',
      tipBar: 'バーは長さの方向にしか動きません。', tipHint: '指の動きをまねしてね。', tipDead: '行き止まりです。「やり直す」で再挑戦。',
      bgs: ['サンセットコースト', 'ネオンシティ', 'ゴールデンビーチ', 'バイユーの夕暮れ'],
      tips: [
        '棒のないリングをドラッグ。すき間を留め具に合わせよう。',
        '他のリングを留めているリングは回せません。先に留められているリングを外そう。',
        '閉じたリングは回りません。リングの突起は他の物にぶつかります。',
        '真ん中の橋は両側から留められています。どちら側から外す？',
        'ハード：残った空の留め具が邪魔をすることがあります。',
        'リングがたくさん。外側から一つずつ外そう。',
        '枝の先のリングから外そう。突起に注意。',
        '塔を支えるのは2つの閉じたリング。上から崩していこう。',
        '新登場：バーは長さの方向にだけスライド。銀色のスリーブから抜こう。',
        'ハード：動かす前に、どれが何をふさいでいるか考えよう。',
        '', '', // 第 11、12 关没有提示
        '新登場：大きなリングの中のパーツは、そのすき間からしか出られません。',
      ],
    },
    ko: {
      _name: '한국어', play: '플레이', viewAll: '전체 보기',
      reelSwipe: '왼쪽으로 밀면 이전 화 · 탭하면 재생', reelLock: '레벨 {n} 클리어 시 해금, 또는 {m}에 구매', reelBuy: '{m} 구매', reelNeed: '{m} 부족해요',
      storyNextEp: '다음 화', storySubRedeem: '구독하면 다음 화를 볼 수 있어요', storyRedeem: '구독하기 ›', storyComing: '곧 업데이트',
      storyBack: '뒤로',
      // 12-04 引导道具 + HEIST PASS 订阅页
      hintOut: '힌트가 없어요. 한 챕터를 깨면 1개, 구독하면 무제한.', hintOutBtn: '구독 ›', subTag: '월 구독 · 언제든 해지',
      subSub: '월간 패스 · 언제든 해지', subSubOn: '이용 중 · 고마워요!', subNew: '새 스토리 · 가장 먼저 감상',
      subP1: '모든 스토리 영상 해제', subP1s: '새 에피소드를 가장 먼저', subP2: '힌트 무제한',
      subP2s: '얻은 힌트는 계속 쌓여요', subP3: '광고 없음', subP3s: '방해하는 것이 없어요',
      subPer: '월', subAuto: '매월 자동 갱신 · 언제든 해지', subCta: '구독하기',
      subBusy: '처리 중…', subActive: '구독 중', subUntil: '{d}까지 이용 가능',
      subManage: '구독 관리', subRestore: '구매 복원', subRestoreOk: '구독을 복원했어요',
      subRestoreNone: '구독을 찾을 수 없어요', subTerms: '이용약관', subPrivacy: '개인정보 처리방침',
      subFine: '구매 확정 시 Apple ID로 결제됩니다. 현재 기간이 끝나기 최소 24시간 전에 해지하지 않으면 매월 {p}에 자동 갱신됩니다. Apple ID 설정에서 관리하거나 해지할 수 있습니다. 종료되면 무제한 힌트와 영상 해제가 멈추고, 이미 얻은 힌트는 남습니다.', subSand: '테스트 구매예요. 결제되지 않아요.', subWelcome: 'HEIST PASS 시작! 환영해요!',
      subEnded: 'HEIST PASS가 끝났어요. 힌트는 원래대로 돌아가요.', subFail: '구매가 완료되지 않았어요', giftTitle: '챕터 보상',
      giftSub: '힌트 아이템',
      newVideo: '스토리 영상 해금!', newBg: '새 배경 해금!', videoN: '영상 {n}', bgLocked: '{c}의 레벨 {n}개를 모두 클리어', progressN: '{a}/{b} 클리어', hardVideo: '어려움 · 영상',
      take: '이번 수익', storyAuto: '레벨 클리어 후 스토리 자동 재생', levelClear: '레벨 {n} 클리어', watchStory: '스토리 보기 ▶', watched: '시청 완료', tapToWatch: '탭해서 보기', replayStory: '다시 보기', storySoon: '다음 스토리는 제작 중', storyVideo: '영상', tagNew: '새 스토리', tagNewVideo: '새 에피소드', clearWord: '클리어', tapToRead: '탭해서 읽기', pagesN: '{n}페이지', tapToPlay: '탭해서 재생', pickLevel: '레벨 선택', vivNo: 'Vivian은 누구 말도 안 들어요.', bgUse: '배경으로 설정', bgUsing: '배경 사용 중', bgFollow: '배경이 챕터를 따라가요', bgAll: '모든 레벨이 {c} 배경을 써요', newN: 'NEW {n}', reelContinue: '이어 보기', reelLatest: '최신', reelPlayAll: '전체 재생', reelCount: '{a}/{b} 해금', levelN: '레벨 {n}', needNet: '인터넷에 연결하면 이 스토리를 볼 수 있어요', storyToggle: '레벨마다 스토리 보기', newStory: '새 스토리 해금!', story: '스토리', episodeN: '{n}화', levelsRange: '레벨 {a}–{b}', storyContinue: '이어 보기', storyPlay: '보기', skip: '건너뛰기', tapNext: '탭해서 계속', storyLocked: '레벨 {n} 클리어', storyNew: 'NEW', album: '스토리', newPhoto: '새 스토리 해금!', tapToView: '탭해서 보기', comingSoon: '곧 공개', unlockAt: '레벨 {n} 클리어', videoLocked: '어려운 레벨 클리어', photoN: '{n}화', video: '영상',
      level: '레벨', hard: '어려움', settings: '설정', music: '음악', sound: '효과음', vibration: '진동',
      language: '언어', home: '홈', restart: '다시 하기', hint: '힌트', subtitle: '선셋 코스트 · 체험판',
      background: '배경', next: '다음 ›', retry: '다시', toLevels: '레벨', moves: '이동 횟수: {n}',
      demoDone: '체험판 클리어!', wins: ['좋아요!', '멋져요!', '대단해요!', '최고예요!'], musicSoon: '음악은 곧 추가됩니다',
      how: '링을 드래그해서 돌리세요. 틈을 고정쇠에 맞추면 빠집니다. 조각의 고정쇠가 모두 풀리면 날아갑니다. 전부 없애면 클리어.',
      tipOwner: '아직 링 {n}개를 잡고 있어요. 그 링들을 먼저 빼세요.', tipClosed: '닫힌 링은 돌아가지 않아요. 붙어 있는 링을 먼저 빼세요.',
      tipBar: '막대는 길이 방향으로만 움직여요.', tipHint: '손가락을 따라 해 보세요.', tipDead: '막다른 길이에요. 다시 하기를 눌러 주세요.',
      bgs: ['선셋 코스트', '네온 시티', '골든 비치', '늪지의 황혼'],
      tips: [
        '막대가 없는 링을 드래그해서 틈을 고정쇠에 맞추세요.',
        '다른 링을 잡고 있는 링은 돌릴 수 없어요. 잡혀 있는 링부터 빼세요.',
        '닫힌 링은 돌아가지 않아요. 링의 돌기는 다른 것에 부딪혀요.',
        '가운데 다리는 양쪽에서 잡혀 있어요. 어느 쪽부터 풀까요?',
        '어려움: 남은 빈 고정쇠가 길을 막을 수 있어요.',
        '링이 많아요. 바깥쪽부터 하나씩 빼세요.',
        '가지 끝의 링부터 빼세요. 돌기를 조심하세요.',
        '탑은 닫힌 링 두 개가 받치고 있어요. 위에서부터 해체하세요.',
        '새 조각: 막대는 길이 방향으로만 밀려요. 은색 슬리브에서 빼내세요.',
        '어려움: 움직이기 전에 무엇이 무엇을 막는지 먼저 살펴보세요.',
        '', '', // 第 11、12 关没有提示
        '새 조각: 큰 링 안의 조각은 그 링의 틈으로만 나갈 수 있어요.',
      ],
    },
    pt: {
      _name: 'Português', play: 'Jogar', viewAll: 'Ver tudo',
      reelSwipe: 'Deslize para a esquerda para ver os anteriores · Toque para assistir', reelLock: 'Passe o nível {n} para liberar, ou compre por {m}', reelBuy: 'Comprar · {m}', reelNeed: 'Faltam {m}',
      storyNextEp: 'Próximo episódio', storySubRedeem: 'Assine para ver o próximo episódio', storyRedeem: 'Assinar ›', storyComing: 'Em breve',
      storyBack: 'Voltar',
      // 12-04 引导道具 + HEIST PASS 订阅页
      hintOut: 'Sem dicas. Termine um capítulo para ganhar 1, ou assine para ter ilimitadas.', hintOutBtn: 'Assinar ›', subTag: 'MENSAL · CANCELE QUANDO QUISER',
      subSub: 'Passe mensal · cancele quando quiser', subSubOn: 'Ativo · obrigado!', subNew: 'Novas histórias · veja primeiro',
      subP1: 'Todos os vídeos da história', subP1s: 'Novos episódios liberados primeiro', subP2: 'Dicas ilimitadas',
      subP2s: 'As dicas que você ganha continuam acumulando', subP3: 'Sem anúncios', subP3s: 'Nada atrapalha você',
      subPer: 'por mês', subAuto: 'Renova todo mês · cancele quando quiser', subCta: 'Assinar',
      subBusy: 'Processando…', subActive: 'Assinado', subUntil: 'Ativo até {d}',
      subManage: 'Gerenciar assinatura', subRestore: 'Restaurar compras', subRestoreOk: 'Assinatura restaurada',
      subRestoreNone: 'Nenhuma assinatura encontrada', subTerms: 'Termos de Uso', subPrivacy: 'Política de Privacidade',
      subFine: 'O pagamento é cobrado no seu Apple ID na compra. A assinatura renova todo mês por {p}, a menos que você cancele pelo menos 24 horas antes do fim do período. Gerencie ou cancele nos ajustes do Apple ID. Ao terminar, as dicas ilimitadas e o desbloqueio de vídeos acabam; as dicas que você ganhou ficam.', subSand: 'Compra de teste. Nada será cobrado.', subWelcome: 'HEIST PASS ativado. Bem-vindo!',
      subEnded: 'O HEIST PASS acabou. As dicas voltam ao normal.', subFail: 'A compra não foi concluída', giftTitle: 'Prêmio do capítulo',
      giftSub: 'Item de dica',
      newVideo: 'Vídeo do episódio desbloqueado!', newBg: 'Novo fundo desbloqueado!', videoN: 'Vídeo {n}', bgLocked: 'Vença os {n} níveis de {c}', progressN: '{a}/{b} vencidos', hardVideo: 'Difícil · Vídeo',
      take: 'Lucro', storyAuto: 'Tocar a história após cada nível', levelClear: 'NÍVEL {n} CONCLUÍDO', watchStory: 'Ver história ▶', watched: 'Assistido', tapToWatch: 'Toque para ver', replayStory: 'Rever', storySoon: 'A próxima parte da história está a caminho', storyVideo: 'Vídeo', tagNew: 'NOVA HISTÓRIA', tagNewVideo: 'NOVO EPISÓDIO', clearWord: 'CONCLUÍDO', tapToRead: 'Toque para ler', pagesN: '{n} páginas', tapToPlay: 'Toque para assistir', pickLevel: 'Escolher nível', vivNo: 'Vivian não aceita ordens.', bgUse: 'Usar como fundo', bgUsing: 'Fundo', bgFollow: 'O fundo segue o capítulo', bgAll: 'Todos os níveis usam {c}', newN: 'NOVO {n}', reelContinue: 'Continuar', reelLatest: 'Mais recente', reelPlayAll: 'Ver tudo', reelCount: '{a}/{b} liberados', levelN: 'Nível {n}', needNet: 'Conecte-se à internet para ver esta parte da história', storyToggle: 'História após cada nível', newStory: 'Nova história desbloqueada!', story: 'História', episodeN: 'Episódio {n}', levelsRange: 'Níveis {a}–{b}', storyContinue: 'Continuar história', storyPlay: 'Assistir', skip: 'Pular', tapNext: 'Toque para continuar', storyLocked: 'Vença o nível {n}', storyNew: 'NOVO', album: 'História', newPhoto: 'Nova história desbloqueada!', tapToView: 'Toque para ver', comingSoon: 'Em breve', unlockAt: 'Vença o nível {n}', videoLocked: 'Passe o nível difícil', photoN: 'Episódio {n}', video: 'Vídeo',
      level: 'NÍVEL', hard: 'DIFÍCIL', settings: 'Configurações', music: 'Música', sound: 'Som', vibration: 'Vibração',
      language: 'Idioma', home: 'Início', restart: 'Reiniciar', hint: 'Dica', subtitle: 'Costa do Pôr do Sol · Demo',
      background: 'Fundo', next: 'Próximo ›', retry: 'Repetir', toLevels: 'Níveis', moves: 'Movimentos: {n}',
      demoDone: 'Demo concluída!', wins: ['Boa!', 'Ótimo!', 'Incrível!', 'Perfeito!'], musicSoon: 'Música em breve',
      how: 'Arraste um anel para girá-lo. Leve a abertura até a presilha para soltá-lo. Quando todas as presilhas de uma peça soltam, ela sai voando. Limpe o tabuleiro para vencer.',
      tipOwner: 'Ele ainda prende {n} anéis. Solte-os primeiro.', tipClosed: 'Anéis fechados não giram. Solte os anéis presos nele.',
      tipBar: 'As barras só deslizam no sentido do comprimento.', tipHint: 'Siga a mão.', tipDead: 'Sem saída. Toque em Reiniciar e tente de novo.',
      bgs: ['Costa do Pôr do Sol', 'Cidade Neon', 'Praia Dourada', 'Pântano ao Anoitecer'],
      tips: [
        'Arraste o anel sem haste. Leve a abertura até a presilha.',
        'Um anel que ainda prende outros fica travado. Solte primeiro os anéis que ele prende.',
        'Anéis fechados não giram. Os pinos de um anel podem bater em outras peças.',
        'A ponte do meio está presa dos dois lados. Escolha um lado.',
        'Difícil: presilhas vazias que ficam para trás podem bloquear o caminho.',
        'Muitos anéis. Tire-os de fora para dentro.',
        'Solte primeiro os anéis nas pontas dos galhos. Cuidado com os pinos.',
        'Dois anéis fechados sustentam a torre. Desmonte de cima para baixo.',
        'Novo: as barras só deslizam no comprimento. Tire uma da luva prateada.',
        'Difícil: veja o que bloqueia o quê antes de mexer.',
        '', '', // 第 11、12 关没有提示
        'Novo: peças dentro do anel grande só saem pela abertura dele.',
      ],
    },
    zh: {
      _name: '中文', play: '开始', viewAll: '查看全部',
      reelSwipe: '往左滑看更早的 · 点封面直接播放', reelLock: '通关第 {n} 关解锁，或花 {m} 买下', reelBuy: '花 {m} 买下', reelNeed: '还差 {m}',
      storyNextEp: '下一集', storySubRedeem: '订阅后可看下一集', storyRedeem: '去订阅 ›', storyComing: '即将更新',
      storyBack: '返回',
      // 12-04 引导道具 + HEIST PASS 订阅页
      hintOut: '引导道具用完了。通关一章送 1 个，订阅可无限使用。', hintOutBtn: '订阅 ›', subTag: '按月订阅 · 随时取消',
      subSub: '月卡 · 随时取消', subSubOn: '订阅中 · 谢谢你的支持', subNew: '新剧情 · 第一时间看',
      subP1: '解锁全部剧情视频', subP1s: '新剧情上线，你先看', subP2: '引导道具无限使用',
      subP2s: '赚到的道具照常累计', subP3: '免广告', subP3s: '不被任何东西打扰',
      subPer: '每月', subAuto: '按月自动续费 · 随时取消', subCta: '订阅',
      subBusy: '处理中…', subActive: '已订阅', subUntil: '有效期至 {d}',
      subManage: '管理订阅', subRestore: '恢复购买', subRestoreOk: '订阅已恢复',
      subRestoreNone: '没有找到订阅', subTerms: '使用条款', subPrivacy: '隐私政策',
      subFine: '确认购买后，费用从你的 Apple ID 扣除。订阅每月自动续费 {p}，除非在当前周期结束前至少 24 小时取消。可在 Apple ID 设置里管理或取消。订阅结束后，无限提示和视频解锁会停止，已赚到的引导道具会保留。', subSand: '这是测试购买，不会扣费。', subWelcome: 'HEIST PASS 已开通，欢迎！',
      subEnded: 'HEIST PASS 已结束，引导道具恢复正常次数。', subFail: '购买没有完成', giftTitle: '章节奖励',
      giftSub: '引导道具',
      newVideo: '解锁了剧情视频！', newBg: '解锁了新背景！', videoN: '视频 {n}', bgLocked: '通关 {c} 全部 {n} 关解锁', progressN: '已通关 {a}/{b}', hardVideo: '困难关 · 视频',
      take: '本关进账', storyAuto: '过关后自动播放剧情', levelClear: '第 {n} 关 通关', watchStory: '看剧情 ▶', watched: '已看', tapToWatch: '点击观看', replayStory: '重看', storySoon: '后面的剧情正在制作', storyVideo: '视频', tagNew: '新剧情', tagNewVideo: '新剧情视频', clearWord: '通关', tapToRead: '点击翻看', pagesN: '{n} 页', tapToPlay: '点击播放', pickLevel: '选择关卡', vivNo: 'Vivian 不听任何人指挥。', bgUse: '设为背景', bgUsing: '背景', bgFollow: '背景跟着章节走', bgAll: '所有关卡都用 {c} 的场景', newN: '新 {n}', reelContinue: '继续看', reelLatest: '最新一段', reelPlayAll: '整集连播', reelCount: '已解锁 {a}/{b}', levelN: '第 {n} 关', needNet: '联网后就能看这段剧情', storyToggle: '每关后看剧情', newStory: '解锁了新剧情！', story: '剧情', episodeN: '第 {n} 集', levelsRange: '第 {a}–{b} 关', storyContinue: '继续看剧情', storyPlay: '观看', skip: '跳过', tapNext: '点击继续', storyLocked: '通关第 {n} 关', storyNew: '新', album: '剧情', newPhoto: '解锁了新剧情！', tapToView: '点击查看', comingSoon: '即将上线', unlockAt: '通关第 {n} 关', videoLocked: '通关困难关解锁', photoN: '第 {n} 集', video: '视频',
      level: '关卡', hard: '困难', settings: '设置', music: '音乐', sound: '音效', vibration: '震动',
      language: '语言', home: '主页', restart: '重来', hint: '提示', subtitle: '日落海岸 · 试玩版',
      background: '背景', next: '下一关 ›', retry: '重玩', toLevels: '关卡', moves: '拖动 {n} 次',
      demoDone: '试玩通关！', wins: ['漂亮！', '厉害！', '太强了！', '完美！'], musicSoon: '音乐即将上线',
      how: '拖动圆环让它转动，把缺口转到夹套处就能脱开。一个零件身上的夹套全部脱开时，它就会飞走。清空棋盘即过关。',
      tipOwner: '它还扣着 {n} 个环，先把被扣住的环转出来。', tipClosed: '闭合的环转不动，先把扣在它身上的环拿掉。',
      tipBar: '直杆只能沿着自己的方向推拉。', tipHint: '跟着手指做。', tipDead: '走进死胡同了，点“重来”再试试。',
      bgs: ['日落海岸', '霓虹夜城', '金色海滩', '湿地暮色'],
      tips: [
        '拖动没有伸出杆子的环，把缺口转到夹套处。',
        '还扣着别人的环转不动，先转开被它扣住的环。',
        '闭合环转不动；凸出的短杆会撞到别的东西。',
        '中间的桥被两边扣住，想想先拆哪一边。',
        '困难：留下的空夹套也会挡路。',
        '环很多，从最外圈一个个拆。',
        '树枝末端的环先走，凸钉别撞上。',
        '塔底是两个闭合环，先把塔顶拆掉。',
        '新零件：直杆只能沿自己的方向推拉，滑出银色套筒就自由了。',
        '困难：先看清谁挡着谁，再动手。',
        '', '', // 第 11、12 关没有提示
        '新零件：大环里的零件只能从大环的缺口出去。',
      ],
    },
    ru: {
      _name: 'Русский', play: 'Играть', viewAll: 'Смотреть все',
      reelSwipe: 'Листайте влево — ранние серии · Нажмите, чтобы смотреть', reelLock: 'Пройдите уровень {n}, чтобы открыть, или купите за {m}', reelBuy: 'Купить · {m}', reelNeed: 'Не хватает {m}',
      storyNextEp: 'Следующая серия', storySubRedeem: 'Подпишитесь, чтобы смотреть следующий эпизод', storyRedeem: 'Подписаться ›', storyComing: 'Скоро обновление',
      storyBack: 'Назад',
      // 12-04 引导道具 + HEIST PASS 订阅页
      hintOut: 'Подсказки закончились. Пройдите главу — получите 1, или подпишитесь для безлимита.', hintOutBtn: 'Подписка ›', subTag: 'ЕЖЕМЕСЯЧНО · ОТМЕНА В ЛЮБОЕ ВРЕМЯ',
      subSub: 'Месячный пропуск · отмена в любое время', subSubOn: 'Активно · спасибо!', subNew: 'Новые истории · смотрите первыми',
      subP1: 'Все видео истории открыты', subP1s: 'Новые серии — вам первым', subP2: 'Безлимитные подсказки',
      subP2s: 'Заработанные подсказки копятся', subP3: 'Без рекламы', subP3s: 'Ничто не мешает',
      subPer: 'в месяц', subAuto: 'Продлевается каждый месяц · отмена в любое время', subCta: 'Подписаться',
      subBusy: 'Обработка…', subActive: 'Подписка активна', subUntil: 'Действует до {d}',
      subManage: 'Управление подпиской', subRestore: 'Восстановить покупки', subRestoreOk: 'Подписка восстановлена',
      subRestoreNone: 'Подписка не найдена', subTerms: 'Условия использования', subPrivacy: 'Политика конфиденциальности',
      subFine: 'Оплата списывается с вашего Apple ID при покупке. Подписка продлевается каждый месяц за {p}, если не отменить её минимум за 24 часа до конца периода. Управлять и отменять можно в настройках Apple ID. После окончания безлимитные подсказки и открытие видео прекращаются; заработанные подсказки сохраняются.', subSand: 'Тестовая покупка. Деньги не спишутся.', subWelcome: 'HEIST PASS включён. Добро пожаловать!',
      subEnded: 'HEIST PASS закончился. Подсказки как раньше.', subFail: 'Покупка не прошла', giftTitle: 'Награда за главу',
      giftSub: 'Подсказка',
      newVideo: 'Открыто видео эпизода!', newBg: 'Новый фон открыт!', videoN: 'Видео {n}', bgLocked: 'Пройдите все {n} уровней {c}', progressN: 'Пройдено {a}/{b}', hardVideo: 'Сложно · Видео',
      take: 'Добыча', storyAuto: 'Автопоказ сюжета после уровня', levelClear: 'УРОВЕНЬ {n} ПРОЙДЕН', watchStory: 'Смотреть сюжет ▶', watched: 'Просмотрено', tapToWatch: 'Нажмите, чтобы смотреть', replayStory: 'Пересмотреть', storySoon: 'Продолжение сюжета готовится', storyVideo: 'Видео', tagNew: 'НОВЫЙ СЮЖЕТ', tagNewVideo: 'НОВЫЙ ЭПИЗОД', clearWord: 'ПРОЙДЕН', tapToRead: 'Нажмите, чтобы читать', pagesN: '{n} стр.', tapToPlay: 'Нажмите, чтобы смотреть', pickLevel: 'Выбор уровня', vivNo: 'Вивиан никому не подчиняется.', bgUse: 'Сделать фоном', bgUsing: 'Фон', bgFollow: 'Фон снова по главе', bgAll: 'Все уровни с фоном {c}', newN: 'НОВОЕ {n}', reelContinue: 'Продолжить', reelLatest: 'Последнее', reelPlayAll: 'Смотреть всё', reelCount: 'Открыто {a}/{b}', levelN: 'Уровень {n}', needNet: 'Подключитесь к интернету, чтобы увидеть эту часть сюжета', storyToggle: 'Сюжет после каждого уровня', newStory: 'Открыта новая история!', story: 'Сюжет', episodeN: 'Эпизод {n}', levelsRange: 'Уровни {a}–{b}', storyContinue: 'Продолжить сюжет', storyPlay: 'Смотреть', skip: 'Пропустить', tapNext: 'Нажмите, чтобы продолжить', storyLocked: 'Пройдите уровень {n}', storyNew: 'НОВОЕ', album: 'Сюжет', newPhoto: 'Открыта новая история!', tapToView: 'Нажмите, чтобы посмотреть', comingSoon: 'Скоро', unlockAt: 'Пройдите уровень {n}', videoLocked: 'Пройдите сложный уровень', photoN: 'Эпизод {n}', video: 'Видео',
      level: 'УРОВЕНЬ', hard: 'СЛОЖНО', settings: 'Настройки', music: 'Музыка', sound: 'Звук', vibration: 'Вибрация',
      language: 'Язык', home: 'Главная', restart: 'Заново', hint: 'Подсказка', subtitle: 'Закатный берег · Демо',
      background: 'Фон', next: 'Далее ›', retry: 'Ещё раз', toLevels: 'Уровни', moves: 'Ходов: {n}',
      demoDone: 'Демо пройдено!', wins: ['Отлично!', 'Здорово!', 'Супер!', 'Блестяще!'], musicSoon: 'Музыка скоро появится',
      how: 'Тяните кольцо, чтобы повернуть его. Подведите разрез к зажиму, и кольцо выскользнет. Когда все зажимы детали свободны, она улетает. Очистите поле, чтобы победить.',
      tipOwner: 'Оно ещё держит кольца: {n}. Сначала освободите их.', tipClosed: 'Замкнутые кольца не вращаются. Снимите кольца с него.',
      tipBar: 'Стержни двигаются только вдоль своей длины.', tipHint: 'Повторяйте за рукой.', tipDead: 'Тупик. Нажмите «Заново» и попробуйте ещё раз.',
      bgs: ['Закатный берег', 'Неоновый город', 'Золотой пляж', 'Сумерки на болоте'],
      tips: [
        'Тяните кольцо без стержня. Подведите разрез к зажиму.',
        'Кольцо, которое держит другие, заблокировано. Сначала освободите те, что оно держит.',
        'Замкнутые кольца не вращаются. Выступы на кольце могут упираться в другие детали.',
        'Мост посередине держат с двух сторон. Выберите сторону.',
        'Сложно: оставшиеся пустые зажимы могут мешать.',
        'Колец много. Снимайте их снаружи внутрь.',
        'Сначала освободите кольца на концах веток. Осторожно с выступами.',
        'Башню держат два замкнутых кольца. Разбирайте её сверху.',
        'Новое: стержни скользят только вдоль. Выведите стержень из серебряной втулки.',
        'Сложно: сначала поймите, что чему мешает, потом двигайте.',
        '', '', // 第 11、12 关没有提示
        'Новое: детали внутри большого кольца выходят только через его разрез.',
      ],
    },
  };
  const ORDER = ['en', 'ja', 'ko', 'pt', 'zh', 'ru'];
  // 12-03 用户：默认跟手机语言走；手机语言不在这 6 种里就用英语。玩家在设置里选过的语言优先（存在 localStorage）
  function deviceLang() {
    const list = (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || 'en']);
    for (const l of list) { const c = String(l).toLowerCase().split(/[-_]/)[0]; if (D[c]) return c; }
    return 'en';
  }
  let lang = null;
  try { lang = localStorage.getItem(KEY); } catch (e) { /* 隐私模式 */ }
  if (!D[lang]) lang = deviceLang();

  function t(key, vars) {
    let v = D[lang][key];
    if (v == null) v = D.en[key];
    if (typeof v === 'string' && vars) v = v.replace(/\{(\w+)\}/g, (_, k) => vars[k]);
    return v;
  }

  // 把页面上带 data-i18n 的元素换成当前语言
  function apply() {
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach((el) => { el.textContent = t(el.dataset.i18n); });
  }

  root.RRI18n = {
    t, apply, ORDER,
    get lang() { return lang; },
    name: (code) => D[code]._name,
    set(code) {
      if (!D[code]) return;
      lang = code;
      try { localStorage.setItem(KEY, code); } catch (e) { /* 隐私模式 */ }
      apply();
    },
  };
})(window);
