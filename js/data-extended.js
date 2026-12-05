/* ==========================================================================
   略語アトラス（Abbreviations Atlas）— 後半5分野（日常・交通・ネット・エンタメ・日本語略語）
   ========================================================================== */
(function (global) {
  "use strict";

  const EXTENDED_TERMS = [
    /* ===================== 6. 日常・教養・時間 (22語) ===================== */
    {
      id: "am_pm",
      abbr: "AM / PM",
      reading: "エーエム／ピーエム",
      full: "Ante Meridiem / Post Meridiem",
      jpName: "正午前（午前）／正午後（午後）",
      category: "daily",
      type: "initialism",
      level: 1,
      featured: true,
      parts: [
        { key: "A", word: "Ante", mean: "〜の前に（ラテン語）" },
        { key: "M", word: "Meridiem", mean: "正午（昼の12時）" },
        { key: "P", word: "Post", mean: "〜の後に（ラテン語）" },
        { key: "M", word: "Meridiem", mean: "正午" }
      ],
      summary: "12時間制の時計で「午前（正午前）」と「午後（正午後）」を区別するラテン語由来の表記。",
      detail: "英語の「After Morning」などではなく、古典ラテン語の ante meridiem（正午の前）と post meridiem（正午の後）の頭文字です。正午ちょうどは本来どちらでもないため、誤解を避けるため「12:00 noon」「12:00 midnight」や24時間表記がよく使われます。",
      trivia: "Meridiemはラテン語で「中間（medius）＋日（dies）」が語源で、太陽が真南に来る「子午線（Meridian）」と同じ語源です。",
      example: "「海外の航空券はAMとPMを見間違えやすいので、出発時刻が午前か午後か必ず二重確認しよう。」",
      related: ["ad_bc", "utc", "jst", "gmt"],
      indexLetter: "A"
    },
    {
      id: "ad_bc",
      abbr: "AD / BC",
      reading: "エーディー／ビーシー",
      full: "Anno Domini / Before Christ",
      jpName: "主の年（西暦・紀元後）／キリスト誕生前（紀元前）",
      category: "daily",
      type: "myth",
      level: 1,
      featured: true,
      isMyth: true,
      mythNote: "「AD」はよく「After Death（キリストの死後）」の略と誤解されますが間違いです！正しくはラテン語「Anno Domini（主の年に＝キリスト生誕の年を基準とする）」の略です。もしAfter Deathならキリスト生存中の約33年間が抜けてしまいます。",
      parts: [
        { key: "A", word: "Anno", mean: "〜の年に（ラテン語 annus の奪格）" },
        { key: "D", word: "Domini", mean: "主の（イエス・キリストの）" },
        { key: "B", word: "Before", mean: "〜の前に（英語）" },
        { key: "C", word: "Christ", mean: "キリスト" }
      ],
      summary: "キリスト誕生を基準とした西暦（紀元後 AD）と紀元前（BC）を表す年代表記。",
      detail: "6世紀の修道士ディオニュシウス・エクシグウスが復活祭の計算表を作る際に導入しました。近年は宗教的中立性を重んじる学術分野で、CE（Common Era：西暦）とBCE（Before Common Era：紀元前）も広く使われています。",
      trivia: "英語では「AD 2026（数字の前）」「500 BC（数字の後）」と置く位置が逆になるのが伝統的な書式です。ラテン語で「主の年2026に」と読む語順の名残です。",
      example: "「世界史の年表でADとBCの境目には『西暦0年』は存在せず、紀元前1年の次が西暦1年になる。」",
      related: ["am_pm", "etc", "eg", "ie"],
      indexLetter: "A"
    },
    {
      id: "etc",
      abbr: "etc.",
      reading: "エトセトラ",
      full: "et cetera",
      jpName: "およびその他（〜など）",
      category: "daily",
      type: "clipping",
      level: 1,
      parts: [
        { key: "et", word: "et", mean: "そして・および（ラテン語）" },
        { key: "c", word: "cetera", mean: "残りのもの・その他（ラテン語）" }
      ],
      summary: "列挙の最後に添えて「〜など」「その他いろいろ」と省略するラテン語由来の略記。",
      detail: "英語の文章や日本語のメモでも広く使われます。短縮記号なので本来は末尾にピリオド（.）を付けます。また「et」自体が「and」の意味を持つため、英語で「and etc.」と書くのは重複表現（誤用）とされます。",
      trivia: "記号のアンパサンド「&」は、まさにラテン語の「Et」の2文字を筆記体で合字（リガチャ）にしたものが起源です。昔は「&c.」とも書かれていました。",
      example: "「持ち物：筆記用具、ノート、電卓、etc.」",
      related: ["eg", "ie", "ps", "ad_bc"],
      indexLetter: "E"
    },
    {
      id: "eg",
      abbr: "e.g.",
      reading: "イージー（for example）",
      full: "exempli gratia",
      jpName: "例えば（例示のために）",
      category: "daily",
      type: "initialism",
      level: 2,
      parts: [
        { key: "e", word: "exempli", mean: "例の（ラテン語）" },
        { key: "g", word: "gratia", mean: "〜のために・好意によって" }
      ],
      summary: "英語の論文やビジネス文書で「例えば（for example）」の意味で具体例を挙げるときに使う略記。",
      detail: "直訳すると「例示のために」です。よく混同される「i.e.（すなわち）」とは役割がまったく異なり、e.g. は数ある中から一部の例を挙げるときに使います。",
      trivia: "覚え方のコツは、e.g.＝「Example Given（例を挙げると）」、i.e.＝「In Essence（要するに）」と頭文字で連想すると絶対に間違えません。",
      example: "「We support major cloud platforms (e.g., AWS, GCP, Azure).」",
      related: ["ie", "etc", "ps"],
      indexLetter: "E"
    },
    {
      id: "ie",
      abbr: "i.e.",
      reading: "アイイー（that is）",
      full: "id est",
      jpName: "すなわち・言い換えれば",
      category: "daily",
      type: "initialism",
      level: 2,
      parts: [
        { key: "i", word: "id", mean: "それは（ラテン語）" },
        { key: "e", word: "est", mean: "〜である（英語の is に相当）" }
      ],
      summary: "前の言葉を言い換えて厳密に定義・補足するときに使う「すなわち（that is / in other words）」。",
      detail: "「e.g.」がいくつかの具体例の一部を示すのに対し、「i.e.」は前の語句とイコールで結ばれる言い換えや全リストの明示に使います。",
      trivia: "英語の文書ではアメリカ英語で「i.e.,」のように後にカンマを置くスタイルが一般的です。",
      example: "「The meeting is on the last weekday of the month, i.e., Friday the 30th.」",
      related: ["eg", "etc", "ps"],
      indexLetter: "I"
    },
    {
      id: "ps",
      abbr: "P.S.",
      reading: "ピーエス（追伸）",
      full: "Postscriptum（英: Postscript）",
      jpName: "追伸（後に書かれたもの）",
      category: "daily",
      type: "initialism",
      level: 1,
      parts: [
        { key: "P", word: "Post", mean: "〜の後に（ラテン語）" },
        { key: "S", word: "Scriptum", mean: "書かれたもの（scriptの語源）" }
      ],
      summary: "手紙やメールの結び・署名のあとに付け加える補足メッセージ（追伸）。",
      detail: "手書きの手紙時代は、一度書き終えて署名した後に言い忘れたことを書き直さずに末尾へ添える実用的な記号でした。メール時代になった今も、親しみやすい一言やあえて読者の目を惹く重要な案内を書くテクニックとして使われます。",
      trivia: "さらに追伸の追伸を書く場合は「P.P.S.（Post-Postscriptum）」となります。",
      example: "「P.S. 先日おすすめいただいた小説、さっそく読み始めました！」",
      related: ["rsvp", "etc", "am_pm"],
      indexLetter: "P"
    },
    {
      id: "rsvp",
      abbr: "RSVP",
      reading: "アールエスブイピー",
      full: "Répondez s'il vous plaît",
      jpName: "お返事をお願いいたします（ご出欠のご連絡を）",
      category: "daily",
      type: "initialism",
      level: 2,
      parts: [
        { key: "R", word: "Répondez", mean: "返答してください（フランス語）" },
        { key: "S", word: "s'il", mean: "もしそれが" },
        { key: "V", word: "vous", mean: "あなたに" },
        { key: "P", word: "plaît", mean: "喜ばれるなら（＝どうぞお願いします）" }
      ],
      summary: "結婚式やパーティー、ビジネスイベントの招待状に記載される「出欠の返信依頼」。",
      detail: "英語圏の招待状であっても伝統的にフランス語の頭文字「RSVP」が使われます。欠席の場合でも人数確定のために返信するのがマナーです。",
      trivia: "英語で「Please RSVP」とよく書かれますが、RSVPの中にすでに「s'il vous plaît（Please）」が含まれているため、厳密には二重表現（RAS症候群の一種）と言われます。",
      example: "「国際会議のレセプション招待状に『RSVP by May 10』と添えられていた。」",
      related: ["ps", "vip", "tpo"],
      indexLetter: "R"
    },
    {
      id: "vip",
      abbr: "VIP",
      reading: "ビップ／ブイアイピー",
      full: "Very Important Person",
      jpName: "要人・特別なお客様",
      category: "daily",
      type: "acronym",
      level: 1,
      parts: [
        { key: "V", word: "Very", mean: "とても・極めて" },
        { key: "I", word: "Important", mean: "重要な" },
        { key: "P", word: "Person", mean: "人物" }
      ],
      summary: "国賓・著名人・最上位顧客など、特別な待遇や警護を受ける重要人物。",
      detail: "1940年代のイギリス空軍で、要人を輸送する際の暗号的呼称として広まったのが起源とされます。ホテルのVIPルーム、空港のVIPラウンジ、会員サービスのVIPランクなどで日常的に使われます。",
      trivia: "さらに上級の最優先要人を指す「VVIP（Very Very Important Person）」という表現も航空業界やラグジュアリー分野で実在します。",
      example: "「コンサート会場のVIP席には、専用入場レーンと限定グッズの特典が付いていた。」",
      related: ["rsvp", "tpo", "faq"],
      indexLetter: "V"
    },
    {
      id: "faq",
      abbr: "FAQ",
      reading: "エフエーキュー",
      full: "Frequently Asked Questions",
      jpName: "よくある質問（と回答集）",
      category: "daily",
      type: "initialism",
      level: 1,
      parts: [
        { key: "F", word: "Frequently", mean: "頻繁に・よく" },
        { key: "A", word: "Asked", mean: "尋ねられる" },
        { key: "Q", word: "Questions", mean: "質問" }
      ],
      summary: "ユーザーや顧客から繰り返し寄せられる疑問と、その標準回答をあらかじめまとめたページ。",
      detail: "1980年代にNASAのメーリングリストで初心者が同じ質問を繰り返すのを解決するために生まれたのが初期の例とされます。類似語に単なる質問応答集の「Q&A（Questions and Answers）」がありますが、FAQは特に「頻出の質問」に絞ったものです。",
      trivia: "FAQを充実させることで、ユーザーは問い合わせの返信を待たずに自己解決でき、運営側のサポート負荷も大幅に軽減されます。",
      example: "「問い合わせフォームを送る前に、まず公式サイトのFAQページを確認してみた。」",
      related: ["ux", "crm", "tba"],
      indexLetter: "F"
    },
    {
      id: "diy",
      abbr: "DIY",
      reading: "ディーアイワイ",
      full: "Do It Yourself",
      jpName: "自分で作ろう（日曜大工・自作）",
      category: "daily",
      type: "initialism",
      level: 1,
      parts: [
        { key: "D", word: "Do", mean: "行う・作る" },
        { key: "I", word: "It", mean: "それを" },
        { key: "Y", word: "Yourself", mean: "あなた自身で" }
      ],
      summary: "専門業者に頼まず、家具作り・部屋の補修・雑貨制作などを自分の手で行うこと。",
      detail: "第二次世界大戦後のイギリスで「荒廃した街や家を自分たちの手で直そう」という市民運動のスローガンとして広まりました。現在では木工だけでなく、電子工作やガーデニング、動画制作の自作精神全般にも使われます。",
      trivia: "1950年代の米国でホームセンター文化とともに大ブームとなり、日本には1970年代に「日曜大工」に代わるおしゃれなライフスタイル語として定着しました。",
      example: "「ホームセンターで木材をカットしてもらい、休日に本棚をDIYで組み立てた。」",
      related: ["qol", "vip"],
      indexLetter: "D"
    },
    {
      id: "atm",
      abbr: "ATM",
      reading: "エーティーエム",
      full: "Automated Teller Machine",
      jpName: "現金自動預払機",
      category: "daily",
      type: "initialism",
      level: 1,
      parts: [
        { key: "A", word: "Automated", mean: "自動化された" },
        { key: "T", word: "Teller", mean: "銀行の出納係（窓口担当者）" },
        { key: "M", word: "Machine", mean: "機械" }
      ],
      summary: "銀行窓口の係員（テラー）に代わって、預金の引き出し・預け入れ・振込を自動で行う端末。",
      detail: "1967年にイギリスのバークレイズ銀行に設置されたものが世界初の実用ATMとされます。日本のATMは紙幣の真贋判定・整列技術やコンビニATMの24時間対応など、世界屈指の高機能さを誇ります。",
      trivia: "「ATMマシン」と言うと「Machine」が重複してしまいます。このように略語の最後の単語を後ろにもう一度言ってしまう現象を、ユーモアを込めて「RAS症候群（Redundant Acronym Syndrome syndrome）」と呼びます。",
      example: "「コンビニのATMを使えば、深夜でも必要な現金をすぐに引き出せる。」",
      related: ["pin", "pos", "nfc"],
      indexLetter: "A"
    },
    {
      id: "pin",
      abbr: "PIN",
      reading: "ピン",
      full: "Personal Identification Number",
      jpName: "個人識別番号（暗証番号）",
      category: "daily",
      type: "acronym",
      level: 1,
      parts: [
        { key: "P", word: "Personal", mean: "個人の" },
        { key: "I", word: "Identification", mean: "識別・本人確認" },
        { key: "N", word: "Number", mean: "番号" }
      ],
      summary: "キャッシュカード・クレジットカード・スマートフォンなどの本人確認に使う数字の暗証番号。",
      detail: "ATMの発明者ジョン・シェパード＝バロンは当初6桁のPINを構想しましたが、奥様から「4桁以上は覚えられない」と言われたため、現在まで世界標準の「4桁」になったという有名な逸話があります。",
      trivia: "「PINナンバー」や「PIN番号」も「ATMマシン」と同じく「Number」が重複する代表的な表現ですが、日本語では分かりやすさのため「PINコード」とよく呼ばれます。",
      example: "「セキュリティのため、誕生日や『1234』のような推測されやすいPINは避けよう。」",
      related: ["atm", "sim", "rfid"],
      indexLetter: "P"
    },
    {
      id: "sim",
      abbr: "SIM",
      reading: "シム",
      full: "Subscriber Identity Module",
      jpName: "加入者識別モジュール",
      category: "daily",
      type: "acronym",
      level: 1,
      parts: [
        { key: "S", word: "Subscriber", mean: "加入者・契約者" },
        { key: "I", word: "Identity", mean: "識別情報（ID）" },
        { key: "M", word: "Module", mean: "モジュール（小型部品）" }
      ],
      summary: "携帯電話番号や契約者情報を記録し、スマホをモバイル通信網へ接続させる小型ICチップ。",
      detail: "従来の物理カード（nanoSIM）に加え、近年は端末内部のチップへオンラインで契約情報を書き込む「eSIM（embedded SIM：組み込みSIM）」が急速に普及し、海外旅行時の回線切り替えも数分で完結するようになりました。",
      trivia: "1991年に登場した最初のSIMカードはなんとクレジットカードと全く同じ大きさ（フルサイズSIM）でした。スマホの小型化に伴い、mini → micro → nano → eSIMと進化しました。",
      example: "「海外出張の前にeSIMをスマホへインストールしておいたので、現地到着後すぐにネットが使えた。」",
      related: ["5g", "pin", "sumaho"],
      indexLetter: "S"
    },
    {
      id: "pos",
      abbr: "POS",
      reading: "ポス",
      full: "Point of Sale",
      jpName: "販売時点情報管理",
      category: "daily",
      type: "acronym",
      level: 2,
      parts: [
        { key: "P", word: "Point", mean: "時点・場所" },
        { key: "o", word: "of", mean: "〜の" },
        { key: "S", word: "Sale", mean: "販売・売上" }
      ],
      summary: "レジで商品が売れた瞬間に「いつ・何が・いくつ・いくらで売れたか」を即座にデータ集計する仕組み。",
      detail: "バーコード（JANコード）の読み取りと連動し、売れ筋分析・自動発注・在庫管理・天気や時間帯別の需要予測まで支えます。現代のコンビニやスーパーの品揃えはPOSデータ分析の結晶です。",
      trivia: "日本のコンビニではかつてレジ担当者が購入客の年齢層・性別ボタンを押してPOSデータに紐付けていましたが、現在はポイントカードやアプリ連携によりさらに精密な分析が行われています。",
      example: "「POSデータの分析から、雨が降る夕方は温かい総菜の売上が3割伸びることがわかった。」",
      related: ["jan", "rfid", "konbini", "crm"],
      indexLetter: "P"
    },
    {
      id: "jan",
      abbr: "JANコード",
      reading: "ジャンコード",
      full: "Japanese Article Number",
      jpName: "日本共通商品コード",
      category: "daily",
      type: "acronym",
      level: 2,
      parts: [
        { key: "J", word: "Japanese", mean: "日本の" },
        { key: "A", word: "Article", mean: "商品・品目" },
        { key: "N", word: "Number", mean: "番号" }
      ],
      summary: "日本で流通する食品・日用品のパッケージ裏面に印刷された13桁（または8桁）のバーコード番号。",
      detail: "先頭の2桁が「45」または「49」であれば日本の事業者が登録した商品であることを示します。国際的にはEANコード（現在の国際標準名はGTIN）と完全互換性があり、世界中のPOSレジで読み取れます。",
      trivia: "一番右端の1桁は「チェックデジット」と呼ばれ、前の12桁から一定の算術式で計算される数字です。これによりレジでの読み取りミスを瞬時に検出できます。",
      example: "「パッケージ裏のJANコードをアプリでスキャンするだけで、商品の価格比較やカロリー記録ができる。」",
      related: ["pos", "qr", "isbn", "jis"],
      indexLetter: "J"
    },
    {
      id: "isbn",
      abbr: "ISBN",
      reading: "アイエスビーエヌ",
      full: "International Standard Book Number",
      jpName: "国際標準図書番号",
      category: "daily",
      type: "initialism",
      level: 2,
      parts: [
        { key: "I", word: "International", mean: "国際" },
        { key: "S", word: "Standard", mean: "標準" },
        { key: "B", word: "Book", mean: "図書・書籍" },
        { key: "N", word: "Number", mean: "番号" }
      ],
      summary: "世界中で出版される書籍1冊ごとに割り当てられる13桁の固有識別番号。",
      detail: "本の裏表紙に「ISBN 978-4-...」と記されています。978/979が書籍を示す接頭記号、次の「4」が日本（日本語圏）、続いて出版社記号・書名記号・チェックデジットで構成されます。雑誌や学術誌には別途「ISSN」が割り当てられます。",
      trivia: "同じタイトルの本でも、ハードカバー版と文庫版、改訂版ではそれぞれ別のISBNが付与されるため、書店での注文ミスを防げます。",
      example: "「書店のカウンターでISBNを伝えたら、在庫の有無を数秒で調べて取り寄せてもらえた。」",
      related: ["jan", "jis", "si"],
      indexLetter: "I"
    },
    {
      id: "jis",
      abbr: "JIS",
      reading: "ジス",
      full: "Japanese Industrial Standards",
      jpName: "日本産業規格",
      category: "daily",
      type: "acronym",
      level: 1,
      parts: [
        { key: "J", word: "Japanese", mean: "日本の" },
        { key: "I", word: "Industrial", mean: "産業の（旧：工業の）" },
        { key: "S", word: "Standards", mean: "規格・標準" }
      ],
      summary: "乾電池・ネジ・用紙サイズ・非常口マーク・キーボード配列など、日本の品質と互換性を支える国家規格。",
      detail: "1949年に制定され、2019年の法改正でソフトウェアやサービス分野も含めるため日本語名が「日本工業規格」から「日本産業規格」へ改称されました（英語略称JISはそのまま）。",
      trivia: "国際標準の「ISO」と整合性を高める取り組みが進んでおり、日本の非常口ピクトグラムのようにJIS規格が世界標準（ISO）に採用された名作もあります。",
      example: "「A4用紙の寸法や漢字の文字コードなど、普段の生活はJIS規格によって便利に統一されている。」",
      related: ["si", "isbn", "jan"],
      indexLetter: "J"
    },
    {
      id: "nhk",
      abbr: "NHK",
      reading: "エヌエイチケー",
      full: "Nippon Hoso Kyokai",
      jpName: "日本放送協会",
      category: "daily",
      type: "initialism",
      level: 1,
      parts: [
        { key: "N", word: "Nippon", mean: "日本" },
        { key: "H", word: "Hoso", mean: "放送" },
        { key: "K", word: "Kyokai", mean: "協会" }
      ],
      summary: "放送法に基づき受信料によって運営される日本の公共放送機関。",
      detail: "1926年に東京・大阪・名古屋の3放送局が統合して社団法人日本放送協会が設立され、1946年頃からローマ字頭文字の「NHK」という略称が使われ始めました。英語での正式表記は「Japan Broadcasting Corporation」です。",
      trivia: "ローマ字の頭文字から作られた日本語由来の略称としては、JTB（Japan Travel Bureau）やJRと並んで日本で最も広く浸透している一つです。",
      example: "「大きな地震が発生すると、NHKの全チャンネルで瞬時に緊急地震速報と津波情報が放送される。」",
      related: ["jr", "cm", "bgm"],
      indexLetter: "N"
    },
    {
      id: "ufo",
      abbr: "UFO",
      reading: "ユーフォー",
      full: "Unidentified Flying Object",
      jpName: "未確認飛行物体",
      category: "daily",
      type: "acronym",
      level: 1,
      parts: [
        { key: "U", word: "Unidentified", mean: "未確認の・正体不明の" },
        { key: "F", word: "Flying", mean: "飛行する" },
        { key: "O", word: "Object", mean: "物体" }
      ],
      summary: "空で目撃されたものの、航空機・気象気球・衛星・光学現象など正体が特定できていない物体全般。",
      detail: "1950年代にアメリカ空軍の公式報告用語として広まりました。「宇宙人の乗り物（空飛ぶ円盤）」限定の意味ではなく、文字通り「まだ正体が確認されていない飛行物体」すべてを指します。",
      trivia: "近年アメリカ政府やNASAでは、SF的な偏見を排して科学的に調査するため「UAP（Unidentified Anomalous Phenomena：未確認異常現象）」という新しい略語へ移行しています。",
      example: "「夜空に並ぶ光の列を見てUFOかと思ったら、打ち上げ直後のスターリンク衛星群だった。」",
      related: ["nasa", "iss", "radar"],
      indexLetter: "U"
    },
    {
      id: "sos",
      abbr: "SOS",
      reading: "エスオーエス",
      full: "Save Our Souls / Ship（後付け俗説・本来はモールス符号）",
      jpName: "国際遭難信号（・・・－－－・・・）",
      category: "daily",
      type: "myth",
      level: 1,
      featured: true,
      isMyth: true,
      mythNote: "「Save Our Souls（魂を救え）」「Save Our Ship（船を救え）」の略として有名ですが、実はすべて後からこじつけられた「バクロニム（後付け頭字語）」です！本来は何の言葉の略でもありません。",
      parts: [
        { key: "S", word: "・・・（短点3回）", mean: "モールス符号のS（※Saveの略ではない）" },
        { key: "O", word: "－－－（長点3回）", mean: "モールス符号のO（※Ourの略ではない）" },
        { key: "S", word: "・・・（短点3回）", mean: "モールス符号のS（※Ship/Soulsの略ではない）" }
      ],
      summary: "船舶や航空機が緊急事態に陥った際に発信する、世界共通の国際遭難信号。",
      detail: "1906年の国際無線電信会議で、緊急時でも誰にでも間違いなく打電・聞き取りができる最も単純で特徴的なモールス符号パターン「・・・－－－・・・」が世界共通の遭難信号に採用されました。偶然「S・O・S」の3文字に相当したため、のちに覚えやすい意味が後付けされたのです。",
      trivia: "1912年のタイタニック号沈没事故で、旧信号「CQD」と併用して「SOS」が発信されたことで世界中に広く知られるようになりました。",
      example: "「山で道に迷ったときのために、SOSのモールス信号（短3・長3・短3）をライトや笛で鳴らせるよう覚えておくと役立つ。」",
      related: ["wifi", "ok", "ad_bc", "cpr"],
      indexLetter: "S"
    },
    {
      id: "ok",
      abbr: "OK",
      reading: "オーケー",
      full: "oll korrect（all correct の綴り遊び・最有力説）",
      jpName: "了解・問題なし・良い",
      category: "daily",
      type: "myth",
      level: 1,
      featured: true,
      isMyth: true,
      mythNote: "「Okayの略」「0 Killed（死者ゼロ）の略」など数々の俗説がありますが、語源学者アレン・ウォーカー・リードの実証研究により、1839年ボストンの新聞で流行したジョーク略語「oll korrect（all correctの意図的な誤綴り）」が定説となっています。",
      parts: [
        { key: "O", word: "oll（all のもじり）", mean: "すべて" },
        { key: "K", word: "korrect（correct のもじり）", mean: "正しい・問題ない" }
      ],
      summary: "「了解」「大丈夫」「承認」を意味する、世界で最も広く通じる英語表現の一つ。",
      detail: "1830年代末のアメリカ・ボストンでは、わざと間違った綴りを略語にする言葉遊び（例：KY＝know yuse＝no use）が大流行していました。1839年3月23日の『ボストン・モーニング・ポスト』紙に「o.k. (all correct)」が初登場し、翌年の大統領選でマーティン・ヴァン・ビューレン陣営が愛称「Old Kinderhook」と掛けたスローガンに使ったことで全米・世界へ爆発的に広まりました。",
      trivia: "もし大統領選挙のスローガンに使われなければ、1830年代の一過性のギャグ略語として消えていたかもしれません。",
      example: "「仕様書の変更内容を確認しました。この方針で進めてOKです！」",
      related: ["sos", "wifi", "asap", "lol"],
      indexLetter: "O"
    },
    {
      id: "tpo",
      abbr: "TPO",
      reading: "ティーピーオー",
      full: "Time, Place, Occasion",
      jpName: "時・場所・場合",
      category: "daily",
      type: "initialism",
      level: 1,
      parts: [
        { key: "T", word: "Time", mean: "時間・時代" },
        { key: "P", word: "Place", mean: "場所" },
        { key: "O", word: "Occasion", mean: "場合・行事・シチュエーション" }
      ],
      summary: "時間・場所・状況に応じて、ふさわしい服装や言動・マナーを使い分けるという考え方。",
      detail: "冠婚葬祭・ビジネス商談・カジュアルな休日など、その場の空気や目的に合わせた装いと振る舞いを選ぶ指標として日本語に深く定着しています。",
      trivia: "実は「TPO」は1963年に日本のアパレルブランドVAN（ヴァンヂャケット）の創業者・石津謙介氏が考案した「和製英語の略語」です。海外ではそのまま言っても通じにくいため注意しましょう。",
      example: "「カジュアルな職場でも、クライアント先へ訪問するときはTPOをわきまえた服装を心がけている。」",
      related: ["rsvp", "vip", "sns"],
      indexLetter: "T"
    },

    /* ===================== 7. 交通・航空・時刻 (16語) ===================== */
    {
      id: "jr",
      abbr: "JR",
      reading: "ジェイアール",
      full: "Japan Railways",
      jpName: "ジャパン・レイルウェイズ（JRグループ）",
      category: "transport",
      type: "initialism",
      level: 1,
      parts: [
        { key: "J", word: "Japan", mean: "日本" },
        { key: "R", word: "Railways", mean: "鉄道群" }
      ],
      summary: "1987年の国鉄分割民営化により誕生した北海道・東日本・東海・西日本・四国・九州および貨物の鉄道グループ。",
      detail: "日本国有鉄道（国鉄：JNR）を引き継ぎ、旅客6社・貨物1社と関連法人で構成されます。各社ごとにコーポレートカラー（JR東日本は緑、JR東海はオレンジ、JR西日本は青など）が定められています。",
      trivia: "分割民営化前の国鉄の英語略称は「JNR（Japanese National Railways）」でした。「National（国有）」が外れてJRになったのです。",
      example: "「JRの乗り放題きっぷを活用して、在来線でのんびり日本縦断の旅をした。」",
      related: ["ic", "etc_road", "nhk", "tgv"],
      indexLetter: "J"
    },
    {
      id: "etc_road",
      abbr: "ETC",
      reading: "イーティーシー",
      full: "Electronic Toll Collection System",
      jpName: "自動料金収受システム",
      category: "transport",
      type: "initialism",
      level: 1,
      parts: [
        { key: "E", word: "Electronic", mean: "電子的な" },
        { key: "T", word: "Toll", mean: "通行料金" },
        { key: "C", word: "Collection", mean: "収受・徴収" }
      ],
      summary: "高速道路の料金所で一時停止せずに無線通信で通行料金を自動決済できるシステム。",
      detail: "車載器に挿入したETCカードと料金所アンテナが狭域通信（DSRC）で瞬時に交信します。料金所渋滞の大幅な緩和に加え、深夜割引・休日割引やスマートICの利用など利便性が飛躍的に高まりました。",
      trivia: "ラテン語の「etc.（エトセトラ）」と綴りがまったく同じですが、交通分野では大文字でETCと書き、意味も由来も別物です。",
      example: "「高速道路に乗る前に、ETCカードが車載器にしっかり差し込まれているか確認しよう。」",
      related: ["ic", "sa_pa", "gps", "nfc"],
      indexLetter: "E"
    },
    {
      id: "abs",
      abbr: "ABS",
      reading: "エービーエス",
      full: "Anti-lock Braking System",
      jpName: "アンチロック・ブレーキ・システム",
      category: "transport",
      type: "initialism",
      level: 2,
      parts: [
        { key: "A", word: "Anti-lock", mean: "ロック（車輪の完全固定）を防ぐ" },
        { key: "B", word: "Braking", mean: "制動・ブレーキ" },
        { key: "S", word: "System", mean: "システム" }
      ],
      summary: "急ブレーキや滑りやすい路面でタイヤがロックして滑走するのを防ぎ、ハンドル操作性を保つ安全装置。",
      detail: "センサーが車輪の回転停止を検知すると、1秒間に何度もブレーキ圧を自動制御してポンピングブレーキのような状態を作り出します。これにより急制動中でも障害物をハンドルで回避できます。",
      trivia: "もともとは1920年代に航空機が濡れた滑走路で着陸時に横滑りするのを防ぐために開発され、1970年代後半に自動車へ本格導入されました。",
      example: "「雪道で急ブレーキを踏んだ瞬間、ペダルに振動が伝わってABSが作動した。」",
      related: ["ev", "suv", "at_mt", "radar"],
      indexLetter: "A"
    },
    {
      id: "suv",
      abbr: "SUV",
      reading: "エスユーブイ",
      full: "Sport Utility Vehicle",
      jpName: "スポーツ用多目的車",
      category: "transport",
      type: "initialism",
      level: 1,
      parts: [
        { key: "S", word: "Sport", mean: "スポーツ・レジャー" },
        { key: "U", word: "Utility", mean: "多目的・実用性" },
        { key: "V", word: "Vehicle", mean: "車両・乗り物" }
      ],
      summary: "高い最低地上高と広い荷室を備え、街乗りからキャンプ・悪路走行まで幅広くこなす人気自動車カテゴリー。",
      detail: "もともとはトラック骨格ベースの頑丈なオフロード車を指していましたが、現在は乗用車ベースで乗り心地と燃費に優れた「クロスオーバーSUV」が世界的な主流となっています。",
      trivia: "この言葉における「Sport」はレーシングカーのような速さではなく、スキー・サーフィン・登山といったアウトドアスポーツの道具を積んで出かけられることを意味しています。",
      example: "「キャンプ道具がたっぷり積めて視界も高いので、次の買い替えはコンパクトSUVに決めた。」",
      related: ["ev", "abs", "at_mt"],
      indexLetter: "S"
    },
    {
      id: "at_mt",
      abbr: "AT / MT",
      reading: "エーティー／エムティー",
      full: "Automatic Transmission / Manual Transmission",
      jpName: "自動変速機（オートマ）／手動変速機（マニュアル）",
      category: "transport",
      type: "initialism",
      level: 1,
      parts: [
        { key: "A", word: "Automatic", mean: "自動の" },
        { key: "M", word: "Manual", mean: "手動の" },
        { key: "T", word: "Transmission", mean: "変速機（トランスミッション）" }
      ],
      summary: "自動車のギア変速を機械が自動で行う「AT」と、運転手がクラッチとシフトレバーで操作する「MT」。",
      detail: "日本で販売される新車乗用車の98%以上はAT車（CVTやEV含む）となっており、運転免許でも「AT限定免許」が主流です。一方、MT車は車を意のままに操る楽しさからスポーツカー愛好家や欧州・商用車分野で根強い支持があります。",
      trivia: "「Transmission」はエンジンの回転力を適切なギア比に変えてタイヤへ「伝達（transmit）」する装置であることに由来します。",
      example: "「教習所でMT免許を取ったので、レンタカーでスポーツカーを借りて峠道を走ってみたい。」",
      related: ["ev", "suv", "abs"],
      indexLetter: "A"
    },
    {
      id: "ic",
      abbr: "IC",
      reading: "アイシー（インターチェンジ／集積回路）",
      full: "Interchange / Integrated Circuit",
      jpName: "高速道路の出入口（立体交差）／集積回路",
      category: "transport",
      type: "initialism",
      level: 1,
      parts: [
        { key: "I", word: "Inter- / Integrated", mean: "相互の（交通）／集積された（電子）" },
        { key: "C", word: "Change / Circuit", mean: "乗り換え・接続（交通）／回路（電子）" }
      ],
      summary: "文脈によって「高速道路のインターチェンジ」と「電子部品の集積回路（ICカード等）」の2つの意味を持つ略語。",
      detail: "道路標識の「〇〇IC」は一般道と高速道路を結ぶ出入口（Interchange）を指します。一方、交通系ICカードや電子機器のICは、小さなシリコン基板上に膨大なトランジスタをまとめた集積回路（Integrated Circuit）です。",
      trivia: "高速道路同士が交わる分岐点はICではなく「JCT（Junction：ジャンクション）」と区別されます。",
      example: "「次のICで高速を降りて、改札ではスマホの交通系ICカードをかざして電車に乗り換えた。」",
      related: ["etc_road", "sa_pa", "nfc", "cpu"],
      indexLetter: "I"
    },
    {
      id: "sa_pa",
      abbr: "SA / PA",
      reading: "エスエー／ピーエー",
      full: "Service Area / Parking Area",
      jpName: "サービスエリア／パーキングエリア",
      category: "transport",
      type: "initialism",
      level: 1,
      parts: [
        { key: "S", word: "Service", mean: "サービス（給油・レストラン等充実）" },
        { key: "P", word: "Parking", mean: "駐車（小休憩向け）" },
        { key: "A", word: "Area", mean: "エリア（区画・施設）" }
      ],
      summary: "高速道路上に設けられた休憩施設。規模が大きくガソリンスタンド等を備えるSAと、簡便なPAに分かれる。",
      detail: "おおむねSAは約50kmごと、PAは約15kmごとに配置されるのが基本基準です。ただし近年はご当地グルメや温泉、ドッグランを備えた豪華なPAも増えており、両者の境界は以前より緩やかになっています。",
      trivia: "実は「SA」「PA」という呼び分けは日本独自の表現で、英語圏では「Service Station」「Rest Area」「Travel Plaza」などと呼ばれます。",
      example: "「長距離運転の疲れを取るため、次のSAで給油とご当地ラーメンのランチを済ませよう。」",
      related: ["ic", "etc_road", "ev"],
      indexLetter: "S"
    },
    {
      id: "eta",
      abbr: "ETA",
      reading: "イーティーエー",
      full: "Estimated Time of Arrival",
      jpName: "到着予定時刻",
      category: "transport",
      type: "initialism",
      level: 2,
      parts: [
        { key: "E", word: "Estimated", mean: "推定された・予定の" },
        { key: "T", word: "Time", mean: "時刻・時間" },
        { key: "", word: "of", mean: "〜の" },
        { key: "A", word: "Arrival", mean: "到着" }
      ],
      summary: "飛行機・船・宅配便・カーナビの「到着予定時刻」、転じて仕事や開発タスクの「完了見込み時刻」。",
      detail: "もともとは海運・航空分野の専門用語でしたが、現在はIT開発現場や英語ビジネスチャットで「修正のETAはいつ？（いつ頃終わりそう？）」のように日常的に使われます。出発予定時刻は「ETD（Estimated Time of Departure）」です。",
      trivia: "ファイルダウンロード画面やナビアプリに表示される残り予想時間も「ETA」と表記されることがよくあります。",
      example: "「渋滞の影響でETAが20分ほど後ろ倒しになりそうだ。クライアントに連絡しておこう。」",
      related: ["utc", "jst", "asap", "tba"],
      indexLetter: "E"
    },
    {
      id: "utc",
      abbr: "UTC",
      reading: "ユーティーシー",
      full: "Coordinated Universal Time / Temps Universel Coordonné",
      jpName: "協定世界時",
      category: "transport",
      type: "initialism",
      level: 2,
      featured: true,
      parts: [
        { key: "U", word: "Universal", mean: "世界・普遍の（英仏の妥協順）" },
        { key: "T", word: "Time / Temps", mean: "時刻" },
        { key: "C", word: "Coordinated / Coordonné", mean: "協定された・調整された" }
      ],
      summary: "世界中の標準時の基準となっている、超高精度の原子時計に基づく国際基準時刻。",
      detail: "かつて使われていた天文観測ベースのグリニッジ標準時（GMT）に代わり、セシウム原子時計を基準に1972年から運用されています。日本標準時（JST）は「UTC+9時間」です。",
      trivia: "なぜ英語のCUTでもフランス語のTUCでもなく「UTC」なのか？ 国際会議で英語圏とフランス語圏が互いに譲らず、どちらの言語でも頭文字と順番が一致しない中立の妥協案として「UTC」が採用されたのです！",
      example: "「グローバル向けサーバーのログ時刻は、タイムゾーンの混乱を避けるためすべてUTCで記録する。」",
      related: ["gmt", "jst", "gps", "si"],
      indexLetter: "U"
    },
    {
      id: "gmt",
      abbr: "GMT",
      reading: "ジーエムティー",
      full: "Greenwich Mean Time",
      jpName: "グリニッジ標準時",
      category: "transport",
      type: "initialism",
      level: 2,
      parts: [
        { key: "G", word: "Greenwich", mean: "グリニッジ（ロンドン旧王立天文台）" },
        { key: "M", word: "Mean", mean: "平均の（平均太陽時）" },
        { key: "T", word: "Time", mean: "時刻" }
      ],
      summary: "ロンドンのグリニッジ天文台を通る本初子午線（経度0度）を基準とした歴史的な世界標準時。",
      detail: "1884年の国際子午線会議で世界の基準時刻に選ばれました。厳密な科学基準の座は原子時計のUTCに譲りましたが、現在もイギリスの冬季タイムゾーン名や腕時計の「GMT機能（2か国時刻表示）」として広く使われています。",
      trivia: "「Greenwich」は綴り通り「グリーンウィッチ」ではなく、英語の発音では「グレニッジ」または「グリニッジ」と読みます。",
      example: "「海外出張の多いビジネスマンに、現地時刻と日本時刻を同時に確認できるGMT時計が人気だ。」",
      related: ["utc", "jst", "am_pm"],
      indexLetter: "G"
    },
    {
      id: "jst",
      abbr: "JST",
      reading: "ジェイエスティー",
      full: "Japan Standard Time",
      jpName: "日本標準時",
      category: "transport",
      type: "initialism",
      level: 1,
      parts: [
        { key: "J", word: "Japan", mean: "日本" },
        { key: "S", word: "Standard", mean: "標準" },
        { key: "T", word: "Time", mean: "時刻" }
      ],
      summary: "東経135度（兵庫県明石市を通る子午線）を基準とする日本の公式標準時（UTC+9）。",
      detail: "1888年（明治21年）から全国統一の標準時として採用されました。日本にはサマータイム（夏時間）制度がないため、年間を通じて常にUTCより9時間進んでいます。",
      trivia: "海外の人とオンライン会議の時間を決めるとき、「10:00 JST」と末尾に付けるだけで日本の朝10時であることが誤解なく伝わります。",
      example: "「世界同時配信イベントは日本時間（JST）の21:00からスタートします。」",
      related: ["utc", "gmt", "am_pm", "eta"],
      indexLetter: "J"
    },
    {
      id: "iata",
      abbr: "IATA",
      reading: "イアタ／アイアタ",
      full: "International Air Transport Association",
      jpName: "国際航空運送協会",
      category: "transport",
      type: "acronym",
      level: 3,
      parts: [
        { key: "I", word: "International", mean: "国際" },
        { key: "A", word: "Air", mean: "航空" },
        { key: "T", word: "Transport", mean: "運送・輸送" },
        { key: "A", word: "Association", mean: "協会" }
      ],
      summary: "世界の航空会社が加盟し、羽田「HND」・成田「NRT」などの3レター空港コードを定める国際団体。",
      detail: "1945年設立、本部はカナダ・モントリオール。手荷物タグに印字される3文字の空港コード（KIX＝関西、JFK＝ニューヨークなど）や、2文字の航空会社コード（JL＝JAL、NH＝ANA）を管理しています。",
      trivia: "全日空（ANA）のIATAコードが「NH」なのは、前身の社名「日本ヘリコプター輸送（Nippon Helicopter）」に由来するためです！",
      example: "「預け入れ荷物のタグに印刷されたIATAコード『HND』を見て、間違いなく羽田行きだと確認した。」",
      related: ["lcc", "eta", "utc", "vfr_ifr"],
      indexLetter: "I"
    },
    {
      id: "lcc",
      abbr: "LCC",
      reading: "エルシーシー",
      full: "Low-Cost Carrier",
      jpName: "格安航空会社",
      category: "transport",
      type: "initialism",
      level: 1,
      parts: [
        { key: "L", word: "Low-", mean: "低い" },
        { key: "C", word: "Cost", mean: "コスト・費用" },
        { key: "C", word: "Carrier", mean: "運送会社（航空会社）" }
      ],
      summary: "機材統一・機内サービスの有料化・折り返し時間短縮などで運賃を劇的に抑えた航空会社。",
      detail: "JALやANAのような従来型「FSC（Full Service Carrier）」と対比されます。座席指定や受託手荷物・機内食をオプション制にすることで、不要なサービスの費用を削り低価格を実現しています。",
      trivia: "1971年に米国で運航を始めたサウスウエスト航空がビジネスモデルの先駆けとなり、欧州のライアンエアーやアジアのエアアジア、日本のPeachなど世界へ広がりました。",
      example: "「荷物が少ない1泊2日の旅行だったので、LCCのセール運賃を使って新幹線より安く移動できた。」",
      related: ["iata", "cospa", "eta"],
      indexLetter: "L"
    },
    {
      id: "tgv",
      abbr: "TGV",
      reading: "テージェーヴェー",
      full: "Train à Grande Vitesse",
      jpName: "高速列車（フランス国鉄の高速鉄道）",
      category: "transport",
      type: "initialism",
      level: 2,
      parts: [
        { key: "T", word: "Train", mean: "列車（フランス語）" },
        { key: "", word: "à", mean: "〜の" },
        { key: "G", word: "Grande", mean: "大きな・高い" },
        { key: "V", word: "Vitesse", mean: "速度（英語の velocity に相当）" }
      ],
      summary: "フランス国鉄（SNCF）が運行し、営業最高時速320kmを誇る欧州を代表する高速鉄道。",
      detail: "1981年にパリ〜リヨン間で開業し、日本の東海道新幹線（1964年開業）に刺激を受けて欧州の鉄道ルネサンスを牽引しました。2007年の特別試験走行では鉄車輪式鉄道の世界最高記録となる時速574.8kmを達成しています。",
      trivia: "新幹線が専用軌道を走るのに対し、TGVは高速新線と従来の在来線の両方を直通運転できる設計が特徴です。",
      example: "「パリからマルセイユまで、TGVに乗れば約3時間で南仏の海へ到着する。」",
      related: ["jr", "eu", "cern"],
      indexLetter: "T"
    },
    {
      id: "vfr_ifr",
      abbr: "VFR / IFR",
      reading: "ブイエフアール／アイエフアール",
      full: "Visual Flight Rules / Instrument Flight Rules",
      jpName: "有視界飛行方式／計器飛行方式",
      category: "transport",
      type: "initialism",
      level: 3,
      parts: [
        { key: "V / I", word: "Visual / Instrument", mean: "目視（有視界）／計器" },
        { key: "F", word: "Flight", mean: "飛行" },
        { key: "R", word: "Rules", mean: "方式・規則" }
      ],
      summary: "パイロットが目視で周囲を見て飛ぶ「VFR」と、悪天候や夜間でも計器と管制指示で飛ぶ「IFR」。",
      detail: "小型プロペラ機の遊覧飛行などは天候の良い日にVFRで飛ぶことが多い一方、定期旅客便は雲の中や夜間でも安全に運航するため、常に航空管制官の指示と精密計器に従うIFRで飛行します。",
      trivia: "視界がゼロになる雲の中では人間の三半規管は簡単に錯覚（空間識失調）を起こすため、IFRでは自分の感覚ではなく計器を100%信じることがパイロットの鉄則です。",
      example: "「大型旅客機は快晴の日であっても、安全と空域秩序のためすべてIFRで運航される。」",
      related: ["iata", "radar", "gps", "lcc"],
      indexLetter: "V"
    },
    {
      id: "its",
      abbr: "ITS",
      reading: "アイティーエス",
      full: "Intelligent Transport Systems",
      jpName: "高度道路交通システム",
      category: "transport",
      type: "initialism",
      level: 3,
      parts: [
        { key: "I", word: "Intelligent", mean: "知能化された・高度な" },
        { key: "T", word: "Transport", mean: "交通・輸送" },
        { key: "S", word: "Systems", mean: "システム群" }
      ],
      summary: "人・道路・車両を情報通信技術で結び、交通事故・渋滞・環境負荷を減らす次世代交通インフラ。",
      detail: "VICS渋滞情報、ETC、信号機と車の協調制御、自動運転支援（路車間・車車間通信）などを含みます。道路側から見えない交差点の歩行者情報を車へ伝える実証も進んでいます。",
      trivia: "日本のカーナビ渋滞表示を支える「VICS（Vehicle Information and Communication System）」もITSの代表的な成果の一つです。",
      example: "「ITSスポットと連動したナビのおかげで、先のトンネル事故渋滞を事前に回避できた。」",
      related: ["etc_road", "gps", "iot", "ev"],
      indexLetter: "I"
    },

    /* ===================== 8. ネット・英語スラング (18語) ===================== */
    {
      id: "asap",
      abbr: "ASAP",
      reading: "エイサップ／エーエスエーピー",
      full: "As Soon As Possible",
      jpName: "できるだけ早く・至急",
      category: "internet",
      type: "acronym",
      level: 1,
      featured: true,
      parts: [
        { key: "A", word: "As", mean: "〜と同じくらい" },
        { key: "S", word: "Soon", mean: "早く" },
        { key: "A", word: "As", mean: "〜として" },
        { key: "P", word: "Possible", mean: "可能な限り" }
      ],
      summary: "ビジネスメールやチャットで「可能な限り早めに」「至急」と伝える定番の英語略語。",
      detail: "1950年代のアメリカ陸軍の通信文で使われ始め、ビジネス英語やチャット文化に広まりました。急ぎの依頼に便利ですが、目上の人や顧客へ多用すると威圧的に響く場合があるため、具体的な締切時刻を添えるのがスマートです。",
      trivia: "日本語のビジネス現場ではカタカナで「アサップでお願いします」と言われることもありますが、英語の発音は「エイサップ」または1文字ずつ「A-S-A-P」と読みます。",
      example: "「サーバー障害の調査レポート、分かり次第ASAPで共有してもらえますか？」",
      related: ["fyi", "tba", "eta", "wfh"],
      indexLetter: "A"
    },
    {
      id: "fyi",
      abbr: "FYI",
      reading: "エフワイアイ",
      full: "For Your Information",
      jpName: "ご参考までに・情報共有です",
      category: "internet",
      type: "initialism",
      level: 1,
      featured: true,
      parts: [
        { key: "F", word: "For", mean: "〜のために" },
        { key: "Y", word: "Your", mean: "あなたの" },
        { key: "I", word: "Information", mean: "情報（参考）" }
      ],
      summary: "「今すぐアクションは不要ですが、念のため共有しておきます」と添えるメール・チャットの定番略語。",
      detail: "同僚やチームへの情報共有（転送メールの冒頭やSlackの投稿など）で「返信や対応は必須ではない」という温度感をスマートに伝えられます。",
      trivia: "1940年代の通信社（AP通信など）の社内電報で使われていたのが始まりとされます。少し丁寧な表現として「FYR（For Your Reference：ご参考まで）」もよく使われます。",
      example: "「FYI：来週の定例ミーティングは祝日につき火曜日に移動しました。」",
      related: ["asap", "tldr", "btw", "wfh"],
      indexLetter: "F"
    },
    {
      id: "tba",
      abbr: "TBA / TBD",
      reading: "ティービーエー／ティービーディー",
      full: "To Be Announced / To Be Determined",
      jpName: "後日発表／未定（今後決定）",
      category: "internet",
      type: "initialism",
      level: 1,
      parts: [
        { key: "T", word: "To", mean: "これから〜される" },
        { key: "B", word: "Be", mean: "〜である" },
        { key: "A / D", word: "Announced / Determined", mean: "発表される（TBA）／決定される（TBD）" }
      ],
      summary: "イベント予定表や仕様書で、詳細がまだ決まっていない項目に置く「未定・後日発表」のプレースホルダー。",
      detail: "ニュアンスの違いとして、「TBA」は内部ではほぼ決まっているがまだ公式発表できない場合、「TBD」は文字通りこれから議論して決める場合によく使い分けられます。ほかに「TBC（To Be Confirmed：要確認）」もあります。",
      trivia: "音楽フェスのタイムテーブルやゲーム発売日一覧などで「Venue: TBA」のように世界中で見かけます。",
      example: "「基調講演のゲストスピーカーは調整中のため、プログラム表には一旦TBAと記載しておこう。」",
      related: ["eta", "fyi", "asap", "faq"],
      indexLetter: "T"
    },
    {
      id: "tldr",
      abbr: "TL;DR",
      reading: "ティーエルディーアール",
      full: "Too Long; Didn't Read",
      jpName: "長すぎて読まなかった（転じて：3行まとめ・要約）",
      category: "internet",
      type: "initialism",
      level: 2,
      featured: true,
      parts: [
        { key: "T", word: "Too", mean: "あまりに〜すぎる" },
        { key: "L", word: "Long;", mean: "長い（セミコロンで区切り）" },
        { key: "D", word: "Didn't", mean: "〜しなかった" },
        { key: "R", word: "Read", mean: "読んだ" }
      ],
      summary: "長文記事やチャット投稿の冒頭・末尾に付ける「要するにこういうこと（超要約）」の見出し。",
      detail: "もともとは海外掲示板で長すぎる投稿に「長すぎて読む気にならない」とツッコむ皮肉表現でしたが、現在では書き手自身が忙しい読者のために「TL;DR: 結論は〇〇です」と親切に要約を添えるビジネス・技術記事のマナーへ進化しました。",
      trivia: "プログラマー向けのコマンドヘルプツール「tldr pages」も、長大なマニュアル（manページ）の代わりに実用的な用例だけを簡潔に見せてくれることに由来します。",
      example: "「長文レポートの最初に『TL;DR』の3行要約を置いたら、上司からの承認が一瞬で下りた。」",
      related: ["fyi", "imo", "ama"],
      indexLetter: "T"
    },
    {
      id: "imo",
      abbr: "IMO / IMHO",
      reading: "アイエムオー／アイエムエイチオー",
      full: "In My Opinion / In My Humble Opinion",
      jpName: "個人的な意見ですが／私のつたない意見では",
      category: "internet",
      type: "initialism",
      level: 2,
      parts: [
        { key: "I", word: "In", mean: "〜において" },
        { key: "M", word: "My", mean: "私の" },
        { key: "H", word: "Humble（IMHOのみ）", mean: "謙虚な・つたない" },
        { key: "O", word: "Opinion", mean: "意見・見解" }
      ],
      summary: "断定を避けて「あくまで私見ですが」とクッションを置くオンライン議論の定番表現。",
      detail: "GitHubのコードレビューやSlack、海外フォーラムで、相手を否定せず柔らかく自分の意見を伝えるときに大変重宝されます。「IMHO」のHは「Humble（謙虚な）」のほか「Honest（率直な）」と解釈されることもあります。",
      trivia: "テキストだけのコミュニケーションは冷たくキツく伝わりやすいため、IMOを添えるだけで建設的な議論になりやすいという実利があります。",
      example: "「IMO、この関数は2つに分割した方がテストしやすくなると思います。」",
      related: ["fyi", "btw", "tldr", "oss"],
      indexLetter: "I"
    },
    {
      id: "lol",
      abbr: "LOL",
      reading: "ロル／エルオーエル",
      full: "Laughing Out Loud",
      jpName: "声を出して大笑い（日本語の「w」「草」に相当）",
      category: "internet",
      type: "acronym",
      level: 1,
      parts: [
        { key: "L", word: "Laughing", mean: "笑っている" },
        { key: "O", word: "Out", mean: "外へ（声に出して）" },
        { key: "L", word: "Loud", mean: "大声で" }
      ],
      summary: "英語圏のチャットやSNSで最も古くから使われる笑い表現。",
      detail: "1980年代のパソコン通信（Usenet）時代に誕生し、2011年には権威あるオックスフォード英語辞典にも正式収録されました。現代では爆笑だけでなく、文末に添えて雰囲気を和らげる軽いクッションとしても使われます。",
      trivia: "さらに大爆笑を表す「LMAO（Laughing My Ass Off）」や「ROFL（Rolling On the Floor Laughing：床を転げ回って笑う）」という派生語もあります。",
      example: "「さっきの打ち間違い、意味が真逆になってたね lol」",
      related: ["omg", "btw", "brb", "gg"],
      indexLetter: "L"
    },
    {
      id: "omg",
      abbr: "OMG",
      reading: "オーエムジー",
      full: "Oh My God / Oh My Goodness",
      jpName: "なんてこった！／うそでしょ！",
      category: "internet",
      type: "initialism",
      level: 1,
      parts: [
        { key: "O", word: "Oh", mean: "おおっ" },
        { key: "M", word: "My", mean: "私の" },
        { key: "G", word: "God / Goodness", mean: "神よ（驚嘆の間投詞）" }
      ],
      summary: "驚き・衝撃・嬉しさ・呆れなど強い感情をとっさに表す感嘆の略語。",
      detail: "SNSや日常会話でもそのまま「オー・エム・ジー！」と口語で使われるほど定着しています。宗教的な配慮から「God」を避けたい場合は「Oh My Goodness」や「Oh My Gosh」の意味で使われます。",
      trivia: "実はOMGの記録上最古の使用例はネット時代ではなく1917年！イギリスのジョン・フィッシャー提督が若きウィンストン・チャーチルへ宛てた手紙の中に「O.M.G. (Oh! My God!)」と記されています。",
      example: "「OMG! ずっと探していた限定レコードを古書店で発見した！」",
      related: ["lol", "pov", "fomo"],
      indexLetter: "O"
    },
    {
      id: "btw",
      abbr: "BTW",
      reading: "ビーティーダブリュー",
      full: "By The Way",
      jpName: "ところで・ちなみに",
      category: "internet",
      type: "initialism",
      level: 1,
      parts: [
        { key: "B", word: "By", mean: "〜のそばで" },
        { key: "T", word: "The", mean: "その" },
        { key: "W", word: "Way", mean: "道（道すがら＝ついでに）" }
      ],
      summary: "チャットやメールで話題をさりげなく変えたり、本題のついでに一言付け加えたりする略語。",
      detail: "口語英語の「by the way」の頭文字で、カジュアルな業務チャットから友人とのメッセージまで幅広く使われます。",
      trivia: "同じように話題を切り替える日本語の「てか」「ちなみに」に近い軽やかなニュアンスを持ちます。",
      example: "「資料の確認ありがとう！BTW、来週のランチ会って何時からだっけ？」",
      related: ["fyi", "imo", "brb", "lol"],
      indexLetter: "B"
    },
    {
      id: "brb",
      abbr: "BRB",
      reading: "ビーアールビー",
      full: "Be Right Back",
      jpName: "すぐ戻ります（ちょっと離席）",
      category: "internet",
      type: "initialism",
      level: 2,
      parts: [
        { key: "B", word: "Be", mean: "〜になる" },
        { key: "R", word: "Right", mean: "すぐに・直ちに" },
        { key: "B", word: "Back", mean: "戻ってくる" }
      ],
      summary: "オンラインゲームやライブチャット、リモートワーク中に短時間席を外すときに打つ挨拶。",
      detail: "宅配便の受け取りやコーヒーを淹れに行くなど数分間の離席をスマートに知らせられます。戻ってきたときは「back」や「wb（Welcome Back）」とやり取りします。",
      trivia: "長めにキーボードから離れるときは「AFK（Away From Keyboard）」と使い分けます。",
      example: "「宅配便が来たので一瞬だけ離席します、brb!」",
      related: ["afk", "gg", "wfh", "lol"],
      indexLetter: "B"
    },
    {
      id: "dm",
      abbr: "DM",
      reading: "ディーエム",
      full: "Direct Message / Direct Mail",
      jpName: "ダイレクトメッセージ／ダイレクトメール",
      category: "internet",
      type: "initialism",
      level: 1,
      parts: [
        { key: "D", word: "Direct", mean: "直接の" },
        { key: "M", word: "Message / Mail", mean: "メッセージ（SNS）／郵便広告（販促）" }
      ],
      summary: "SNSで他人に公開せず特定の相手と直接やり取りする個別メッセージ機能（マーケティングでは郵送広告）。",
      detail: "X（旧Twitter）やInstagramでは「DMを送る」「DMで問い合わせる」のように動詞的にも使われます。一方、広告業界でDMといえば自宅ポストに届く案内ハガキやカタログ（Direct Mail）を指します。",
      trivia: "「DM開放」は相互フォローでなくても誰からでも直接メッセージを受け取れる設定にすることを指すSNS用語です。",
      example: "「詳しい打ち合わせ日程は、後ほどDMでお送りしますね。」",
      related: ["sns", "rt", "b2c"],
      indexLetter: "D"
    },
    {
      id: "rt",
      abbr: "RT",
      reading: "アールティー（リツイート）",
      full: "Retweet",
      jpName: "リツイート（再投稿・拡散）",
      category: "internet",
      type: "initialism",
      level: 1,
      parts: [
        { key: "R", word: "Re-", mean: "再び" },
        { key: "T", word: "Tweet", mean: "ツイート（さえずり・投稿）" }
      ],
      summary: "他人の投稿を自分のフォロワーへ共有・拡散する操作（現在のX公式名称はリポスト）。",
      detail: "もともとTwitter初期には公式ボタンがなく、ユーザーが手動で文頭に「RT @username ...」と書いて引用拡散していた文化から生まれ、のちに公式機能化されました。",
      trivia: "Twitterが「X」にリブランドされたことで公式表記は「リポスト（Repost）」に変わりましたが、現在も慣習的にRTという言葉が広く通じます。",
      example: "「防災に役立つ豆知識の投稿が数万件もRTされ、多くの人に届いた。」",
      related: ["sns", "dm", "pov"],
      indexLetter: "R"
    },
    {
      id: "pov",
      abbr: "POV",
      reading: "ピーオーブイ",
      full: "Point of View",
      jpName: "視点・主観映像（〜の視点から見た光景）",
      category: "internet",
      type: "initialism",
      level: 1,
      parts: [
        { key: "P", word: "Point", mean: "点・立場" },
        { key: "O", word: "of", mean: "〜の" },
        { key: "V", word: "View", mean: "視野・見方" }
      ],
      summary: "映画の撮影技法やショート動画（TikTok・YouTube Shorts）で「ある人物になりきった主観視点」を示す語。",
      detail: "もともとは文学の語り手視点や映画の主観カメラ（一人称カメラワーク）を表す専門用語でしたが、近年はSNS動画で「POV: 締切5分前のデザイナー」のようにシチュエーションあるあるを演出する定型キャプションとして世界的に流行しています。",
      trivia: "アクションカメラをヘルメットや胸に装着して撮影する臨場感あふれる一人称動画も「POV動画」と呼ばれます。",
      example: "「絶叫マシンの最前列から撮ったPOV映像は、見ているだけで手汗が出る迫力だった。」",
      related: ["fps", "vr", "sns"],
      indexLetter: "P"
    },
    {
      id: "fomo",
      abbr: "FOMO",
      reading: "フォーモ",
      full: "Fear of Missing Out",
      jpName: "取り残されることへの恐怖・機会損失不安",
      category: "internet",
      type: "acronym",
      level: 2,
      parts: [
        { key: "F", word: "Fear", mean: "恐怖・不安" },
        { key: "O", word: "of", mean: "〜に対する" },
        { key: "M", word: "Missing", mean: "逃す・見逃す" },
        { key: "O", word: "Out", mean: "（仲間や機会から）外れる" }
      ],
      summary: "SNSで他人の充実した投稿を見たり、流行や投資の波に乗り遅れそうになったりしたときに湧く焦燥感。",
      detail: "2004年にパトリック・マクギニスが提唱し、スマホとSNSの普及で現代心理学・マーケティングの重要キーワードになりました。対義語として、あえて流行や誘いを逃すことを楽しむ「JOMO（Joy of Missing Out）」という言葉も生まれています。",
      trivia: "「期間限定」「残りわずか」というECサイトの表示や、急騰する株式・暗号資産への飛びつき買いはFOMO心理が強く働いた典型例です。",
      example: "「週末はSNSの通知をオフにして、FOMOから離れてゆっくり読書する時間を作った。」",
      related: ["sns", "qol", "omg"],
      indexLetter: "F"
    },
    {
      id: "ama",
      abbr: "AMA",
      reading: "エーエムエー",
      full: "Ask Me Anything",
      jpName: "何でも聞いてください（公開質問会）",
      category: "internet",
      type: "initialism",
      level: 2,
      parts: [
        { key: "A", word: "Ask", mean: "尋ねる" },
        { key: "M", word: "Me", mean: "私に" },
        { key: "A", word: "Anything", mean: "何でも" }
      ],
      summary: "専門家・著名人・開発者などがオンライン上で参加者からの質問にリアルタイムで答える企画。",
      detail: "米国の大手掲示板Redditの「r/IAmA」コミュニティから大流行し、バラク・オバマ元米大統領やビル・ゲイツ氏、宇宙飛行士までが参加しました。今では企業の採用イベントやオープンソース開発コミュニティの定番企画です。",
      trivia: "日本語圏の掲示板文化における「〇〇だけど質問ある？」にまさに相当する英語表現です。",
      example: "「新バージョンのリリース記念に、開発チーム全員でオンラインAMAセッションを開催した。」",
      related: ["faq", "tldr", "oss"],
      indexLetter: "A"
    },
    {
      id: "afk",
      abbr: "AFK",
      reading: "エーエフケー",
      full: "Away From Keyboard",
      jpName: "キーボードから離れている（離席中）",
      category: "internet",
      type: "initialism",
      level: 2,
      parts: [
        { key: "A", word: "Away", mean: "離れて" },
        { key: "F", word: "From", mean: "〜から" },
        { key: "K", word: "Keyboard", mean: "キーボード（PCの前）" }
      ],
      summary: "オンラインゲームやチャットで、ログインしたままプレイヤーがPC・端末の前から離れている状態。",
      detail: "対戦ゲームでは試合中に無断でAFK（放置）すると味方に大きな迷惑がかかるためペナルティ対象になることもあります。チャットやDiscordでは「昼食のため少しAFKします」と断ってから離席するのがマナーです。",
      trivia: "スマホゲーム時代になってキーボードがなくても「離席・放置」の意味でAFKがそのまま使われ続けています。",
      example: "「チームメンバーがAFKにならないよう、長時間作業の前に休憩時間を決めておいた。」",
      related: ["brb", "gg", "fps", "wfh"],
      indexLetter: "A"
    },
    {
      id: "gg",
      abbr: "GG",
      reading: "ジージー",
      full: "Good Game",
      jpName: "ナイスゲーム・良い試合でした",
      category: "internet",
      type: "initialism",
      level: 1,
      parts: [
        { key: "G", word: "Good", mean: "良い・素晴らしい" },
        { key: "G", word: "Game", mean: "試合・勝負" }
      ],
      summary: "オンライン対戦やeスポーツの試合終了後、勝敗を問わず相手と味方を讃え合うスポーツマンシップの挨拶。",
      detail: "チェスや囲碁の「ありがとうございました」に相当する国際共通の礼儀です。さらに敬意を込めて「GGWP（Good Game, Well Played：良い試合だった、お見事！）」と送ることも多くあります。",
      trivia: "ネットスラングでは転じて、勝負がついた瞬間や「万事休す・終了」という冗談めかしたニュアンスで使われることもあります。",
      example: "「接戦の末に惜しくも負けたが、お互いの健闘を称えてチャットに『GGWP!』と送り合った。」",
      related: ["fps", "afk", "brb", "mvp"],
      indexLetter: "G"
    },
    {
      id: "nsfw",
      abbr: "NSFW",
      reading: "エヌエスエフダブリュー",
      full: "Not Safe For Work",
      jpName: "閲覧注意（職場での閲覧に不適切）",
      category: "internet",
      type: "initialism",
      level: 2,
      parts: [
        { key: "N", word: "Not", mean: "〜ではない" },
        { key: "S", word: "Safe", mean: "安全・無難な" },
        { key: "F", word: "For", mean: "〜にとって" },
        { key: "W", word: "Work", mean: "職場・仕事場" }
      ],
      summary: "オフィスや電車内など人目のある場所で画面を開くと気まずいコンテンツに付ける注意タグ。",
      detail: "過激な表現・ホラー・流血描写・成人向け内容などを含むリンクや投稿に添えられ、受け手がTPOを選んで開けるように配慮するネットマナーです。逆の「安心して見られる」は「SFW（Safe For Work）」と言います。",
      trivia: "医学系のリアルな手術写真や強烈なドッキリ動画などにも、周囲への配慮としてNSFWタグが付けられます。",
      example: "「ホラー映画のリアルな特殊メイク写真なので、共有リンクにNSFWタグを添えておいた。」",
      related: ["tpo", "sns", "wfh"],
      indexLetter: "N"
    },
    {
      id: "wfh",
      abbr: "WFH",
      reading: "ダブリューエフエイチ",
      full: "Work From Home",
      jpName: "在宅勤務・テレワーク",
      category: "internet",
      type: "initialism",
      level: 1,
      parts: [
        { key: "W", word: "Work", mean: "働く・勤務する" },
        { key: "F", word: "From", mean: "〜から" },
        { key: "H", word: "Home", mean: "自宅" }
      ],
      summary: "オフィスに出社せず、自宅からオンラインで業務を行う働き方。",
      detail: "Slackのステータス欄やカレンダー予定に「WFH」と入れるだけで、同僚に今日は在宅勤務であることを簡潔に伝えられます。対義語はオフィス出社を表す「WFO（Work From Office）」や「RTO（Return To Office）」です。",
      trivia: "英語圏では「Telework」よりも「WFH」や「Remote Work」の方が日常会話・ビジネスチャットともに圧倒的に多く使われます。",
      example: "「台風が接近しているため、明日は全社員WFHに切り替える案内が出た。」",
      related: ["vpn", "fyi", "asap", "bcp"],
      indexLetter: "W"
    },

    /* ===================== 9. スポーツ・エンタメ (17語) ===================== */
    {
      id: "fifa",
      abbr: "FIFA",
      reading: "フィファ",
      full: "Fédération Internationale de Football Association",
      jpName: "国際サッカー連盟",
      category: "culture",
      type: "acronym",
      level: 1,
      parts: [
        { key: "F", word: "Fédération", mean: "連盟（フランス語）" },
        { key: "I", word: "Internationale", mean: "国際" },
        { key: "", word: "de", mean: "〜の" },
        { key: "F", word: "Football", mean: "フットボール（サッカー）" },
        { key: "A", word: "Association", mean: "アソシエーション（協会式蹴球）" }
      ],
      summary: "4年に一度のサッカーワールドカップを主催し、世界211の国と地域が加盟する国際競技連盟。",
      detail: "1904年にパリで設立され、現在はスイス・チューリッヒに本部を置きます。加盟国・地域の数はなんと国際連合（193か国）よりも多く、文字通り世界で最も大きな国際組織の一つです。",
      trivia: "最後の「Association」は、ラグビーフットボールと区別してサッカー協会が定めたルールによる「アソシエーション・フットボール」を指します。実は「サッカー（Soccer）」という呼び名自体も、このAssociationの「soc」に「-er」を付けた英国の学生スラングが語源です！",
      example: "「最新のFIFAランキングで、日本代表がアジアトップの座を維持した。」",
      related: ["ioc", "var", "mvp", "f1"],
      indexLetter: "F"
    },
    {
      id: "ioc",
      abbr: "IOC",
      reading: "アイオーシー",
      full: "International Olympic Committee",
      jpName: "国際オリンピック委員会",
      category: "culture",
      type: "initialism",
      level: 1,
      parts: [
        { key: "I", word: "International", mean: "国際" },
        { key: "O", word: "Olympic", mean: "オリンピック" },
        { key: "C", word: "Committee", mean: "委員会" }
      ],
      summary: "夏季・冬季オリンピック大会の開催地選定や競技種目決定を行うオリンピック運動の最高機関。",
      detail: "1894年にフランスのピエール・ド・クーベルタン男爵の提唱で設立され、スイスのローザンヌに本部を置きます。フランス語表記は「CIO（Comité International Olympique）」です。",
      trivia: "日本の国内委員会は「JOC（Japanese Olympic Committee：日本オリンピック委員会）」と呼びます。",
      example: "「IOC総会で新競技の追加採用が正式決定し、選手たちから歓喜の声が上がった。」",
      related: ["fifa", "mvp", "var"],
      indexLetter: "I"
    },
    {
      id: "nba",
      abbr: "NBA",
      reading: "エヌビーエー",
      full: "National Basketball Association",
      jpName: "全米バスケットボール協会",
      category: "culture",
      type: "initialism",
      level: 1,
      parts: [
        { key: "N", word: "National", mean: "全米の" },
        { key: "B", word: "Basketball", mean: "バスケットボール" },
        { key: "A", word: "Association", mean: "協会・リーグ" }
      ],
      summary: "アメリカとカナダの30チームが競い合う、世界最高峰のプロバスケットボールリーグ。",
      detail: "1946年設立の前身BAAが1949年にNBLと統合してNBAとなりました。マイケル・ジョーダンやレブロン・ジェームズ、ステフィン・カリーら世界的スターを輩出し、日本人選手の活躍でも注目されています。",
      trivia: "NBAの公式ロゴに描かれている白いシルエットのモデルは、1960〜70年代の伝説的名選手ジェリー・ウェスト氏です。",
      example: "「NBAファイナルの第7戦は、終了間際の劇的なブザービーターで決着がついた。」",
      related: ["mlb", "mvp", "fifa"],
      indexLetter: "N"
    },
    {
      id: "mlb",
      abbr: "MLB",
      reading: "エムエルビー",
      full: "Major League Baseball",
      jpName: "メジャーリーグベースボール（大リーグ）",
      category: "culture",
      type: "initialism",
      level: 1,
      parts: [
        { key: "M", word: "Major", mean: "主要な・最上位の" },
        { key: "L", word: "League", mean: "リーグ" },
        { key: "B", word: "Baseball", mean: "野球" }
      ],
      summary: "北米（米国29球団＋カナダ1球団）の計30球団から成る、世界最高峰のプロ野球リーグ。",
      detail: "アメリカン・リーグ（AL）とナショナル・リーグ（NL）の2大リーグで構成され、それぞれの覇者が毎年10月の「ワールドシリーズ」で世界一を争います。なお日本のプロ野球は「NPB（Nippon Professional Baseball）」と略されます。",
      trivia: "1903年の第1回ワールドシリーズ以来120年以上の歴史を持ち、近年はピッチクロック導入など試合時間短縮のルール革新でも話題です。",
      example: "「大谷翔平選手のホームランと奪三振の記録は、MLBの歴史を次々と塗り替えている。」",
      related: ["nba", "mvp", "f1"],
      indexLetter: "M"
    },
    {
      id: "f1",
      abbr: "F1",
      reading: "エフワン",
      full: "Formula One",
      jpName: "フォーミュラ1（自動車レース世界選手権最高峰）",
      category: "culture",
      type: "initialism",
      level: 1,
      parts: [
        { key: "F", word: "Formula", mean: "規格・規定（マシンが守るべき数式・ルール）" },
        { key: "1", word: "One", mean: "第1級（最高峰クラス）" }
      ],
      summary: "国際自動車連盟（FIA）が定める厳格な車両規定のもと、時速350km超で競うモータースポーツ最高峰。",
      detail: "1950年に世界選手権が始まりました。「Formula」は「数式・規定」を意味し、エンジン排気量・空力・安全基準といった同一の厳格な規定の中で最高のマシンとドライバーを競うことに由来します。",
      trivia: "F1の下位カテゴリーとして若手ドライバーが腕を磨く「F2」「F3」、電気自動車による「フォーミュラE」も開催されています。",
      example: "「鈴鹿サーキットで開催されたF1日本グランプリでは、わずか0.01秒差の予選タイム争いが繰り広げられた。」",
      related: ["ev", "abs", "mvp"],
      indexLetter: "F"
    },
    {
      id: "mvp",
      abbr: "MVP",
      reading: "エムブイピー",
      full: "Most Valuable Player",
      jpName: "最優秀選手",
      category: "culture",
      type: "initialism",
      level: 1,
      parts: [
        { key: "M", word: "Most", mean: "最も" },
        { key: "V", word: "Valuable", mean: "価値のある・貢献度の高い" },
        { key: "P", word: "Player", mean: "選手・プレイヤー" }
      ],
      summary: "スポーツの試合やシーズンでチームに最も大きな価値・貢献をもたらした選手に贈られる栄誉。",
      detail: "野球・バスケ・サッカー・eスポーツから、企業の社内表彰まで幅広く使われます。単に個人成績が1位というだけでなく、チームの勝利への貢献度が重視されるのが「Valuable」という言葉の本質です。",
      trivia: "スタートアップやソフトウェア開発の世界では、まったく別の意味で「MVP（Minimum Viable Product：実用最小限の製品）」という超重要略語として使われます！",
      example: "「満票でシーズンMVPに輝いた選手へ、満員のスタジアムから割れんばかりの拍手が送られた。」",
      related: ["mlb", "nba", "fifa", "gg"],
      indexLetter: "M"
    },
    {
      id: "ko",
      abbr: "KO",
      reading: "ケーオー",
      full: "Knockout",
      jpName: "ノックアウト（完全勝利・打ち倒すこと）",
      category: "culture",
      type: "initialism",
      level: 1,
      parts: [
        { key: "K", word: "Knock", mean: "打つ・叩く" },
        { key: "O", word: "Out", mean: "外へ（意識や戦闘能力を失わせる）" }
      ],
      summary: "ボクシングや格闘技で相手をダウンさせ、10カウント以内に立ち上がれず試合決着となること。",
      detail: "レフェリーがこれ以上の続行は危険と判断して止める場合は「TKO（Technical Knockout：テクニカルノックアウト）」となります。転じて、日常会話でも「難題にKOされた」「美味しさにKOされた」と比喩的に使われます。",
      trivia: "逆に「OK」と文字の順番が逆ですが、語源的な関係はありません。",
      example: "「第3ラウンドの鮮やかなカウンター一閃で、王者が劇的なKO防衛を果たした。」",
      related: ["mvp", "var", "ok"],
      indexLetter: "K"
    },
    {
      id: "var",
      abbr: "VAR",
      reading: "ブイエーアール",
      full: "Video Assistant Referee",
      jpName: "ビデオ・アシスタント・レフェリー",
      category: "culture",
      type: "initialism",
      level: 2,
      parts: [
        { key: "V", word: "Video", mean: "映像・ビデオ" },
        { key: "A", word: "Assistant", mean: "副審・補助する" },
        { key: "R", word: "Referee", mean: "審判員" }
      ],
      summary: "サッカーで得点・PK・退場・人違いの4事象に限り、別室の審判が映像で主審の誤審を防ぐ判定支援制度。",
      detail: "2018年FIFAワールドカップで全面導入されました。すべてのプレーを止めるのではなく「明白な誤り」のみに介入することで、試合の流れと判定の公平性を両立させています。",
      trivia: "2022年W杯日本対スペイン戦で話題になった「三笘の1ミリ」では、ゴールラインテクノロジーとVAR映像がボールがわずか1.88mmライン上に残っていたことを証明しました。",
      example: "「オフサイドの微妙な判定にVARが介入し、数分間の確認の末にゴールが認められた。」",
      related: ["fifa", "ioc", "ko"],
      indexLetter: "V"
    },
    {
      id: "bgm",
      abbr: "BGM",
      reading: "ビージーエム",
      full: "Background Music",
      jpName: "背景音楽",
      category: "culture",
      type: "initialism",
      level: 1,
      parts: [
        { key: "B", word: "Back-", mean: "背後の" },
        { key: "G", word: "Ground", mean: "背景（background で1語）" },
        { key: "M", word: "Music", mean: "音楽" }
      ],
      summary: "カフェ・店舗・映画・ゲーム・動画などの雰囲気を演出するために背後に流す音楽。",
      detail: "聴き入ること自体が主目的のコンサート音楽と異なり、空間の居心地や映像の感情を引き立てる役割を持ちます。集中力を高める作業用BGMやLo-Fiサウンドも現代の定番です。",
      trivia: "実は「BGM」という3文字の略称は日本やアジア圏で広く使われる表現で、英語圏では「Background music」とそのまま言うか、映画音楽では「Score（スコア）」と呼ぶ方が一般的です。",
      example: "「雨音と穏やかなピアノのBGMを流しながら作業すると、驚くほど集中できる。」",
      related: ["ost", "cm", "rpg"],
      indexLetter: "B"
    },
    {
      id: "cg",
      abbr: "CG",
      reading: "シージー",
      full: "Computer Graphics",
      jpName: "コンピュータ・グラフィックス",
      category: "culture",
      type: "initialism",
      level: 1,
      parts: [
        { key: "C", word: "Computer", mean: "コンピュータ" },
        { key: "G", word: "Graphics", mean: "グラフィックス（画像・映像表現）" }
      ],
      summary: "コンピュータの演算処理によって生成・加工される2Dイラストや3D映像表現の総称。",
      detail: "映画・ゲーム・建築パース・医療可視化・製品デザインまであらゆる分野で活用されます。特に3次元空間を立体的にモデリングし光の反射を物理計算する手法は「3DCG」と呼ばれます。",
      trivia: "英語圏の映画業界では「CGI（Computer-Generated Imagery）」という略語の方がよく使われます。",
      example: "「最新の3DCG技術では、水面の揺らめきや衣服の繊維まで実写と見分けがつかないほど精巧だ。」",
      related: ["vfx", "gpu", "vr", "gif"],
      indexLetter: "C"
    },
    {
      id: "vfx",
      abbr: "VFX",
      reading: "ブイエフエックス",
      full: "Visual Effects",
      jpName: "視覚効果",
      category: "culture",
      type: "initialism",
      level: 2,
      parts: [
        { key: "V", word: "Visual", mean: "視覚の・映像の" },
        { key: "FX", word: "Effects", mean: "効果（発音“イフェクツ”→FX）" }
      ],
      summary: "映画やドラマで、実写撮影した映像とCG・合成技術を融合させて現実には撮れない光景を作り出す技術。",
      detail: "撮影現場で火薬やミニチュアを実際に動かす「SFX（Special Effects：特殊撮影）」に対し、撮影後のデジタル合成やCG処理を中心に映像を完成させるのがVFXです。",
      trivia: "2024年には山崎貴監督の『ゴジラ-1.0』が、アジア映画として史上初のアカデミー賞視覚効果賞（Best Visual Effects）を受賞し世界を驚かせました。",
      example: "「グリーンバックで撮影した俳優の演技に、VFXで壮大な宇宙都市の背景を合成した。」",
      related: ["cg", "gpu", "vr", "ost"],
      indexLetter: "V"
    },
    {
      id: "vr",
      abbr: "VR",
      reading: "ブイアール",
      full: "Virtual Reality",
      jpName: "仮想現実",
      category: "culture",
      type: "initialism",
      level: 1,
      parts: [
        { key: "V", word: "Virtual", mean: "仮想の・実質的な" },
        { key: "R", word: "Reality", mean: "現実" }
      ],
      summary: "専用ゴーグルなどで視界を覆い、コンピュータが作った仮想世界の中に本当にいるかのような没入体験を作る技術。",
      detail: "ゲームやエンタメだけでなく、パイロットの操縦訓練・手術シミュレーション・遠隔会議・建築内覧など実用分野でも活躍しています。現実世界に情報を重ねる「AR（Augmented Reality：拡張現実）」、両者を融合した「MR（複合現実）」と合わせて「XR」と総称されます。",
      trivia: "「Virtual」は本来「偽物」ではなく「見た目は違っても本質的な働きが同じ（実質上の）」という意味のラテン語 virtus に由来します。",
      example: "「VRゴーグルを着けて古代ローマの街並みを歩く体験授業に、生徒たちは大興奮だった。」",
      related: ["cg", "vfx", "oled", "pov"],
      indexLetter: "V"
    },
    {
      id: "rpg",
      abbr: "RPG",
      reading: "アールピージー",
      full: "Role-Playing Game",
      jpName: "ロールプレイングゲーム（役割演技ゲーム）",
      category: "culture",
      type: "initialism",
      level: 1,
      parts: [
        { key: "R", word: "Role-", mean: "役割・登場人物" },
        { key: "P", word: "Playing", mean: "演じること" },
        { key: "G", word: "Game", mean: "ゲーム" }
      ],
      summary: "プレイヤーが物語の主人公やパーティの役割を演じ、冒険と成長を通じてストーリーを体験するゲームジャンル。",
      detail: "1974年にアメリカで生まれた紙とサイコロのテーブルトークRPG『ダンジョンズ&ドラゴンズ』が原点です。日本では『ドラゴンクエスト』や『ファイナルファンタジー』が独自の進化を遂げ、世界で「JRPG」という一ジャンルを確立しました。",
      trivia: "軍事用語の「RPG」はロシア語由来の携帯対戦車ロケット弾（Ruchnoy Protivotankovyy Granatomyot）を指す全く別の略語です。",
      example: "「広大なオープンワールドを自由に旅できる最新RPGに、週末を忘れて没頭してしまった。」",
      related: ["fps", "npc", "ost", "bgm"],
      indexLetter: "R"
    },
    {
      id: "fps",
      abbr: "FPS",
      reading: "エフピーエス",
      full: "First-Person Shooter / Frames Per Second",
      jpName: "一人称視点シューティング／1秒あたりのフレーム数",
      category: "culture",
      type: "initialism",
      level: 1,
      parts: [
        { key: "F", word: "First- / Frames", mean: "第一（一人称）／コマ（フレーム）" },
        { key: "P", word: "Person / Per", mean: "人称／〜あたり" },
        { key: "S", word: "Shooter / Second", mean: "シューティング／1秒" }
      ],
      summary: "ゲームジャンルとしての「一人称シューティング」と、映像の滑らかさを示す「フレームレート（秒間コマ数）」の2つの意味を持つ略語。",
      detail: "主人公自身の目線で戦うゲーム（Apex Legends、VALORANTなど）を「FPS」と呼びます。一方、映像やPC性能の話題で「60fps」「144fps」と言う場合は、1秒間に画面が何回書き換わるか（Frames Per Second）を表します。",
      trivia: "まさにFPSゲームでは一瞬の反応速度が勝敗を分けるため、高いfps（フレームレート）を出せるGPUとモニターが必須という面白い重なりがあります。",
      example: "「GPUをアップグレードしたら、お気に入りのFPSゲームが安定して144fpsで動くようになった。」",
      related: ["rpg", "npc", "gpu", "pov", "hz"],
      indexLetter: "F"
    },
    {
      id: "npc",
      abbr: "NPC",
      reading: "エヌピーシー",
      full: "Non-Player Character",
      jpName: "ノンプレイヤーキャラクター",
      category: "culture",
      type: "initialism",
      level: 1,
      parts: [
        { key: "N", word: "Non-", mean: "非〜（〜ではない）" },
        { key: "P", word: "Player", mean: "プレイヤー（人間が操作する役）" },
        { key: "C", word: "Character", mean: "登場人物・キャラクター" }
      ],
      summary: "ゲームの中でプレイヤーではなくコンピュータ（AIやプログラム）が制御する村人・店主・仲間などのキャラクター。",
      detail: "物語の世界観にリアリティを与える重要な存在です。近年は生成AI（LLM）をNPCに組み込み、決まった台詞だけでなくプレイヤーの発言に応じて自由に会話できる次世代ゲームの研究も進んでいます。",
      trivia: "もともとは1970年代のテーブルトークRPGで、ゲームマスター（進行役）が演じるキャラクターを指す用語として生まれました。",
      example: "「街のNPC全員に話しかけて回ると、隠されたサブクエストのヒントが見つかることがある。」",
      related: ["rpg", "fps", "ai", "llm"],
      indexLetter: "N"
    },
    {
      id: "ost",
      abbr: "OST",
      reading: "オーエスティー（サントラ）",
      full: "Original Soundtrack",
      jpName: "オリジナル・サウンドトラック",
      category: "culture",
      type: "initialism",
      level: 2,
      parts: [
        { key: "O", word: "Original", mean: "オリジナルの（作品のために作られた）" },
        { key: "S", word: "Sound-", mean: "音・音楽" },
        { key: "T", word: "Track", mean: "トラック（フィルム上の音声記録帯）" }
      ],
      summary: "映画・アニメ・ドラマ・ゲームのために制作された劇伴音楽や主題歌を収録した公式アルバム。",
      detail: "もともと「Soundtrack」とは、映画フィルムの映像の横に音声を光学記録する帯状の部分（音のトラック）を指す技術用語でした。そこから映画の使用楽曲集を意味するようになりました。",
      trivia: "韓国ドラマやゲーム音楽ファンの間では、日本語の「サントラ」以上に「OST」という略称が世界共通で愛用されています。",
      example: "「名作RPGのOSTを聴くだけで、当時のボス戦やエンディングの感動が鮮明によみがえる。」",
      related: ["bgm", "rpg", "vfx"],
      indexLetter: "O"
    },
    {
      id: "cm",
      abbr: "CM",
      reading: "シーエム",
      full: "Commercial Message",
      jpName: "コマーシャル・メッセージ（放送広告）",
      category: "culture",
      type: "initialism",
      level: 1,
      parts: [
        { key: "C", word: "Commercial", mean: "商業の・宣伝の" },
        { key: "M", word: "Message", mean: "メッセージ（広告放送）" }
      ],
      summary: "テレビやラジオの番組の合間に放送される15秒・30秒などの企業広告映像・音声。",
      detail: "1953年に日本の民間テレビ放送が始まった際、広告放送を指す言葉として定着しました。なお、英語圏では「CM」とは略さず、単に「Commercial」または「Ad（Advertisement）」と呼びます。",
      trivia: "日本のテレビCMは15秒単位が基本ですが、これは短い時間で印象を残す日本独自の高度な映像演出文化を育てました。",
      example: "「キャッチーな音楽が耳に残るあのテレビCMのおかげで、新商品の認知度が一気に高まった。」",
      related: ["nhk", "bgm", "tpo", "sns"],
      indexLetter: "C"
    },

    /* ===================== 10. 日本語の身近な略語 (23語) ===================== */
    {
      id: "pasokon",
      abbr: "パソコン",
      reading: "ぱそこん",
      full: "パーソナルコンピューター（Personal Computer）",
      jpName: "個人用電子計算機",
      category: "japanese",
      type: "blend",
      level: 1,
      featured: true,
      parts: [
        { key: "パソ", word: "パーソナル（Personal）", mean: "個人用の" },
        { key: "コン", word: "コンピューター（Computer）", mean: "電子計算機" }
      ],
      summary: "個人で占有して使える小型コンピュータ「パーソナルコンピューター」を4拍に縮めた日本の定番略語。",
      detail: "1970年代までコンピュータは企業や大学の部屋を丸ごと占領する超大型機（メインフレーム）が当たり前でした。個人で買って机に置ける革命的な製品が登場し、NECが1979年以降に「パソコン」という愛称を広めたことで日本中に定着しました。",
      trivia: "日本語には「2拍＋2拍＝4拍」に略すとリズムが心地よくなる法則（四拍略語）があり、リモコン・エアコン・スマホ・コンビニ・ファミレスなど驚くほど多くの略語がこの法則に従っています。",
      example: "「大学入学に合わせて軽量のノートパソコンを購入し、レポート作成もプログラミングも快適になった。」",
      related: ["sumaho", "os", "cpu", "rimokon"],
      indexLetter: "は"
    },
    {
      id: "sumaho",
      abbr: "スマホ",
      reading: "すまほ",
      full: "スマートフォン（Smartphone）",
      jpName: "多機能携帯電話（賢い電話）",
      category: "japanese",
      type: "blend",
      level: 1,
      parts: [
        { key: "スマ", word: "スマート（Smart）", mean: "賢い・洗練された" },
        { key: "ホ", word: "フォン（Phone）", mean: "電話" }
      ],
      summary: "通話だけでなくOS・タッチ画面・アプリ・カメラ・決済を統合した携帯端末の略称。",
      detail: "2007年の初代iPhone登場とAndroidの普及で急速に広まりました。初期には「スマフォ」とも表記されましたが、発音しやすい「スマホ」が圧倒的な主流となり、2011年の新語・流行語大賞トップテンにも選ばれました。",
      trivia: "スマホ登場以前の従来型携帯電話を、ガラパゴス諸島のように日本独自の進化を遂げたことになぞらえて「ガラケー（ガラパゴス携帯）」と呼ぶのも日本ならではの略語です。",
      example: "「今や地図も財布もカメラも辞書も、すべて1台のスマホの中に収まっている。」",
      related: ["pasokon", "sim", "5g", "qr"],
      indexLetter: "す"
    },
    {
      id: "rimokon",
      abbr: "リモコン",
      reading: "りもこん",
      full: "リモートコントローラー（Remote Controller）",
      jpName: "遠隔操作装置",
      category: "japanese",
      type: "blend",
      level: 1,
      parts: [
        { key: "リモ", word: "リモート（Remote）", mean: "遠隔の・離れた" },
        { key: "コン", word: "コントローラー（Controller）", mean: "制御装置" }
      ],
      summary: "テレビ・エアコン・照明などを離れた場所から赤外線や無線で操作する手元装置。",
      detail: "英語圏では「Remote control」または単に「Remote」と呼び、「Rimokon」は日本語特有の4拍略語です。1950年代の米国でテレビのCM音を消すために開発された無線リモコンが草分けとされます。",
      trivia: "テレビのリモコン先端のLEDは人間の目に見えない「赤外線」を出していますが、スマートフォンのカメラ越しにリモコンのボタンを押すと、先端が白紫に光る様子を観察できます！",
      example: "「エアコンのリモコンが見つからず、スマホのスマート家電アプリから電源を入れた。」",
      related: ["eakon", "pasokon", "led", "iot"],
      indexLetter: "り"
    },
    {
      id: "eakon",
      abbr: "エアコン",
      reading: "えあこん",
      full: "エアーコンディショナー（Air Conditioner）",
      jpName: "空気調和機（空調機）",
      category: "japanese",
      type: "blend",
      level: 1,
      parts: [
        { key: "エア", word: "エアー（Air）", mean: "空気" },
        { key: "コン", word: "コンディショナー（Conditioner）", mean: "調整する装置" }
      ],
      summary: "室内の温度・湿度・清浄度を快適に保つ空調機器「エアーコンディショナー」の略。",
      detail: "かつて冷房専用機が主流だった時代は「クーラー」と呼ばれていましたが、暖房・除湿も1台でこなすヒートポンプ式が普及するにつれ「エアコン」という呼び名が完全に定着しました。",
      trivia: "英語圏の略語では「A/C（エーシー）」と表記されるのが一般的です。自動車の冷房スイッチにも「A/C」と書かれていますね。",
      example: "「夏本番を迎える前にエアコンのフィルターを掃除して、冷房効率と節電効果を高めた。」",
      related: ["rimokon", "iot", "qol"],
      indexLetter: "え"
    },
    {
      id: "konbini",
      abbr: "コンビニ",
      reading: "こんびに",
      full: "コンビニエンスストア（Convenience Store）",
      jpName: "利便性重視の小型小売店",
      category: "japanese",
      type: "clipping",
      level: 1,
      parts: [
        { key: "コンビニ", word: "コンビニエンス（Convenience）", mean: "便利さ・手軽さ（+ Store＝店）" }
      ],
      summary: "24時間営業や年中無休で食品・日用品・ATM・宅配・行政証明発行まで揃う生活インフラ店舗。",
      detail: "アメリカで1927年に氷販売所が牛乳やパンも売り始めたことが発祥とされます。日本では1970年代に上陸後、POSシステムと多頻度小口配送によって独自の超高機能業態へと進化しました。",
      trivia: "「Convenience」をそのまま略して「コンビニ」と呼び、英語でも近年は日本の高品質な店舗文化を指して「Konbini」がそのまま通じるほど有名になっています。",
      example: "「深夜に急ぎの書類を印刷したくなり、近所のコンビニのマルチコピー機に助けられた。」",
      related: ["pos", "atm", "famiresu", "depato"],
      indexLetter: "こ"
    },
    {
      id: "famiresu",
      abbr: "ファミレス",
      reading: "ふぁみれす",
      full: "ファミリーレストラン（Family Restaurant）",
      jpName: "家族向け郊外型レストラン",
      category: "japanese",
      type: "blend",
      level: 1,
      parts: [
        { key: "ファミ", word: "ファミリー（Family）", mean: "家族" },
        { key: "レス", word: "レストラン（Restaurant）", mean: "飲食店・食堂" }
      ],
      summary: "和洋中の幅広いメニューと手頃な価格、広い駐車場やボックス席を備えた家族向け飲食店。",
      detail: "1970年の大阪万博を契機に日本の外食産業が一気に開花し、すかいらーくやロイヤルホストなどのチェーンが郊外ロードサイドへ展開したことで定着しました。ドリンクバーや配膳ロボットなど独自の進化を続けています。",
      trivia: "英語圏では日本のファミレスに相当する業態を「Casual dining」や「Diner」と呼ぶことが多く、「Famiresu」は日本の4拍略語の代表格です。",
      example: "「部活帰りに友人たちとファミレスのドリンクバーで2時間も語り合った。」",
      related: ["konbini", "karaoke", "cospa"],
      indexLetter: "ふ"
    },
    {
      id: "karaoke",
      abbr: "カラオケ",
      reading: "からおけ",
      full: "空（から）＋オーケストラ（Orchestra）",
      jpName: "ボーカル抜き伴奏（空の楽団）",
      category: "japanese",
      type: "blend",
      level: 1,
      featured: true,
      parts: [
        { key: "カラ", word: "空（から）", mean: "中身がない（生演奏の楽団や歌い手がいない）" },
        { key: "オケ", word: "オーケストラ（Orchestra）", mean: "管弦楽団・伴奏" }
      ],
      summary: "日本語の「空」と英語の「オーケストラ」が合体して生まれ、そのまま世界共通語になった日本発の略語！",
      detail: "もともと1950〜60年代の放送局やレコード業界で、生演奏の楽団を雇う代わりに事前録音した伴奏テープを使うことを「空（から）オーケストラ＝カラオケ」と呼んでいた業界用語がルーツです。1970年代に一般向けの演奏装置が登場し、世界へ広まりました。",
      trivia: "世界各国の辞書に「Karaoke」として収録されています。日本語と外来語のハイブリッド略語が世界語になった最高傑作の一つです。",
      example: "「日本のカラオケ文化は海外でも大人気で、語源が『空のオーケストラ』だと知ると皆驚く。」",
      related: ["bgm", "entame", "famiresu"],
      indexLetter: "か"
    },
    {
      id: "entame",
      abbr: "エンタメ",
      reading: "えんため",
      full: "エンターテインメント（Entertainment）",
      jpName: "娯楽・芸能・人々を楽しませる文化産業",
      category: "japanese",
      type: "clipping",
      level: 1,
      parts: [
        { key: "エンタ", word: "エンターテイン（Entertain）", mean: "もてなす・楽しませる" },
        { key: "メ", word: "メント（-ment）", mean: "こと・もの（名詞化接尾辞）" }
      ],
      summary: "映画・音楽・ゲーム・演劇・お笑い・テーマパークなど、人々を楽しませ感動させる文化の総称。",
      detail: "「エンターテインメント」の長い綴りから「エンタ」と語尾の「メ」を残して軽快な4拍に縮めた略語です。語源の英語 entertain はラテン語の inter（間）＋ tenere（保つ）に由来し、「客の関心を心地よくつなぎ留める」という意味を持ちます。",
      trivia: "映画や音楽業界では「エンタメ業界」「総合エンタメ企業」のように広くビジネス用語としても定着しています。",
      example: "「VRやAIの進化によって、観客が物語の中に入り込める没入型エンタメが次々と生まれている。」",
      related: ["karaoke", "vr", "rpg", "cg"],
      indexLetter: "え"
    },
    {
      id: "infura",
      abbr: "インフラ",
      reading: "いんふら",
      full: "インフラストラクチャー（Infrastructure）",
      jpName: "社会基盤・下部構造",
      category: "japanese",
      type: "clipping",
      level: 1,
      parts: [
        { key: "インフラ", word: "インフラ（Infra-）", mean: "下部の・土台の（+ structure＝構造）" }
      ],
      summary: "電気・ガス・水道・道路・鉄道・通信網など、社会や経済活動を下支えする不可欠な基盤設備。",
      detail: "「infra（下の）」＋「structure（構造）」から成る言葉で、目立たなくても止まると社会が機能しなくなる土台を指します。現代ではクラウドサーバーやネットワーク回線を支える「ITインフラ」の意味でも頻出します。",
      trivia: "英語で単に「Infra」と言うと専門エンジニア同士の略語としては通じますが、一般にはフルで「Infrastructure」と言います。",
      example: "「老朽化した橋や水道管を点検・更新し、次世代へ安全な社会インフラを引き継ぐことが急務だ。」",
      related: ["oda", "dns", "saas", "zenekon"],
      indexLetter: "い"
    },
    {
      id: "dema",
      abbr: "デマ",
      reading: "でま",
      full: "デマゴギー（独: Demagogie）",
      jpName: "大衆扇動・根拠のない虚偽情報",
      category: "japanese",
      type: "clipping",
      level: 1,
      featured: true,
      parts: [
        { key: "デマ", word: "デマゴギー（Demagogie）", mean: "ギリシャ語 demos（民衆）＋ agogos（導く・扇動する）" }
      ],
      summary: "人々を混乱させたり意図的に世論を操ったりするために流される、事実無根のうわさや虚偽情報。",
      detail: "もとは古代ギリシャで民衆の感情を煽る政治家（デマゴーグ）の扇動手法を指すドイツ語「Demagogie」の頭2文字を取った略語です。昭和初期の日本で左翼運動や新聞を通じて一般化し、いつしか「悪質なうそ・ガセネタ」の意味で定着しました。",
      trivia: "災害時にSNSで拡散される根拠のないデマを防ぐため、公的機関や複数ソースで裏付けを取るファクトチェックが重視されています。",
      example: "「災害時にSNSで流れてきた不確かな情報をそのままRTすると、意図せずデマ拡散に加担してしまう。」",
      related: ["sns", "rt", "ajito"],
      indexLetter: "で"
    },
    {
      id: "ajito",
      abbr: "アジト",
      reading: "あじと",
      full: "アジテーティング・ポイント（Agitating Point）",
      jpName: "扇動拠点・秘密の隠れ家",
      category: "japanese",
      type: "blend",
      level: 2,
      parts: [
        { key: "アジ", word: "アジテーティング（Agitating）", mean: "扇動する（露語 agitpunkt 経由）" },
        { key: "ト", word: "ポイント（Point）", mean: "地点・拠点" }
      ],
      summary: "もともとは政治運動の秘密連絡拠点を意味し、現在では「秘密基地・隠れ家」を指す略語。",
      detail: "ソ連のロシア語略語「アギトプンクト（Agitpunkt：扇動宣伝拠点）」が英語風の「アジテーティング・ポイント」として日本に紹介され、1920〜30年代に「アジト」と略されました。フィクションのヒーローや怪盗の「秘密のアジト」として親しまれています。",
      trivia: "演説で聴衆の感情を激しく煽ることを「アジる（アジテーションする）」と言いますが、同じ語源（agitate）です。",
      example: "「子どもの頃、空き地の裏の茂みに段ボールを持ち込んで友達と秘密のアジトを作った。」",
      related: ["dema", "purehabu"],
      indexLetter: "あ"
    },
    {
      id: "purehabu",
      abbr: "プレハブ",
      reading: "ぷれはぶ",
      full: "プレファブリケーション（Prefabrication）",
      jpName: "事前製作（工場生産部材の組立建築）",
      category: "japanese",
      type: "clipping",
      level: 2,
      parts: [
        { key: "プレ", word: "プレ（Pre-）", mean: "あらかじめ・事前に" },
        { key: "ハブ", word: "ファブリケーション（Fabrication）", mean: "製作・組み立て" }
      ],
      summary: "壁や柱などの建築部材をあらかじめ工場で規格生産し、現場で短期間に組み立てる建築工法と建物。",
      detail: "工事現場の仮設事務所や災害時の応急仮設住宅のイメージが強いですが、実は大手ハウスメーカーの高性能な工業化住宅の多くも、高品質なプレハブ工法で作られています。",
      trivia: "工場で精密に部材を作るため、天候に左右されにくく品質が均一で工期も大幅に短縮できるという優れた合理性があります。",
      example: "「被災地では、短期間で断熱性の高い住まいを届けるためプレハブ工法の仮設住宅が迅速に建設された。」",
      related: ["zenekon", "infura", "diy"],
      indexLetter: "ふ"
    },
    {
      id: "zenekon",
      abbr: "ゼネコン",
      reading: "ぜねこん",
      full: "ゼネラル・コントラクター（General Contractor）",
      jpName: "総合建設会社",
      category: "japanese",
      type: "blend",
      level: 2,
      parts: [
        { key: "ゼネ", word: "ゼネラル（General）", mean: "総合的な・全般の" },
        { key: "コン", word: "コントラクター（Contractor）", mean: "請負業者（契約者）" }
      ],
      summary: "超高層ビル・ダム・トンネル・橋梁などの大型工事を設計・施工・研究まで一括で請け負う総合建設会社。",
      detail: "土木・建築の複雑な工程全体を統括し、専門工事業者（サブコン：サブコントラクター）を束ねてプロジェクトを完遂します。日本では鹿島建設・大林組・大成建設・清水建設・竹中工務店の5社が「スーパーゼネコン」と呼ばれます。",
      trivia: "電気設備や空調設備など専門分野を請け負う会社を「サブコン（Subcontractor）」と呼ぶのも同じ造語法です。",
      example: "「駅前の大規模再開発プロジェクトは、大手ゼネコンと設計事務所の共同企業体が手掛けている。」",
      related: ["infura", "purehabu", "b2b"],
      indexLetter: "せ"
    },
    {
      id: "sabusuku",
      abbr: "サブスク",
      reading: "さぶすく",
      full: "サブスクリプション（Subscription）",
      jpName: "定期購読・定額制継続利用サービス",
      category: "japanese",
      type: "clipping",
      level: 1,
      parts: [
        { key: "サブスク", word: "サブスクリプション（Subscription）", mean: "下に署名する（予約購読・継続契約）" }
      ],
      summary: "製品を買い切るのではなく、月額や年額の定額料金で利用権を継続的に得るビジネスモデル。",
      detail: "動画・音楽配信（Netflix、Spotifyなど）からソフトウェア（SaaS）、家具・車・コーヒーの定期便まで暮らしのあらゆる分野へ浸透しました。2019年の新語・流行語大賞にもノミネートされました。",
      trivia: "語源はラテン語の sub（下に）＋ scribere（書く）。昔、雑誌の定期購読や出版支援を申し込む際に名簿の下へ署名したことが由来です。",
      example: "「使っていないサブスクを年1回見直すだけで、年間数万円の固定費を節約できた。」",
      related: ["saas", "b2c", "cospa"],
      indexLetter: "さ"
    },
    {
      id: "depato",
      abbr: "デパート",
      reading: "でぱーと",
      full: "デパートメントストア（Department Store）",
      jpName: "百貨店（部門別大型小売店）",
      category: "japanese",
      type: "clipping",
      level: 1,
      parts: [
        { key: "デパート", word: "デパートメント（Department）", mean: "部門・売り場（+ Store＝店舗）" }
      ],
      summary: "衣料品・化粧品・宝飾・食品など多種多様な商品を売り場（部門）ごとに揃えた百貨店。",
      detail: "19世紀のパリやロンドンで誕生し、日本では1904年の三越呉服店の「デパートメントストア宣言」が近代百貨店の幕開けとなりました。略語でありながら100年以上愛され続けています。",
      trivia: "英語で「depart」は「出発する」という意味になってしまうため、海外で百貨店のつもりで「デパート」と言っても通じません。必ず「Department store」と言いましょう。",
      example: "「デパートの地下食品売り場（デパ地下）には、全国の名店スイーツがずらりと並んでいる。」",
      related: ["konbini", "famiresu"],
      indexLetter: "で"
    },
    {
      id: "borupen",
      abbr: "ボールペン",
      reading: "ぼーるぺん",
      full: "ボールポイントペン（Ballpoint Pen）",
      jpName: "球先ペン（先端の金属球が回転する筆記具）",
      category: "japanese",
      type: "clipping",
      level: 1,
      parts: [
        { key: "ボール", word: "ボールポイント（Ballpoint）", mean: "球状のペン先（pointを省略）" },
        { key: "ペン", word: "ペン（Pen）", mean: "筆記具" }
      ],
      summary: "ペン先の極小ボールが回転することでインクを紙へ転写する、最も身近な筆記具の日本式略称。",
      detail: "1938年にハンガリーのジャーナリスト、ビーロー・ラースローが新聞印刷用の速乾インクに着想を得て実用化しました。日本では「point」を省略して「ボールペン」と呼びますが、英語では「Ballpoint pen」と言います。",
      trivia: "英国やオーストラリアでは発明者の名にちなんで、ボールペンのことを今でも「バイロ（Biro）」と呼びます。",
      example: "「なめらかな低粘度インクのボールペンは、長文のメモを取っても手が疲れにくい。」",
      related: ["shapen", "kyokasho"],
      indexLetter: "ほ"
    },
    {
      id: "shapen",
      abbr: "シャーペン",
      reading: "しゃーぺん",
      full: "シャープペンシル（Eversharp Pencil / Mechanical Pencil）",
      jpName: "繰り出し式鉛筆（商標由来の和製略語）",
      category: "japanese",
      type: "blend",
      level: 1,
      parts: [
        { key: "シャー", word: "シャープ（Sharp）", mean: "鋭い（早川徳次の『早川式繰出鉛筆』海外名 Ever-Ready Sharp Pencil 由来）" },
        { key: "ペン", word: "ペンシル（Pencil）", mean: "鉛筆" }
      ],
      summary: "細い黒鉛の芯をノックで繰り出して使う筆記具「シャープペンシル」の略。",
      detail: "1915年に日本の発明家・早川徳次氏が金属製の繰り出し式鉛筆を改良し、「エバー・レディ・シャープペンシル」として売り出したのが大ヒットしました。この商品名がのちの電機メーカー「シャープ（SHARP）」の社名の由来でもあります！",
      trivia: "英語圏では「Mechanical pencil（メカニカルペンシル）」と呼び、「Sharp pencil」と言うと単に「よく削った鉛筆」という意味になってしまいます。",
      example: "「芯が折れにくく自動で回転してトガり続ける日本製シャーペンは、海外からの観光客にも大人気だ。」",
      related: ["borupen", "kyokasho"],
      indexLetter: "し"
    },
    {
      id: "purikura",
      abbr: "プリクラ",
      reading: "ぷりくら",
      full: "プリント倶楽部（Print Club）",
      jpName: "写真シール自動販売機（登録商標由来の略語）",
      category: "japanese",
      type: "blend",
      level: 1,
      parts: [
        { key: "プリ", word: "プリント（Print）", mean: "印刷・写真プリント" },
        { key: "クラ", word: "倶楽部（Club）", mean: "クラブ" }
      ],
      summary: "撮影した写真を落書き・加工してシール印刷できる自販機「プリント倶楽部」の略称。",
      detail: "1995年にアトラスとセガが共同開発した初代機「プリント倶楽部」が女子高生を中心に社会現象を巻き起こしました。「プリクラ」は正式な登録商標ですが、現在では同種の写真シール機全般を指す言葉として定着しています。",
      trivia: "開発の発案者は当時アトラス社員だった佐々木美穂氏で、「友だちの顔写真シールを手帳に貼れたら楽しい」というアイデアから日本独自のカワイイ写真文化が花開きました。",
      example: "「懐かしい学生時代のプリクラ帳を押し入れから見つけて、同窓会で大盛り上がりした。」",
      related: ["pokemon", "sns", "entame"],
      indexLetter: "ふ"
    },
    {
      id: "pokemon",
      abbr: "ポケモン",
      reading: "ぽけもん",
      full: "ポケットモンスター（Pocket Monsters）",
      jpName: "ポケットに入る不思議な生き物（ゲーム・メディア作品）",
      category: "japanese",
      type: "blend",
      level: 1,
      parts: [
        { key: "ポケ", word: "ポケット（Pocket）", mean: "ポケット（携帯ゲーム機で持ち運べる）" },
        { key: "モン", word: "モンスター（Monsters）", mean: "不思議な生き物たち" }
      ],
      summary: "1996年にゲームボーイ用ソフトとして誕生し、世界最大のメディアフランチャイズとなった略称。",
      detail: "『ポケットモンスター 赤・緑』の発売直後から子どもたちの間で「ポケモン」と略され、海外展開では「Pokémon」（英語読みでポークモンと読まれないよう é にアクセント記号を付与）として世界共通の固有名詞になりました。",
      trivia: "携帯ゲーム機（ゲームボーイ）でポケットに入れて持ち歩き、通信ケーブルで友達と交換できるというコンセプトがそのまま正式名称に込められています。",
      example: "「ポケモンという日本発の4拍略語は、今や世界中の子どもから大人まで誰もが知る言葉になった。」",
      related: ["rpg", "purikura", "entame"],
      indexLetter: "ほ"
    },
    {
      id: "cospa",
      abbr: "コスパ",
      reading: "こすぱ",
      full: "コストパフォーマンス（Cost Performance）",
      jpName: "費用対効果",
      category: "japanese",
      type: "blend",
      level: 1,
      parts: [
        { key: "コス", word: "コスト（Cost）", mean: "費用・価格" },
        { key: "パ", word: "パフォーマンス（Performance）", mean: "性能・満足度・成果" }
      ],
      summary: "支払った金額に対してどれだけ高い品質・満足感・成果を得られるかを表す日常語。",
      detail: "もともとはPCやオーディオ機器の「価格あたりの性能比」を評価する専門用語でしたが、2000年代後半から飲食店・日用品・旅行など暮らし全般の「お得さ・納得感」を語る必須ワードになりました。",
      trivia: "英語では「Value for money」や「Bang for the buck」と言うのが自然で、近年は時間版の「タイパ」やスペース版の「スペパ」など派生略語も続々生まれています。",
      example: "「このワイヤレスイヤホンは1万円以下なのにノイズキャンセリング性能が抜群で、コスパ最高だ。」",
      related: ["taipa", "roi", "qol", "sabusuku"],
      indexLetter: "こ"
    },
    {
      id: "taipa",
      abbr: "タイパ",
      reading: "たいぱ",
      full: "タイムパフォーマンス（Time Performance）",
      jpName: "時間対効果",
      category: "japanese",
      type: "blend",
      level: 1,
      parts: [
        { key: "タイ", word: "タイム（Time）", mean: "時間" },
        { key: "パ", word: "パフォーマンス（Performance）", mean: "満足度・成果" }
      ],
      summary: "費やした時間に対して、どれだけ効率よく満足感や成果を得られるかという現代的な価値観。",
      detail: "動画配信サービスやSNSでコンテンツが無限に溢れる時代を背景に、倍速視聴・要約記事・時短家電などを重視する傾向を表す言葉として2022年に「今年の新語」大賞に選ばれました。",
      trivia: "コスパから派生した純日本製の和製英語略語ですが、情報の洪水に直面する世界中のZ世代の感覚とも共通しています。",
      example: "「通勤中にオーディオブックを聴くようにしたら、勉強のタイパがぐっと上がった。」",
      related: ["cospa", "qol", "tldr"],
      indexLetter: "た"
    },
    {
      id: "kitte",
      abbr: "切手",
      reading: "きって",
      full: "切符手形（きっぷてがた）",
      jpName: "郵便料金前納の証票（もとは割符・金券）",
      category: "japanese",
      type: "blend",
      level: 3,
      featured: true,
      parts: [
        { key: "切", word: "切符（きっぷ）", mean: "切り離して渡す証票" },
        { key: "手", word: "手形（てがた）", mean: "代金支払いの証明証書" }
      ],
      summary: "実は「切符手形」の略！江戸時代の商品券に由来し、明治の郵便制度で定着した日本語略語。",
      detail: "江戸時代、商家が代金と引き換えに発行し、必要に応じて切り取って使える証書を「切符手形」と呼び、縮めて「切手」と言いました。1871年に近代郵便制度を創設した前島密が、英語の「Stamp」の訳語として「郵便切手」と命名したことで現在の意味が定着しました。",
      trivia: "切手という言葉は「手で切るから」ではなく、手形を略した名残なのです。他にも商品券を「〇〇切手」と呼ぶ古い表現（ビール切手など）に元の意味が残っています。",
      example: "「普段何気なく貼っている郵便『切手』が、実は江戸時代の『切符手形』の略語だと知って驚いた。」",
      related: ["warikan", "kyokasho", "shokupan"],
      indexLetter: "き"
    },
    {
      id: "warikan",
      abbr: "割り勘",
      reading: "わりかん",
      full: "割り前勘定（わりまえかんじょう）",
      jpName: "飲食代などを人数で均等に分け合って支払うこと",
      category: "japanese",
      type: "blend",
      level: 2,
      parts: [
        { key: "割り", word: "割り前（わりまえ）", mean: "各自に割り当てられた負担分" },
        { key: "勘", word: "勘定（かんじょう）", mean: "代金の精算・会計" }
      ],
      summary: "食事や飲み会の代金を参加者同士で分け合って払う「割り前勘定」の略語。",
      detail: "江戸時代後期の滑稽本にも「割り前」の表現が見られ、明治期以降に「割り前勘定」を縮めた「割り勘」が広く定着しました。英語では「Split the bill」や「Go Dutch」と表現されます。",
      trivia: "同様に日常の漢字熟語が実は略語だった例として、「教科書（教科用図書）」「切手（切符手形）」「定期（定期乗車券）」「名刺（氏名刺書）」などがあります。",
      example: "「スマホの送金アプリを使えば、1円単位の割り勘も現金いらずで一瞬で精算できる。」",
      related: ["kitte", "kyokasho", "shokupan"],
      indexLetter: "わ"
    },
    {
      id: "kyokasho",
      abbr: "教科書",
      reading: "きょうかしょ",
      full: "教科用図書（きょうかようとしょ）",
      jpName: "学校教育で各教科の主たる教材として使う図書",
      category: "japanese",
      type: "blend",
      level: 2,
      parts: [
        { key: "教科", word: "教科用（きょうかよう）", mean: "学校の各教科で用いるための" },
        { key: "書", word: "図書（としょ）", mean: "書物・本" }
      ],
      summary: "学校の授業で必ず使う本の正式な法令用語「教科用図書」の略称。",
      detail: "日本の学校教育法や教科書の発行に関する臨時措置法では、現在でも正式名称は「教科用図書」と定められています。文部科学大臣の検定を経た図書（検定教科書）が全国の小中高校で使用されます。",
      trivia: "転じて「料理の教科書」「投資の教科書」のように、ある分野の基本が体系的に学べる手引書全般の比喩としてもよく使われます。",
      example: "「法律上の正式名称は『教科用図書』であり、普段呼んでいる『教科書』は実は略語である。」",
      related: ["kitte", "warikan", "isbn", "shokupan"],
      indexLetter: "き"
    },
    {
      id: "shokupan",
      abbr: "食パン",
      reading: "しょくぱん",
      full: "主食用パン（または本食用パン・消しパンとの対比説あり）",
      jpName: "主食用の山型・角型パン",
      category: "japanese",
      type: "myth",
      level: 2,
      featured: true,
      isMyth: true,
      mythNote: "「パンは全部食べるものなのになぜ『食』パン？」と不思議に思われますが、①菓子パンに対する「主食用パン／本食用パン」の略とする説と、②明治期の美術学校で木炭画の消しゴム代わりに使った「消しパン（消し用パン）」に対して食用を区別した説の2つが有力です。",
      parts: [
        { key: "食", word: "主食用 / 本食用（諸説あり）", mean: "おやつ用やデッサン消し用と区別した「主食の」" },
        { key: "パン", word: "パン（葡: Pão）", mean: "パン" }
      ],
      summary: "トーストやサンドイッチに使う定番の大型パン。なぜ「食」が付くのかに面白い語源の謎がある略語。",
      detail: "明治時代、あんぱんやジャムパンなどの日本独自の「菓子パン」が広がった際、それらと区別して食事の主食として食べる白いパンを「主食用パン（本食用パン）」と呼び、略して「食パン」になったという説が広く知られています。",
      trivia: "現在も美術の木炭デッサンでは、焼きたてではない柔らかい白い食パンの中身を練って「消しパン」として使う技法が実際に受け継がれています。",
      example: "「厚切りの食パンにバターを塗ってトーストするのが、休日の朝の一番の贅沢だ。」",
      related: ["kitte", "warikan", "kyokasho"],
      indexLetter: "し"
    }
  ];

  // Combine core + extended into a single unified dataset
  const core = Array.isArray(global.ABBR_CORE_TERMS) ? global.ABBR_CORE_TERMS : [];
  global.ABBR_TERMS = core.concat(EXTENDED_TERMS);
})(window);
