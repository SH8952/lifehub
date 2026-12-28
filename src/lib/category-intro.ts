// 카테고리 페이지 상단 소개 문단 (4개 언어).
// 도구 목록만 있던 카테고리 허브에 "이 카테고리에서 무엇을 할 수 있는지"를 알려 주는 설명을 둔다.
// 개수는 화면에서 실제 도구 목록 길이로 따로 표시하므로 이 문단에는 숫자를 쓰지 않는다.

type L = "ko" | "en" | "ja" | "es";

export const categoryIntro: Record<string, Record<L, string>> = {
  "life-health": {
    ko: "체중·열량·수면·임신 주수처럼 몸과 생활 습관에 관한 수치를 직접 넣어 계산해 보는 도구 모음입니다. BMI와 기초대사량, 수면 시간, 물 섭취량 같은 건강 계산기부터 이사 비용, 요리 계량 변환, 메뉴 룰렛 같은 생활 도구까지 함께 있습니다. 모든 계산은 입력한 값으로 브라우저에서 바로 이뤄지며, 건강과 관련된 결과는 참고용이라 진단이나 처방을 대신하지 않습니다.",
    en: "This collection covers numbers about your body and daily habits: weight, calories, sleep, pregnancy weeks and more. It ranges from health calculators such as BMI, basal metabolic rate, sleep timing and water intake to everyday helpers like moving costs, cooking unit conversion and menu roulettes. Everything is calculated in your browser from the values you enter, and health-related results are for reference only, not a diagnosis or prescription.",
    ja: "体重・カロリー・睡眠・妊娠週数など、体と生活習慣に関する数値を入力して計算できるツール集です。BMIや基礎代謝、睡眠時間、水分摂取量といった健康計算機から、引っ越し費用、料理の計量換算、メニュールーレットなどの生活ツールまでそろっています。計算は入力した値をもとにブラウザ上で行われ、健康に関する結果は参考情報であり、診断や処方の代わりにはなりません。",
    es: "Una colección para calcular cifras sobre tu cuerpo y tus hábitos diarios: peso, calorías, sueño, semanas de embarazo y más. Incluye calculadoras de salud como IMC, metabolismo basal, horas de sueño y consumo de agua, además de utilidades cotidianas como costos de mudanza, conversión de medidas de cocina y ruletas de menú. Todo se calcula en tu navegador con los valores que introduces, y los resultados de salud son solo orientativos, no un diagnóstico ni una prescripción.",
  },
  "finance": {
    ko: "예금·적금 이자, 대출 상환, 세금, 연봉 실수령액처럼 돈과 관련된 계산을 한곳에 모았습니다. 금액과 기간, 금리를 넣으면 만기 수령액이나 월 상환액 같은 결과를 바로 확인할 수 있어 가계 계획이나 비교에 쓰기 좋습니다. 세금과 보험료 계산은 단순화한 간이 계산이므로 실제 금액은 금융기관이나 국세청 안내로 한 번 더 확인해 주세요.",
    en: "This category gathers money-related calculations in one place: deposit and savings interest, loan repayment, taxes, take-home pay and more. Enter the amount, period and rate to see results such as the maturity payout or the monthly payment, which helps with household planning and comparing options. Tax and insurance figures are simplified estimates, so please confirm the actual amounts with your financial institution or tax authority.",
    ja: "預金・積立の利息、ローン返済、税金、手取り給与など、お金に関する計算をまとめたカテゴリです。金額・期間・金利を入力すると、満期受取額や毎月の返済額などがすぐに分かり、家計の計画や比較に役立ちます。税金や保険料の計算は簡略化した概算ですので、実際の金額は金融機関や税務当局の案内でもう一度ご確認ください。",
    es: "Esta categoría reúne en un solo lugar los cálculos relacionados con el dinero: intereses de depósitos y ahorros, pago de préstamos, impuestos, salario neto y más. Al introducir el monto, el plazo y la tasa verás resultados como el pago al vencimiento o la cuota mensual, útiles para planificar el presupuesto y comparar opciones. Los cálculos de impuestos y seguros son estimaciones simplificadas, así que confirma los importes reales con tu entidad financiera o con la autoridad tributaria.",
  },
  "fun-entertainment": {
    ko: "룰렛, 밸런스 게임, 운세, 성격 테스트처럼 가볍게 즐기는 도구 모음입니다. 점심 메뉴를 정하거나 팀을 나누고, 오늘의 운세와 궁합을 보는 등 친구나 가족과 같이 해 볼 만한 것들이 많습니다. 운세와 심리 테스트는 재미로 보는 콘텐츠이며, 결과를 중요한 결정의 근거로 삼지 않는 것이 좋습니다.",
    en: "A collection of light, playful tools: roulettes, would-you-rather games, fortunes and personality tests. You can pick a lunch menu, split into teams, check today's fortune or compatibility, and plenty more to try with friends and family. Fortunes and personality tests are just for fun, so it is best not to base important decisions on the results.",
    ja: "ルーレット、バランスゲーム、運勢、性格テストなど、気軽に楽しめるツール集です。ランチのメニュー決め、チーム分け、今日の運勢や相性占いなど、友だちや家族と一緒に試せるものがたくさんあります。運勢や心理テストはお楽しみのコンテンツですので、結果を大切な決定の根拠にしないことをおすすめします。",
    es: "Una colección de herramientas ligeras y divertidas: ruletas, juegos de dilemas, horóscopos y tests de personalidad. Puedes elegir el menú del almuerzo, formar equipos, ver la suerte del día o la compatibilidad, y muchas cosas más para probar con amigos y familia. Los horóscopos y los tests de personalidad son solo para entretenerse, así que es mejor no basar decisiones importantes en sus resultados.",
  },
  "image-media": {
    ko: "사진과 이미지를 줄이고, 자르고, 변환하고, 다듬는 도구를 모았습니다. 압축과 리사이징, 포맷 변환부터 워터마크, 흑백·세피아 같은 필터, EXIF 정보 제거까지 자주 쓰는 작업을 바로 처리할 수 있습니다. 이미지는 내 기기의 브라우저 안에서 처리되므로 파일을 서버에 올리지 않고 사용할 수 있습니다.",
    en: "Tools for shrinking, cropping, converting and polishing photos and images. From compression, resizing and format conversion to watermarks, filters such as black-and-white or sepia, and EXIF removal, the common jobs are handled right away. Images are processed inside your own browser, so you can use them without uploading files to a server.",
    ja: "写真や画像を小さくしたり、切り抜いたり、変換したり、整えたりするツール集です。圧縮・リサイズ・フォーマット変換から、透かし、白黒やセピアなどのフィルター、EXIF情報の削除まで、よく使う作業をすぐに行えます。画像はお使いの端末のブラウザ内で処理されるため、ファイルをサーバーにアップロードせずに利用できます。",
    es: "Herramientas para reducir, recortar, convertir y retocar fotos e imágenes. Desde la compresión, el cambio de tamaño y la conversión de formato hasta las marcas de agua, los filtros en blanco y negro o sepia y la eliminación de datos EXIF, las tareas más comunes se resuelven al instante. Las imágenes se procesan dentro de tu propio navegador, por lo que puedes usarlas sin subir archivos a ningún servidor.",
  },
  "document-pdf": {
    ko: "PDF를 합치고, 나누고, 압축하고, 다른 형식으로 바꾸는 문서 도구 모음입니다. 페이지 삭제·회전·순서 변경, 워터마크와 쪽 번호 추가, 이미지나 텍스트를 PDF로 만드는 작업까지 한곳에서 할 수 있습니다. 문서는 내 기기의 브라우저에서 처리되므로 계약서나 개인 서류도 외부 서버에 올리지 않고 다룰 수 있습니다.",
    en: "A set of document tools for merging, splitting, compressing and converting PDFs. You can delete, rotate and reorder pages, add watermarks and page numbers, and turn images or text into PDF, all in one place. Documents are processed in your own browser, so contracts and personal papers can be handled without uploading them to an outside server.",
    ja: "PDFの結合・分割・圧縮・形式変換ができるドキュメントツール集です。ページの削除・回転・並べ替え、透かしやページ番号の追加、画像やテキストからPDFを作成する作業まで、ひとつの場所で行えます。書類はお使いの端末のブラウザ内で処理されるため、契約書や個人の書類も外部サーバーにアップロードせずに扱えます。",
    es: "Un conjunto de herramientas para unir, dividir, comprimir y convertir archivos PDF. Puedes eliminar, girar y reordenar páginas, añadir marcas de agua y números de página, o crear un PDF a partir de imágenes o texto, todo en un mismo lugar. Los documentos se procesan en tu propio navegador, así que puedes manejar contratos y papeles personales sin subirlos a un servidor externo.",
  },
  "mini-games": {
    ko: "설치나 가입 없이 브라우저에서 바로 즐기는 가벼운 게임 모음입니다. 짧게 한 판씩 즐기도록 만들어 휴대폰과 컴퓨터에서 모두 할 수 있고, 게임마다 조작 방법과 자주 묻는 질문을 아래에 정리해 두었습니다. 상대와 겨루는 게임으로는 알까기, 캐논 힐, 크레이지 아케이드, 눈싸움 대작전, 둥실 배구가 있고, 둥실 배구는 한 기기에서 둘이서도 즐길 수 있습니다. 막대기 인간 똥피하기, 오픈 런, 통통 공 모험은 장애물을 피하거나 넘어가는 반응 속도 게임입니다. 사천성(퍼즐), 노릇노릇 붕어빵(타이밍), 방울방울 소동(한 화면 액션), 쉬는 시간 놀이터(짧은 반응 놀이 모음)는 잠깐 집중해서 즐기기 좋습니다. 기록은 접속한 기기 안에서만 다뤄지며, 잠깐 쉬어 가는 용도로 가볍게 즐겨 주세요.",
    en: "A set of light games you can play straight in your browser, with no install or sign-up. Each one is built for a quick round and works on both phones and computers, and every game page explains the controls and answers common questions below the game. Your play stays on the device you are using, so just enjoy them as a short break.",
    ja: "インストールや会員登録なしで、ブラウザからすぐに遊べる手軽なゲーム集です。1回を短く楽しめるように作られており、スマートフォンでもパソコンでも遊べます。各ゲームのページには、操作方法とよくある質問をゲームの下にまとめています。プレイの内容はお使いの端末の中だけで扱われますので、ちょっとした息抜きにお楽しみください。",
    es: "Un conjunto de juegos ligeros que se juegan directamente en el navegador, sin instalar ni registrarse. Cada uno está pensado para partidas rápidas y funciona en móviles y ordenadores; en la página de cada juego encontrarás los controles y las preguntas frecuentes debajo del juego. Tu partida se mantiene en el dispositivo que usas, así que disfrútalos como un descanso breve.",
  },
  "dev-it": {
    ko: "개발과 웹 작업에서 자주 쓰는 변환·생성·검증 도구를 모았습니다. JSON 포맷터, Base64·URL 인코더, 정규식 테스터, 해시와 UUID 생성기, CSS 생성기, JWT 디코더처럼 코드를 짜다가 바로 열어 쓰는 것들입니다. 입력한 내용은 브라우저 안에서 처리되므로 토큰이나 설정값을 붙여 넣어도 외부로 전송되지 않습니다.",
    en: "Conversion, generation and validation tools that developers and web workers reach for often: a JSON formatter, Base64 and URL encoders, a regex tester, hash and UUID generators, CSS generators, a JWT decoder and more. They are meant to be opened on the spot while you code. What you enter is processed inside your browser, so tokens and settings you paste are not sent anywhere.",
    ja: "開発やWeb作業でよく使う変換・生成・検証ツールをまとめました。JSONフォーマッター、Base64・URLエンコーダー、正規表現テスター、ハッシュやUUIDの生成、CSSジェネレーター、JWTデコーダーなど、コーディング中にすぐ開いて使えるものばかりです。入力した内容はブラウザ内で処理されるため、トークンや設定値を貼り付けても外部には送信されません。",
    es: "Herramientas de conversión, generación y validación que usan a menudo quienes programan y trabajan en la web: formateador de JSON, codificadores Base64 y URL, probador de expresiones regulares, generadores de hash y UUID, generadores de CSS, decodificador de JWT y más. Están pensadas para abrirse al momento mientras programas. Lo que introduces se procesa dentro de tu navegador, así que los tokens o ajustes que pegues no se envían a ningún sitio.",
  },
  "utility": {
    ko: "텍스트 정리, 단위와 색상 변환, 날짜·시간 계산, 타이머처럼 일상에서 두루 쓰는 작은 도구를 모았습니다. 글자 수 세기, 중복 줄 제거, 대소문자 변환, D-Day와 요일 계산, 세계 시간대 변환, 페인트·도배 필요량 계산까지 용도가 다양합니다. 필요한 순간에 열어 값을 넣기만 하면 되도록 단순하게 만들었습니다.",
    en: "Small tools for everyday use: text cleanup, unit and color conversion, date and time calculations, timers and more. They range from character counting, duplicate-line removal and case conversion to D-day and weekday calculation, world time zone conversion and paint or wallpaper quantity estimates. Each one is kept simple so you can open it when needed and just enter your values.",
    ja: "テキストの整理、単位や色の変換、日付・時間の計算、タイマーなど、日常で幅広く使う小さなツール集です。文字数カウント、重複行の削除、大文字小文字の変換、D-Dayや曜日の計算、世界のタイムゾーン変換、ペイントや壁紙の必要量計算まで用途はさまざまです。必要なときに開いて値を入れるだけで使えるよう、シンプルに作っています。",
    es: "Pequeñas herramientas de uso cotidiano: limpieza de texto, conversión de unidades y colores, cálculos de fechas y horas, temporizadores y más. Abarcan desde el conteo de caracteres, la eliminación de líneas duplicadas y el cambio de mayúsculas hasta el cálculo de días y de la semana, la conversión de zonas horarias y la estimación de pintura o papel pintado. Cada una es sencilla: la abres cuando la necesitas e introduces tus valores.",
  },
};
