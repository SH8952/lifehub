// 미니 게임 5종의 페이지 문구(4개 언어).
// 게임 본체는 public/games/<slug>.html (자체 완결형 캔버스 게임)이며, 이 파일은 게임 아래쪽 설명·FAQ·메타데이터에만 쓰입니다.
// 이름·카테고리 목록용 한 줄 설명은 tools-data.ts 의 "mini-games" 카테고리에 있습니다.

export type MiniGameSlug =
  | "poop-dodge"
  | "open-run"
  | "cannon-hill"
  | "tile-connect"
  | "water-balloon-battle"
  | "alkkagi"
  | "float-volley"
  | "bubble-trap"
  | "bungeoppang-bake"
  | "snow-fight"
  | "bounce-quest"
  | "break-playground";

export const MINI_GAME_SLUGS: MiniGameSlug[] = [
  "poop-dodge",
  "open-run",
  "cannon-hill",
  "tile-connect",
  "water-balloon-battle",
  "alkkagi",
  "float-volley",
  "bubble-trap",
  "bungeoppang-bake",
  "snow-fight",
  "bounce-quest",
  "break-playground",
];

// 한국어로만 먼저 공개한 게임(영어·일본어·스페인어 번역 전). 해당 언어 주소에서는 페이지를 열지 않는다(MiniGamePage 참고).
export const KO_ONLY_MINI_GAME_SLUGS: MiniGameSlug[] = ["alkkagi", "float-volley", "bubble-trap", "bungeoppang-bake", "snow-fight", "bounce-quest", "break-playground"];

export type MiniGameLocale = "ko" | "en" | "ja" | "es";

export function toMiniGameLocale(locale: string): MiniGameLocale {
  return (["ko", "en", "ja", "es"].includes(locale) ? locale : "ko") as MiniGameLocale;
}

export interface MiniGameText {
  /** 페이지 제목(<title>/h1). 사이트 템플릿이 뒤에 " | LifeHub"를 붙인다. */
  title: string;
  /** h1 아래 한 줄 소개이자 meta description */
  subtitle: string;
  /** "이 게임은" 설명 문단 */
  about: string;
  howTo: string[];
  tips: string[];
  faq: { q: string; a: string }[];
}

export interface MiniGameCommon {
  aboutTitle: string;
  howTitle: string;
  tipsTitle: string;
  faqTitle: string;
  moreTitle: string;
  moreLink: string;
  footer: string;
  frameLabel: string;
}

export const MINI_GAME_COMMON: Record<MiniGameLocale, MiniGameCommon> = {
  ko: {
    aboutTitle: "게임 소개",
    howTitle: "조작 방법",
    tipsTitle: "잘하는 요령",
    faqTitle: "자주 묻는 질문",
    moreTitle: "다른 미니 게임",
    moreLink: "미니 게임 전체 보기",
    footer:
      "설치나 회원가입 없이 브라우저에서 바로 즐기는 무료 미니 게임입니다. 최고 기록과 소리 설정은 이 기기의 브라우저에만 저장되며 서버로 전송되지 않습니다.",
    frameLabel: "게임 화면",
  },
  en: {
    aboutTitle: "About this game",
    howTitle: "How to play",
    tipsTitle: "Tips",
    faqTitle: "FAQ",
    moreTitle: "More mini games",
    moreLink: "See all mini games",
    footer:
      "A free mini game you can play right in your browser — no install or sign-up. Your best score and sound setting stay in this browser only and are never sent to a server.",
    frameLabel: "Game screen",
  },
  ja: {
    aboutTitle: "ゲーム紹介",
    howTitle: "遊び方",
    tipsTitle: "上達のコツ",
    faqTitle: "よくある質問",
    moreTitle: "ほかのミニゲーム",
    moreLink: "ミニゲームをすべて見る",
    footer:
      "インストールや会員登録なしで、ブラウザですぐ遊べる無料のミニゲームです。ハイスコアと音の設定はこの端末のブラウザにだけ保存され、サーバーには送信されません。",
    frameLabel: "ゲーム画面",
  },
  es: {
    aboutTitle: "Sobre este juego",
    howTitle: "Cómo jugar",
    tipsTitle: "Consejos",
    faqTitle: "Preguntas frecuentes",
    moreTitle: "Más minijuegos",
    moreLink: "Ver todos los minijuegos",
    footer:
      "Un minijuego gratuito que se juega directamente en el navegador, sin instalar nada ni registrarte. Tu mejor puntuación y el ajuste de sonido se guardan solo en este navegador y nunca se envían a un servidor.",
    frameLabel: "Pantalla del juego",
  },
};

// 한국어로만 먼저 공개하는 게임용: 영어·일본어·스페인어 칸은 타입을 채우려고 한국어 내용을 그대로 넣어 둔다.
// 해당 언어 주소에서는 MiniGamePage 가 페이지를 열지 않으므로(404) 화면에 나오지 않는다.
function koOnly(t: MiniGameText): Record<MiniGameLocale, MiniGameText> {
  return { ko: t, en: t, ja: t, es: t };
}

