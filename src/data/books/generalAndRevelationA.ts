import type { BibleBookEntry } from '../../types/bible';

/**
 * Checkpoint 6C: General Epistles Part I (Hebrews through 1 John — Books 58–62)
 * Polytonic Koine Greek first, preserved nuances, concise attributed ESV key phrase.
 */
export const GENERAL_EPISTLES_A_BOOKS: BibleBookEntry[] = [
  {
    id: 'hebrews',
    order: 58,
    name: 'Hebrews',
    testament: 'new',
    division: 'general-revelation',
    towerId: 'tower-rome',
    originalTitle: 'Πρὸς Ἑβραίους',
    originalTitleTranslit: 'Pròs Hebraíous',
    originalTitleMeaning: 'To the Hebrews (A Word of Exhortation)',
    language: 'greek',
    eraLabel: 'Pre-70 CE · Written for Italian / Diaspora Jewish Believers',
    approxYear: 65,
    chapters: 13,
    primaryLocation: 'Jerusalem Sanctuary Typology & Rome',
    modernLocation: 'Rome / Jerusalem Diaspora',
    lat: 41.88,
    lon: 12.53,
    waypointKind: 'temple',
    summary:
      'Written in the most polished rhetorical Greek of the New Testament, Hebrews encourages weary Jewish believers tempted to drift back—showing Jesus as better than angels, Moses, and temporary animal sacrifices, our compassionate Great High Priest.',
    passage: {
      reference: 'Hebrews 4:15–16; 11:1',
      language: 'greek',
      originalText:
        'οὐ γὰρ ἔχομεν ἀρχιερέα μὴ δυνάμενον συμπαθῆσαι ταῖς ἀσθενείαις ἡμῶν... Ἔστιν δὲ πίστις ἐλπιζομένων ὑπόστασις, πραγμάτων ἔλεγχος οὐ βλεπομένων.',
      transliteration:
        'Ou gàr échomen archieréa mḕ dynámenon sympathē̂sai taîs astheneíais hēmō̂n... Éstin dè pístis elpizoménōn hypóstasis, pragmátōn élenchos ou blepoménōn.',
      lexemes: [
        {
          original: 'συμπαθῆσαι',
          transliteration: 'sympathē̂sai',
          literalGloss: 'to suffer-alongside / feel with (sympathy)',
          grammar: 'G4834 · Aorist Active Infinitive',
          meaning: 'From sýn (“together with”) + páschō (“to suffer”)—not detached pity from afar, but a High Priest who has genuinely felt our fragile human pain.',
        },
        {
          original: 'ὑπόστασις',
          transliteration: 'hypóstasis',
          literalGloss: 'solid foundation / title deed / assurance',
          grammar: 'G5287 · Noun (Nom. Sg.)',
          meaning: 'Found on ancient Greek papyrus legal documents for a property title deed! Faith is not wishful denial—it is the firm foundation guaranteeing unseen promises.',
        },
      ],
      preservedNuance:
        'In Hebrews 12:1, the heroes of chapter 11 (Abraham, Moses, Rahab, David!) form a “cloud of witnesses” (néphos martýrōn)—not merely spectators watching us from the stands, but fellow pilgrims testifying by their own Hero’s Paths that God is faithful!',
      historicalContext:
        'Composed while Temple sacrifices were still ongoing in Jerusalem (present tense in 10:1–2), before 70 CE, greeting believers from “those who come from Italy” (13:24).',
      esvText: 'We do not have a high priest who is unable to sympathize with our weaknesses... Now faith is the assurance of things hoped for, the conviction of things not seen.',
    },
    trial: {
      prompt: 'How was the Greek noun hypóstasis (ὑπόστασις, “assurance” in Hebrews 11:1) used in everyday first-century legal papyri?',
      options: [
        'As a legal title deed or solid foundation guaranteeing rightful ownership of something promised',
        'As a vague rumor without evidence',
        'As an ornament worn on a priestly robe',
      ],
      correctIndex: 0,
      insight: 'Illuminated! Biblical faith is anchored confidence in God’s proven character, never blind wishful thinking.',
    },
  },
  {
    id: 'james',
    order: 59,
    name: 'James',
    testament: 'new',
    division: 'general-revelation',
    towerId: 'tower-zion',
    originalTitle: 'Ἰακώβου',
    originalTitleTranslit: 'Iakṓbou',
    originalTitleMeaning: 'Of Jacob / James (Brother of Jesus)',
    language: 'greek',
    eraLabel: 'Early Jerusalem Church (c. 45–49 CE)',
    approxYear: 47,
    chapters: 5,
    primaryLocation: 'Jerusalem (Mother Church)',
    modernLocation: 'Mount Zion, Jerusalem',
    lat: 31.772,
    lon: 35.228,
    waypointKind: 'city',
    summary:
      'Echoing Proverbs and the Sermon on the Mount with punchy, concrete metaphors (mirrors, ships’ rudders, wildfire sparks, fading wildflowers), James—leader of the Jerusalem church—insists living faith shows up in tamed speech and active care for the poor.',
    passage: {
      reference: 'James 1:22; 2:17',
      language: 'greek',
      originalText:
        'Γίνεσθε δὲ ποιηταὶ λόγου καὶ μὴ μόνον ἀκροαταὶ... οὕτως καὶ ἡ πίστις, ἐὰν μὴ ἔχῃ ἔργα, νεκρά ἐστιν καθʼ ἑαυτήν.',
      transliteration:
        'Gínesthe dè poiētaì lógou kaì mḕ mónon akroataí... hoútōs kaì hē pístis, eàn mḕ échē érga, nekrá estin kath’ heautḗn.',
      lexemes: [
        {
          original: 'Ἰάκωβος',
          transliteration: 'Iákōbos',
          literalGloss: 'Jacob (original name behind English “James”!)',
          grammar: 'G2385 · Proper Noun',
          meaning: 'Hidden in English translation! In Greek his name is literally Jacob (Hebrew Yaʿăqōḇ)—addressing “the twelve tribes in the Dispersion” (1:1) with vivid patriarchal resonance.',
        },
        {
          original: 'ποιηταὶ λόγου',
          transliteration: 'poiētaì lógou',
          literalGloss: 'doers / makers / “poets” of the Word',
          grammar: 'G4163 + G3056',
          meaning: 'Contrasts passive lecture-hall auditors (akroataí) with active practitioners who embody Jesus’ teaching—mirroring Hebrew šemaʿ (“hear and do”).',
        },
      ],
      preservedNuance:
        'English “James” masks the fact that the author’s real name was Jacob (Iákōbos)—Jesus’ own brother leading the Jerusalem congregation! His contrast between passive listeners (akroataí) and active “doers” (poiētaí) translates Hebrew šemaʿ straight into practical ethics.',
      historicalContext:
        'Probably the earliest New Testament book written (late 40s CE), addressing scattered Jewish believers facing exploitation by wealthy landowners.',
      esvText: 'But be doers of the word, and not hearers only... So also faith by itself, if it does not have works, is dead.',
    },
    trial: {
      prompt: 'What original Hebrew/Greek name was anglicized into “James” (Iákōbos, Ἰάκωβος) in English Bibles?',
      options: [
        'Jacob (Yaʿăqōḇ)—linking the author’s greeting directly to “the twelve tribes in the Dispersion”',
        'Joshua (Yehôšuaʿ)',
        'Jonah (Yônāh)',
      ],
      correctIndex: 0,
      insight: 'Illuminated! Reading “Jacob, a servant of God and of the Lord Jesus Christ” immediately restores the letter’s Jewish wisdom texture.',
    },
  },
  {
    id: '1-peter',
    order: 60,
    name: '1 Peter',
    testament: 'new',
    division: 'general-revelation',
    towerId: 'tower-anatolia',
    originalTitle: 'Πέτρου Αʹ',
    originalTitleTranslit: 'Pétrou A',
    originalTitleMeaning: 'First Letter of Peter (Rock)',
    language: 'greek',
    eraLabel: 'Written from Rome (“Babylon”) c. 62–64 CE',
    approxYear: 63,
    chapters: 5,
    primaryLocation: 'Pontus, Galatia, Cappadocia, Asia & Bithynia',
    modernLocation: 'Northern & Central Turkey (Anatolia)',
    lat: 40.55,
    lon: 34.95,
    waypointKind: 'trial',
    summary:
      'Addressed to marginalized “elect exiles” scattered across five Anatolian provinces, Simon Peter reimagines believers as a living spiritual temple—answering slander not with retaliation, but with resilient hope and gentleness.',
    heroPathId: 'peter',
    passage: {
      reference: '1 Peter 2:9',
      language: 'greek',
      originalText:
        'ὑμεῖς δὲ γένος ἐκλεκτόν, βασίλειον ἱεράτευμα, ἔθνος ἅγιον, λαὸς εἰς περιποίησιν, ὅπως τὰς ἀρετὰς ἐξαγγείλητε τοῦ ἐκ σκότους ὑμᾶς καλέσαντος εἰς τὸ θαυμαστὸν αὐτοῦ φῶς.',
      transliteration:
        'Hymeîs dè génos eklektón, basíleion hieráteuma, éthnos hágion, laòs eis peripoíēsin, hópōs tàs aretàs exangeílēte toû ek skótous hymâs kalésantos eis tò thaumastòn autoû phō̂s.',
      lexemes: [
        {
          original: 'βασίλειον ἱεράτευμα',
          transliteration: 'basíleion hieráteuma',
          literalGloss: 'a royal priesthood (Sinai Exodus 19:6!)',
          grammar: 'G934 + G2406',
          meaning: 'Directly quotes the Greek Septuagint of Exodus 19:6—applying Israel’s Mount Sinai vocation to Gentile and Jewish believers alike across Asia Minor.',
        },
        {
          original: 'παρεπιδήμοις',
          transliteration: 'parepidḗmois',
          literalGloss: 'resident sojourners / visiting pilgrims (1:1)',
          grammar: 'G3927 · Adj. (Dat. Pl.)',
          meaning: 'Travelers passing through a foreign province whose allegiance lies in heaven’s kingdom—yet called to bless their neighbors.',
        },
      ],
      preservedNuance:
        'Peter closes his letter from “she who is at Babylon” (5:13)—using Israel’s ancient code name for exile to refer to imperial Rome, uniting Anatolian churches with Abraham and Daniel as faithful pilgrims in a strange land.',
      historicalContext:
        'Sent via Silvanus (Silas, Paul’s former co-worker!) along a circular Roman road loop beginning at Pontus on the Black Sea coast.',
      esvText: 'But you are a chosen race, a royal priesthood, a holy nation, a people for his own possession, that you may proclaim the excellencies of him who called you out of darkness into his marvelous light.',
    },
    trial: {
      prompt: 'Which pivotal Old Testament covenant moment does Peter quote in 1 Peter 2:9 (“a royal priesthood, a holy nation”)?',
      options: [
        'Mount Sinai (Exodus 19:6), extending Israel’s priestly calling to represent God’s light to the nations',
        'The Tower of Babel (Genesis 11)',
        'Jonah’s voyage from Joppa',
      ],
      correctIndex: 0,
      insight: 'Illuminated! The fisherman from Galilee weaves Exodus, Isaiah 53, and Psalm 34 into unshakable hope for persecuted pilgrims.',
    },
  },
  {
    id: '2-peter',
    order: 61,
    name: '2 Peter',
    testament: 'new',
    division: 'general-revelation',
    towerId: 'tower-rome',
    originalTitle: 'Πέτρου Βʹ',
    originalTitleTranslit: 'Pétrou B',
    originalTitleMeaning: 'Second Letter of Peter',
    language: 'greek',
    eraLabel: 'Peter’s Farewell Testament (c. 64–67 CE)',
    approxYear: 65,
    chapters: 3,
    primaryLocation: 'Rome (Final Testimony)',
    modernLocation: 'Rome, Italy',
    lat: 41.915,
    lon: 12.46,
    waypointKind: 'covenant',
    summary:
      'Knowing his “tent” (body) will soon be laid aside, Peter recalls hearing the Father’s voice on the Mount of Transfiguration, warns against cynical scoffers, and reminds believers that God’s seeming delay is actually patient mercy welcoming repentance.',
    heroPathId: 'peter',
    passage: {
      reference: '2 Peter 3:9',
      language: 'greek',
      originalText:
        'οὐ βραδύνει κύριος τῆς ἐπαγγελίας, ὥς τινες βραδύτητα ἡγοῦνται, ἀλλὰ μακροθυμεῖ εἰς ὑμᾶς μὴ βουλόμενός τινας ἀπολέσθαι ἀλλὰ πάντας εἰς μετάνοιαν χωρῆσαι.',
      transliteration:
        'Ou bradýnei kýrios tē̂s epangelías, hṓs tines bradýtēta hēgoûntai, allà makrothymeî eis hymâs mḕ boulómenós tinas apolésthai allà pántas eis metánoian chōrē̂sai.',
      lexemes: [
        {
          original: 'μακροθυμεῖ',
          transliteration: 'makrothymeî',
          literalGloss: 'is extraordinarily patient / long-tempered',
          grammar: 'G3114 · Present Active Ind.',
          meaning: 'The Greek equivalent of Hebrew ʾereḵ ʾappayim (“slow to anger” from Exod 34:6 and Jonah 4:2)! History’s open horizon is mercy, not neglect.',
        },
        {
          original: 'σκηνώματι',
          transliteration: 'skēnṓmati',
          literalGloss: 'portable tent (1:13–14, Peter’s mortal body)',
          grammar: 'G4638 · Noun (Dat. Sg.)',
          meaning: 'Just as Peter once offered to build tents on the Transfiguration mountain, he calls his own earthly life a temporary tent before his coming “exodus” (éxodos, 1:15)!',
        },
      ],
      preservedNuance:
        'Notice 2 Peter 3:15–16 already treats Paul’s letters as “the other Scriptures” (graphás)—while candidly admitting some things in Paul are “hard to understand”! And in 3:9, what cynics misread as slowness (bradýtēs) is actually God’s macro-patience (makrothymeî).',
      historicalContext:
        'Composed shortly before Peter’s martyrdom in Rome under Emperor Nero, anchoring faith in apostolic eyewitness testimony rather than “cleverly devised myths” (1:16).',
      esvText: 'The Lord is not slow to fulfill his promise as some count slowness, but is patient toward you, not wishing that any should perish, but that all should reach repentance.',
    },
    trial: {
      prompt: 'How does 2 Peter 3:9 reframe what skeptics call the Lord’s “slowness” (bradýtēs)?',
      options: [
        'As active divine patience (makrothymeî), holding open the door so more people may come to repentance',
        'As forgetfulness caused by the passing of centuries',
        'As proof that the promise was canceled',
      ],
      correctIndex: 0,
      insight: 'Illuminated! God’s patience is redemptive space—calling believers to grow in grace while awaiting new heavens and a new earth.',
    },
  },
  {
    id: '1-john',
    order: 62,
    name: '1 John',
    testament: 'new',
    division: 'general-revelation',
    towerId: 'tower-anatolia',
    originalTitle: 'Ἰωάννου Αʹ',
    originalTitleTranslit: 'Iōánnou A',
    originalTitleMeaning: 'First Letter of John',
    language: 'greek',
    eraLabel: 'Written from Ephesus (c. 85–95 CE)',
    approxYear: 90,
    chapters: 5,
    primaryLocation: 'Ephesus & Asian House Churches',
    modernLocation: 'Western Turkey (Izmir / Selçuk)',
    lat: 37.92,
    lon: 27.32,
    waypointKind: 'covenant',
    summary:
      'In crystalline, hypnotic prose weaving light, truth, and love, the aged eyewitness assures shaken churches that the Word of life was genuinely touched and seen in flesh—declaring “God is love” and grounding assurance in loving our neighbor visibly.',
    heroPathId: 'john-patmos',
    passage: {
      reference: '1 John 4:8, 19',
      language: 'greek',
      originalText:
        'ὁ μὴ ἀγαπῶν οὐκ ἔγνω τὸν θεόν, ὅτι ὁ θεὸς ἀγάπη ἐστίν... ἡμεῖς ἀγαπῶμεν, ὅτι αὐτὸς πρῶτος ἠγάπησεν ἡμᾶς.',
      transliteration:
        'Ho mḕ agapō̂n ouk égnō tòn theón, hóti ho theòs agápē estín... hēmeîs agapō̂men, hóti autòs prō̂tos ēgápēsen hēmâs.',
      lexemes: [
        {
          original: 'ὁ θεὸς ἀγάπη ἐστίν',
          transliteration: 'ho theòs agápē estín',
          literalGloss: 'God is love (nature, not reversible cliché)',
          grammar: 'G2316 + G26',
          meaning: 'Because ho theós has the definite article while agápē does not, Greek grammar distinguishes “God IS love” (His very character) from “love is God” (human sentiment deified).',
        },
        {
          original: 'πρῶτος ἠγάπησεν',
          transliteration: 'prō̂tos ēgápēsen',
          literalGloss: 'first loved (decisive initiating action)',
          grammar: 'G4413 + G25 · Aorist Active Ind.',
          meaning: 'Greek aorist points straight to the historical cross (4:10): human love is always an echo responding to God’s prior initiating gift.',
        },
      ],
      preservedNuance:
        'John opens with sensory eyewitness shock (1:1)—“what we have heard, seen with our eyes, and touched with our hands!”—directly refuting early proto-Gnostic teachers who claimed Jesus only seemed physical, while insisting that unseen love for God is proven only by tangible love for visible brothers and sisters.',
      historicalContext:
        'Circulated among the churches of Roman Asia centered around Ephesus after a painful split left remaining believers questioning their assurance.',
      esvText: 'Anyone who does not love does not know God, because God is love... We love because he first loved us.',
    },
    trial: {
      prompt: 'How does Greek definite-article grammar in 1 John 4:8 (ho theòs agápē estín) clarify the statement “God is love”?',
      options: [
        'It defines God’s very essence as self-giving love (demonstrated at the cross), rather than equating every human feeling with God',
        'It implies love only exists in philosophical abstraction',
        'It reverses the sentence to mean human affection created the universe',
      ],
      correctIndex: 0,
      insight: 'Illuminated! In 1 John, love is never vague sentiment—it is measured by the cross and lived out in open-handed care.',
    },
  },
];
