import type { BibleBookEntry } from '../../types/bible';

/**
 * Checkpoint 6D: Final Four Books (2 John, 3 John, Jude, Revelation — Books 63–66)
 * Completes ALL 66 BOOKS OF THE BIBLE!
 */
export const GENERAL_EPISTLES_B_BOOKS: BibleBookEntry[] = [
  {
    id: '2-john',
    order: 63,
    name: '2 John',
    testament: 'new',
    division: 'general-revelation',
    towerId: 'tower-anatolia',
    originalTitle: 'Ἰωάννου Βʹ',
    originalTitleTranslit: 'Iōánnou B',
    originalTitleMeaning: 'Second Letter of John',
    language: 'greek',
    eraLabel: 'Written from Ephesus (c. 90 CE)',
    approxYear: 90,
    chapters: 1,
    primaryLocation: 'Smyrna / Asian Sister Church',
    modernLocation: 'Izmir, Western Turkey',
    lat: 38.423,
    lon: 27.142,
    waypointKind: 'church',
    summary:
      'A crisp single-sheet papyrus postcard from “the Elder” to a sister congregation (“the elect lady and her children”), holding truth and love in inseparable harmony while warning against traveling deceivers who deny Jesus came in real flesh.',
    passage: {
      reference: '2 John 1:6',
      language: 'greek',
      originalText:
        'καὶ αὕτη ἐστὶν ἡ ἀγάπη, ἵνα περιπατῶμεν κατὰ τὰς ἐντολὰς αὐτοῦ.',
      transliteration:
        'Kaì haútē estìn hē agápē, hína peripatō̂men katà tàs entolàs autoû.',
      lexemes: [
        {
          original: 'περιπατῶμεν',
          transliteration: 'peripatō̂men',
          literalGloss: 'we keep walking along the way',
          grammar: 'G4043 · Present Active Subjunctive',
          meaning: 'Reflects the Hebrew metaphor halāḵāh (“walking / way of life”)—truth and love aren’t theories pinned on a wall; they are a road you walk step by step.',
        },
        {
          original: 'ἀλήθεια / ἀγάπη',
          transliteration: 'alḗtheia / agápē',
          literalGloss: 'truth and love (woven throughout vv. 1–6)',
          grammar: 'G225 + G26',
          meaning: 'Love without truth loses its anchor in the incarnate Christ; truth without love turns harsh and barren.',
        },
      ],
      preservedNuance:
        'The Elder closes (v. 12) refusing to write more with “paper (chártēs = papyrus sheet) and ink,” longing instead to speak “mouth to mouth” (stóma pròs stóma, echoing Numbers 12:8!)—an intimate reminder that letters serve real embodied fellowship.',
      historicalContext:
        'Fits neatly on a single standard Greco-Roman papyrus sheet (about 250 Greek words), carried by couriers across western Asia Minor.',
      esvText: 'And this is love, that we walk according to his commandments.',
    },
    trial: {
      prompt: 'What Jewish idiom lies behind John’s repeated Greek verb peripatéō (περιπατέω, “to walk”) in 2 John 1:6?',
      options: [
        'Everyday moral conduct lived step by step along God’s way (Hebrew hālaḵ)',
        'A literal pilgrimage march required every winter',
        'A Roman military patrol formation',
      ],
      correctIndex: 0,
      insight: 'Illuminated! Walking in truth and walking in love are two strides of the very same path.',
    },
  },
  {
    id: '3-john',
    order: 64,
    name: '3 John',
    testament: 'new',
    division: 'general-revelation',
    towerId: 'tower-anatolia',
    originalTitle: 'Ἰωάννου Γʹ',
    originalTitleTranslit: 'Iōánnou G',
    originalTitleMeaning: 'Third Letter of John',
    language: 'greek',
    eraLabel: 'Written from Ephesus (c. 90 CE)',
    approxYear: 90,
    chapters: 1,
    primaryLocation: 'Pergamum / Asian House Church',
    modernLocation: 'Bergama, Izmir Province, Turkey',
    lat: 39.121,
    lon: 27.18,
    waypointKind: 'church',
    summary:
      'The shortest book of the Bible by word count gives a vivid snapshot of first-century hospitality: praising generous Gaius for welcoming traveling gospel workers, confronting power-hungry Diotrephes, and commending faithful Demetrius.',
    passage: {
      reference: '3 John 1:4, 8',
      language: 'greek',
      originalText:
        'μειζοτέραν τούτων οὐκ ἔχω χαράν, ἵνα ἀκούω τὰ ἐμὰ τέκνα ἐν τῇ ἀληθείᾳ περιπατοῦντα... ἵνα συνεργοὶ γινώμεθα τῇ ἀληθείᾳ.',
      transliteration:
        'Meizotéran toútōn ouk échō charán, hína akoúō tà emà tékna en tē̂ alētheíā peripatoûnta... hína synergoì ginṓmetha tē̂ alētheíā.',
      lexemes: [
        {
          original: 'συνεργοὶ',
          transliteration: 'synergoí',
          literalGloss: 'co-workers / partners in labor (synergy)',
          grammar: 'G4904 · Adj. (Nom. Pl.)',
          meaning: 'Root of English “synergy”! Opening one’s home and table to strangers traveling for the gospel makes an ordinary host an equal co-worker with the truth.',
        },
        {
          original: 'φιλοπρωτεύων',
          transliteration: 'philoprōteúōn',
          literalGloss: 'loving to be number one (v. 9, Diotrephes)',
          grammar: 'G5383 · Present Active Participle',
          meaning: 'A rare, razor-sharp Greek word coined for ego-driven control—contrasting Diotrephes’s turf-guarding with Gaius’s open-hearted hospitality.',
        },
      ],
      preservedNuance:
        '2 John warned against hosting false teachers who deny Christ; 3 John balances it by rebuking Diotrephes for slamming doors on genuine missionaries—showing how discernment and radical hospitality walk hand in hand.',
      historicalContext:
        'Ancient Greco-Roman inns were notoriously unsafe and expensive; the early Christian mission depended entirely on trusted households opening their rooms to traveling messengers.',
      esvText: 'I have no greater joy than to hear that my children are walking in the truth... that we may be fellow workers for the truth.',
    },
    trial: {
      prompt: 'How does 3 John 1:8 describe ordinary hosts like Gaius who welcome and equip traveling gospel messengers?',
      options: [
        'As synergoí (συνεργοί, “fellow workers / partners”) for the truth',
        'As silent spectators outside the mission',
        'As paid imperial tax officials',
      ],
      correctIndex: 0,
      insight: 'Illuminated! Simple hospitality turns every open dinner table into a vital outpost of God’s kingdom.',
    },
  },
  {
    id: 'jude',
    order: 65,
    name: 'Jude',
    testament: 'new',
    division: 'general-revelation',
    towerId: 'tower-zion',
    originalTitle: 'Ἰούδα',
    originalTitleTranslit: 'Ioúda',
    originalTitleMeaning: 'Of Judah / Jude (Praise)',
    language: 'greek',
    eraLabel: 'Mid-First Century (c. 60–80 CE)',
    approxYear: 68,
    chapters: 1,
    primaryLocation: 'Judea / Jewish-Christian Diaspora',
    modernLocation: 'Jerusalem / Eastern Levant',
    lat: 31.762,
    lon: 35.215,
    waypointKind: 'covenant',
    summary:
      'Written by Judah (Jude), brother of James and Jesus, this compact, thunderous letter urges believers to contend earnestly for the authentic faith with mercy toward doubters—closing in one of the grandest doxologies in all Scripture.',
    passage: {
      reference: 'Jude 1:24–25',
      language: 'greek',
      originalText:
        'Τῷ δὲ δυναμένῳ φυλάξαι ὑμᾶς ἀπταίστους καὶ στῆσαι κατενώπιον τῆς δόξης αὐτοῦ ἀμώμους ἐν ἀγαλλιάσει, μόνῳ θεῷ σωτῆρι ἡμῶν... δόξα, μεγαλωσύνη, κράτος καὶ ἐξουσία.',
      transliteration:
        'Tō̂ dè dynaménō phyláxai hymâs aptaístous kaì stē̂sai katenṓpion tē̂s dóxēs autoû amṓmous en agalliásei, mónō theō̂ sōtē̂ri hēmō̂n... dóxa, megalōsýnē, krátos kaì exousía.',
      lexemes: [
        {
          original: 'ἀπταίστους',
          transliteration: 'aptaístous',
          literalGloss: 'sure-footed / without stumbling',
          grammar: 'G679 · Adj. (Acc. Pl.)',
          meaning: 'Used in classical Greek of sure-footed mountain horses climbing rocky switchbacks without slipping—God Himself steadies our steps along steep trails!',
        },
        {
          original: 'ἀγαλλιάσει',
          transliteration: 'agalliásei',
          literalGloss: 'exuberant, leaping joy',
          grammar: 'G20 · Noun (Dat. Sg.)',
          meaning: 'Not fearful tiptoeing into God’s glory, but radiant, irrepressible joy as He presents us blameless!',
        },
      ],
      preservedNuance:
        'Notice the pastoral balance in vv. 21–23 right before the doxology: “keep yourselves in the love of God” and “have mercy on those who doubt” (diakrinoménous)—contending for truth never justifies cruelty toward struggling questioners.',
      historicalContext:
        'Jude humbly identifies himself as “servant of Jesus Christ and brother of James” rather than trading on biological kinship with Jesus, weaving rich Jewish Second-Temple imagery throughout.',
      esvText: 'Now to him who is able to keep you from stumbling and to present you blameless before the presence of his glory with great joy.',
    },
    trial: {
      prompt: 'What mountain-trail image is captured by the rare Greek adjective aptaístous (ἀπταίστους, “from stumbling”) in Jude 1:24?',
      options: [
        'Sure-footed steadiness along steep, treacherous terrain—kept upright by God’s power',
        'Sailing with lowered anchors in calm harbors',
        'Sleeping undisturbed in a walled palace',
      ],
      correctIndex: 0,
      insight: 'Illuminated! Jude ends not in anxiety about false teachers, but in radiant confidence in the God who keeps His pilgrims sure-footed.',
    },
  },
  {
    id: 'revelation',
    order: 66,
    name: 'Revelation',
    testament: 'new',
    division: 'general-revelation',
    towerId: 'tower-aegean',
    originalTitle: 'Ἀποκάλυψις Ἰωάννου',
    originalTitleTranslit: 'Apokálypsis Iōánnou',
    originalTitleMeaning: 'Unveiling / Disclosure of Jesus Christ',
    language: 'greek',
    eraLabel: 'Exile on Patmos (c. 95 CE)',
    approxYear: 95,
    chapters: 22,
    primaryLocation: 'Isle of Patmos & Seven Churches of Asia',
    modernLocation: 'Patmos, Dodecanese Islands, Greece',
    lat: 37.314,
    lon: 26.547,
    waypointKind: 'sea',
    summary:
      'The magnificent capstone of all 66 books: exiled on rocky Patmos, John pulls back the curtain (apokálypsis) on Roman empire, reveals the slain-yet-standing Lamb at the center of heaven’s throne, and sees Eden restored as heaven descends to renew earth forever.',
    heroPathId: 'john-patmos',
    passage: {
      reference: 'Revelation 21:3–5',
      language: 'greek',
      originalText:
        'Ἰδοὺ ἡ σκηνὴ τοῦ θεοῦ μετὰ τῶν ἀνθρώπων, καὶ σκηνώσει μετʼ αὐτῶν... καὶ ἐξαλείψει πᾶν δάκρυον ἐκ τῶν ὀφθαλμῶν αὐτῶν... Ἰδοὺ καινὰ ποιῶ πάντα.',
      transliteration:
        'Idoù hē skēnḕ toû theoû metà tō̂n anthrṓpōn, kaì skēnṓsei met’ autō̂n... kaì exaleípsei pân dákryon ek tō̂n ophthalmō̂n autō̂n... Idoù kainà poiō̂ pánta.',
      lexemes: [
        {
          original: 'σκηνὴ / σκηνώσει',
          transliteration: 'skēnḗ / skēnṓsei',
          literalGloss: 'Tabernacle / will pitch His tent with humanity',
          grammar: 'G4633 + G4637 (Future Active)',
          meaning: 'Completes the grand arc from Genesis 3, Exodus 40, and John 1:14! Humans do not escape up into disembodied clouds—God’s dwelling descends so heaven and earth reunite forever!',
        },
        {
          original: 'καινὰ',
          transliteration: 'kainá',
          literalGloss: 'renewed / freshly transformed (NOT discarded!)',
          grammar: 'G2537 · Adj. (Acc. Pl.)',
          meaning: 'Greek distinguishes néos (brand new in time, replacing trash) from kainós (qualitatively renewed, healed, transformed)! Notice God says “I am making all things NEW (kainá),” NOT “I am making all new things”!',
        },
        {
          original: 'Ἀποκάλυψις',
          transliteration: 'Apokálypsis',
          literalGloss: 'unveiling / pulling back the curtain (1:1)',
          grammar: 'G602 · Noun (Nom. Sg.)',
          meaning: 'Popular culture turned “apocalypse” into doom, yet Greek apokálypsis simply means pulling back the curtain to reveal what is truly real: the Lamb has conquered!',
        },
      ],
      preservedNuance:
        'Every thread from Genesis 1–3 returns healed in Revelation 21–22: the Tree of Life blooms on both banks of the river, every tear is wiped personally from every face, and the Greek adjective kainá promises God is NOT throwing creation in the trash—He is renewing all things (kainà poiō̂ pánta)!',
      historicalContext:
        'Sent as a circular scroll across the real Roman postal road loop linking seven Asian cities—Ephesus, Smyrna, Pergamum, Thyatira, Sardis, Philadelphia, and Laodicea—under imperial cult pressure.',
      esvText: 'Behold, the dwelling place of God is with man. He will dwell with them... He will wipe away every tear from their eyes... Behold, I am making all things new.',
    },
    trial: {
      prompt: 'What crucial difference does the Greek adjective kainá (καινά) reveal in “Behold, I am making all things new” (Revelation 21:5)?',
      options: [
        'Kainós signifies qualitative renewal and healing of creation—God renews all things rather than discarding earth',
        'It means heaven will remain permanently separated from humanity',
        'It predicts the permanent end of the Tree of Life',
      ],
      correctIndex: 0,
      insight: 'Illuminated! All 66 books come full circle: from Eden’s garden and Abraham’s first step to heaven and earth reunited in eternal šālôm.',
    },
  },
];