export const MINI_GAME_TEXT: Record<MiniGameSlug, Record<MiniGameLocale, MiniGameText>> = {
  "poop-dodge": {
    ko: {
      title: "막대기 인간 똥피하기 - 무료 미니 게임",
      subtitle: "하늘에서 떨어지는 똥을 좌우로 움직여 피하는 무료 미니 게임. 오래 버틸수록 음악이 빨라집니다.",
      about:
        "막대기 인간을 좌우로 움직여 위에서 쏟아지는 똥을 피하는 아주 간단한 생존 게임입니다. 오래 버틸수록 떨어지는 속도와 개수가 늘고 배경음악도 4단계로 빨라져, 짧은 틈에도 한 판씩 즐기기 좋습니다.",
      howTo: [
        "휴대폰에서는 화면을 손가락으로 좌우로 끌어 막대기 인간을 움직입니다.",
        "PC에서는 ← → 방향키로 움직입니다.",
        "똥에 한 번 맞으면 게임이 끝나며, 버틴 시간과 피한 똥의 개수가 기록됩니다.",
        "오른쪽 위 ‘멈춤’ 버튼으로 잠시 멈췄다가 이어서 할 수 있습니다.",
      ],
      tips: [
        "화면 가운데에 머물기보다 빈 공간이 넓은 쪽으로 미리 움직이세요.",
        "‘똥 폭풍’ 구간에는 한쪽 끝으로 붙어 있다가 빈틈이 보일 때만 이동하는 편이 안전합니다.",
        "소리를 끄고 싶으면 위쪽의 소리 버튼을 누르세요. 설정은 기억됩니다.",
      ],
      faq: [
        { q: "무료인가요? 설치가 필요한가요?", a: "무료이며 설치나 회원가입이 필요 없습니다. 브라우저에서 바로 실행됩니다." },
        { q: "최고 기록은 어디에 저장되나요?", a: "이 기기의 브라우저에만 저장되고 서버로 전송되지 않습니다. 브라우저 데이터를 지우면 기록도 사라집니다." },
        { q: "소리가 나지 않아요.", a: "시작 버튼을 누른 뒤부터 소리가 납니다. 아이폰은 무음 스위치가 켜져 있으면 소리가 나지 않으니 확인해 보세요." },
      ],
    },
    en: {
      title: "Stickman Poop Dodge - Free Mini Game",
      subtitle: "A free mini game where you slide left and right to dodge falling poop. The longer you last, the faster the music gets.",
      about:
        "Move a stickman left and right to dodge the poop raining from above in this simple survival game. The longer you survive, the faster and denser it falls, and the background music speeds up in four stages — a quick round fits any spare minute.",
      howTo: [
        "On a phone, drag your finger left or right across the screen to move the stickman.",
        "On a computer, use the ← → arrow keys.",
        "One hit ends the run; your survival time and the number of dodged drops are recorded.",
        "Use the Pause button in the top right to stop and resume.",
      ],
      tips: [
        "Don't camp in the middle — move early toward the side with the most open space.",
        "During a poop storm, hug one edge and only move when a clear gap appears.",
        "Tap the sound button at the top to mute; your choice is remembered.",
      ],
      faq: [
        { q: "Is it free? Do I need to install anything?", a: "It is free, with no install or sign-up. It runs right in your browser." },
        { q: "Where is my best score saved?", a: "Only in this browser on this device; nothing is sent to a server. Clearing browser data also clears the record." },
        { q: "I can't hear any sound.", a: "Sound starts after you press Start. On iPhone, check that the silent switch is off." },
      ],
    },
    ja: {
      title: "棒人間のうんち避け - 無料ミニゲーム",
      subtitle: "空から降ってくるうんちを左右に動いて避ける無料ミニゲーム。長く耐えるほど音楽が速くなります。",
      about:
        "棒人間を左右に動かして、上から降ってくるうんちを避けるシンプルなサバイバルゲームです。長く生き残るほど落ちる速さと数が増え、BGMも4段階で速くなるので、スキマ時間の1プレイにぴったりです。",
      howTo: [
        "スマホでは、画面を指で左右にドラッグして棒人間を動かします。",
        "パソコンでは ← → キーで動かします。",
        "うんちに1回当たるとゲームオーバー。生き残った時間と避けた数が記録されます。",
        "右上の「一時停止」ボタンで止めて、続きから再開できます。",
      ],
      tips: [
        "真ん中にとどまらず、空きスペースが広い側へ早めに動きましょう。",
        "「うんち嵐」のときは端に寄って、すき間が見えたときだけ動くと安全です。",
        "音を消したいときは上の音ボタンを押してください。設定は記憶されます。",
      ],
      faq: [
        { q: "無料ですか？ インストールは必要ですか？", a: "無料で、インストールも会員登録も不要です。ブラウザでそのまま動きます。" },
        { q: "ハイスコアはどこに保存されますか？", a: "この端末のブラウザにだけ保存され、サーバーには送信されません。ブラウザのデータを消すと記録も消えます。" },
        { q: "音が出ません。", a: "音はスタートボタンを押してから鳴ります。iPhoneはマナースイッチがオンだと鳴らないので確認してください。" },
      ],
    },
    es: {
      title: "Esquiva la Caca del Monigote - Minijuego gratis",
      subtitle: "Un minijuego gratis para esquivar la caca que cae del cielo moviéndote a izquierda y derecha. Cuanto más aguantas, más rápida suena la música.",
      about:
        "Mueve a un monigote de palitos a izquierda y derecha para esquivar la caca que llueve desde arriba. Cuanto más sobrevives, más rápido y denso cae todo, y la música acelera en cuatro etapas: ideal para una partida rápida en cualquier momento.",
      howTo: [
        "En el móvil, arrastra el dedo a izquierda o derecha por la pantalla para mover al monigote.",
        "En el ordenador, usa las flechas ← →.",
        "Un solo golpe termina la partida; se registran tu tiempo y las caídas esquivadas.",
        "Usa el botón de pausa de arriba a la derecha para parar y reanudar.",
      ],
      tips: [
        "No te quedes en el centro: muévete pronto hacia el lado con más espacio libre.",
        "En una tormenta de caca, pégate a un borde y muévete solo cuando veas un hueco claro.",
        "Pulsa el botón de sonido de arriba para silenciar; se recuerda tu elección.",
      ],
      faq: [
        { q: "¿Es gratis? ¿Hay que instalar algo?", a: "Es gratis, sin instalación ni registro. Funciona directamente en el navegador." },
        { q: "¿Dónde se guarda mi mejor puntuación?", a: "Solo en este navegador de este dispositivo; no se envía a ningún servidor. Si borras los datos del navegador, también se borra el récord." },
        { q: "No oigo el sonido.", a: "El sonido empieza al pulsar Empezar. En iPhone, comprueba que el interruptor de silencio esté desactivado." },
      ],
    },
  },

  "open-run": {
    ko: {
      title: "오픈 런 - 무료 점프 러닝 미니 게임",
      subtitle: "저절로 달리는 캐릭터를 점프시켜 장애물을 넘는 무료 미니 게임. 더블 점프로 높은 발판까지 올라가세요.",
      about:
        "캐릭터는 혼자 달리고, 플레이어는 점프 타이밍만 맞추면 되는 러닝 플랫폼 게임입니다. 더블 점프로 높은 발판에 오르고, 날아다니는 몬스터를 밟아 보너스를 얻으며, 점점 빨라지는 속도에 적응해 더 멀리 달려 보세요.",
      howTo: [
        "화면을 한 번 탭하면 점프, 공중에서 한 번 더 탭하면 더블 점프입니다.",
        "PC에서는 스페이스바로 점프합니다.",
        "날아다니는 몬스터는 위에서 밟으면 보너스를 얻지만, 가시가 있는 몬스터는 밟지 말고 넘어가야 합니다.",
        "구덩이에 빠지거나 장애물에 부딪히면 하트가 줄고, 하트가 모두 사라지면 게임이 끝납니다.",
      ],
      tips: [
        "높은 발판은 첫 점프를 일찍, 두 번째 탭을 정점 근처에서 하면 안정적으로 오를 수 있습니다.",
        "놓친 몬스터는 나중에 다시 나타나니 무리하지 마세요.",
        "코인을 모으면 점수가 오르고, 하트 아이템으로 체력을 회복할 수 있습니다.",
      ],
      faq: [
        { q: "무료인가요? 설치가 필요한가요?", a: "무료이며 설치나 회원가입 없이 브라우저에서 바로 실행됩니다." },
        { q: "최고 기록은 어디에 저장되나요?", a: "이 기기의 브라우저에만 저장되며 서버로 전송되지 않습니다." },
        { q: "점프가 늦게 느껴져요.", a: "화면을 짧게 탭해 보세요. 길게 누르지 않아도 탭하는 순간 바로 점프합니다. 브라우저 탭이 많이 열려 있으면 반응이 느려질 수 있습니다." },
      ],
    },
    en: {
      title: "Open Run - Free Jump & Run Mini Game",
      subtitle: "A free mini game where you time jumps for a character that runs on its own. Double jump up to the high platforms.",
      about:
        "The character runs by itself — all you do is time your jumps. Double jump onto high platforms, stomp flying monsters for bonus points, and keep up as the pace gradually speeds up to run farther each time.",
      howTo: [
        "Tap the screen once to jump, and tap again in mid-air for a double jump.",
        "On a computer, press the Space bar to jump.",
        "Stomp flying monsters from above for a bonus, but jump over spiky ones instead of stomping them.",
        "Falling into a pit or hitting an obstacle costs a heart; when the hearts run out, the run ends.",
      ],
      tips: [
        "For high platforms, start the first jump early and tap the second one near the peak.",
        "Monsters you miss come back later, so don't take risks chasing them.",
        "Coins add to your score, and heart items restore your health.",
      ],
      faq: [
        { q: "Is it free? Do I need to install anything?", a: "It is free and runs right in your browser with no install or sign-up." },
        { q: "Where is my best score saved?", a: "Only in this browser on this device; it is never sent to a server." },
        { q: "Jumping feels late.", a: "Try short taps — the jump fires the moment you tap, no need to hold. Many open browser tabs can also slow things down." },
      ],
    },
    ja: {
      title: "オープンラン - 無料ジャンプランニングミニゲーム",
      subtitle: "自動で走るキャラクターをジャンプさせて障害物を越える無料ミニゲーム。二段ジャンプで高い足場まで登ろう。",
      about:
        "キャラクターは自動で走り、プレイヤーはジャンプのタイミングを合わせるだけのランニングアクションです。二段ジャンプで高い足場に登り、飛んでいるモンスターを踏んでボーナスを獲得し、だんだん速くなるスピードに慣れてより遠くを目指しましょう。",
      howTo: [
        "画面を1回タップでジャンプ、空中でもう1回タップで二段ジャンプです。",
        "パソコンではスペースキーでジャンプします。",
        "飛んでいるモンスターは上から踏むとボーナス。トゲのあるモンスターは踏まずに飛び越えます。",
        "穴に落ちたり障害物に当たるとハートが減り、ハートがなくなるとゲームオーバーです。",
      ],
      tips: [
        "高い足場は、1回目のジャンプを早めに、2回目のタップを頂点付近で行うと安定して登れます。",
        "逃したモンスターはあとでまた現れるので、無理は禁物です。",
        "コインでスコアが上がり、ハートのアイテムで体力が回復します。",
      ],
      faq: [
        { q: "無料ですか？ インストールは必要ですか？", a: "無料で、インストールも会員登録も不要。ブラウザですぐに動きます。" },
        { q: "ハイスコアはどこに保存されますか？", a: "この端末のブラウザにだけ保存され、サーバーには送信されません。" },
        { q: "ジャンプが遅く感じます。", a: "短くタップしてみてください。長押ししなくても、タップした瞬間にジャンプします。ブラウザのタブを多く開いていると反応が遅くなることがあります。" },
      ],
    },
    es: {
      title: "Open Run - Minijuego de correr y saltar gratis",
      subtitle: "Un minijuego gratis en el que haces saltar a un personaje que corre solo. Usa el doble salto para llegar a las plataformas altas.",
      about:
        "El personaje corre solo y tú solo ajustas el momento de cada salto. Sube a plataformas altas con el doble salto, pisa monstruos voladores para conseguir bonificaciones y adáptate a un ritmo cada vez más rápido para llegar más lejos.",
      howTo: [
        "Toca la pantalla una vez para saltar y otra vez en el aire para el doble salto.",
        "En el ordenador, pulsa la barra espaciadora para saltar.",
        "Pisa a los monstruos voladores desde arriba para ganar un bonus, pero salta por encima de los que tienen pinchos.",
        "Caer en un foso o chocar con un obstáculo te quita un corazón; sin corazones, la partida termina.",
      ],
      tips: [
        "Para las plataformas altas, empieza el primer salto pronto y toca el segundo cerca del punto más alto.",
        "Los monstruos que se escapan vuelven más tarde, así que no te arriesgues.",
        "Las monedas suman puntos y los corazones restauran tu salud.",
      ],
      faq: [
        { q: "¿Es gratis? ¿Hay que instalar algo?", a: "Es gratis y funciona en el navegador, sin instalación ni registro." },
        { q: "¿Dónde se guarda mi mejor puntuación?", a: "Solo en este navegador de este dispositivo; nunca se envía a un servidor." },
        { q: "El salto parece tardar.", a: "Prueba con toques cortos: el salto se activa en cuanto tocas, sin mantener pulsado. Tener muchas pestañas abiertas también puede ralentizarlo." },
      ],
    },
  },

  "cannon-hill": {
    ko: {
      title: "캐논 힐 - 무료 대포 대전 미니 게임",
      subtitle: "AI와 번갈아 포를 쏘는 무료 포격전 미니 게임. 바람을 읽고 언덕 너머의 적 탱크를 맞히세요.",
      about:
        "언덕을 사이에 두고 AI 탱크와 번갈아 포탄을 쏘는 턴제 포격 게임입니다. 당기는 방향과 세기로 발사각이 정해지고 바람이 포탄에 영향을 주며, 판이 올라갈수록 적이 정확해지고 배경 테마도 바뀝니다.",
      howTo: [
        "화면을 뒤로 당겼다 놓으면 당긴 방향과 세기대로 포탄이 날아갑니다.",
        "위쪽 화살표로 바람의 방향과 세기를 확인하고 조준에 반영하세요.",
        "좌우 이동 버튼으로 탱크 위치를 옮길 수 있으며, 이동에는 연료가 듭니다.",
        "대형 포탄과 3연발은 횟수가 제한되어 있으니 중요한 순간에 쓰세요.",
        "PC에서는 방향키 + 스페이스바, A/D로 이동합니다.",
      ],
      tips: [
        "첫 발은 거리 감을 잡는 데 쓰고, 두 번째 발부터 바람을 보정해 명중률을 높이세요.",
        "언덕을 맞혀 지형을 깎아내면 적 탱크로 가는 길이 열리기도 합니다.",
        "연료를 아껴 두면 위험할 때 안전한 위치로 피할 수 있습니다.",
      ],
      faq: [
        { q: "무료인가요? 설치가 필요한가요?", a: "무료이며 설치나 회원가입 없이 브라우저에서 바로 실행됩니다." },
        { q: "AI 난이도는 어떻게 되나요?", a: "판이 올라갈수록 AI의 명중률이 높아집니다. 처음에는 바람과 거리 감을 익히기 좋은 난이도로 시작합니다." },
        { q: "기록은 어디에 저장되나요?", a: "이 기기의 브라우저에만 저장되며 서버로 전송되지 않습니다." },
      ],
    },
    en: {
      title: "Cannon Hill - Free Artillery Mini Game",
      subtitle: "A free artillery mini game where you trade shots with an AI tank. Read the wind and hit the enemy beyond the hill.",
      about:
        "Take turns firing shells at an AI tank across a hill in this turn-based artillery game. How far you pull back sets the angle and power, the wind pushes the shell, and the enemy gets sharper — and the backdrop changes — as stages go up.",
      howTo: [
        "Pull back on the screen and release; the shell flies in the direction and strength you pulled.",
        "Check the arrow at the top for wind direction and strength, and factor it into your aim.",
        "Use the left/right buttons to reposition your tank; moving uses fuel.",
        "Big shells and triple shots are limited, so save them for the right moment.",
        "On a computer: arrow keys + Space, and A/D to move.",
      ],
      tips: [
        "Use your first shot to judge distance, then correct for wind on the next.",
        "Hitting the hill can carve away terrain and open a path to the enemy.",
        "Keep some fuel in reserve so you can dodge to safety when needed.",
      ],
      faq: [
        { q: "Is it free? Do I need to install anything?", a: "It is free and runs right in your browser with no install or sign-up." },
        { q: "How hard is the AI?", a: "The AI gets more accurate as stages go up. It starts at a level that lets you learn the wind and distances." },
        { q: "Where are my records saved?", a: "Only in this browser on this device; they are never sent to a server." },
      ],
    },
    ja: {
      title: "キャノンヒル - 無料の砲撃対戦ミニゲーム",
      subtitle: "AIと交互に砲撃する無料ミニゲーム。風を読んで、丘の向こうの敵戦車に当てよう。",
      about:
        "丘をはさんでAI戦車と交互に砲弾を撃ち合うターン制の砲撃ゲームです。引っ張る方向と強さで発射角が決まり、風が砲弾に影響します。ステージが上がるほど敵は正確になり、背景のテーマも変わります。",
      howTo: [
        "画面を後ろに引いて離すと、引いた方向と強さで砲弾が飛びます。",
        "上の矢印で風の向きと強さを確認し、狙いに反映させましょう。",
        "左右ボタンで戦車を移動できます。移動には燃料を使います。",
        "大型弾と3連発は回数制限があるので、ここぞという場面で使いましょう。",
        "パソコンでは方向キー + スペースキー、A/Dで移動します。",
      ],
      tips: [
        "1発目で距離感をつかみ、2発目から風を補正すると命中率が上がります。",
        "丘に当てて地形を削ると、敵戦車への道が開けることもあります。",
        "燃料を少し残しておくと、危ないときに安全な場所へ避けられます。",
      ],
      faq: [
        { q: "無料ですか？ インストールは必要ですか？", a: "無料で、インストールも会員登録も不要。ブラウザですぐに動きます。" },
        { q: "AIの強さはどのくらいですか？", a: "ステージが上がるほどAIの命中率が高くなります。最初は風や距離に慣れやすい強さから始まります。" },
        { q: "記録はどこに保存されますか？", a: "この端末のブラウザにだけ保存され、サーバーには送信されません。" },
      ],
    },
    es: {
      title: "Cannon Hill - Minijuego de artillería gratis",
      subtitle: "Un minijuego de artillería gratis en el que te turnas para disparar con un tanque controlado por IA. Lee el viento y acierta al enemigo tras la colina.",
      about:
        "Dispara por turnos contra un tanque de IA al otro lado de una colina. La distancia que tires hacia atrás define el ángulo y la potencia, el viento empuja el proyectil y, a medida que subes de fase, el enemigo es más preciso y cambia el fondo.",
      howTo: [
        "Tira hacia atrás en la pantalla y suelta: el proyectil sale en la dirección y con la fuerza con que tiraste.",
        "Mira la flecha de arriba para ver la dirección y la fuerza del viento y tenlo en cuenta al apuntar.",
        "Usa los botones izquierda/derecha para mover tu tanque; moverse consume combustible.",
        "Los proyectiles grandes y los disparos triples son limitados, así que guárdalos para el momento justo.",
        "En el ordenador: flechas + Espacio, y A/D para moverte.",
      ],
      tips: [
        "Usa el primer disparo para calcular la distancia y corrige el viento en el siguiente.",
        "Golpear la colina puede romper el terreno y abrir camino hacia el enemigo.",
        "Reserva algo de combustible para esquivar a un lugar seguro cuando haga falta.",
      ],
      faq: [
        { q: "¿Es gratis? ¿Hay que instalar algo?", a: "Es gratis y funciona en el navegador, sin instalación ni registro." },
        { q: "¿Qué tan difícil es la IA?", a: "La IA es más precisa a medida que subes de fase. Empieza en un nivel que te permite aprender el viento y las distancias." },
        { q: "¿Dónde se guardan mis récords?", a: "Solo en este navegador de este dispositivo; nunca se envían a un servidor." },
      ],
    },
  },

  "tile-connect": {
    ko: {
      title: "사천성 - 무료 타일 연결 퍼즐 게임",
      subtitle: "같은 그림 타일 두 개를 선으로 이어 없애는 무료 시간제 퍼즐. 시간이 줄면 음악이 빨라집니다.",
      about:
        "같은 그림의 타일 두 개를 선으로 이어 모두 없애는 사천성 방식의 퍼즐입니다. 제한 시간 안에 모든 쌍을 연결하면 다음 판으로 넘어가며, 연속으로 빠르게 연결하면 콤보 점수를 얻고 남은 시간이 줄수록 음악이 빨라집니다.",
      howTo: [
        "같은 그림의 타일 두 개를 차례로 누르면 길이 이어질 때 사라집니다.",
        "길은 최대 두 번까지 꺾일 수 있고 다른 타일을 가로지를 수 없으며, 바깥 테두리를 돌아가는 길도 가능합니다.",
        "연결할 쌍이 없으면 자동으로 타일을 섞습니다.",
        "‘힌트’ 버튼으로 이어지는 쌍을 알아보고 ‘섞기’ 버튼으로 배치를 바꿀 수 있습니다.",
      ],
      tips: [
        "바깥쪽 타일부터 정리하면 안쪽으로 가는 길이 열립니다.",
        "연속으로 빠르게 연결할수록 콤보 보너스가 커지니 리듬을 유지하세요.",
        "막막할 때는 힌트를 쓰되, 남은 시간을 함께 확인하세요.",
      ],
      faq: [
        { q: "무료인가요? 설치가 필요한가요?", a: "무료이며 설치나 회원가입 없이 브라우저에서 바로 실행됩니다." },
        { q: "사천성이 무슨 게임인가요?", a: "같은 그림의 패 두 개를 최대 두 번 꺾이는 선으로 이어 없애는 퍼즐 게임입니다." },
        { q: "기록은 어디에 저장되나요?", a: "이 기기의 브라우저에만 저장되며 서버로 전송되지 않습니다." },
      ],
    },
    en: {
      title: "Tile Connect - Free Tile Matching Puzzle",
      subtitle: "A free timed puzzle where you link two matching tiles with a path to clear them. The music speeds up as time runs low.",
      about:
        "Link two tiles with the same picture to clear them, Mahjong-connect style. Clear every pair before time runs out to move to the next stage; quick back-to-back links build combo points, and the music speeds up as the clock runs low.",
      howTo: [
        "Tap two tiles with the same picture; if a path connects them, they disappear.",
        "A path can bend up to two times and can't cross other tiles, but it may run around the outer edge.",
        "If no pairs can be linked, the tiles are shuffled automatically.",
        "Use Hint to reveal a linkable pair and Shuffle to rearrange the board.",
      ],
      tips: [
        "Clear the outer tiles first to open paths toward the middle.",
        "Linking quickly in a row grows the combo bonus, so keep your rhythm.",
        "Use a hint when stuck, but keep an eye on the time left.",
      ],
      faq: [
        { q: "Is it free? Do I need to install anything?", a: "It is free and runs right in your browser with no install or sign-up." },
        { q: "What kind of game is this?", a: "It's a tile-matching puzzle: link two identical tiles with a line that bends at most twice to clear them." },
        { q: "Where are my records saved?", a: "Only in this browser on this device; they are never sent to a server." },
      ],
    },
    ja: {
      title: "四川省 - 無料のタイルつなぎパズル",
      subtitle: "同じ絵柄のタイル2枚を線でつないで消す無料の時間制パズル。残り時間が減ると音楽が速くなります。",
      about:
        "同じ絵柄のタイル2枚を線でつないで消していく、四川省タイプのパズルです。制限時間内にすべてのペアをつなぐと次のステージへ。テンポよく連続でつなぐとコンボ得点が入り、残り時間が少なくなると音楽が速くなります。",
      howTo: [
        "同じ絵柄のタイルを順にタップすると、道がつながる場合に消えます。",
        "道は最大2回まで曲がれて、ほかのタイルを横切れません。外側のふちを回る道もOKです。",
        "つなげるペアがなくなると、自動でタイルをシャッフルします。",
        "「ヒント」でつなげるペアを確認し、「シャッフル」で配置を入れ替えられます。",
      ],
      tips: [
        "外側のタイルから片づけると、内側への道が開きます。",
        "連続で素早くつなぐほどコンボボーナスが大きくなるので、リズムを保ちましょう。",
        "困ったときはヒントを使いつつ、残り時間も確認しましょう。",
      ],
      faq: [
        { q: "無料ですか？ インストールは必要ですか？", a: "無料で、インストールも会員登録も不要。ブラウザですぐに動きます。" },
        { q: "四川省とはどんなゲームですか？", a: "同じ絵柄の牌2枚を、最大2回まで曲がる線でつないで消すパズルゲームです。" },
        { q: "記録はどこに保存されますか？", a: "この端末のブラウザにだけ保存され、サーバーには送信されません。" },
      ],
    },
    es: {
      title: "Conecta Fichas - Puzle de unir fichas gratis",
      subtitle: "Un puzle gratis con límite de tiempo en el que unes con un camino dos fichas iguales para eliminarlas. La música acelera cuando queda poco tiempo.",
      about:
        "Une dos fichas con la misma imagen para eliminarlas, al estilo del mahjong de conexión. Si eliminas todas las parejas antes de que acabe el tiempo, pasas a la siguiente fase; unir rápido y seguido da puntos de combo, y la música acelera cuando queda poco tiempo.",
      howTo: [
        "Toca dos fichas con la misma imagen; si un camino las une, desaparecen.",
        "El camino puede doblar como máximo dos veces y no puede cruzar otras fichas, aunque sí puede rodear el borde exterior.",
        "Si no hay parejas que unir, las fichas se mezclan automáticamente.",
        "Usa Pista para ver una pareja posible y Mezclar para reorganizar el tablero.",
      ],
      tips: [
        "Empieza por las fichas del exterior para abrir caminos hacia el centro.",
        "Cuantas más uniones rápidas seguidas, mayor el bonus de combo: mantén el ritmo.",
        "Usa una pista si te atascas, pero vigila el tiempo restante.",
      ],
      faq: [
        { q: "¿Es gratis? ¿Hay que instalar algo?", a: "Es gratis y funciona en el navegador, sin instalación ni registro." },
        { q: "¿Qué tipo de juego es?", a: "Es un puzle de unir fichas: conecta dos fichas iguales con una línea que doble como máximo dos veces para eliminarlas." },
        { q: "¿Dónde se guardan mis récords?", a: "Solo en este navegador de este dispositivo; nunca se envían a un servidor." },
      ],
    },
  },

  "water-balloon-battle": {
    ko: {
      title: "크레이지 아케이드 - 물풍선 대전 미니 게임",
      subtitle: "물풍선으로 상자를 부수고 상대를 물방울에 가두는 무료 AI 대전 미니 게임.",
      about:
        "물풍선을 놓아 상자를 부수고 아이템을 모으며, 물줄기로 상대를 물방울에 가두는 AI 대전 게임입니다. 시간이 다 되면 가장자리부터 벽이 좁혀 오는 서든데스가 시작되고, 상대를 모두 이기면 다음 판으로 넘어갑니다.",
      howTo: [
        "화면 왼쪽 조이스틱을 누른 채 밀어서 이동하고, 풍선 버튼으로 물풍선을 놓습니다.",
        "물줄기에 맞으면 물방울에 갇히며, 5초 안에 탈출하지 못하면 탈락합니다.",
        "갇힌 상대에게 닿으면 물방울을 터뜨려 탈락시킬 수 있습니다.",
        "바늘 아이템이 있으면 바늘 버튼으로 물방울에서 탈출할 수 있습니다.",
        "키보드에서는 방향키/WASD + 스페이스바를 사용합니다.",
      ],
      tips: [
        "상자를 부숴 풍선 개수·물줄기 길이·속도 아이템을 먼저 모으세요.",
        "내가 놓은 풍선의 물줄기에도 맞을 수 있으니 터지기 전에 비켜서세요.",
        "서든데스가 시작되면 벽이 좁혀 오니 가운데 쪽 안전지대를 확보하세요.",
      ],
      faq: [
        { q: "무료인가요? 설치가 필요한가요?", a: "무료이며 설치나 회원가입 없이 브라우저에서 바로 실행됩니다." },
        { q: "조이스틱이 반응이 느려요.", a: "조이스틱 영역을 누른 채로 원하는 방향으로 밀어 주세요. 방향을 바꿀 때는 손가락을 떼지 않고 그대로 밀면 바로 반영됩니다." },
        { q: "기록은 어디에 저장되나요?", a: "이 기기의 브라우저에만 저장되며 서버로 전송되지 않습니다." },
      ],
    },
    en: {
      title: "Water Balloon Battle - Free Mini Game vs AI",
      subtitle: "A free mini game against AI rivals: pop boxes with water balloons and trap opponents in bubbles.",
      about:
        "Place water balloons to break boxes and collect power-ups, then trap AI rivals in bubbles with the water burst. When time runs out, walls close in from the edge in sudden death; beat every rival to move to the next stage.",
      howTo: [
        "Press and slide the joystick on the left to move, and tap the Balloon button to place a water balloon.",
        "If water hits you, you're trapped in a bubble — and out if you can't escape within 5 seconds.",
        "Touch a trapped rival to pop their bubble and knock them out.",
        "With a needle item, use the needle button to escape from a bubble.",
        "On a keyboard, use the arrows/WASD + Space.",
      ],
      tips: [
        "Break boxes early to collect balloon-count, range and speed power-ups.",
        "Your own balloon's burst can trap you too — step away before it pops.",
        "When sudden death begins the walls close in, so secure a safe spot toward the middle.",
      ],
      faq: [
        { q: "Is it free? Do I need to install anything?", a: "It is free and runs right in your browser with no install or sign-up." },
        { q: "The joystick feels slow.", a: "Keep your finger down in the joystick area and slide toward the direction you want. To change direction, just slide without lifting and it responds right away." },
        { q: "Where are my records saved?", a: "Only in this browser on this device; they are never sent to a server." },
      ],
    },
    ja: {
      title: "水風船バトル - 無料のAI対戦ミニゲーム",
      subtitle: "水風船で箱を壊し、相手を水の泡に閉じ込める無料のAI対戦ミニゲーム。",
      about:
        "水風船を置いて箱を壊しアイテムを集め、水しぶきで相手を泡に閉じ込めるAI対戦ゲームです。時間切れになると端から壁が迫るサドンデスが始まり、相手を全員倒すと次のステージへ進みます。",
      howTo: [
        "画面左のジョイスティックを押したままスライドして移動し、風船ボタンで水風船を置きます。",
        "水しぶきに当たると泡に閉じ込められ、5秒以内に脱出できないと脱落です。",
        "閉じ込められた相手に触れると泡を割って脱落させられます。",
        "針のアイテムがあれば、針ボタンで泡から脱出できます。",
        "キーボードでは方向キー/WASD + スペースキーを使います。",
      ],
      tips: [
        "箱を早めに壊して、風船数・射程・スピードのアイテムを集めましょう。",
        "自分の風船の水しぶきにも当たるので、弾ける前に離れましょう。",
        "サドンデスでは壁が迫ってくるので、中央寄りに安全な場所を確保しましょう。",
      ],
      faq: [
        { q: "無料ですか？ インストールは必要ですか？", a: "無料で、インストールも会員登録も不要。ブラウザですぐに動きます。" },
        { q: "ジョイスティックの反応が遅く感じます。", a: "ジョイスティックの範囲を押したまま、動きたい方向へスライドしてください。向きを変えるときは指を離さずそのままスライドすればすぐ反映されます。" },
        { q: "記録はどこに保存されますか？", a: "この端末のブラウザにだけ保存され、サーバーには送信されません。" },
      ],
    },
    es: {
      title: "Batalla de Globos de Agua - Minijuego gratis contra IA",
      subtitle: "Un minijuego gratis contra rivales de IA: rompe cajas con globos de agua y atrapa a tus oponentes en burbujas.",
      about:
        "Coloca globos de agua para romper cajas y reunir mejoras, y atrapa a los rivales de IA en burbujas con el chorro de agua. Cuando se acaba el tiempo, las paredes se cierran desde el borde en muerte súbita; vence a todos los rivales para pasar a la siguiente fase.",
      howTo: [
        "Mantén pulsado y desliza el joystick de la izquierda para moverte, y toca el botón de globo para colocar un globo de agua.",
        "Si te alcanza el agua, quedas atrapado en una burbuja y quedas eliminado si no escapas en 5 segundos.",
        "Toca a un rival atrapado para reventar su burbuja y eliminarlo.",
        "Con un objeto aguja, usa el botón de aguja para escapar de una burbuja.",
        "Con teclado, usa las flechas/WASD + Espacio.",
      ],
      tips: [
        "Rompe cajas pronto para conseguir mejoras de cantidad de globos, alcance y velocidad.",
        "El chorro de tu propio globo también puede atraparte: aléjate antes de que explote.",
        "Cuando empieza la muerte súbita las paredes se cierran, así que busca un lugar seguro hacia el centro.",
      ],
      faq: [
        { q: "¿Es gratis? ¿Hay que instalar algo?", a: "Es gratis y funciona en el navegador, sin instalación ni registro." },
        { q: "El joystick responde lento.", a: "Mantén el dedo en la zona del joystick y desliza hacia donde quieras ir. Para cambiar de dirección, desliza sin levantar el dedo y responde al instante." },
        { q: "¿Dónde se guardan mis récords?", a: "Solo en este navegador de este dispositivo; nunca se envían a un servidor." },
      ],
    },
  },
  "alkkagi": koOnly({
  "title": "알까기 - 돌 튕기기 AI 대전 무료 미니 게임",
  "subtitle": "돌을 끌어당겼다 놓아 상대 돌을 판 밖으로 밀어내는 무료 AI 대전 미니 게임. 판이 올라갈수록 상대가 정확해집니다.",
  "about": "바둑판 위에서 내 검은 돌을 손가락으로 끌어당겼다 놓아 튕기고, 상대의 흰 돌을 모두 판 밖으로 밀어내면 이기는 알까기 게임입니다. 나와 상대가 한 번씩 번갈아 튕기며, 이길 때마다 판이 올라가 상대의 조준이 정확해지고 돌의 수도 늘어납니다. 내 돌이 모두 떨어지면 게임이 끝납니다.",
  "howTo": [
    "내 돌 근처를 누른 채 튕기고 싶은 방향의 반대쪽으로 끌어당겼다가 놓으면 돌이 튕겨 나갑니다.",
    "끌어당긴 길이가 길수록 세게 나가며, 점선이 돌이 가는 길과 멈출 자리를 미리 보여 줍니다.",
    "내 차례에 한 번 튕기고, 모든 돌이 멈추면 상대 차례가 됩니다.",
    "돌이 굴러가는 중에 화면을 누르면 빨리 감기로 볼 수 있습니다.",
    "PC에서는 마우스로 돌 근처를 누른 채 끌었다 놓으면 됩니다."
  ],
  "tips": [
    "상대 돌이 겹쳐 있는 쪽을 노려 한 번에 여러 개를 떨어뜨리면 콤보 점수를 받을 수 있습니다.",
    "너무 세게 치면 내 돌도 판 밖으로 나가 사라집니다. 가장자리 근처에서는 세기를 줄여 보세요.",
    "내 돌이 가장자리에 몰려 있으면 상대에게 밀려나기 쉬우니, 판 안쪽에 모아 두는 것이 안전합니다."
  ],
  "faq": [
    {
      "q": "무료인가요? 설치해야 하나요?",
      "a": "무료이며 브라우저에서 바로 실행됩니다. 설치나 회원가입이 필요 없습니다."
    },
    {
      "q": "점수는 어떻게 계산되나요?",
      "a": "상대 돌을 하나 떨어뜨릴 때마다 10점이고, 한 번에 여러 개를 떨어뜨리면 추가 점수가 붙습니다. 판을 이기면 기본 50점에 남은 내 돌 하나당 10점이 더해집니다."
    },
    {
      "q": "기록은 어디에 저장되나요?",
      "a": "최고 기록과 소리 설정은 이 기기의 브라우저에만 저장되며 서버로 전송되지 않습니다."
    }
  ]
}),
  "float-volley": koOnly({
  "title": "둥실 배구 - 컴퓨터·2인 대전 무료 미니 게임",
  "subtitle": "동글동글 캐릭터로 네트 너머 공을 주고받는 무료 배구 미니 게임. 컴퓨터와 겨루거나 한 기기에서 둘이서 즐길 수 있습니다.",
  "about": "두 캐릭터가 네트를 사이에 두고 공을 주고받는 간단한 배구 게임입니다. 공을 상대 코트 바닥에 먼저 떨어뜨리면 1점이고, 15점을 먼저 따면 이깁니다. 상대 실력을 쉬움·보통·어려움 중에서 골라 컴퓨터와 겨루거나, 한 기기에서 둘이서 나눠 즐길 수 있으며, 컴퓨터는 이길수록 단계가 올라가 점점 강해집니다.",
  "howTo": [
    "◀ ▶ 버튼으로 움직이고 점프 버튼으로 뛰어올라 공을 받아 넘깁니다.",
    "공이 캐릭터에 닿는 순간 강타 버튼을 누르면 세게 칩니다. 점프 중에는 내리꽂는 강타가 되고, 땅에서는 공을 높이 띄웁니다.",
    "공을 상대 코트 바닥에 먼저 떨어뜨리면 1점이며, 15점을 먼저 따면 이깁니다.",
    "PC 키보드: 이동 A D 또는 ← →, 점프 W 또는 ↑, 강타 S 또는 ↓.",
    "둘이서 모드에서는 1P가 A D W S, 2P가 방향키로 조작합니다."
  ],
  "tips": [
    "공이 떨어질 자리를 미리 예상해 움직여 두면 받기가 쉽습니다.",
    "네트 가까이에서 점프해 강타하면 상대가 받기 어려운 각도로 내리꽂을 수 있습니다.",
    "처음에는 쉬움으로 공을 받는 감을 익힌 뒤 단계를 올려 보세요."
  ],
  "faq": [
    {
      "q": "무료인가요? 설치해야 하나요?",
      "a": "무료이며 브라우저에서 바로 실행됩니다. 설치나 회원가입이 필요 없습니다."
    },
    {
      "q": "친구와 함께 할 수 있나요?",
      "a": "한 기기에서 둘이서 즐기는 모드가 있습니다. PC에서는 키보드로 1P는 A D W S, 2P는 방향키를 사용합니다."
    },
    {
      "q": "기록은 어디에 저장되나요?",
      "a": "최고 기록과 소리 설정은 이 기기의 브라우저에만 저장되며 서버로 전송되지 않습니다."
    }
  ]
}),
  "bubble-trap": koOnly({
  "title": "방울방울 소동 - 방울로 가두는 액션 무료 미니 게임",
  "subtitle": "방울을 불어 심술쟁이들을 가두고 터뜨려 과일로 바꾸는 무료 한 화면 액션 미니 게임.",
  "about": "한 화면 안에 여러 층의 발판이 있고, 방울을 불어 돌아다니는 심술쟁이들을 가둔 뒤 몸으로 터뜨리면 과일로 바뀌어 점수가 됩니다. 적을 모두 없애면 다음 단계로 넘어가며, 단계가 올라갈수록 적이 늘고 뛰어다니는 적과 날아다니는 적이 등장합니다. 오래 끌면 서두르라는 신호와 함께 불똥이가 쫓아옵니다.",
  "howTo": [
    "◀ ▶ 버튼으로 움직이고 점프 버튼으로 뜁니다. 위쪽 발판은 아래에서 뛰어올라 통과할 수 있습니다.",
    "방울 버튼을 누르면 앞쪽으로 방울을 불어 냅니다. 방울에 닿은 적은 방울 속에 갇힙니다.",
    "갇힌 적에게 몸으로 닿으면 터지면서 과일로 바뀝니다. 가까이 있는 방울이 연달아 터지면 점수가 높아집니다.",
    "목숨은 3개이고 적에게 닿으면 하나를 잃습니다. 2만 점마다 목숨이 하나 늘어납니다.",
    "PC 키보드: 이동 ← → 또는 A D, 점프 ↑ W Space, 방울 Z X S."
  ],
  "tips": [
    "적을 가둔 뒤 오래 두면 화가 나서 탈출하니, 약 8초 안에 터뜨리세요.",
    "여러 적을 가까이 모아 가둔 뒤 연달아 터뜨리면 점수가 쑥쑥 올라갑니다.",
    "시간이 지나 서두르라는 문구가 나오면 적이 빨라지고, 더 오래 끌면 불똥이가 쫓아오니 서두르세요."
  ],
  "faq": [
    {
      "q": "무료인가요? 설치해야 하나요?",
      "a": "무료이며 브라우저에서 바로 실행됩니다. 설치나 회원가입이 필요 없습니다."
    },
    {
      "q": "적에게 닿으면 바로 끝나나요?",
      "a": "목숨 하나를 잃고 잠시 뒤 다시 시작하며, 그 직후에는 잠깐 무적 시간이 있습니다. 목숨이 모두 없어지면 게임이 끝납니다."
    },
    {
      "q": "기록은 어디에 저장되나요?",
      "a": "최고 기록과 소리 설정은 이 기기의 브라우저에만 저장되며 서버로 전송되지 않습니다."
    }
  ]
}),
  "bungeoppang-bake": koOnly({
  "title": "노릇노릇 붕어빵 - 굽기 타이밍 무료 미니 게임",
  "subtitle": "붕어빵을 딱 맞게 굽고 뒤집어 손님에게 건네는 무료 타이밍 게임. 날이 갈수록 손님이 많아집니다.",
  "about": "겨울 골목의 붕어빵 가게를 꾸려 가는 타이밍 게임입니다. 틀에 반죽을 붓고, 한쪽이 노릇해지면 뒤집고, 반대쪽도 노릇해지면 꺼내 쟁반에 담았다가 주문한 손님에게 건넵니다. 틀 아래 게이지의 초록 구간에 맞출수록 별이 높아져 더 많은 점수를 받고, 손님이 오래 기다리다 돌아가면 하트가 줄어듭니다. 날마다 손님이 늘고 초록 구간은 좁아지며, 2일차부터 슈크림 붕어빵이 나옵니다.",
  "howTo": [
    "빈 틀을 누르면 반죽을 붓습니다. 아래 버튼으로 팥이나 슈크림 속 재료를 고를 수 있습니다.",
    "앞면이 노릇해지면 틀을 눌러 뒤집고, 뒷면도 노릇해지면 다시 눌러 꺼냅니다. 게이지의 초록 구간에서 누르면 가장 맛있게 구워집니다.",
    "꺼낸 붕어빵은 쟁반에 쌓이고, 말풍선에 주문이 나온 손님을 누르면 맞는 붕어빵을 건넵니다.",
    "하루는 약 60초이고, 손님이 못 참고 돌아가면 하트가 줄어듭니다. 하트가 모두 없어지면 끝납니다.",
    "PC 키보드: 틀 Q W E / A S D, 속 재료 1·2, 손님 J K L."
  ],
  "tips": [
    "손님 주문을 보고 미리 구워 두면 기다리는 시간이 줄어듭니다.",
    "너무 오래 두면 타서 버려야 하니 게이지 막대의 위치를 보며 타이밍을 맞추세요.",
    "3일차부터 별 두 개 이상만 받는 까다로운 손님이 나옵니다. 주문 표시에 ★2가 보이는 손님을 먼저 챙기세요.",
    "붕어빵을 모두 별 세 개로 건네면 콤보가 쌓여 점수가 더 올라갑니다."
  ],
  "faq": [
    {
      "q": "무료인가요? 설치해야 하나요?",
      "a": "무료이며 브라우저에서 바로 실행됩니다. 설치나 회원가입이 필요 없습니다."
    },
    {
      "q": "하트는 어떻게 늘어나나요?",
      "a": "5일을 넘길 때마다(6일차, 11일차 …) 시작할 때 하트가 하나 늘어나며 최대 5개까지 쌓입니다."
    },
    {
      "q": "기록은 어디에 저장되나요?",
      "a": "최고 기록과 소리 설정은 이 기기의 브라우저에만 저장되며 서버로 전송되지 않습니다."
    }
  ]
}),
  "snow-fight": koOnly({
  "title": "눈싸움 대작전 - 눈덩이 던지기 무료 미니 게임",
  "subtitle": "눈덩이를 던져 친구들을 쓰러뜨리는 무료 한 화면 눈싸움 미니 게임. 눈 요새 뒤에서 버티며 단계마다 더 센 상대를 만납니다.",
  "about": "눈 덮인 운동장에서 좌우로 움직이며 눈덩이를 던져 친구들을 쓰러뜨리는 한 화면 눈싸움 게임입니다. 친구는 눈덩이를 던지기 전에 머리 위에 \"!\"가 떠서 미리 피할 수 있고, 눈 요새는 양쪽 눈덩이를 막아 줍니다. 6단계에 걸쳐 빠른 친구, 덩치 큰 친구, 눈싸움 대장이 차례로 나오며, 모두 이기면 한 바퀴 더 센 상대와 이어서 겨룹니다.",
  "howTo": [
    "아래 ◀ ▶ 버튼으로 좌우로 움직입니다. 손가락을 떼면 멈춥니다.",
    "화면을 누르면 그쪽으로 눈덩이를 던집니다. 가운데 버튼은 가장 가까운 친구를 자동으로 겨눠 던집니다.",
    "친구 머리 위에 눈덩이가 커지고 \"!\"가 뜨면 곧 던진다는 신호이니 그때 자리를 옮기세요.",
    "하트는 3개이며 눈덩이에 맞으면 하나를 잃고 잠시 무적이 됩니다. 하트가 모두 없어지면 끝납니다.",
    "PC 키보드: 이동 ← → 또는 A D, 자동 조준 던지기 스페이스."
  ],
  "tips": [
    "연속으로 세 번 맞히면 단단한 눈덩이가 되어 두 배로 아프게 맞고 눈 요새도 빨리 부숩니다.",
    "내 눈덩이와 상대 눈덩이가 부딪치면 서로 사라지니, 급할 때는 날아오는 눈덩이를 맞혀 막아 보세요.",
    "눈 요새 뒤에서는 안전하지만 네 번 맞으면 무너집니다. 무너지기 전에 자리를 옮기세요.",
    "6단계 눈싸움 대장은 체력이 절반 이하가 되면 화가 나서 눈덩이를 더 많이 던집니다."
  ],
  "faq": [
    {
      "q": "무료인가요? 설치해야 하나요?",
      "a": "무료이며 브라우저에서 바로 실행됩니다. 설치나 회원가입이 필요 없습니다."
    },
    {
      "q": "별은 어떻게 받나요?",
      "a": "단계를 깰 때 맞은 횟수가 적을수록 별이 많아집니다. 한 번도 맞지 않으면 별 세 개이고, 하트는 짝수 단계를 깰 때마다 하나씩 늘어납니다."
    },
    {
      "q": "기록은 어디에 저장되나요?",
      "a": "최고 기록과 소리 설정은 이 기기의 브라우저에만 저장되며 서버로 전송되지 않습니다."
    }
  ]
}),
  "bounce-quest": koOnly({
  "title": "통통 공 모험 - 튀는 공 굴리기 무료 미니 게임",
  "subtitle": "계속 통통 튀는 공을 좌우로 굴려 구덩이와 가시를 넘어 깃발까지 가는 무료 가로 스크롤 미니 게임. 별을 모으고 친구를 밟아 보세요.",
  "about": "공은 땅에 닿을 때마다 저절로 튀어 오르고, 플레이어는 좌우로 움직여 알맞은 곳에 내려앉는 게임입니다. 구덩이와 가시를 건너고, 계단과 절벽을 오르내리며, 돌아다니는 친구는 위에서 밟아 이길 수 있습니다. 코스마다 별이 세 개 숨어 있고 체크포인트 깃발에서 다시 시작할 수 있어, 총 6개 코스를 지나 마지막 깃발까지 가는 것이 목표입니다.",
  "howTo": [
    "공은 계속 튑니다. ◀ ▶ 버튼으로 움직여 내려앉을 곳을 정합니다.",
    "▲ 버튼을 누른 채 착지하면 크게 튀어, 넓은 구덩이나 높은 계단을 넘을 수 있습니다.",
    "▼ 버튼을 누르면 빠르게 내려찍습니다. 내려찍어 친구를 밟으면 점수가 세 배입니다.",
    "빨간 스프링을 밟으면 아주 높이 솟아오릅니다. 가시, 구덩이, 옆에서 부딪친 친구는 위험합니다.",
    "PC 키보드: 이동 ← → 또는 A D, 크게 튀기 ↑ 또는 스페이스(누른 채), 내려찍기 ↓ 또는 S."
  ],
  "tips": [
    "별 세 개 중 하나는 크게 튀어야 닿는 높이에 있습니다. 그 구간 앞에서 ▲를 미리 눌러 두세요.",
    "체크포인트 깃발을 지나면 실수해도 그 깃발에서 다시 시작하니, 어려운 구간 앞에서는 깃발부터 찍어 두세요.",
    "아주 높은 곳은 빨간 스프링을 밟고 올라가거나, 착지 직전에 ▲를 눌러 크게 튀며 오르면 됩니다.",
    "코스를 깰 때마다 하트가 하나 늘어나므로 앞 코스에서는 별을 모으며 여유 있게 즐겨도 좋습니다."
  ],
  "faq": [
    {
      "q": "무료인가요? 설치해야 하나요?",
      "a": "무료이며 브라우저에서 바로 실행됩니다. 설치나 회원가입이 필요 없습니다."
    },
    {
      "q": "친구에게 닿으면 바로 끝나나요?",
      "a": "위에서 밟으면 이기고, 옆에서 닿으면 하트를 하나 잃고 마지막 체크포인트에서 다시 시작합니다. 시작 직후에는 잠깐 무적 시간이 있습니다."
    },
    {
      "q": "코스는 몇 개인가요?",
      "a": "기본 6개 코스이며, 모두 마치면 친구들이 더 빨라진 두 번째 바퀴가 이어집니다."
    },
    {
      "q": "기록은 어디에 저장되나요?",
      "a": "최고 기록과 소리 설정은 이 기기의 브라우저에만 저장되며 서버로 전송되지 않습니다."
    }
  ]
}),
  "break-playground": koOnly({
  "title": "쉬는 시간 놀이터 - 반응·집중 무료 미니 게임 모음",
  "subtitle": "번개 반응, 두더지 콩콩, 숫자 순서 터치, 정확히 맞추기. 짧게 한 판씩 즐기는 무료 손맛 미니 게임 네 가지를 한 곳에 모았습니다.",
  "about": "쉬는 시간에 후다닥 즐기던 짧은 놀이를 모은 미니 게임 모음입니다. 초록색으로 바뀌는 순간을 터치하는 번개 반응, 구멍에서 올라오는 두더지를 잡는 두더지 콩콩, 흩어진 숫자를 1부터 순서대로 누르는 숫자 순서 터치, 시계가 가려진 뒤 마음속으로 세어 시간을 맞추는 정확히 맞추기가 있습니다. 한 판에 길어야 30초 안팎이라 짧은 틈에도 좋고, 네 가지를 이어서 하면 합계 400점 만점으로 도전할 수 있습니다.",
  "howTo": [
    "놀이터 화면에서 하고 싶은 놀이를 고르거나 \"네 가지 이어서 하기\"를 누릅니다.",
    "번개 반응은 화면이 붉을 때 기다렸다가 초록으로 바뀌면 바로 터치합니다. 다섯 번의 평균으로 점수가 나옵니다.",
    "두더지 콩콩은 30초 동안 두더지를 터치합니다. 금빛 두더지는 점수가 크고 고양이를 누르면 점수가 깎입니다.",
    "숫자 순서 터치는 1부터 16까지 순서대로 누르며, 틀리게 누르면 시간이 0.5초 더해집니다.",
    "정확히 맞추기는 시작 1초 뒤 시계가 가려지면 마음속으로 세어 목표 시간(3초, 5초, 7초)에 맞춰 멈춥니다."
  ],
  "tips": [
    "번개 반응은 너무 일찍 누르면 느린 기록으로 계산되니, 눈을 화면 한가운데에 두고 기다리세요.",
    "두더지는 연속으로 잡을수록 점수가 더 붙으니 놓치지 않는 것이 중요합니다.",
    "숫자 순서 터치는 다음 숫자를 찾는 동안 시선을 화면 전체로 넓게 두면 빨라집니다.",
    "정확히 맞추기는 일정한 박자로 속으로 숫자를 세면 오차가 줄어듭니다."
  ],
  "faq": [
    {
      "q": "무료인가요? 설치해야 하나요?",
      "a": "무료이며 브라우저에서 바로 실행됩니다. 설치나 회원가입이 필요 없습니다."
    },
    {
      "q": "점수는 어떻게 계산되나요?",
      "a": "각 놀이는 100점 만점으로 평가하며 별은 최대 세 개입니다. 네 가지를 이어서 하면 합계 400점이 만점입니다."
    },
    {
      "q": "소리를 끌 수 있나요?",
      "a": "오른쪽 위 소리 버튼으로 끌 수 있으며, 설정은 이 기기의 브라우저에 저장됩니다. 번개 반응과 정확히 맞추기는 집중을 위해 배경음악이 나오지 않습니다."
    },
    {
      "q": "기록은 어디에 저장되나요?",
      "a": "최고 기록과 소리 설정은 이 기기의 브라우저에만 저장되며 서버로 전송되지 않습니다."
    }
  ]
}),
};
