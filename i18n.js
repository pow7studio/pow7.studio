(() => {
  const SUPPORTED = ['en', 'zh-Hant', 'ja'];

  const DICT = {
    en: {
      __title_home: 'Studio 2⁷ — Independent Browser & 3D Game Studio',
      __title_press: 'Press & Creator Kit — Studio 2⁷ (Space Odyssey)',
      skip: 'Skip to main content',
      saleTag: 'Winter Sale · 50% OFF',
      saleText: 'Full 34-World Edition <strong>£2.99</strong> <span class="sale-reg">£5.99</span> · Play Chapter 1 Demo free in your browser',
      saleLink: 'Play & Claim 50% OFF →',
      navGame: 'Space Odyssey',
      navEditions: 'Editions',
      navGallery: 'Gameplay',
      navAbout: 'About',
      navPress: 'Press Kit',
      navContact: 'Contact',
      navPlayDemo: 'Play Free Demo',
      mobilePlayDemo: 'Play Free Demo · 50% OFF Full',
      heroEyebrow: 'Studio 2⁷ · pow7studio · Winter Sale 50% OFF',
      heroTitle: 'Small worlds.<br>Built to play in your browser.',
      heroLead: 'Try our debut 3D browser adventure, <strong>Space Odyssey</strong>, free right now in Chapter 1 (Earth → Moon → Mars) with zero install, or unlock all <strong>34 handcrafted planets</strong> for <strong>£2.99</strong> during our Winter Sale.',
      heroCtaPrimary: 'Play Free Chapter 1 Demo',
      heroCtaSecondary: 'Unlock 34 Worlds · £2.99',
      factWorldsLabel: 'Handcrafted worlds',
      factSaleLabel: 'Winter Sale (50% OFF)',
      factLangsLabel: 'Languages',
      videoCaption: 'Live 3D WebGL gameplay · Earth → Liftoff → Mars → Spire',
      videoPause: 'Pause preview',
      videoPlay: 'Play preview',
      flagshipEyebrow: 'Flagship Release',
      flagshipIntro: 'Harvest ice for fuel, assemble a rocket on your homeworld, and chart a course across 34 spherical planets, from the Moon and Mars to uncharted outer worlds.',
      step1Title: 'Mine your own fuel',
      step1Desc: 'Salvage parts and harvest surface ice to power your launchpad.',
      step2Title: 'Build your first rocket',
      step2Desc: 'Craft structures, solar arrays, and launch stages right on the surface.',
      step3Title: 'Pilot into orbit',
      step3Desc: 'Blast off from Earth to the Moon, Mars, and beyond with real gravity arcs.',
      step4Title: 'Explore 34 tiny planets',
      step4Desc: 'Each sphere has its own biome, resources, and orbital route to master.',
      specPlatformLabel: 'Playable On',
      specPlatformVal: 'Desktop & Mobile WebGL Browser',
      specLangLabel: 'Languages (6)',
      specLangVal: 'EN · 繁體中文 · 日本語 · 한국어 · FR · ES',
      specSaveLabel: 'Progress Transfer',
      specSaveVal: '1-Click Demo → Full Edition Save Export',
      editionsEyebrow: 'Winter Sale · 50% OFF',
      editionsTitle: 'Choose your mission',
      editionsNote: 'Start free in your browser and carry your save straight into the Full Edition.',
      ed1Pill: 'Instant Browser Play',
      ed1Title: 'Chapter 1 Demo',
      ed1Price: '<strong>Free</strong> <span>£0 · 0 MB install</span>',
      ed1Li1: 'Play Earth → Moon → Mars in browser',
      ed1Li2: 'Desktop & touch controls in 6 languages',
      ed1Li3: '1-click Save Export into Full Edition',
      ed1Cta: 'Play Free Demo',
      ed2Pill: 'Winter Sale · 50% OFF',
      ed2Title: 'Full 34-World Edition',
      ed2Li1: 'All 34 handcrafted planets & full ending',
      ed2Li2: '50 resources, 32 recipes & upgrades',
      ed2Li3: 'Offline HTML5 build + Demo save import',
      ed2Cta: 'Unlock Full Edition · £2.99',
      ed3Pill: 'Bonus Bundle · 50% OFF',
      ed3Title: 'Supporter Pack',
      ed3Li1: 'Original <em>Voyage</em> OST (MP3 + cue map)',
      ed3Li2: 'Printable 34-World Planet Field Guide',
      ed3Li3: 'Studio 2⁷ behind-the-scenes Dev Notes',
      ed3Cta: 'Get Supporter Pack · £3.99',
      galleryEyebrow: 'In-Game Captures',
      galleryTitle: 'Inside the game',
      studioEyebrow: 'The Studio',
      studioTitle: 'Why Studio 2⁷',
      storyLead: 'Two to the seventh power is <strong>128</strong>: a nod to the 128-byte and 128-kilobyte eras when tight technical limits forced sharper, more memorable game design.',
      storyCopy: 'Studio 2⁷ builds compact, tactile 3D games that boot straight in a browser tab with no launcher, no account wall, and no filler. Every pixel and mechanic earns its weight.',
      pipelineTitle: 'Studio pipeline',
      pipe1Pill: 'Live Now · 50% OFF',
      pipe1Title: 'Space Odyssey · Demo, Full Edition & Supporter Pack',
      pipe1Desc: 'Free Chapter 1 browser demo live on itch.io, with Full 34-World Edition (£2.99) and Supporter Pack (£3.99) in our Winter Sale.',
      pipe2Pill: 'Queued · 10 Jan',
      pipe2Title: 'CrazyGames Web Portal Edition',
      pipe2Desc: 'Cloud-save HTML5 portal edition built and QA-verified; launching on CrazyGames when submissions reopen on 10 Jan 2027.',
      pipe3Pill: 'Next',
      pipe3Title: 'Project 02',
      pipe3Desc: 'Early prototyping begins following Space Odyssey’s full web-portal rollout.',
      closeEyebrow: 'Play · Support · Publishing',
      closeTitle: 'Launch Space Odyssey or reach the studio.',
      card1Kicker: 'Players & Supporters',
      card1Title: 'Play free demo & claim 50% OFF',
      card1Desc: 'Jump straight into the Chapter 1 browser demo on itch.io, unlock all 34 worlds for £2.99, or back Studio 2⁷ with the Supporter Pack.',
      card1Action: 'Open pow7studio.itch.io →',
      card2Kicker: 'Press, Web Portals & Creators',
      card2Desc: 'Reach out for web portal licensing, creator coverage, press assets, or player feedback.',
      btnEmail: 'Email Studio 2⁷',
      btnCopy: 'Copy Address',
      btnCopied: 'Copied',
      footerCopy: '© 2026 Studio 2⁷ (pow7studio). Independent games built for the web.',
      footerProfile: 'itch.io Profile',
      // Press Page
      pressNavFacts: 'Fact Sheet',
      pressNavAssets: 'Logos & Palette',
      pressNavMedia: 'Media & B-Roll',
      pressNavRights: 'Creator Rights',
      pressEyebrow: 'Studio 2⁷ · Press & Creator Kit',
      pressTitle: 'Space Odyssey Press Sheet',
      pressLead: 'Copy-ready facts, official <strong>Studio 2⁷</strong> logos, clean gameplay screenshots, silent B-roll video, and full video/streaming monetization permission. Need a Full Edition review key or web-portal build? Email <a class="inline-accent" href="mailto:hello@pow7.studio">hello@pow7.studio</a>.',
      pressCtaKey: 'Request Press Key / Contact',
      pressCtaDemo: 'Play Chapter 1 Demo',
      pressCtaBack: '← Back to pow7.studio',
      pressFactsEyebrow: 'Fact Sheet',
      pfTitle: 'Game Title',
      pfDev: 'Developer',
      pfDevVal: 'Studio 2⁷ (<code>pow7studio</code> · always write <strong>2⁷</strong>, never "27")',
      pfStatus: 'Release Status',
      pfStatusVal: 'Live on itch.io · CrazyGames edition queued 10 Jan 2027',
      pfPlat: 'Platforms',
      pfPlatVal: 'Desktop & Mobile WebGL Browser + Offline HTML5',
      pfLang: 'Languages (6)',
      pfPrice: 'Winter Sale Pricing',
      pfPriceVal: 'Chapter 1 Demo: <strong>Free</strong><br>Full 34-World Edition: <strong>£2.99</strong> (reg. £5.99)<br>Supporter Pack: <strong>£3.99</strong> (reg. £7.99)',
      pfContact: 'Press Contact',
      pfLinks: 'Links',
      pfItch: 'itch.io Storefront',
      pressAboutTitle: 'About Space Odyssey',
      pressAboutP1: '<strong>Space Odyssey</strong> is a compact, instant-play 3D spherical-world adventure where you salvage resources, assemble a rocket on your tiny homeworld, and pilot across <strong>34 handcrafted planets</strong> straight in your browser.',
      pressAboutP2: 'Harvest surface ice for fuel, automate solar arrays and fabrication stations, ignite your rocket with real gravity arcs, and explore 34 distinct biomes featuring 50 resources and 32 crafting recipes. Players can jump straight into the <strong>Free Chapter 1 Browser Demo</strong> (Earth → Moon → Mars) with zero install and transfer their save in one click to the Full 34-World Edition.',
      pressHighlightsTitle: 'Key Highlights',
      pressHl1: '<strong>34 handcrafted spherical worlds:</strong> Walk all the way around compact low-poly 3D planets with distinct resources, hazards, and orbital paths.',
      pressHl2: '<strong>Zero-install browser play:</strong> Boots in seconds on desktop and mobile WebGL with keyboard, mouse, and touch controls.',
      pressHl3: '<strong>6 built-in languages:</strong> Auto-detects English, Traditional Chinese, Japanese, Korean, French, and Spanish.',
      pressHl4: '<strong>1-click Demo → Full save export:</strong> Zero lost progress when upgrading from Chapter 1 to all 34 worlds.',
      pressStudioTitle: 'About Studio 2⁷',
      pressStudioP: 'Two to the seventh power is <strong>128</strong>: a nod to the 128-byte and 128-kilobyte eras when tight technical constraints forced sharper, more memorable game design. Studio 2⁷ builds tactile 3D web games with no launcher, no account wall, and no filler.',
      pressBrandEyebrow: 'Brand Identity',
      pressBrandTitle: 'Logos & Studio 2⁷ Volt Palette',
      pressBrandNote: 'Right-click or download official marks directly. Always keep clear space around the 2⁷ exponent.',
      logoLightLabel: 'Light Mark (For Dark Backgrounds)',
      logoDarkLabel: 'Dark Mark (For Light Backgrounds)',
      logoIconLabel: 'Square App / Avatar Icon',
      downloadSvg: 'Download SVG →',
      pressMediaEyebrow: 'Visual Assets',
      pressMediaTitle: 'Key Art, Screenshots & B-Roll',
      pressMediaNote: 'Clean in-game captures cleared for editorial, thumbnail, and video use. Email <a href="mailto:hello@pow7.studio"><strong>hello@pow7.studio</strong></a> for the full 1080p lossless ZIP pack.',
      pressBrollCaption: 'Silent 30fps live 3D gameplay B-roll (Earth → Liftoff → Mars → Spire)',
      pressBrollBtn: 'Download MP4 B-Roll',
      pressRightsEyebrow: 'Video & Streaming Permission',
      pressRightsTitle: 'Full creator monetization granted.',
      pressRightsBody: 'Studio 2⁷ grants journalists, YouTubers, Twitch streamers, and short-form creators full permission to record, publish, and monetize gameplay videos, reviews, and livestreams of <strong>Space Odyssey</strong> (including its original <em>Voyage</em> soundtrack). Please credit <strong>Studio 2⁷</strong> and link <code>https://pow7.studio/</code> or <code>https://pow7studio.itch.io/space-odyssey</code> where possible.',
      pressRightsEmail: 'Email hello@pow7.studio',
      pressRightsBack: 'Return to Studio 2⁷ Home',
      pressFooterCopy: '© 2026 Studio 2⁷ (pow7studio). Press & Creator Kit.',
      footerHome: 'Home'
    },

    'zh-Hant': {
      __title_home: 'Studio 2⁷ — 獨立網頁與 3D 遊戲工作室',
      __title_press: '媒體與創作者資料包 — Studio 2⁷（Space Odyssey）',
      skip: '跳至主要內容',
      saleTag: '冬季特賣 · 限時半價',
      saleText: '完整 34 星球版 <strong>£2.99</strong> <span class="sale-reg">£5.99</span> · 瀏覽器免費試玩第一章',
      saleLink: '立即試玩及領取半價 →',
      navGame: 'Space Odyssey',
      navEditions: '版本選擇',
      navGallery: '實機畫面',
      navAbout: '關於工作室',
      navPress: '媒體資料包',
      navContact: '聯絡我們',
      navPlayDemo: '免費試玩',
      mobilePlayDemo: '免費試玩 · 完整版限時半價',
      heroEyebrow: 'Studio 2⁷ · pow7studio · 冬季特賣 50% OFF',
      heroTitle: '迷你星球，<br>打開瀏覽器即刻啟航。',
      heroLead: '免下載、免註冊，立即於瀏覽器免費試玩首部 3D 太空冒險作品 <strong>Space Odyssey</strong> 第一章（地球 → 月球 → 火星）；冬季特賣期間更可以 <strong>£2.99（半價）</strong>解鎖全部 <strong>34 個手工打造星球</strong>。',
      heroCtaPrimary: '免費試玩第一章',
      heroCtaSecondary: '解鎖 34 個星球 · £2.99',
      factWorldsLabel: '手工打造星球',
      factSaleLabel: '冬季特賣（半價）',
      factLangsLabel: '內建語言',
      videoCaption: '3D WebGL 實機畫面 · 地球 → 火箭升空 → 火星 → 尖塔星',
      videoPause: '暫停預覽',
      videoPlay: '播放預覽',
      flagshipEyebrow: '首發主打作品',
      flagshipIntro: '在迷你地球採集冰塊煉製燃料、親手組裝火箭，穿越真實重力軌道，從月球與火星一路探索 34 個風格迥異的立體星球。',
      step1Title: '開採專屬燃料',
      step1Desc: '回收火箭殘骸並採集地表冰晶，為發射台注入第一份動力。',
      step2Title: '建造第一支火箭',
      step2Desc: '在球形地表架設太陽能板、工坊與發射結構，逐步建立自動化基地。',
      step3Title: '駕駛火箭飛入軌道',
      step3Desc: '由地球點火升空，沿真實引力軌道飛向月球、火星與外星深空。',
      step4Title: '探索 34 個迷你星球',
      step4Desc: '每顆星球都有獨立地貌、資源配方與軌道航線，等你發掘隱藏彩蛋世界。',
      specPlatformLabel: '支援平台',
      specPlatformVal: '電腦與手機 WebGL 瀏覽器即玩',
      specLangLabel: '內建語言（6 種）',
      specLangVal: '繁體中文 · 日本語 · EN · 한국어 · FR · ES',
      specSaveLabel: '進度繼承',
      specSaveVal: '一鍵匯出試玩存檔至完整版',
      editionsEyebrow: '冬季特賣 · 50% OFF',
      editionsTitle: '選擇你的航行任務',
      editionsNote: '先在瀏覽器免費試玩，喜歡再一鍵將存檔無縫帶入完整版。',
      ed1Pill: '瀏覽器即開即玩',
      ed1Title: '第一章免費試玩版',
      ed1Price: '<strong>免費</strong> <span>£0 · 0 MB 免安裝</span>',
      ed1Li1: '瀏覽器暢玩 地球 → 月球 → 火星 完整序章',
      ed1Li2: '支援電腦鍵鼠與手機觸控，內建 6 種語言',
      ed1Li3: '一鍵匯出存檔，升級完整版零進度損失',
      ed1Cta: '立即免費試玩',
      ed2Pill: '冬季特賣 · 50% OFF',
      ed2Title: '完整 34 星球版',
      ed2Li1: '解鎖全部 34 個手工星球與完整結局',
      ed2Li2: '收錄 50 種資源、32 項合成配方與進階升級',
      ed2Li3: '附離線 HTML5 版本，支援匯入試玩版存檔',
      ed2Cta: '解鎖完整版 · £2.99',
      ed3Pill: '限定特典包 · 50% OFF',
      ed3Title: '支持者特典包',
      ed3Li1: '原創《Voyage》配樂原聲帶（MP3＋曲目表）',
      ed3Li2: '可列印 34 星球完整圖鑑手冊',
      ed3Li3: 'Studio 2⁷ 幕後開發筆記與技術手記',
      ed3Cta: '入手支持者包 · £3.99',
      galleryEyebrow: '遊戲實機擷圖',
      galleryTitle: '探索遊戲畫面',
      studioEyebrow: '關於工作室',
      studioTitle: '為什麼是 Studio 2⁷',
      storyLead: '2 的 7 次方是 <strong>128</strong>：致敬 128-byte 與 128-KB 時代，在極致精簡的技術限制之下，淬鍊出更銳利、更令人難忘的遊戲設計。',
      storyCopy: 'Studio 2⁷ 專注打造輕巧而具手感的 3D 網頁遊戲，無啟動器、無帳號高牆、無多餘灌水，讓每個像素與機制都有存在價值。',
      pipelineTitle: '工作室進度表',
      pipe1Pill: '現已推出 · 半價',
      pipe1Title: 'Space Odyssey · 試玩版、完整版及支持者包',
      pipe1Desc: '第一章免費瀏覽器試玩已於 itch.io 上線，冬季特賣期間完整 34 星球版（£2.99）與支持者包（£3.99）同步半價。',
      pipe2Pill: '排程中 · 1 月 10 日',
      pipe2Title: 'CrazyGames 網頁平台版',
      pipe2Desc: '已完成雲端存檔 HTML5 平台版開發與測試，將於 2027 年 1 月 10 日平台重開審核時提交上線。',
      pipe3Pill: '下一部作品',
      pipe3Title: 'Project 02',
      pipe3Desc: '待 Space Odyssey 完成網頁平台全面發行後，正式展開第二部作品原型開發。',
      closeEyebrow: '遊玩 · 支持 · 合作',
      closeTitle: '立即啟動 Space Odyssey，或聯絡工作室。',
      card1Kicker: '玩家與支持者',
      card1Title: '免費試玩並領取冬季半價',
      card1Desc: '前往 itch.io 直接試玩第一章，以 £2.99 解鎖全部 34 個星球，或透過支持者包力撐 Studio 2⁷。',
      card1Action: '前往 pow7studio.itch.io →',
      card2Kicker: '媒體、遊戲平台與實況創作者',
      card2Desc: '歡迎洽詢網頁遊戲平台授權、實況與評測合作、媒體素材索取或玩家建議。',
      btnEmail: '寄信給 Studio 2⁷',
      btnCopy: '複製電郵',
      btnCopied: '已複製',
      footerCopy: '© 2026 Studio 2⁷ (pow7studio). 為網頁而生的獨立遊戲工作室。',
      footerProfile: 'itch.io 專頁',
      // Press Page
      pressNavFacts: '作品資料',
      pressNavAssets: '標誌與色票',
      pressNavMedia: '截圖與影片素材',
      pressNavRights: '實況與營利授權',
      pressEyebrow: 'Studio 2⁷ · 媒體與創作者資料包',
      pressTitle: 'Space Odyssey 媒體資料頁',
      pressLead: '提供可直接引用的作品介紹、<strong>Studio 2⁷</strong> 官方標誌、無介面高清遊戲截圖、無聲實機 B-Roll 影片，以及完整 YouTube／Twitch 營利授權。如需索取完整版評測序號或平台版本，請電郵至 <a class="inline-accent" href="mailto:hello@pow7.studio">hello@pow7.studio</a>。',
      pressCtaKey: '索取評測序號／媒體聯絡',
      pressCtaDemo: '試玩第一章 Demo',
      pressCtaBack: '← 返回 pow7.studio',
      pressFactsEyebrow: '基本資料',
      pfTitle: '遊戲名稱',
      pfDev: '開發工作室',
      pfDevVal: 'Studio 2⁷（<code>pow7studio</code> · 請寫作 <strong>2⁷</strong>，勿寫成 "27"）',
      pfStatus: '發行狀態',
      pfStatusVal: 'itch.io 現已上線 · CrazyGames 版排程 2027 年 1 月 10 日',
      pfPlat: '支援平台',
      pfPlatVal: '電腦／手機 WebGL 瀏覽器＋離線 HTML5',
      pfLang: '支援語言（6 種）',
      pfPrice: '冬季特賣定價',
      pfPriceVal: '第一章試玩版：<strong>免費</strong><br>完整 34 星球版：<strong>£2.99</strong>（原價 £5.99）<br>支持者特典包：<strong>£3.99</strong>（原價 £7.99）',
      pfContact: '媒體聯絡',
      pfLinks: '官方連結',
      pfItch: 'itch.io 商店頁面',
      pressAboutTitle: '關於 Space Odyssey',
      pressAboutP1: '<strong>Space Odyssey</strong> 是一款打開瀏覽器即可暢玩的 3D 迷你球形星球冒險遊戲：回收殘骸、組裝火箭，在 <strong>34 個手工打造的星球</strong> 之間自由啟航。',
      pressAboutP2: '開採地表冰晶提煉燃料、架設太陽能板與自動化製造站，沿著真實重力弧線發射升空，探索 34 種獨特生態、50 種資源與 32 項配方。玩家可零安裝體驗 <strong>免費第一章瀏覽器試玩版</strong>（地球 → 月球 → 火星），並一鍵把存檔匯入完整 34 星球版。',
      pressHighlightsTitle: '作品亮點',
      pressHl1: '<strong>34 個手工立體迷你星球：</strong>可環繞整顆低多邊形 3D 星球自由行走，每顆都有專屬資源與軌道航線。',
      pressHl2: '<strong>免安裝即開即玩：</strong>約 1.47 MB 單一檔案極速載入，完整支援電腦鍵鼠與手機觸控。',
      pressHl3: '<strong>內建 6 種語言：</strong>自動偵測繁體中文、日文、英文、韓文、法文與西班牙文。',
      pressHl4: '<strong>一鍵存檔無縫銜接：</strong>從免費第一章升級至完整 34 星球版，所有進度完整保留。',
      pressStudioTitle: '關於 Studio 2⁷',
      pressStudioP: '2 的 7 次方是 <strong>128</strong>：致敬 128-byte 與 128-KB 時代，在緊湊技術限制中磨練出純粹好玩的設計。Studio 2⁷ 專注打造無啟動器、無帳號高牆的 3D 網頁遊戲。',
      pressBrandEyebrow: '品牌識別',
      pressBrandTitle: '官方標誌與 Studio 2⁷ 配色規範',
      pressBrandNote: '可直接右鍵儲存或點擊下載 SVG 向量檔，使用時請保留 2⁷ 上標周圍留白。',
      logoLightLabel: '淺色標誌（深色背景專用）',
      logoDarkLabel: '深色標誌（淺色背景專用）',
      logoIconLabel: '方形圖示／社群頭像',
      downloadSvg: '下載 SVG →',
      pressMediaEyebrow: '視覺與影片素材',
      pressMediaTitle: '主視覺、高清截圖與實機 B-Roll',
      pressMediaNote: '以下皆為乾淨實機畫面，歡迎用於報導、封面縮圖與影片剪輯。如需 1080p 完整無損 ZIP 素材包，歡迎來信 <a href="mailto:hello@pow7.studio"><strong>hello@pow7.studio</strong></a>。',
      pressBrollCaption: '無聲 30fps 3D 實機畫面 B-Roll（地球 → 升空 → 火星 → 尖塔星）',
      pressBrollBtn: '下載 MP4 影片素材',
      pressRightsEyebrow: '影片與實況授權聲明',
      pressRightsTitle: '全面開放創作者影片與實況營利。',
      pressRightsBody: 'Studio 2⁷ 授權所有媒體編輯、YouTuber、Twitch 實況主及短影音創作者自由錄製、公開發佈並開啟營利收益，用於 <strong>Space Odyssey</strong> 遊玩影片、評測及直播（包含原創 <em>Voyage</em> 配樂）。如方便，請標註 <strong>Studio 2⁷</strong> 並附上 <code>https://pow7.studio/</code> 或 <code>https://pow7studio.itch.io/space-odyssey</code>。',
      pressRightsEmail: '電郵聯絡 hello@pow7.studio',
      pressRightsBack: '返回 Studio 2⁷ 官網',
      pressFooterCopy: '© 2026 Studio 2⁷ (pow7studio). 媒體與創作者資料包。',
      footerHome: '首頁'
    },

    ja: {
      __title_home: 'Studio 2⁷ — ブラウザ＆3Dインディーゲームスタジオ',
      __title_press: 'プレスキット＆配信ガイドライン — Studio 2⁷（Space Odyssey）',
      skip: 'メインコンテンツへスキップ',
      saleTag: 'ウィンターセール · 50% OFF',
      saleText: '全34惑星収録フル版 <strong>£2.99</strong> <span class="sale-reg">£5.99</span> · 第1章体験版はブラウザで無料プレイ',
      saleLink: '無料で遊ぶ・50% OFFを見る →',
      navGame: 'Space Odyssey',
      navEditions: 'エディション',
      navGallery: 'ゲーム画面',
      navAbout: 'スタジオ紹介',
      navPress: 'プレスキット',
      navContact: 'お問い合わせ',
      navPlayDemo: '無料体験版',
      mobilePlayDemo: '無料体験版 · フル版50% OFF',
      heroEyebrow: 'Studio 2⁷ · pow7studio · ウィンターセール 50% OFF',
      heroTitle: '小さな惑星を、<br>ブラウザですぐ冒険。',
      heroLead: 'ダウンロード不要・登録不要で今すぐ遊べる3Dブラウザ宇宙アドベンチャー<strong>『Space Odyssey』</strong>。地球→月→火星をめぐる第1章を無料体験し、ウィンターセール限定の<strong>£2.99（50% OFF）</strong>で<strong>全34の手作り惑星</strong>を解放しよう。',
      heroCtaPrimary: '第1章を無料でプレイ',
      heroCtaSecondary: '全34惑星を解放 · £2.99',
      factWorldsLabel: '手作りのミニ惑星',
      factSaleLabel: '冬季セール (50% OFF)',
      factLangsLabel: '対応言語',
      videoCaption: '3D WebGL 実機映像 · 地球→発射→火星→スパイア星',
      videoPause: '一時停止',
      videoPlay: '再生',
      flagshipEyebrow: 'デビュー作',
      flagshipIntro: '氷を採掘して燃料を作り、小さな地球でロケットを組み立てて軌道へ飛び立とう。月から火星、さらに未知の外縁惑星まで全34の球体ワールドを探索。',
      step1Title: '燃料を自力で採掘',
      step1Desc: '残骸パーツを回収し、地表の氷から発射用の燃料を精製しよう。',
      step2Title: '最初のロケットを建造',
      step2Desc: 'ソーラーパネルや施設を惑星上に建てて、発射準備と自動化を進める。',
      step3Title: '重力を読んで軌道飛行',
      step3Desc: '地球から点火・離陸。リアルな重力軌道で月や火星、その先の宇宙へ。',
      step4Title: '34のミニチュア惑星を探索',
      step4Desc: '惑星ごとに異なる環境・資源・航路、さらに隠しワールドも待ち受ける。',
      specPlatformLabel: '対応プラットフォーム',
      specPlatformVal: 'PC＆スマホ WebGLブラウザ即プレイ',
      specLangLabel: '対応言語（6言語）',
      specLangVal: '日本語 · 繁體中文 · EN · 한국어 · FR · ES',
      specSaveLabel: 'セーブ引き継ぎ',
      specSaveVal: '体験版→フル版へワンクリック移行',
      editionsEyebrow: 'ウィンターセール · 50% OFF',
      editionsTitle: 'ミッションを選ぼう',
      editionsNote: 'まずはブラウザで無料プレイ。セーブデータはそのままフル版へ引き継げます。',
      ed1Pill: 'ブラウザで即プレイ',
      ed1Title: '第1章 無料体験版',
      ed1Price: '<strong>無料</strong> <span>£0 · インストール不要</span>',
      ed1Li1: '地球→月→火星の序章をブラウザでプレイ',
      ed1Li2: 'PCキーボード＆スマホタッチ操作・6言語対応',
      ed1Li3: 'フル版へワンクリックでセーブ書き出し可能',
      ed1Cta: '無料体験版をプレイ',
      ed2Pill: 'ウィンターセール · 50% OFF',
      ed2Title: 'フル34惑星エディション',
      ed2Li1: '全34の手作り惑星と完全エンディング収録',
      ed2Li2: '50種の資源・32種のクラフトレシピ＆強化',
      ed2Li3: 'オフラインHTML5版＋体験版セーブ読み込み対応',
      ed2Cta: 'フル版を解放 · £2.99',
      ed3Pill: '特典バンドル · 50% OFF',
      ed3Title: 'サポーターパック',
      ed3Li1: 'オリジナル『Voyage』OST（MP3＋キュー表）',
      ed3Li2: '印刷対応・全34惑星フィールドガイド',
      ed3Li3: 'Studio 2⁷ 開発裏話＆技術ノート収録',
      ed3Cta: 'サポーターパックを入手 · £3.99',
      galleryEyebrow: 'ゲーム内スクリーンショット',
      galleryTitle: 'ゲームの世界をのぞく',
      studioEyebrow: 'スタジオについて',
      studioTitle: 'Studio 2⁷ の由来',
      storyLead: '2の7乗は <strong>128</strong>。128バイトや128KBという厳しい技術制約が、鋭く記憶に残るゲームデザインを生んだ時代へのオマージュです。',
      storyCopy: 'Studio 2⁷ は、ランチャー不要・アカウント不要・無駄ゼロでブラウザタブから即起動する手触りの良い3Dゲームを作っています。',
      pipelineTitle: 'リリース予定',
      pipe1Pill: '配信中 · 50% OFF',
      pipe1Title: 'Space Odyssey · 体験版・フル版・サポーターパック',
      pipe1Desc: 'itch.ioにて第1章無料ブラウザ体験版を公開中。ウィンターセールでフル版（£2.99）とサポーターパック（£3.99）が50% OFF。',
      pipe2Pill: '待機中 · 1月10日',
      pipe2Title: 'CrazyGames ウェブポータル版',
      pipe2Desc: 'クラウドセーブ対応HTML5版をビルド＆QA検証済み。2027年1月10日の新規受付再開に合わせて提出予定。',
      pipe3Pill: '次回作',
      pipe3Title: 'Project 02',
      pipe3Desc: 'Space Odysseyのポータル展開完了後、第2作のプロトタイプ開発を始動します。',
      closeEyebrow: 'プレイ · 応援 · お問い合わせ',
      closeTitle: '今すぐ出発する、またはスタジオへ連絡。',
      card1Kicker: 'プレイヤー＆サポーター',
      card1Title: '無料体験版を遊ぶ・50% OFFで入手',
      card1Desc: 'itch.ioで今すぐ第1章をブラウザ体験。£2.99で全34惑星を解放、またはサポーターパックでStudio 2⁷を応援できます。',
      card1Action: 'pow7studio.itch.io を開く →',
      card2Kicker: 'メディア・ゲームポータル・配信者様',
      card2Desc: 'ウェブポータル掲載、レビュー・実況のご相談、プレスキットやご感想はこちらからどうぞ。',
      btnEmail: 'Studio 2⁷ へメール',
      btnCopy: 'アドレスをコピー',
      btnCopied: 'コピーしました',
      footerCopy: '© 2026 Studio 2⁷ (pow7studio). ウェブのためのインディーゲームスタジオ。',
      footerProfile: 'itch.io プロフィール',
      // Press Page
      pressNavFacts: '基本情報',
      pressNavAssets: 'ロゴ＆カラー',
      pressNavMedia: '画像＆動画素材',
      pressNavRights: '配信・収益化ガイドライン',
      pressEyebrow: 'Studio 2⁷ · プレスキット＆配信者向け素材',
      pressTitle: 'Space Odyssey プレスシート',
      pressLead: 'そのまま記事に使える基本情報、<strong>Studio 2⁷</strong>公式ロゴ、UIなしのクリーンなスクリーンショット、無音B-Roll映像、そして動画・配信の完全収益化許諾をまとめています。レビュー用キーやポータル版のお問い合わせは <a class="inline-accent" href="mailto:hello@pow7.studio">hello@pow7.studio</a> まで。',
      pressCtaKey: 'レビューキー請求・お問い合わせ',
      pressCtaDemo: '第1章体験版をプレイ',
      pressCtaBack: '← pow7.studio へ戻る',
      pressFactsEyebrow: '基本情報',
      pfTitle: 'タイトル',
      pfDev: '開発元',
      pfDevVal: 'Studio 2⁷（<code>pow7studio</code> · 表記は「27」ではなく必ず <strong>2⁷</strong>）',
      pfStatus: '配信状況',
      pfStatusVal: 'itch.ioで配信中 · CrazyGames版は2027年1月10日提出予定',
      pfPlat: '対応環境',
      pfPlatVal: 'PC＆スマホ WebGLブラウザ ＋ オフラインHTML5版',
      pfLang: '対応言語（6言語）',
      pfPrice: 'ウィンターセール価格',
      pfPriceVal: '第1章体験版：<strong>無料</strong><br>フル34惑星版：<strong>£2.99</strong>（通常 £5.99）<br>サポーターパック：<strong>£3.99</strong>（通常 £7.99）',
      pfContact: '広報窓口',
      pfLinks: '公式リンク',
      pfItch: 'itch.io ストアページ',
      pressAboutTitle: '『Space Odyssey』について',
      pressAboutP1: '<strong>『Space Odyssey』</strong>は、ブラウザだけで今すぐ遊べるコンパクトな3D球体惑星アドベンチャーです。資源を集めて小さな地球でロケットを建造し、<strong>全34の手作り惑星</strong>を旅します。',
      pressAboutP2: '地表の氷から燃料を精製し、ソーラーパネルや製造施設を自動化。リアルな重力軌道で飛び立ち、34のバイオーム・50種の資源・32種のレシピを解き明かします。まずはインストール不要の<strong>無料第1章ブラウザ体験版</strong>（地球→月→火星）を遊び、セーブデータをワンクリックでフル版へ移行できます。',
      pressHighlightsTitle: '主な特徴',
      pressHl1: '<strong>全34の手作り球体惑星：</strong>ローポリ3Dの小さな星を一周歩いて探索でき、それぞれ独自の資源と軌道を持ちます。',
      pressHl2: '<strong>インストール不要の即起動：</strong>約1.47MBの軽量ビルドでPCキーボード＆スマホタッチ操作に両対応。',
      pressHl3: '<strong>6言語を標準搭載：</strong>日本語・繁体字中国語・英語・韓国語・フランス語・スペイン語を自動判定。',
      pressHl4: '<strong>体験版からのワンクリック引き継ぎ：</strong>第1章の進行度を失わずフル34惑星版へ移行可能。',
      pressStudioTitle: 'Studio 2⁷ について',
      pressStudioP: '2の7乗は <strong>128</strong>。128バイト／128KB時代の限られた技術制約から生まれた鋭いゲームデザインへの敬意を込めています。ランチャー不要・アカウント不要で即遊べる3Dウェブゲームを制作しています。',
      pressBrandEyebrow: 'ブランドガイドライン',
      pressBrandTitle: '公式ロゴ＆Studio 2⁷カラーパレット',
      pressBrandNote: '公式SVGロゴを直接ダウンロードしてご使用いただけます。2⁷の上付き部分の余白を保ってご掲載ください。',
      logoLightLabel: 'ライトロゴ（暗色背景用）',
      logoDarkLabel: 'ダークロゴ（明色背景用）',
      logoIconLabel: 'スクエアアイコン／アバター',
      downloadSvg: 'SVGをダウンロード →',
      pressMediaEyebrow: 'ビジュアル素材',
      pressMediaTitle: 'キーアート・スクリーンショット・B-Roll映像',
      pressMediaNote: '記事掲載・サムネイル・動画編集にそのまま使えるクリーンな実機素材です。1080p高画質ZIPパックは <a href="mailto:hello@pow7.studio"><strong>hello@pow7.studio</strong></a> までご連絡ください。',
      pressBrollCaption: '無音30fps 3D実機B-Roll映像（地球 → 発射 → 火星 → スパイア星）',
      pressBrollBtn: 'MP4素材をダウンロード',
      pressRightsEyebrow: '動画投稿・ライブ配信ガイドライン',
      pressRightsTitle: '個人・法人問わず動画・配信の収益化を全面許諾。',
      pressRightsBody: 'Studio 2⁷ は、メディア記者・YouTuber・Twitch配信者・ショート動画クリエイターの皆様に対し、<strong>『Space Odyssey』</strong>（オリジナル楽曲<em>『Voyage』</em>を含む）のプレイ動画・レビュー・ライブ配信の収録、公開、および収益化を全面的に許諾します。可能であれば <strong>Studio 2⁷</strong> のクレジットおよび <code>https://pow7.studio/</code> または <code>https://pow7studio.itch.io/space-odyssey</code> の記載をお願いします。',
      pressRightsEmail: 'hello@pow7.studio へメール',
      pressRightsBack: 'Studio 2⁷ トップページへ戻る',
      pressFooterCopy: '© 2026 Studio 2⁷ (pow7studio). プレスキット＆配信素材。',
      footerHome: 'ホーム'
    }
  };

  function normalizeLang(raw) {
    if (!raw) return null;
    const s = String(raw).toLowerCase().trim();
    if (s === 'zh-hant' || s === 'zh-tw' || s === 'zh-hk' || s === 'zh-mo' || s.startsWith('zh')) return 'zh-Hant';
    if (s === 'ja' || s.startsWith('ja-')) return 'ja';
    if (s === 'en' || s.startsWith('en-')) return 'en';
    return null;
  }

  function detectInitialLang() {
    const params = new URLSearchParams(window.location.search);
    const fromQuery = normalizeLang(params.get('lang'));
    if (fromQuery) return fromQuery;

    const fixed = normalizeLang(document.documentElement.dataset.fixedLang);
    if (fixed) return fixed;

    try {
      const saved = normalizeLang(window.localStorage.getItem('pow7_lang'));
      if (saved) return saved;
    } catch {}

    const navList = Array.isArray(navigator.languages) && navigator.languages.length
      ? navigator.languages
      : [navigator.language || 'en'];
    for (const candidate of navList) {
      const norm = normalizeLang(candidate);
      if (norm) return norm;
    }
    return 'en';
  }

  let currentLang = 'en';

  function applyLang(lang, options = {}) {
    const target = SUPPORTED.includes(lang) ? lang : 'en';
    const copy = DICT[target];
    if (!copy) return;

    currentLang = target;
    document.documentElement.lang = target;
    document.documentElement.dataset.lang = target;

    const isPress = document.documentElement.dataset.page === 'press';
    document.title = isPress ? copy.__title_press : copy.__title_home;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.dataset.i18n;
      if (Object.prototype.hasOwnProperty.call(copy, key)) {
        el.textContent = copy[key];
      }
    });

    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.dataset.i18nHtml;
      if (Object.prototype.hasOwnProperty.call(copy, key)) {
        el.innerHTML = copy[key];
      }
    });

    // Keep internal press/home navigation links carrying ?lang=
    document.querySelectorAll('[data-keep-lang]').forEach((link) => {
      const base = link.dataset.baseHref || link.getAttribute('href') || '';
      if (!link.dataset.baseHref) link.dataset.baseHref = base;
      const cleanBase = base.split('?')[0];
      link.setAttribute('href', target === 'en' ? cleanBase : `${cleanBase}?lang=${encodeURIComponent(target)}`);
    });

    // Sync active state on all language switcher buttons
    document.querySelectorAll('.lang-btn').forEach((btn) => {
      const active = btn.dataset.setLang === target;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-current', active ? 'true' : 'false');
    });

    if (options.persist !== false) {
      try {
        window.localStorage.setItem('pow7_lang', target);
      } catch {}
    }

    if (options.updateUrl) {
      const url = new URL(window.location.href);
      if (target === 'en' && !document.documentElement.dataset.fixedLang) {
        url.searchParams.delete('lang');
      } else {
        url.searchParams.set('lang', target);
      }
      window.history.replaceState({}, '', url.toString());
    }

    window.dispatchEvent(new CustomEvent('pow7:langchange', { detail: { lang: target, copy } }));
  }

  window.POW7_I18N = {
    getLang: () => currentLang,
    t: (key) => (DICT[currentLang] && DICT[currentLang][key]) || DICT.en[key] || '',
    setLang: (lang) => applyLang(lang, { persist: true, updateUrl: true })
  };

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = btn.dataset.setLang;
      // If on dedicated static subpath (/zh-hant/ or /ja/) and user clicks another language, navigate smoothly if a matching route exists, else switch in place
      if (btn.tagName === 'A' && btn.getAttribute('href') && !btn.getAttribute('href').startsWith('#')) {
        try { window.localStorage.setItem('pow7_lang', next); } catch {}
        return;
      }
      applyLang(next, { persist: true, updateUrl: true });
    });
  });

  const initial = detectInitialLang();
  applyLang(initial, { persist: false, updateUrl: false });
})();
