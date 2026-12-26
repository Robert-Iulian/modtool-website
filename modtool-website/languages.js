(() => {
  "use strict";

  /*
   * The languages of the application, in the same order: code, name, flag.
   * Flags are drawn 30 wide and 20 tall.
   */
  const stripes = (upright, ...colors) => colors.map((color, index) => {
    const size = (upright ? 30 : 20) / colors.length;
    return upright
      ? `<path fill="${color}" d="M${index * size} 0h${size}v20h-${size}z"/>`
      : `<path fill="${color}" d="M0 ${index * size}h30v${size}H0z"/>`;
  }).join("");
  const star = (x, y, size, turn = 0) => {
    const points = Array.from({ length: 10 }, (_, index) => {
      const angle = (index / 5) * Math.PI - Math.PI / 2 + turn;
      const reach = index % 2 ? size * 0.4 : size;
      return `${(x + Math.cos(angle) * reach).toFixed(2)},${(y + Math.sin(angle) * reach).toFixed(2)}`;
    });
    return `<polygon points="${points.join(" ")}"`;
  };
  const languages = [
    ["en", "English", '<path fill="#012169" d="M0 0h30v20H0z"/><path stroke="#fff" stroke-width="4" d="m0 0 30 20m0-20L0 20"/><path stroke="#c8102e" stroke-width="1.6" d="m0 0 30 20m0-20L0 20"/><path stroke="#fff" stroke-width="6.4" d="M15 0v20M0 10h30"/><path stroke="#c8102e" stroke-width="3.8" d="M15 0v20M0 10h30"/>'],
    ["ro", "Română", stripes(true, "#002b7f", "#fcd116", "#ce1126")],
    ["de", "Deutsch", stripes(false, "#111", "#d00", "#ffce00")],
    ["fr", "Français", stripes(true, "#0055a4", "#fff", "#ef4135")],
    ["es", "Español", '<path fill="#aa151b" d="M0 0h30v20H0z"/><path fill="#f1bf00" d="M0 5h30v10H0z"/>'],
    ["it", "Italiano", stripes(true, "#009246", "#fff", "#ce2b37")],
    ["pt", "Português", '<path fill="#da291c" d="M0 0h30v20H0z"/><path fill="#046a38" d="M0 0h12v20H0z"/><circle cx="12" cy="10" r="4.6" fill="#ffe900"/><path fill="#da291c" stroke="#fff" stroke-width=".9" d="M9.8 7.4h4.4v3a2.2 2.2 0 0 1-4.4 0z"/>'],
    ["pl", "Polski", stripes(false, "#fff", "#dc143c")],
    ["uk", "Українська", stripes(false, "#0057b7", "#ffd700")],
    ["ru", "Русский", stripes(false, "#fff", "#0039a6", "#d52b1e")],
    ["tr", "Türkçe", `<path fill="#e30a17" d="M0 0h30v20H0z"/><circle cx="11" cy="10" r="5" fill="#fff"/><circle cx="12.3" cy="10" r="4" fill="#e30a17"/>${star(17.4, 10, 2.6, -Math.PI / 2)} fill="#fff"/>`],
    ["hu", "Magyar", stripes(false, "#ce2939", "#fff", "#477050")],
    ["ja", "日本語", '<path fill="#fff" d="M0 0h30v20H0z"/><circle cx="15" cy="10" r="5.8" fill="#bc002d"/>'],
    ["zh", "简体中文", `<path fill="#ee1c25" d="M0 0h30v20H0z"/>${[[6, 6, 3.4], [11.4, 2.6, 1.2], [13.4, 4.8, 1.2], [13.4, 7.8, 1.2], [11.4, 10, 1.2]].map((spot) => `${star(...spot)} fill="#ff0"/>`).join("")}`]
  ];
  const codes = languages.map(([code]) => code);

  /*
   * The pages are written in English and the English text is the key, as in the application.
   * Each line lists the other languages in the order above, without English.
   * A key that ends in "|button" is used only inside buttons.
   */
  const texts = {
    "Tools": ["Instrumente", "Werkzeuge", "Outils", "Herramientas", "Strumenti", "Ferramentas", "Narzędzia", "Інструменти", "Инструменты", "Araçlar", "Eszközök", "ツール", "工具"],
    "Download": ["Descărcare", "Download", "Téléchargement", "Descarga", "Download", "Transferência", "Pobieranie", "Завантаження", "Скачать", "İndirme", "Letöltés", "ダウンロード", "下载"],
    "Download|button": ["Descarcă", "Herunterladen", "Télécharger", "Descargar", "Scarica", "Transferir", "Pobierz", "Завантажити", "Скачать", "İndir", "Letöltés", "ダウンロード", "下载"],
    "Licenses": ["Licențe", "Lizenzen", "Licences", "Licencias", "Licenze", "Licenças", "Licencje", "Ліцензії", "Лицензии", "Lisanslar", "Licencek", "ライセンス", "许可证"],
    "Credits": ["Mulțumiri", "Danksagungen", "Crédits", "Créditos", "Riconoscimenti", "Créditos", "Podziękowania", "Подяки", "Благодарности", "Emeği geçenler", "Köszönet", "クレジット", "致谢"],
    "Menu": ["Meniu", "Menü", "Menu", "Menú", "Menu", "Menu", "Menu", "Меню", "Меню", "Menü", "Menü", "メニュー", "菜单"],
    "Language": ["Limbă", "Sprache", "Langue", "Idioma", "Lingua", "Idioma", "Język", "Мова", "Язык", "Dil", "Nyelv", "言語", "语言"],
    "Choose language": ["Alege limba", "Sprache wählen", "Choisir la langue", "Elegir idioma", "Scegli la lingua", "Escolher idioma", "Wybierz język", "Вибрати мову", "Выбрать язык", "Dil seç", "Nyelv kiválasztása", "言語を選択", "选择语言"],

    "Mod Tool — Modding Toolkit": ["Mod Tool — Set de instrumente pentru modding", "Mod Tool — Modding-Toolkit", "Mod Tool — Boîte à outils de modding", "Mod Tool — Kit de herramientas de modding", "Mod Tool — Kit di strumenti per il modding", "Mod Tool — Kit de ferramentas de modding", "Mod Tool — Zestaw narzędzi do modowania", "Mod Tool — Набір інструментів для модингу", "Mod Tool — Набор инструментов для моддинга", "Mod Tool — Mod araç seti", "Mod Tool — Moddoló eszközkészlet", "Mod Tool — MOD制作ツールキット", "Mod Tool — 模组制作工具包"],
    "Mod Tool is a Windows modding toolkit for CDFILES archives, ARC models and animations, HDR / RAW audio, and LDA text.": [
      "Mod Tool este un set de instrumente de modding pentru Windows: arhive CDFILES, modele și animații ARC, audio HDR / RAW și text LDA.",
      "Mod Tool ist ein Modding-Toolkit für Windows: CDFILES-Archive, ARC-Modelle und -Animationen, HDR-/RAW-Audio und LDA-Text.",
      "Mod Tool est une boîte à outils de modding pour Windows : archives CDFILES, modèles et animations ARC, audio HDR / RAW et texte LDA.",
      "Mod Tool es un kit de modding para Windows: archivos CDFILES, modelos y animaciones ARC, audio HDR / RAW y texto LDA.",
      "Mod Tool è un kit di modding per Windows: archivi CDFILES, modelli e animazioni ARC, audio HDR / RAW e testo LDA.",
      "O Mod Tool é um kit de modding para Windows: arquivos CDFILES, modelos e animações ARC, áudio HDR / RAW e texto LDA.",
      "Mod Tool to zestaw narzędzi do modowania dla Windows: archiwa CDFILES, modele i animacje ARC, dźwięk HDR / RAW i tekst LDA.",
      "Mod Tool — набір інструментів для модингу у Windows: архіви CDFILES, моделі й анімації ARC, аудіо HDR / RAW і текст LDA.",
      "Mod Tool — набор инструментов для моддинга в Windows: архивы CDFILES, модели и анимации ARC, аудио HDR / RAW и текст LDA.",
      "Mod Tool, Windows için bir mod araç setidir: CDFILES arşivleri, ARC modelleri ve animasyonları, HDR / RAW ses ve LDA metin.",
      "A Mod Tool egy moddoló eszközkészlet Windowsra: CDFILES archívumok, ARC modellek és animációk, HDR / RAW hang és LDA szöveg.",
      "Mod ToolはWindows用のMOD制作ツールキットです。CDFILESアーカイブ、ARCモデルとアニメーション、HDR / RAWオーディオ、LDAテキストに対応しています。",
      "Mod Tool 是一款 Windows 模组制作工具包，支持 CDFILES 归档、ARC 模型和动画、HDR / RAW 音频以及 LDA 文本。"
    ],
    "A Modding Toolkit": ["Set de instrumente pentru modding", "Ein Modding-Toolkit", "Une boîte à outils de modding", "Un kit de herramientas de modding", "Un kit di strumenti per il modding", "Um kit de ferramentas de modding", "Zestaw narzędzi do modowania", "Набір інструментів для модингу", "Набор инструментов для моддинга", "Mod Araç Seti", "Moddoló eszközkészlet", "MOD制作ツールキット", "模组制作工具包"],
    "for Street Racing Syndicate": ["pentru Street Racing Syndicate", "für Street Racing Syndicate", "pour Street Racing Syndicate", "para Street Racing Syndicate", "per Street Racing Syndicate", "para Street Racing Syndicate", "do gry Street Racing Syndicate", "для Street Racing Syndicate", "для Street Racing Syndicate", "Street Racing Syndicate için", "a Street Racing Syndicate játékhoz", "Street Racing Syndicate 対応", "适用于 Street Racing Syndicate"],
    "Extract archives and convert models, animations, audio and text.": [
      "Extrage arhive și convertește modele, animații, audio și text.",
      "Archive extrahieren und Modelle, Animationen, Audio und Text umwandeln.",
      "Extrayez les archives et convertissez modèles, animations, audio et texte.",
      "Extrae archivos y convierte modelos, animaciones, audio y texto.",
      "Estrai gli archivi e converti modelli, animazioni, audio e testo.",
      "Extraia arquivos e converta modelos, animações, áudio e texto.",
      "Wyodrębniaj archiwa i konwertuj modele, animacje, dźwięk i tekst.",
      "Витягуйте архіви та перетворюйте моделі, анімації, аудіо й текст.",
      "Извлекайте архивы и преобразуйте модели, анимации, аудио и текст.",
      "Arşivleri çıkarın; modelleri, animasyonları, sesleri ve metinleri dönüştürün.",
      "Nyerj ki archívumokat, és alakíts át modelleket, animációkat, hangokat és szövegeket.",
      "アーカイブを抽出し、モデル、アニメーション、オーディオ、テキストを変換します。",
      "提取归档，并转换模型、动画、音频和文本。"
    ],

    "Mod Tool tools and supported formats": ["Instrumentele Mod Tool și formatele acceptate", "Werkzeuge und unterstützte Formate von Mod Tool", "Outils et formats pris en charge par Mod Tool", "Herramientas y formatos compatibles de Mod Tool", "Strumenti e formati supportati da Mod Tool", "Ferramentas e formatos suportados pelo Mod Tool", "Narzędzia i obsługiwane formaty Mod Tool", "Інструменти та підтримувані формати Mod Tool", "Инструменты и поддерживаемые форматы Mod Tool", "Mod Tool araçları ve desteklenen biçimler", "A Mod Tool eszközei és támogatott formátumai", "Mod Toolのツールと対応形式", "Mod Tool 的工具和支持的格式"],
    "Tool": ["Instrument", "Werkzeug", "Outil", "Herramienta", "Strumento", "Ferramenta", "Narzędzie", "Інструмент", "Инструмент", "Araç", "Eszköz", "ツール", "工具"],
    "Input direction": ["Direcția intrării", "Eingaberichtung", "Sens de l’entrée", "Dirección de entrada", "Direzione di ingresso", "Direção de entrada", "Kierunek wejścia", "Напрямок введення", "Направление ввода", "Girdi yönü", "Bemenet iránya", "入力方向", "输入方向"],
    "Input": ["Intrare", "Eingabe", "Entrée", "Entrada", "Ingresso", "Entrada", "Wejście", "Вхід", "Вход", "Girdi", "Bemenet", "入力", "输入"],
    "Conversion": ["Conversie", "Umwandlung", "Conversion", "Conversión", "Conversione", "Conversão", "Konwersja", "Перетворення", "Преобразование", "Dönüştürme", "Átalakítás", "変換", "转换"],
    "Output": ["Ieșire", "Ausgabe", "Sortie", "Salida", "Uscita", "Saída", "Wyjście", "Вихід", "Выход", "Çıktı", "Kimenet", "出力", "输出"],
    "Extract CDFILES": ["Extrage CDFILES", "CDFILES extrahieren", "Extraire CDFILES", "Extraer CDFILES", "Estrai CDFILES", "Extrair CDFILES", "Wyodrębnij CDFILES", "Витягти CDFILES", "Извлечь CDFILES", "CDFILES çıkart", "CDFILES kinyerése", "CDFILESを抽出", "提取 CDFILES"],
    "ARC models": ["Modele ARC", "ARC-Modelle", "Modèles ARC", "Modelos ARC", "Modelli ARC", "Modelos ARC", "Modele ARC", "Моделі ARC", "Модели ARC", "ARC modelleri", "ARC modellek", "ARCモデル", "ARC 模型"],
    "ARC animations": ["Animații ARC", "ARC-Animationen", "Animations ARC", "Animaciones ARC", "Animazioni ARC", "Animações ARC", "Animacje ARC", "Анімації ARC", "Анимации ARC", "ARC animasyonları", "ARC animációk", "ARCアニメーション", "ARC 动画"],
    "HDR / RAW audio": ["Audio HDR / RAW", "HDR-/RAW-Audio", "Audio HDR / RAW", "Audio HDR / RAW", "Audio HDR / RAW", "Áudio HDR / RAW", "Dźwięk HDR / RAW", "Аудіо HDR / RAW", "Аудио HDR / RAW", "HDR / RAW ses", "HDR / RAW hang", "HDR / RAWオーディオ", "HDR / RAW 音频"],
    "LDA text": ["Text LDA", "LDA-Text", "Texte LDA", "Texto LDA", "Testo LDA", "Texto LDA", "Tekst LDA", "Текст LDA", "Текст LDA", "LDA metin", "LDA szöveg", "LDAテキスト", "LDA 文本"],
    "ARC + model": ["ARC + model", "ARC + Modell", "ARC + modèle", "ARC + modelo", "ARC + modello", "ARC + modelo", "ARC + model", "ARC + модель", "ARC + модель", "ARC + model", "ARC + modell", "ARC + モデル", "ARC + 模型"],
    "Files": ["Fișiere", "Dateien", "Fichiers", "Archivos", "File", "Ficheiros", "Pliki", "Файли", "Файлы", "Dosyalar", "Fájlok", "ファイル", "文件"],
    "Animations": ["Animații", "Animationen", "Animations", "Animaciones", "Animazioni", "Animações", "Animacje", "Анімації", "Анимации", "Animasyonlar", "Animációk", "アニメーション", "动画"],

    "Three simple steps": ["Trei pași simpli", "Drei einfache Schritte", "Trois étapes simples", "Tres pasos sencillos", "Tre semplici passaggi", "Três passos simples", "Trzy proste kroki", "Три прості кроки", "Три простых шага", "Üç basit adım", "Három egyszerű lépés", "かんたん3ステップ", "简单三步"],
    "Extract": ["Extrage", "Extrahieren", "Extraire", "Extraer", "Estrai", "Extrair", "Wyodrębnij", "Витягти", "Извлечь", "Çıkart", "Kinyerés", "抽出", "提取"],
    "Convert": ["Convertește", "Umwandeln", "Convertir", "Convertir", "Converti", "Converter", "Przekonwertuj", "Перетворити", "Преобразовать", "Dönüştür", "Átalakítás", "変換", "转换"],
    "Back in game": ["Înapoi în joc", "Zurück ins Spiel", "Retour en jeu", "De vuelta al juego", "Di nuovo in gioco", "De volta ao jogo", "Z powrotem w grze", "Назад у гру", "Обратно в игру", "Oyuna dönüş", "Vissza a játékba", "ゲームに戻す", "回到游戏"],
    "Unpack CDFILES archives to access the original assets.": [
      "Despachetează arhivele CDFILES ca să ajungi la fișierele originale.",
      "CDFILES-Archive entpacken, um an die Originaldateien zu gelangen.",
      "Décompressez les archives CDFILES pour accéder aux fichiers d’origine.",
      "Desempaqueta los archivos CDFILES para acceder a los recursos originales.",
      "Decomprimi gli archivi CDFILES per accedere ai file originali.",
      "Descompacte os arquivos CDFILES para aceder aos ficheiros originais.",
      "Rozpakuj archiwa CDFILES, aby uzyskać dostęp do oryginalnych plików.",
      "Розпакуйте архіви CDFILES, щоб отримати доступ до оригінальних файлів.",
      "Распакуйте архивы CDFILES, чтобы получить доступ к исходным файлам.",
      "Özgün dosyalara ulaşmak için CDFILES arşivlerinin paketini açın.",
      "Bontsd ki a CDFILES archívumokat, hogy hozzáférj az eredeti fájlokhoz.",
      "CDFILESアーカイブを展開して、元のファイルを取り出します。",
      "解包 CDFILES 归档，获取原始资源。"
    ],
    "Convert your assets into formats you can work with.": [
      "Convertește fișierele în formate cu care poți lucra.",
      "Dateien in Formate umwandeln, mit denen sich arbeiten lässt.",
      "Convertissez vos fichiers en formats modifiables.",
      "Convierte los recursos a formatos con los que puedas trabajar.",
      "Converti i file in formati con cui puoi lavorare.",
      "Converta os ficheiros em formatos com que possa trabalhar.",
      "Przekonwertuj pliki na formaty, z którymi możesz pracować.",
      "Перетворіть файли на формати, з якими можна працювати.",
      "Преобразуйте файлы в форматы, с которыми можно работать.",
      "Dosyaları üzerinde çalışabileceğiniz biçimlere dönüştürün.",
      "Alakítsd a fájlokat olyan formátumokra, amelyekkel dolgozni tudsz.",
      "ファイルを編集しやすい形式に変換します。",
      "将资源转换为便于编辑的格式。"
    ],
    "Edit the assets, then return them with your game's modding tools.": [
      "Editează fișierele, apoi pune-le la loc cu instrumentele de modding ale jocului.",
      "Dateien bearbeiten und mit den Modding-Werkzeugen des Spiels zurückbringen.",
      "Modifiez les fichiers, puis remettez-les en place avec les outils de modding du jeu.",
      "Edita los recursos y devuélvelos con las herramientas de modding del juego.",
      "Modifica i file, poi rimettili a posto con gli strumenti di modding del gioco.",
      "Edite os ficheiros e devolva-os com as ferramentas de modding do jogo.",
      "Edytuj pliki, a potem przywróć je za pomocą narzędzi do modowania gry.",
      "Відредагуйте файли, а потім поверніть їх за допомогою інструментів для модингу гри.",
      "Отредактируйте файлы, а затем верните их с помощью инструментов для моддинга игры.",
      "Dosyaları düzenleyin, ardından oyunun mod araçlarıyla geri yükleyin.",
      "Szerkeszd a fájlokat, majd tedd vissza őket a játék moddoló eszközeivel.",
      "ファイルを編集し、ゲームのMODツールで元に戻します。",
      "编辑资源，然后使用游戏的模组工具放回游戏。"
    ],

    "Latest release on GitHub.": ["Cea mai nouă versiune, pe GitHub.", "Neueste Version auf GitHub.", "Dernière version sur GitHub.", "Última versión en GitHub.", "Ultima versione su GitHub.", "Versão mais recente no GitHub.", "Najnowsza wersja na GitHubie.", "Остання версія на GitHub.", "Последняя версия на GitHub.", "GitHub’daki en son sürüm.", "A legújabb kiadás a GitHubon.", "GitHubの最新リリース。", "GitHub 上的最新版本。"],
    "Download for Windows": ["Descarcă pentru Windows", "Für Windows herunterladen", "Télécharger pour Windows", "Descargar para Windows", "Scarica per Windows", "Transferir para Windows", "Pobierz dla Windows", "Завантажити для Windows", "Скачать для Windows", "Windows için indir", "Letöltés Windowsra", "Windows版をダウンロード", "下载 Windows 版"],
    "Download for Windows on GitHub": ["Descarcă pentru Windows de pe GitHub", "Für Windows von GitHub herunterladen", "Télécharger pour Windows depuis GitHub", "Descargar para Windows desde GitHub", "Scarica per Windows da GitHub", "Transferir para Windows a partir do GitHub", "Pobierz dla Windows z GitHuba", "Завантажити для Windows з GitHub", "Скачать для Windows с GitHub", "Windows için GitHub’dan indir", "Letöltés Windowsra a GitHubról", "GitHubからWindows版をダウンロード", "从 GitHub 下载 Windows 版"],
    "Free to use.": ["Utilizare gratuită.", "Kostenlos nutzbar.", "Utilisation gratuite.", "Uso gratuito.", "Utilizzo gratuito.", "Uso gratuito.", "Bezpłatne użytkowanie.", "Безкоштовне використання.", "Бесплатное использование.", "Ücretsiz kullanım.", "Ingyenesen használható.", "無料で使用できます。", "可免费使用。"],
    "Made by Knijz": ["Creat de Knijz", "Entwickelt von Knijz", "Créé par Knijz", "Creado por Knijz", "Creato da Knijz", "Criado por Knijz", "Autor: Knijz", "Автор: Knijz", "Автор: Knijz", "Geliştiren: Knijz", "Készítette: Knijz", "制作: Knijz", "作者：Knijz"],

    "Skip to content": ["Sari la conținut", "Zum Inhalt springen", "Aller au contenu", "Saltar al contenido", "Vai al contenuto", "Saltar para o conteúdo", "Przejdź do treści", "Перейти до вмісту", "Перейти к содержимому", "İçeriğe geç", "Ugrás a tartalomra", "本文へ移動", "跳至内容"],
    "Mod Tool home": ["Pagina principală Mod Tool", "Mod Tool-Startseite", "Accueil de Mod Tool", "Inicio de Mod Tool", "Pagina iniziale di Mod Tool", "Página inicial do Mod Tool", "Strona główna Mod Tool", "Головна сторінка Mod Tool", "Главная страница Mod Tool", "Mod Tool ana sayfası", "Mod Tool kezdőlap", "Mod Tool ホーム", "Mod Tool 首页"],
    "Mod Tool, back to top": ["Mod Tool, înapoi sus", "Mod Tool, nach oben", "Mod Tool, haut de page", "Mod Tool, volver arriba", "Mod Tool, torna su", "Mod Tool, voltar ao topo", "Mod Tool, do góry", "Mod Tool, вгору", "Mod Tool, наверх", "Mod Tool, başa dön", "Mod Tool, vissza a tetejére", "Mod Tool、先頭へ戻る", "Mod Tool，返回顶部"],
    "Main navigation": ["Navigare principală", "Hauptnavigation", "Navigation principale", "Navegación principal", "Navigazione principale", "Navegação principal", "Nawigacja główna", "Головна навігація", "Основная навигация", "Ana gezinme", "Fő navigáció", "メインナビゲーション", "主导航"],

    "Credits — Mod Tool": ["Mulțumiri — Mod Tool", "Danksagungen — Mod Tool", "Crédits — Mod Tool", "Créditos — Mod Tool", "Riconoscimenti — Mod Tool", "Créditos — Mod Tool", "Podziękowania — Mod Tool", "Подяки — Mod Tool", "Благодарности — Mod Tool", "Emeği geçenler — Mod Tool", "Köszönet — Mod Tool", "クレジット — Mod Tool", "致谢 — Mod Tool"],
    "Short credits for the research, libraries and format references used by Mod Tool.": [
      "Cercetările, bibliotecile și documentația de formate folosite de Mod Tool.",
      "Recherchen, Bibliotheken und Formatreferenzen, die Mod Tool verwendet.",
      "Les recherches, bibliothèques et références de formats utilisées par Mod Tool.",
      "Investigaciones, bibliotecas y referencias de formatos usadas por Mod Tool.",
      "Ricerche, librerie e riferimenti sui formati usati da Mod Tool.",
      "Investigação, bibliotecas e referências de formatos usadas pelo Mod Tool.",
      "Badania, biblioteki i dokumentacja formatów używane przez Mod Tool.",
      "Дослідження, бібліотеки та документація форматів, які використовує Mod Tool.",
      "Исследования, библиотеки и документация форматов, которые использует Mod Tool.",
      "Mod Tool’un kullandığı araştırmalar, kitaplıklar ve biçim belgeleri.",
      "A Mod Tool által használt kutatások, könyvtárak és formátumleírások.",
      "Mod Toolが使用している調査資料、ライブラリ、形式の参考資料です。",
      "Mod Tool 所使用的研究资料、库和格式参考。"
    ],
    "Back to Mod Tool": ["Înapoi la Mod Tool", "Zurück zu Mod Tool", "Retour à Mod Tool", "Volver a Mod Tool", "Torna a Mod Tool", "Voltar ao Mod Tool", "Wróć do Mod Tool", "Назад до Mod Tool", "Назад к Mod Tool", "Mod Tool’a dön", "Vissza a Mod Toolhoz", "Mod Toolに戻る", "返回 Mod Tool"],
    "Research:": ["Cercetare:", "Recherche:", "Recherche :", "Investigación:", "Ricerca:", "Investigação:", "Badania:", "Дослідження:", "Исследования:", "Araştırma:", "Kutatás:", "調査:", "研究："],
    "Technology:": ["Tehnologie:", "Technologie:", "Technologie :", "Tecnología:", "Tecnologia:", "Tecnologia:", "Technologia:", "Технології:", "Технологии:", "Teknoloji:", "Technológia:", "技術:", "技术："],
    "Formats:": ["Formate:", "Formate:", "Formats :", "Formatos:", "Formati:", "Formatos:", "Formaty:", "Формати:", "Форматы:", "Biçimler:", "Formátumok:", "形式:", "格式："],
    "(3D navigation).": ["(navigare 3D).", "(3D-Navigation).", "(navigation 3D).", "(navegación 3D).", "(navigazione 3D).", "(navegação 3D).", "(nawigacja 3D).", "(3D-навігація).", "(3D-навигация).", "(3B gezinme).", "(3D-navigáció).", "(3Dナビゲーション)。", "（3D 导航）。"],

    "Theme": ["Temă", "Design", "Thème", "Tema", "Tema", "Tema", "Motyw", "Тема", "Тема", "Tema", "Téma", "テーマ", "主题"],
    "Choose theme": ["Alege tema", "Design wählen", "Choisir le thème", "Elegir tema", "Scegli il tema", "Escolher tema", "Wybierz motyw", "Вибрати тему", "Выбрать тему", "Tema seç", "Téma kiválasztása", "テーマを選択", "选择主题"],
    "Automatic": ["Automat", "Automatisch", "Automatique", "Automático", "Automatico", "Automático", "Automatyczny", "Автоматично", "Автоматически", "Otomatik", "Automatikus", "自動", "自动"],
    "Now:": ["Acum:", "Jetzt:", "Actuel :", "Ahora:", "Ora:", "Agora:", "Teraz:", "Зараз:", "Сейчас:", "Şimdi:", "Most:", "現在:", "当前："],
    "Simple": ["Simplu", "Schlicht", "Simple", "Sencillo", "Semplice", "Simples", "Prosty", "Проста", "Простая", "Sade", "Egyszerű", "シンプル", "简洁"],
    "Christmas": ["Crăciun", "Weihnachten", "Noël", "Navidad", "Natale", "Natal", "Boże Narodzenie", "Різдво", "Рождество", "Noel", "Karácsony", "クリスマス", "圣诞节"],
    "New Year": ["Revelion", "Neujahr", "Nouvel An", "Año Nuevo", "Capodanno", "Ano Novo", "Nowy Rok", "Новий рік", "Новый год", "Yeni Yıl", "Újév", "新年", "新年"],
    "Valentine's Day": ["Ziua Îndrăgostiților", "Valentinstag", "Saint-Valentin", "San Valentín", "San Valentino", "Dia dos Namorados", "Walentynki", "День закоханих", "День влюблённых", "Sevgililer Günü", "Valentin-nap", "バレンタイン", "情人节"],
    "Mărțișor": ["Mărțișor", "Mărțișor", "Mărțișor", "Mărțișor", "Mărțișor", "Mărțișor", "Mărțișor", "Мерцішор", "Мэрцишор", "Mărțișor", "Mărțișor", "マルツィショール", "三月节"],
    "Easter": ["Paște", "Ostern", "Pâques", "Pascua", "Pasqua", "Páscoa", "Wielkanoc", "Великдень", "Пасха", "Paskalya", "Húsvét", "イースター", "复活节"],
    "Halloween": ["Halloween", "Halloween", "Halloween", "Halloween", "Halloween", "Halloween", "Halloween", "Гелловін", "Хэллоуин", "Cadılar Bayramı", "Halloween", "ハロウィン", "万圣节"],

    "Stay frosty!": ["Rămâi cool!", "Bleib cool!", "Reste au frais !", "¡Mantente fresco!", "Resta fresco!", "Fica fresco!", "Trzymaj chłód!", "Тримай холод!", "Не тай!", "Buz gibi kal!", "Maradj hűvös!", "クールにいこう！", "保持冷静！"],
    "Cheers!": ["Noroc!", "Prost!", "Santé !", "¡Salud!", "Cin cin!", "Saúde!", "Na zdrowie!", "Будьмо!", "За нас!", "Şerefe!", "Egészségedre!", "乾杯！", "干杯！"],
    "Be my co-driver!": ["Fii copilotul meu!", "Sei mein Beifahrer!", "Sois mon copilote !", "¡Sé mi copiloto!", "Fammi da copilota!", "Sê o meu copiloto!", "Bądź moim pilotem!", "Будь моїм штурманом!", "Будь моим штурманом!", "Yol arkadaşım ol!", "Légy a navigátorom!", "助手席へどうぞ！", "来当我的领航员！"],
    "Happy spring!": ["Primăvară frumoasă!", "Schönen Frühling!", "Joyeux printemps !", "¡Feliz primavera!", "Buona primavera!", "Feliz primavera!", "Wesołej wiosny!", "Гарної весни!", "С весной!", "Mutlu baharlar!", "Szép tavaszt!", "春が来た！", "春天快乐！"],
    "Egg-cellent!": ["Ou-standing!", "Ei, wie schön!", "C’est l’œuf-orie !", "¡Huevo-nísimo!", "Uovo-lutamente!", "Ovo-cionante!", "Jajecznie!", "Яйце-супер!", "Яйце-класс!", "Yumurta gibi!", "Tojás-jó!", "タマゴ最高！", "蛋妙了！"],
    "Boo!": ["Bau!", "Buh!", "Bouh !", "¡Bu!", "Bu!", "Bu!", "Bu!", "Бу!", "Бу!", "Böö!", "Hú!", "ばあ！", "嘘！"]
  };

  // The number of downloads, by plural form.
  const downloads = {
    en: { one: "# download", other: "# downloads" },
    ro: { one: "# descărcare", few: "# descărcări", other: "# de descărcări" },
    de: { other: "# Downloads", one: "# Download" },
    fr: { one: "# téléchargement", other: "# téléchargements" },
    es: { one: "# descarga", other: "# descargas" },
    it: { other: "# download" },
    pt: { one: "# transferência", other: "# transferências" },
    pl: { one: "# pobranie", few: "# pobrania", other: "# pobrań" },
    uk: { one: "# завантаження", few: "# завантаження", other: "# завантажень" },
    ru: { one: "# скачивание", few: "# скачивания", other: "# скачиваний" },
    tr: { other: "# indirme" },
    hu: { other: "# letöltés" },
    ja: { other: "# ダウンロード" },
    zh: { other: "# 次下载" }
  };

  /*
   * The language is the first of these that is known: ?lang= in the address (a preview),
   * the visitor's own choice, English.
   */
  const storageKey = "modtool-language";
  function preferred() {
    let saved = null;
    try {
      saved = localStorage.getItem(storageKey);
    } catch {
      // Without storage the page starts in English.
    }
    return [new URLSearchParams(window.location.search).get("lang"), saved]
      .find((language) => codes.includes(language)) || "en";
  }
  let current = preferred();

  function translated(english, inButton) {
    const row = (inButton && texts[`${english}|button`]) || (Object.hasOwn(texts, english) && texts[english]);
    return row ? row[codes.indexOf(current) - 1] || english : null;
  }

  // Remembers the English text of everything it translates, so the language can change at any time.
  const originals = new WeakMap();
  function original(node, name, value) {
    if (!originals.has(node)) originals.set(node, {});
    return (originals.get(node)[name] ??= value);
  }

  function translate(root = document.documentElement) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const node = walker.currentNode;
      const parent = node.parentElement;
      if (!node.data.trim() || parent.closest("script, style, [data-total], [data-as-is]")) continue;
      const english = original(node, "text", node.data);
      const text = translated(english.trim(), parent.closest(".button"));
      if (text !== null) node.data = english.replace(english.trim(), () => text);
    }
    for (const element of [root, ...root.querySelectorAll("[aria-label], [title], meta[name=description], [data-total]")]) {
      for (const name of ["aria-label", "title", "content"]) {
        if (!element.hasAttribute(name)) continue;
        const text = translated(original(element, name, element.getAttribute(name)));
        if (text !== null) element.setAttribute(name, text);
      }
      if (element.dataset?.total) {
        const total = Number(element.dataset.total);
        const forms = downloads[current];
        const form = forms[new Intl.PluralRules(current).select(total)] || forms.other;
        element.textContent = form.replace("#", total.toLocaleString(current));
      }
    }
  }
  // app.js uses this for the download count, which arrives later.
  window.MODTOOL_TRANSLATE = translate;

  const icon = (paths) => `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${paths}</svg>`;
  const nav = document.querySelector(".site-header nav");

  // A button in the navigation that opens a menu. holidays.js uses it for the themes.
  function addMenu({ name, label, hint, image, menu }) {
    const toggle = document.createElement("button");
    toggle.type = "button";
    toggle.className = "nav-toggle";
    toggle.title = label;
    toggle.innerHTML = image;
    toggle.setAttribute("aria-label", hint);
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-controls", `${name}-menu`);
    menu.id = `${name}-menu`;
    menu.classList.add("nav-menu");
    menu.hidden = true;

    function open(isOpen) {
      menu.hidden = !isOpen;
      toggle.setAttribute("aria-expanded", String(isOpen));
    }
    const box = document.createElement("div");
    box.className = `nav-picker ${name}-picker`;
    box.append(toggle, menu);
    nav.append(box);
    toggle.addEventListener("click", () => {
      open(menu.hidden);
      menu.querySelector('[aria-pressed="true"]')?.scrollIntoView({ block: "nearest" });
    });
    menu.addEventListener("click", (event) => {
      if (event.target.closest("a, button")) open(false);
    });
    document.addEventListener("pointerdown", (event) => {
      if (!box.contains(event.target)) open(false);
    });
    box.addEventListener("focusout", (event) => {
      if (event.relatedTarget && !box.contains(event.relatedTarget)) open(false);
    });
    box.addEventListener("keydown", (event) => {
      if (event.key !== "Escape" || menu.hidden) return;
      open(false);
      toggle.focus();
    });
    return toggle;
  }

  // Options are [value, label, image].
  function addChoices({ options, chosen, choose, ...rest }) {
    const menu = document.createElement("div");
    menu.setAttribute("role", "group");
    menu.setAttribute("aria-label", rest.label);
    for (const [value, label, image] of options) {
      const option = document.createElement("button");
      option.type = "button";
      option.dataset.value = value;
      option.setAttribute("aria-pressed", String(value === chosen));
      option.innerHTML = `<span class="nav-icon">${image}</span><span>${label}</span>`;
      option.addEventListener("click", () => choose(value));
      menu.append(option);
    }
    return { menu, toggle: addMenu({ ...rest, menu }) };
  }
  window.MODTOOL_CHOICES = addChoices;

  const flag = (code) => `<svg class="flag" viewBox="0 0 30 20" aria-hidden="true">${languages[codes.indexOf(code)][2]}</svg>`;
  let picker = null;

  function show(code) {
    current = code;
    document.documentElement.lang = code === "zh" ? "zh-Hans" : code;
    translate();
    if (!picker) return;
    picker.toggle.innerHTML = flag(code);
    for (const option of picker.menu.children) option.setAttribute("aria-pressed", String(option.dataset.value === code));
  }

  function chooseLanguage(code) {
    const address = new URL(window.location.href);
    address.searchParams.delete("lang");
    try {
      localStorage.setItem(storageKey, code);
    } catch {
      // Without storage the choice can only last for this page.
      address.searchParams.set("lang", code);
    }
    history.replaceState(null, "", address);
    show(code);
  }

  if (nav) {
    picker = addChoices({
      name: "language", label: "Language", hint: "Choose language", image: flag(current),
      options: languages.map(([code, label]) => [code, label, flag(code)]), chosen: current, choose: chooseLanguage
    });
    // Languages keep their own names and tell screen readers how to say them.
    picker.menu.querySelectorAll("button").forEach((option) => {
      option.lang = option.dataset.value;
      option.dataset.asIs = "";
    });
    // On phones the links go into a menu; on wider screens they stay in the bar.
    const links = nav.querySelector(".nav-links");
    if (links) addMenu({ name: "links", label: "Menu", hint: "Menu", image: icon('<path d="M4 7h16M4 12h16M4 17h16"/>'), menu: links });
  }

  // By now the other scripts have added their own texts.
  document.addEventListener("DOMContentLoaded", () => show(current));
  // A page kept open or restored with the back button follows a choice made elsewhere.
  const follow = () => {
    if (preferred() !== current) show(preferred());
  };
  window.addEventListener("storage", follow);
  window.addEventListener("pageshow", (event) => {
    if (event.persisted) follow();
  });
})();
