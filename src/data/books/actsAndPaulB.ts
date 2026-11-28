import type { BibleBookEntry } from '../../types/bible';

/**
 * Checkpoint 6B: Paul's Remaining Epistles (Colossians through Philemon — Books 51–57)
 * Polytonic Koine Greek first, preserved lexical nuance, concise attributed ESV key phrase.
 */
export const ACTS_AND_PAUL_B_BOOKS: BibleBookEntry[] = [
  {
    id: 'colossians',
    order: 51,
    name: 'Colossians',
    testament: 'new',
    division: 'acts-paul',
    towerId: 'tower-anatolia',
    originalTitle: 'Πρὸς Κολοσσαεῖς',
    originalTitleTranslit: 'Pròs Kolossaeîs',
    originalTitleMeaning: 'To the Colossians',
    language: 'greek',
    eraLabel: 'Written from Rome (c. 60–62 CE)',
    approxYear: 61,
    chapters: 4,
    primaryLocation: 'Colossae (Lycus Valley, Phrygia)',
    modernLocation: 'Honaz, Denizli Province, Turkey',
    lat: 37.785,
    lon: 29.261,
    waypointKind: 'church',
    summary:
      'To a small Lycus Valley church Paul had never visited in person, he answers syncretistic spiritual anxieties with one of Scripture’s highest portraits of Christ—the visible image of the invisible God holding the entire cosmos together.',
    heroPathId: 'paul',
    passage: {
      reference: 'Colossians 1:15, 17',
      language: 'greek',
      originalText:
        'ὅς ἐστιν εἰκὼν τοῦ θεοῦ τοῦ ἀοράτου, πρωτότοκος πάσης κτίσεως... καὶ τὰ πάντα ἐν αὐτῷ συνέστηκεν.',
      transliteration:
        'Hós estin eikṑn toû theoû toû aorátou, prōtótokos pásēs ktíseōs... kaì tà pánta en autō̂ synéstēken.',
      lexemes: [
        {
          original: 'εἰκὼν',
          transliteration: 'eikṓn',
          literalGloss: 'visible image / living likeness (icon)',
          grammar: 'G1504 · Noun (Nom. Sg.)',
          meaning: 'The exact Septuagint word for Genesis 1:27 (“image of God”)—declaring Christ to be both God’s exact self-expression and true humanity restored.',
        },
        {
          original: 'πρωτότοκος',
          transliteration: 'prōtótokos',
          literalGloss: 'firstborn (rank of supreme heir)',
          grammar: 'G4416 · Adj. (Nom. Sg.)',
          meaning: 'In Psalm 89:27, “firstborn” is a royal title of supreme preeminence and inheritance—not “first created thing” (which would be prōtóktistos)!',
        },
        {
          original: 'συνέστηκεν',
          transliteration: 'synéstēken',
          literalGloss: 'holds together / coheres continuously',
          grammar: 'G4921 · Perfect Active Ind.',
          meaning: 'Every atom and galaxy holds together in unified coherence in Christ.',
        },
      ],
      preservedNuance:
        'English “firstborn of all creation” often trips modern readers into thinking Christ was created first; Greek prōtótokos (as in Psalm 89:27) denotes supreme royal heirship over creation, confirmed immediately by “by him all things were created” (v. 16).',
      historicalContext:
        'Colossae sat beside Laodicea and Hierapolis along the Lycus Valley wool-trade road east of Ephesus; carried alongside the personal letter to Philemon.',
      esvText: 'He is the image of the invisible God, the firstborn of all creation... and in him all things hold together.',
    },
    trial: {
      prompt: 'What does the Greek title prōtótokos (πρωτότοκος, “firstborn”) signify in Colossians 1:15?',
      options: [
        'Supreme royal rank and heirship over all creation (echoing Psalm 89:27), not that Christ was a created being',
        'That Christ was born in Colossae',
        'That Paul was the oldest apostle',
      ],
      correctIndex: 0,
      insight: 'Illuminated! Christ is not part of the created inventory—He is the Creator and sustaining center in whom everything coheres.',
    },
  },
  {
    id: '1-thessalonians',
    order: 52,
    name: '1 Thessalonians',
    testament: 'new',
    division: 'acts-paul',
    towerId: 'tower-aegean',
    originalTitle: 'Πρὸς Θεσσαλονικεῖς Αʹ',
    originalTitleTranslit: 'Pròs Thessalonikeîs A',
    originalTitleMeaning: 'First Letter to the Thessalonians',
    language: 'greek',
    eraLabel: 'Written from Corinth (c. 50–51 CE)',
    approxYear: 51,
    chapters: 5,
    primaryLocation: 'Thessalonica (Macedonian Capital)',
    modernLocation: 'Thessaloniki, Greece',
    lat: 40.64,
    lon: 22.944,
    waypointKind: 'church',
    summary:
      'One of the earliest surviving New Testament documents, bursting with parental tenderness toward young Macedonian believers enduring civic hostility—comforting them over loved ones who died before Christ’s royal return (parousía).',
    heroPathId: 'paul',
    passage: {
      reference: '1 Thessalonians 4:14, 17',
      language: 'greek',
      originalText:
        'εἰ γὰρ πιστεύομεν ὅτι Ἰησοῦς ἀπέθανεν καὶ ἀνέστη... εἰς ἀπάντησιν τοῦ κυρίου εἰς ἀέρα· καὶ οὕτως πάντοτε σὺν κυρίῳ ἐσόμεθα.',
      transliteration:
        'Ei gàr pisteúomen hóti Iēsoûs apéthanen kaì anéstē... eis apántēsin toû kyríou eis aéra; kaì hoútōs pántote sỳn kyríō esómetha.',
      lexemes: [
        {
          original: 'ἀπάντησιν',
          transliteration: 'apántēsin',
          literalGloss: 'civic welcoming delegation escorting a returning king',
          grammar: 'G529 · Noun (Acc. Sg.)',
          meaning: 'Crucial Greco-Roman civic term! When an emperor or dignitary approached a city like Thessalonica, citizens streamed outside the gates to meet him (apántēsis) and escort him BACK INTO the city—not to abandon earth!',
        },
        {
          original: 'παρουσίᾳ',
          transliteration: 'parousía',
          literalGloss: 'royal arrival / personal presence (v. 15)',
          grammar: 'G3952 · Noun (Dat. Sg.)',
          meaning: 'Literally “presence / royal visit,” used for an emperor’s festive arrival in a province.',
        },
      ],
      preservedNuance:
        'English “to meet the Lord in the air” misses the famous civic custom encoded in Greek apántēsis (also used in Acts 28:15 when Roman Christians walked down the Appian Way to greet Paul!): the welcoming party meets the arriving King and escorts Him triumphantly to renew earth.',
      historicalContext:
        'Thessalonica was a bustling free city on the Via Egnatia whose civic loyalty to Caesar made proclaiming “another king, Jesus” (Acts 17:7) immediately dangerous.',
      esvText: 'Since we believe that Jesus died and rose again... we will always be with the Lord.',
    },
    trial: {
      prompt: 'What first-century civic custom is captured by the Greek word apántēsis (ἀπάντησις, “to meet”) in 1 Thessalonians 4:17?',
      options: [
        'Citizens streaming out from a city to greet an arriving king and escort him joyfully back into the city',
        'A permanent flight away from the city in defeat',
        'A secret midnight courtroom trial',
      ],
      correctIndex: 0,
      insight: 'Illuminated! The same Greek word describes believers walking out of Rome to welcome Paul in Acts 28:15.',
    },
  },
  {
    id: '2-thessalonians',
    order: 53,
    name: '2 Thessalonians',
    testament: 'new',
    division: 'acts-paul',
    towerId: 'tower-aegean',
    originalTitle: 'Πρὸς Θεσσαλονικεῖς Βʹ',
    originalTitleTranslit: 'Pròs Thessalonikeîs B',
    originalTitleMeaning: 'Second Letter to the Thessalonians',
    language: 'greek',
    eraLabel: 'Written from Corinth (c. 51–52 CE)',
    approxYear: 51,
    chapters: 3,
    primaryLocation: 'Thessalonica',
    modernLocation: 'Thessaloniki, Greece',
    lat: 40.61,
    lon: 22.99,
    waypointKind: 'church',
    summary:
      'Calming alarm sparked by forged rumors claiming the Day of the Lord had already arrived, Paul steadies persecuted Thessalonians to stand firm in hope, refuse apocalyptic panic, and never grow weary in quiet, honest daily work.',
    heroPathId: 'paul',
    passage: {
      reference: '2 Thessalonians 3:3, 13',
      language: 'greek',
      originalText:
        'πιστὸς δέ ἐστιν ὁ κύριος, ὃς στηρίξει ὑμᾶς καὶ φυλάξει ἀπὸ τοῦ πονηροῦ... ὑμεῖς δέ, ἀδελφοί, μὴ ἐγκακήσητε καλοποιοῦντες.',
      transliteration:
        'Pistòs dé estin ho kýrios, hòs stēríxei hymâs kaì phyláxei apò toû ponēroû... hymeîs dé, adelphoí, mḕ enkakḗsēte kalopoioûntes.',
      lexemes: [
        {
          original: 'στηρίξει',
          transliteration: 'stēríxei',
          literalGloss: 'will brace firmly / anchor like stone',
          grammar: 'G4741 · Future Active Ind. (stērízō)',
          meaning: 'Means setting something resolutely immovable—the same verb used when Jesus set His face toward Jerusalem (Luke 9:51).',
        },
        {
          original: 'καλοποιοῦντες',
          transliteration: 'kalopoioûntes',
          literalGloss: 'practicing what is beautiful and good',
          grammar: 'G2569 · Present Active Participle',
          meaning: 'Unites kalós (“noble/beautiful”) with poiéō (“doing”)—steady, everyday goodness that resists burnout.',
        },
      ],
      preservedNuance:
        'Rather than fueling end-times hysteria, Paul anchors eschatology in steady faithfulness: God braces (stēríxei) anxious hearts so believers keep doing beautiful good (kalopoioûntes) in ordinary workplaces.',
      historicalContext:
        'Paul signs off with his own recognizable handwriting (3:17) as an authentication seal against counterfeit letters circulating in Macedonia.',
      esvText: 'But the Lord is faithful. He will establish you and guard you against the evil one... do not grow weary in doing good.',
    },
    trial: {
      prompt: 'How does Paul address apocalyptic panic in 2 Thessalonians?',
      options: [
        'He anchors believers in the Lord’s faithfulness and calls them to steady daily work and not growing weary in doing good',
        'He advises them to quit their jobs and wait on a mountain',
        'He tells them to leave Thessalonica immediately',
      ],
      correctIndex: 0,
      insight: 'Illuminated! True biblical hope produces calm steadiness, never chaotic escapism.',
    },
  },
  {
    id: '1-timothy',
    order: 54,
    name: '1 Timothy',
    testament: 'new',
    division: 'acts-paul',
    towerId: 'tower-anatolia',
    originalTitle: 'Πρὸς Τιμόθεον Αʹ',
    originalTitleTranslit: 'Pròs Timótheon A',
    originalTitleMeaning: 'First Letter to Timothy (Honoring God)',
    language: 'greek',
    eraLabel: 'Pastoral Epistle (c. 63–65 CE)',
    approxYear: 64,
    chapters: 6,
    primaryLocation: 'Ephesus (House Churches)',
    modernLocation: 'Selçuk, Western Turkey',
    lat: 37.955,
    lon: 27.37,
    waypointKind: 'church',
    summary:
      'Writing like a seasoned mentor to young pastor Timothy left in cosmopolitan Ephesus, Paul counters speculative myths with “sound” (health-giving) teaching whose sole aim is love flowing from a pure heart and sincere faith.',
    passage: {
      reference: '1 Timothy 1:5; 2:5',
      language: 'greek',
      originalText:
        'τὸ δὲ τέλος τῆς παραγγελίας ἐστὶν ἀγάπη ἐκ καθαρᾶς καρδίας... εἷς γὰρ θεός, εἷς καὶ μεσίτης θεοῦ καὶ ἀνθρώπων, ἄνθρωπος Χριστὸς Ἰησοῦς.',
      transliteration:
        'Tò dè télos tē̂s parangelías estìn agápē ek katharâs kardías... heîs gàr theós, heîs kaì mesítēs theoû kaì anthrṓpōn, ánthrōpos Christòs Iēsoûs.',
      lexemes: [
        {
          original: 'ὑγιαινούσῃ',
          transliteration: 'hygiainoúsē',
          literalGloss: 'health-giving / hygienic (1:10)',
          grammar: 'G5198 · Present Active Participle',
          meaning: 'Root of English “hygiene”! “Sound doctrine” in 1 Timothy literally means wholesome, healing teaching that makes communities healthy—not brittle argumentation.',
        },
        {
          original: 'μεσίτης',
          transliteration: 'mesítēs',
          literalGloss: 'mediator / bridge-builder standing in the middle',
          grammar: 'G3316 · Noun (Nom. Sg.)',
          meaning: 'Literally “one who stands in the middle” (mésos), answering Job’s ancient cry for an arbiter who can lay a hand on both God and humanity (Job 9:33)!',
        },
      ],
      preservedNuance:
        'English “sound doctrine” can sound rigid or pedantic, whereas Paul’s Greek verb hygiaínō means “to be healthy / life-giving.” And his test of true teaching (1:5) is unmistakable: its télos (ultimate goal) is agápē—genuine love.',
      historicalContext:
        'Timothy was raised by his Jewish mother Eunice and grandmother Lois in Lystra (2 Tim 1:5) and stationed by Paul to steady Ephesus’s thriving network of house churches.',
      esvText: 'The aim of our charge is love that issues from a pure heart... For there is one God, and there is one mediator between God and men, the man Christ Jesus.',
    },
    trial: {
      prompt: 'What does Paul’s recurring phrase “sound doctrine” (hygiainoúsa didaskalía) literally evoke in Greek?',
      options: [
        'Wholesome, health-giving teaching (root of “hygiene”) whose aim is genuine love',
        'Loud acoustic volume in a synagogue',
        'Secret philosophical riddles reserved for elders',
      ],
      correctIndex: 0,
      insight: 'Illuminated! Healthy gospel teaching always produces tangible love, humility, and care for widows and neighbors.',
    },
  },
  {
    id: '2-timothy',
    order: 55,
    name: '2 Timothy',
    testament: 'new',
    division: 'acts-paul',
    towerId: 'tower-rome',
    originalTitle: 'Πρὸς Τιμόθεον Βʹ',
    originalTitleTranslit: 'Pròs Timótheon B',
    originalTitleMeaning: 'Second Letter to Timothy',
    language: 'greek',
    eraLabel: 'Paul’s Final Roman Dungeon (c. 66–67 CE)',
    approxYear: 66,
    chapters: 4,
    primaryLocation: 'Rome (Mamertine Prison)',
    modernLocation: 'Rome, Italy',
    lat: 41.893,
    lon: 12.484,
    waypointKind: 'trial',
    summary:
      'Paul’s moving last testament from a cold Roman dungeon before Nero’s executioner—asking Timothy to bring his winter cloak and parchment scrolls, passing the torch of “God-breathed” Scripture (theópneustos), and finishing the race with joy.',
    heroPathId: 'paul',
    passage: {
      reference: '2 Timothy 3:16',
      language: 'greek',
      originalText:
        'πᾶσα γραφὴ θεόπνευστος καὶ ὠφέλιμος πρὸς διδασκαλίαν, πρὸς ἐλεγμόν, πρὸς ἐπανόρθωσιν, πρὸς παιδείαν τὴν ἐν δικαιοσύνῃ.',
      transliteration:
        'Pâsa graphḕ theópneustos kaì ōphélimos pròs didaskalían, pròs elegmón, pròs epanórthōsin, pròs paideían tḕn en dikaiosýnē.',
      lexemes: [
        {
          original: 'θεόπνευστος',
          transliteration: 'theópneustos',
          literalGloss: 'God-breathed (Breath of God!)',
          grammar: 'G2315 · Compound Adj. (theós + pnéō)',
          meaning: 'A rare, dazzling Greek compound inspiring the very title of this atlas (“Breath of the Word”)! Not “breathed into” dead letters (Latin inspiratus), but breathed OUT directly from God’s living Breath (pneûma / rûaḥ)!',
        },
        {
          original: 'ἐπανόρθωσιν',
          transliteration: 'epanórthōsin',
          literalGloss: 'setting upright again / restoring straightness',
          grammar: 'G1882 · Noun (Acc. Sg.)',
          meaning: 'Root of “orthopedics”—setting a fallen traveler or fractured limb gently back upright so they can walk again!',
        },
      ],
      preservedNuance:
        'English “inspired” (from Latin inspirare, “breathed into”) subtly reverses Paul’s stunning Greek word theópneustos—literally “God-breathed-out” (expired from God’s own creative Spirit, echoing Genesis 2:7!). And Scripture’s purpose isn’t winning arguments, but restoring fallen people upright (epanórthōsis) for every good work.',
      historicalContext:
        'Written during Nero’s persecution after Rome’s great fire (64 CE); Paul declares “I am bound with chains as a criminal, but the word of God is not bound!” (2:9).',
      esvText: 'All Scripture is breathed out by God and profitable for teaching, for reproof, for correction, and for training in righteousness.',
    },
    trial: {
      prompt: 'What is the literal meaning of Paul’s Greek compound word theópneustos (θεόπνευστος) in 2 Timothy 3:16?',
      options: [
        '“God-breathed / breathed out by God” (theós + pnéō)—linking Scripture directly to God’s living Breath',
        '“Carved in Greek marble”',
        '“Hidden in sealed vaults”',
      ],
      correctIndex: 0,
      insight: 'Illuminated! Theópneustos captures the very soul of “Breath of the Word”—living Scripture breathed by the Spirit of God.',
    },
  },
  {
    id: 'titus',
    order: 56,
    name: 'Titus',
    testament: 'new',
    division: 'acts-paul',
    towerId: 'tower-aegean',
    originalTitle: 'Πρὸς Τίτον',
    originalTitleTranslit: 'Pròs Títon',
    originalTitleMeaning: 'To Titus',
    language: 'greek',
    eraLabel: 'Written for Crete (c. 63–65 CE)',
    approxYear: 64,
    chapters: 3,
    primaryLocation: 'Island of Crete (Gortyn & Fair Havens)',
    modernLocation: 'Crete, Greece',
    lat: 35.14,
    lon: 24.94,
    waypointKind: 'sea',
    summary:
      'Stationed on the rugged Mediterranean island of Crete, Titus is commissioned to organize healthy local elders and cultivate communities whose unmistakable grace and good works make the gospel visibly attractive.',
    passage: {
      reference: 'Titus 2:11–12',
      language: 'greek',
      originalText:
        'Ἐπεφάνη γὰρ ἡ χάρις τοῦ θεοῦ σωτήριος πᾶσιν ἀνθρώποις παιδεύουσα ἡμᾶς.',
      transliteration:
        'Epephánē gàr hē cháris toû theoû sōtḗrios pâsin anthrṓpois paideúousa hēmâs.',
      lexemes: [
        {
          original: 'Ἐπεφάνη',
          transliteration: 'epephánē',
          literalGloss: 'dawned / burst into visible Epiphany',
          grammar: 'G2014 · Aorist Passive Ind. (epiphaínō)',
          meaning: 'Origin of “Epiphany”—used of morning light breaking over the sea or a rescuing king arriving in person.',
        },
        {
          original: 'παιδεύουσα',
          transliteration: 'paideúousa',
          literalGloss: 'mentoring / lovingly training like a child',
          grammar: 'G3811 · Present Active Participle',
          meaning: 'Grace is not a bare pardon slip—it is an active mentor shaping self-controlled, upright, compassionate lives.',
        },
      ],
      preservedNuance:
        'Paul speaks of God’s kindness and philanthropía (3:4—literally “love for humanity!”) appearing in person in Christ, training Crete’s rough port neighborhoods to adorn (kosmō̂sin, root of “cosmetics”!) the gospel through everyday beauty.',
      historicalContext:
        'Crete sat at the crossroads of Mediterranean grain lanes; Paul even quotes the Cretan poet Epimenides (1:12) to engage local culture honestly.',
      esvText: 'For the grace of God has appeared, bringing salvation for all people, training us to renounce ungodliness.',
    },
    trial: {
      prompt: 'What surprising Greek word does Paul use in Titus 3:4 to describe God’s tender rescue of humanity?',
      options: [
        'Philanthropía (φιλανθρωπία)—literally God’s “love for humanity”',
        'Autokratoría—imperial military decree',
        'Apátheia—cold philosophical detachment',
      ],
      correctIndex: 0,
      insight: 'Illuminated! God’s rescuing grace is personal philanthropía that trains communities to shine with good works.',
    },
  },
  {
    id: 'philemon',
    order: 57,
    name: 'Philemon',
    testament: 'new',
    division: 'acts-paul',
    towerId: 'tower-anatolia',
    originalTitle: 'Πρὸς Φιλήμονα',
    originalTitleTranslit: 'Pròs Philḗmona',
    originalTitleMeaning: 'To Philemon (Affectionate)',
    language: 'greek',
    eraLabel: 'Prison Letter from Rome (c. 61 CE)',
    approxYear: 61,
    chapters: 1,
    primaryLocation: 'Colossae (Philemon’s House Church)',
    modernLocation: 'Denizli Province, Turkey',
    lat: 37.76,
    lon: 29.21,
    waypointKind: 'covenant',
    summary:
      'Paul’s shortest, most tender masterpiece—interceding for runaway enslaved man Onesimus by planting gospel dynamite underneath Roman slavery: “Receive him no longer as a bondservant, but as a beloved brother… charge any debt to my account.”',
    passage: {
      reference: 'Philemon 1:15–16',
      language: 'greek',
      originalText:
        'οὐκέτι ὡς δοῦλον ἀλλʼ ὑπὲρ δοῦλον, ἀδελφὸν ἀγαπητόν, μάλιστα ἐμοί, πόσῳ δὲ μᾶλλον σοὶ καὶ ἐν σαρκὶ καὶ ἐν κυρίῳ.',
      transliteration:
        'Oukéti hōs doûlon all’ hypèr doûlon, adelphòn agapētón, málista emoí, pósō dè mâllon soì kaì en sarkì kaì en kyríō.',
      lexemes: [
        {
          original: 'Ὀνήσιμον / εὔχρηστον',
          transliteration: 'Onḗsimon / eúchrēston',
          literalGloss: 'Onesimus (“Useful”) — pun on “formerly useless, now truly useful!”',
          grammar: 'G3682 + G2173 (v. 11)',
          meaning: 'Brilliant Greek pun: the common slave name Onesimus literally meant “Useful”—Paul playfully writes that formerly “Useless” (áchrēstos) has become truly “Useful” (eúchrēstos) in Christ (Christós)!',
        },
        {
          original: 'ἀδελφὸν ἀγαπητόν',
          transliteration: 'adelphòn agapētón',
          literalGloss: 'a beloved brother (full family equality)',
          grammar: 'G80 + G27',
          meaning: 'Subverts the entire Roman master-slave hierarchy from within—calling Philemon to welcome Onesimus just as he would welcome Paul himself, “both in the flesh and in the Lord.”',
        },
      ],
      preservedNuance:
        'English misses the affectionate double pun in v. 11: Onesimus (“Useful”) was once áchrēstos (“useless”), now eúchrēstos (“truly useful” — sounding nearly identical to Christós in Koine pronunciation!). Paul offers to pay Onesimus’s debt himself, enacting substitutionary reconciliation in real life.',
      historicalContext:
        'Read aloud before the entire house church meeting in Philemon’s home in Colossae (v. 2)—gently ensuring public community accountability for Onesimus’s safe welcome.',
      esvText: 'No longer as a bondservant but more than a bondservant, as a beloved brother... both in the flesh and in the Lord.',
    },
    trial: {
      prompt: 'What clever Greek wordplay does Paul weave around the runaway slave Onesimus’s name in Philemon 1:10–11?',
      options: [
        'Onesimus means “Useful”—Paul puns that one once “useless” (áchrēstos) is now truly “useful” (eúchrēstos) in Christ',
        'Onesimus means “Sailor”—referring to his voyage across Crete',
        'Onesimus means “Scribe”—referring to writing Romans',
      ],
      correctIndex: 0,
      insight: 'Illuminated! Paul dismantles dehumanizing hierarchy through incarnate brotherhood and radical generosity.',
    },
  },
];
