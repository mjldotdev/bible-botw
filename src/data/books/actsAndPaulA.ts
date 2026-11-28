import type { BibleBookEntry } from '../../types/bible';

/**
 * Checkpoint 6A: Acts & Paul's Major Epistles (Acts through Philippians — Books 44–50)
 * Polytonic Koine Greek first, preserved nuances, concise attributed ESV citations.
 */
export const ACTS_AND_PAUL_A_BOOKS: BibleBookEntry[] = [
  {
    id: 'acts',
    order: 44,
    name: 'Acts',
    testament: 'new',
    division: 'acts-paul',
    towerId: 'tower-anatolia',
    originalTitle: 'Πράξεις Ἀποστόλων',
    originalTitleTranslit: 'Práxeis Apostólōn',
    originalTitleMeaning: 'Acts of the Sent Ones (Apostles)',
    language: 'greek',
    eraLabel: 'c. 30–62 CE · Jerusalem to Rome',
    approxYear: 48,
    chapters: 28,
    primaryLocation: 'Antioch on the Orontes & Jerusalem',
    modernLocation: 'Antakya, Hatay, Turkey',
    lat: 36.202,
    lon: 36.161,
    waypointKind: 'church',
    summary:
      'Luke’s gripping sequel traces the Spirit’s unstoppable expansion from an upper room in Jerusalem through Samaria, Damascus, Antioch, Cyprus, Anatolia, and Greece all the way to Paul’s rented house in Rome—ending wide open with “unhindered” witness.',
    heroPathId: 'paul',
    passage: {
      reference: 'Acts 1:8',
      language: 'greek',
      originalText:
        'ἀλλὰ λήμψεσθε δύναμιν ἐπελθόντος τοῦ ἁγίου πνεύματος ἐφʼ ὑμᾶς καὶ ἔσεσθέ μου μάρτυρες ἔν τε Ἰερουσαλὴμ καὶ ἐν πάσῃ τῇ Ἰουδαίᾳ καὶ Σαμαρείᾳ καὶ ἕως ἐσχάτου τῆς γῆς.',
      transliteration:
        'Allà lḗmpsesthe dýnamin epelthóntos toû hagíou pneúmatos eph’ hymâs kaì ésesthe mou mártyres én te Ierousalḕm kaì en pásē tē̂ Ioudaíā kaì Samareíā kaì héōs eschátou tē̂s gē̂s.',
      lexemes: [
        {
          original: 'μάρτυρες',
          transliteration: 'mártyres',
          literalGloss: 'eyewitnesses (origin of “martyr”)',
          grammar: 'G3144 · Noun (Nom. Pl.)',
          meaning: 'Originally a courtroom eyewitness testifying to what they saw and heard; because early witnesses refused to recant under Roman execution, the word eventually gained the sense “martyr.”',
        },
        {
          original: 'δύναμιν',
          transliteration: 'dýnamin',
          literalGloss: 'enabling power / spiritual vitality',
          grammar: 'G1411 · Noun (Acc. Sg.)',
          meaning: 'Not explosive coercion (despite English “dynamite” sharing its root!), but Spirit-given courage to love enemies and cross ethnic boundaries.',
        },
      ],
      preservedNuance:
        'Acts 1:8 serves as the exact geographic outline of the entire 28-chapter scroll: Jerusalem (chs. 1–7) → Judea & Samaria (chs. 8–12) → ends of the earth / Rome (chs. 13–28). Notice also the final word of the whole book (28:31): akōlýtōs (“unhindered!”).',
      historicalContext:
        'Spoken on the Mount of Olives forty days after the Resurrection; Antioch (36.2°N) soon became the multi-ethnic launching pad where disciples were first nicknamed “Christians” (Acts 11:26).',
      esvText: 'You will receive power when the Holy Spirit has come upon you, and you will be my witnesses.',
    },
    trial: {
      prompt: 'How does Acts 1:8 function geographically across the 28 chapters of Acts?',
      options: [
        'It maps the expanding ripples of the book itself: Jerusalem → Judea & Samaria → across the Mediterranean to Rome',
        'It forbids the apostles from sailing outside Galilee',
        'It lists the twelve tribes returning to Babylon',
      ],
      correctIndex: 0,
      insight: 'Illuminated! You can trace Acts 1:8 literally on our map using both Peter’s and Paul’s Hero’s Paths.',
    },
  },
  {
    id: 'romans',
    order: 45,
    name: 'Romans',
    testament: 'new',
    division: 'acts-paul',
    towerId: 'tower-rome',
    originalTitle: 'Πρὸς Ῥωμαίους',
    originalTitleTranslit: 'Pròs Rhōmaíous',
    originalTitleMeaning: 'To the Romans',
    language: 'greek',
    eraLabel: 'Written from Corinth (c. 57 CE)',
    approxYear: 57,
    chapters: 16,
    primaryLocation: 'Rome (Imperial Capital)',
    modernLocation: 'Rome, Italy',
    lat: 41.903,
    lon: 12.496,
    waypointKind: 'church',
    summary:
      'Paul’s sweeping theological symphony carried to Rome by deacon Phoebe—unpacking God’s covenant righteousness uniting Jew and Gentile by grace through faith, Spirit-powered renewal, and a whole creation groaning for liberation.',
    heroPathId: 'paul',
    passage: {
      reference: 'Romans 1:16–17',
      language: 'greek',
      originalText:
        'Οὐ γὰρ ἐπαισχύνομαι τὸ εὐαγγέλιον, δύναμις γὰρ θεοῦ ἐστιν εἰς σωτηρίαν παντὶ τῷ πιστεύοντι... δικαιοσύνη γὰρ θεοῦ ἐν αὐτῷ ἀποκαλύπτεται ἐκ πίστεως εἰς πίστιν.',
      transliteration:
        'Ou gàr epaischýnomai tò euangélion, dýnamis gàr theoû estin eis sōtērían pantì tō̂ pisteúonti... dikaiosýnē gàr theoû en autō̂ apokalýptetai ek písteōs eis pístin.',
      lexemes: [
        {
          original: 'δικαιοσύνη θεοῦ',
          transliteration: 'dikaiosýnē theoû',
          literalGloss: 'covenant faithfulness / putting-things-right righteousness of God',
          grammar: 'G1343 · Noun (Nom. Sg.)',
          meaning: 'Translates Hebrew ṣeḏāqāh: both God’s own covenant integrity and the right-standing status He generously gifts to all who trust Christ.',
        },
        {
          original: 'ἐκ πίστεως εἰς πίστιν',
          transliteration: 'ek písteōs eis pístin',
          literalGloss: 'from faithfulness to faith / faith from first to last',
          grammar: 'G4102 · Prep. phrase',
          meaning: 'Directly quotes Habakkuk 2:4 (ʾĕmûnāh): rooted in God’s faithfulness and received through human trusting allegiance from start to finish.',
        },
      ],
      preservedNuance:
        'Writing to believers in Caesar’s own capital, Paul borrows imperial vocabulary—euangélion (“royal proclamation”) and dýnamis (“power”)—yet announces that true saving power is revealed not in legions, but in a crucified Jewish Messiah.',
      historicalContext:
        'Dictated by Paul to scribe Tertius in Corinth (16:22) and entrusted to Phoebe of Cenchreae (16:1) to unite Jewish and Gentile house churches in Rome after Claudius’s expulsion edict ended.',
      esvText: 'For I am not ashamed of the gospel, for it is the power of God for salvation to everyone who believes.',
    },
    trial: {
      prompt: 'Which Old Testament prophet does Paul quote in Romans 1:17 (“The righteous shall live by faith”)?',
      options: [
        'Habakkuk 2:4—building on the rich Hebrew concept of ʾĕmûnāh (faith/faithfulness)',
        'Jonah 1:3—describing the ship to Tarshish',
        'Obadiah 1:3—describing Edom’s cliffs',
      ],
      correctIndex: 0,
      insight: 'Illuminated! Paul grounds his magnum opus in Israel’s own prophetic story from Habakkuk and Genesis.',
    },
  },
  {
    id: '1-corinthians',
    order: 46,
    name: '1 Corinthians',
    testament: 'new',
    division: 'acts-paul',
    towerId: 'tower-aegean',
    originalTitle: 'Πρὸς Κορινθίους Αʹ',
    originalTitleTranslit: 'Pròs Korinthíous A',
    originalTitleMeaning: 'First Letter to the Corinthians',
    language: 'greek',
    eraLabel: 'Written from Ephesus (c. 55 CE)',
    approxYear: 55,
    chapters: 16,
    primaryLocation: 'Corinth (Isthmus Port)',
    modernLocation: 'Ancient Corinth, Peloponnese, Greece',
    lat: 37.906,
    lon: 22.88,
    waypointKind: 'church',
    summary:
      'Addressing a brilliant yet fractious port-city church obsessed with celebrity eloquence and social status, Paul confronts every division with the upside-down wisdom of the cross, self-giving love (agápē), and bodily resurrection.',
    heroPathId: 'paul',
    passage: {
      reference: '1 Corinthians 13:4, 13',
      language: 'greek',
      originalText:
        'Ἡ ἀγάπη μακροθυμεῖ, χρηστεύεται ἡ ἀγάπη... νυνὶ δὲ μένει πίστις, ἐλπίς, ἀγάπη, τὰ τρία ταῦτα· μείζων δὲ τούτων ἡ ἀγάπη.',
      transliteration:
        'Hē agápē makrothymeî, chrēsteúetai hē agápē... nynì dè ménei pístis, elpís, agápē, tà tría taûta; meízōn dè toútōn hē agápē.',
      lexemes: [
        {
          original: 'ἀγάπη',
          transliteration: 'agápē',
          literalGloss: 'self-giving, covenantal love',
          grammar: 'G26 · Noun (Nom. Sg.)',
          meaning: 'Rare in classical Greek literature before the Septuagint and New Testament, early Christians filled agápē with cross-shaped meaning—love demonstrated by active verbs!',
        },
        {
          original: 'μακροθυμεῖ',
          transliteration: 'makrothymeî',
          literalGloss: 'is long-tempered / suffers long (VERB!)',
          grammar: 'G3114 · Present Active Indicative',
          meaning: 'Crucial Greek grammar: in English “love is patient, love is kind” uses adjectives, but Paul writes FIFTEEN ACTIVE VERBS in vv. 4–7! Love isn’t a passive trait—it is what love DOES.',
        },
      ],
      preservedNuance:
        'English turns Paul’s blazing verbs in 1 Corinthians 13:4–7 into adjectives (“patient, kind”), losing the kinetic rhythm of Greek present-tense action verbs: agápē literally “acts long-tempered, acts kindly, does not boast itself up.”',
      historicalContext:
        'Corinth straddled a narrow four-mile isthmus linking two seas, teeming with maritime wealth, pagan temples, and competitive rhetoric.',
      esvText: 'Love is patient and kind... So now faith, hope, and love abide, these three; but the greatest of these is love.',
    },
    trial: {
      prompt: 'What grammatical nuance in Greek is often missed in English translations of 1 Corinthians 13:4 (“Love is patient and kind”)?',
      options: [
        'Paul uses active present-tense verbs (makrothymeî, chrēsteúetai) rather than adjectives—defining love as concrete ongoing action',
        'Paul wrote chapter 13 exclusively for wedding ceremonies',
        'Paul used passive past-tense verbs describing ancient history',
      ],
      correctIndex: 0,
      insight: 'Illuminated! Agápē in Corinth was not sentimental poetry—it was active cross-shaped reconciliation inside a fractured church.',
    },
  },
  {
    id: '2-corinthians',
    order: 47,
    name: '2 Corinthians',
    testament: 'new',
    division: 'acts-paul',
    towerId: 'tower-aegean',
    originalTitle: 'Πρὸς Κορινθίους Βʹ',
    originalTitleTranslit: 'Pròs Korinthíous B',
    originalTitleMeaning: 'Second Letter to the Corinthians',
    language: 'greek',
    eraLabel: 'Written from Macedonia (c. 56 CE)',
    approxYear: 56,
    chapters: 13,
    primaryLocation: 'Corinth & Macedonia',
    modernLocation: 'Corinth, Greece',
    lat: 37.94,
    lon: 22.93,
    waypointKind: 'trial',
    summary:
      'Paul’s most emotionally vulnerable letter defends apostolic authenticity not by boasting of glamour or triumphs, but through shipwrecks, scars, and clay jars—proclaiming that divine power shines brightest through human weakness.',
    heroPathId: 'paul',
    passage: {
      reference: '2 Corinthians 12:9',
      language: 'greek',
      originalText:
        'καὶ εἴρηκέν μοι· Ἀρκεῖ σοι ἡ χάρις μου· ἡ γὰρ δύναμις ἐν ἀσθενείᾳ τελεῖται.',
      transliteration:
        'Kaì eírēkén moi: Arkeî soi hē cháris mou; hē gàr dýnamis en astheneíā teleîtai.',
      lexemes: [
        {
          original: 'χάρις',
          transliteration: 'cháris',
          literalGloss: 'unearned grace / generous favor',
          grammar: 'G5485 · Noun (Nom. Sg.)',
          meaning: 'Overflowing divine generosity that sustains rather than merely rescues from discomfort.',
        },
        {
          original: 'τελεῖται',
          transliteration: 'teleîtai',
          literalGloss: 'reaches its full completion / shines fully',
          grammar: 'G5055 · Present Passive Ind. (teléō)',
          meaning: 'Same root as Jesus’ cross cry Tetélestai! God’s power doesn’t merely tolerate weakness—it reaches its fullest brilliance inside frail clay vessels (4:7).',
        },
      ],
      preservedNuance:
        'Notice the Greek perfect tense eírēken (“He has said to me, and His word still stands!”) paired with the verb episkēnṓsē in the very next line (“that Christ’s power may pitch its tent over me”—the same Tabernacle root as John 1:14!).',
      historicalContext:
        'Written while traveling through Macedonia (Philippi/Thessalonica) after Titus brought joyful word of reconciliation with Corinth.',
      esvText: 'My grace is sufficient for you, for my power is made perfect in weakness.',
    },
    trial: {
      prompt: 'What surprising paradox about leadership and suffering stands at the heart of 2 Corinthians 12:9?',
      options: [
        'Divine power reaches its fullest completion (teleîtai) precisely inside acknowledged human weakness',
        'True apostles never experience hardship or fragility',
        'Weakness disqualifies believers from ministry until fully removed',
      ],
      correctIndex: 0,
      insight: 'Illuminated! Like treasure carried in cracked clay jars, God’s grace shines brightest when human self-sufficiency ends.',
    },
  },
  {
    id: 'galatians',
    order: 48,
    name: 'Galatians',
    testament: 'new',
    division: 'acts-paul',
    towerId: 'tower-anatolia',
    originalTitle: 'Πρὸς Γαλάτας',
    originalTitleTranslit: 'Pròs Galátas',
    originalTitleMeaning: 'To the Galatians',
    language: 'greek',
    eraLabel: 'Written c. 48–55 CE',
    approxYear: 49,
    chapters: 6,
    primaryLocation: 'Pisidian Antioch, Iconium, Lystra & Derbe',
    modernLocation: 'Central Anatolia (Konya / Yalvaç), Turkey',
    lat: 37.871,
    lon: 32.485,
    waypointKind: 'church',
    summary:
      'Paul’s passionate manifesto of gospel freedom confronts teachers who insisted Gentile converts must adopt boundary markers to belong to Abraham’s family—insisting that in Messiah all walls collapse into Spirit-borne love.',
    heroPathId: 'paul',
    passage: {
      reference: 'Galatians 3:28; 5:22',
      language: 'greek',
      originalText:
        'οὐκ ἔνι Ἰουδαῖος οὐδὲ Ἕλλην, οὐκ ἔνι δοῦλος οὐδὲ ἐλεύθερος, οὐκ ἔνι ἄρσεν καὶ θῆλυ· πάντες γὰρ ὑμεῖς εἷς ἐστε ἐν Χριστῷ Ἰησοῦ.',
      transliteration:
        'Ouk éni Ioudaîos oudè Héllēn, ouk éni doûlos oudè eleútheros, ouk éni ársen kaì thē̂ly; pántes gàr hymeîs heîs este en Christō̂ Iēsoû.',
      lexemes: [
        {
          original: 'εἷς',
          transliteration: 'heîs',
          literalGloss: 'one unified person/family (masculine singular!)',
          grammar: 'G1520 · Numeral (Nom. Sg.)',
          meaning: 'Not neuter hén (“one generic thing”), but masculine singular heîs—one living new humanity united in Messiah!',
        },
        {
          original: 'καρπὸς τοῦ πνεύματος',
          transliteration: 'karpòs toû pneúmatos',
          literalGloss: 'fruit (singular!) of the Spirit (5:22)',
          grammar: 'G2590 · Noun (Nom. Sg.)',
          meaning: 'Significantly SINGULAR karpós (contrast plural “works of the flesh”)—love, joy, peace, patience, kindness, goodness, faithfulness, gentleness, self-control grow organically as one unified cluster.',
        },
      ],
      preservedNuance:
        'Notice Paul switches from “neither… nor” to “male AND female” (ársen kaì thē̂ly)—directly quoting the Greek Septuagint of Genesis 1:27! In Christ, ethnicity, class, and gender cease to be status hierarchies while rich human distinction remains.',
      historicalContext:
        'Addressed to the Anatolian congregations planted during Paul and Barnabas’s bold First Missionary Journey across the Taurus mountains.',
      esvText: 'There is neither Jew nor Greek, there is neither slave nor free, there is no male and female, for you are all one in Christ Jesus.',
    },
    trial: {
      prompt: 'Why is the singular Greek noun karpós (καρπός, “fruit”) in Galatians 5:22 meaningful?',
      options: [
        'It portrays all nine Christlike virtues growing together organically as one unified harvest of the Spirit, rather than a pick-and-choose checklist',
        'It means each believer can only receive one virtue at a time',
        'It refers to agricultural figs grown in Iconium',
      ],
      correctIndex: 0,
      insight: 'Illuminated! Gospel freedom is never license for selfishness—it frees us to walk in step with the Spirit’s singular fruit of love.',
    },
  },
  {
    id: 'ephesians',
    order: 49,
    name: 'Ephesians',
    testament: 'new',
    division: 'acts-paul',
    towerId: 'tower-anatolia',
    originalTitle: 'Πρὸς Ἐφεσίους',
    originalTitleTranslit: 'Pròs Ephesíous',
    originalTitleMeaning: 'To the Ephesians',
    language: 'greek',
    eraLabel: 'Prison Epistle from Rome (c. 60–62 CE)',
    approxYear: 61,
    chapters: 6,
    primaryLocation: 'Ephesus (Aegean Port of Asia)',
    modernLocation: 'Selçuk / Izmir Province, Turkey',
    lat: 37.941,
    lon: 27.342,
    waypointKind: 'church',
    summary:
      'Soaring from eternity past to the cosmic reunification of heaven and earth in Christ, Ephesians celebrates the torn-down dividing wall between Jew and Gentile and equips everyday households to stand firm in spiritual armor.',
    heroPathId: 'paul',
    passage: {
      reference: 'Ephesians 2:8–10',
      language: 'greek',
      originalText:
        'τῇ γὰρ χάριτί ἐστε σεσῳσμένοι διὰ πίστεως· καὶ τοῦτο οὐκ ἐξ ὑμῶν, θεοῦ τὸ δῶρον... αὐτοῦ γάρ ἐσμεν ποίημα, κτισθέντες ἐν Χριστῷ Ἰησοῦ ἐπὶ ἔργοις ἀγαθοῖς.',
      transliteration:
        'Tē̂ gàr chárití este sesōsménoi dià písteōs; kaì toûto ouk ex hymō̂n, theoû tò dō̂ron... autoû gár esmen poíēma, ktisthentes en Christō̂ Iēsoû epì érgois agathoîs.',
      lexemes: [
        {
          original: 'ποίημα',
          transliteration: 'poíēma',
          literalGloss: 'crafted artwork / masterpiece / “poem”',
          grammar: 'G4161 · Noun (Nom. Sg.)',
          meaning: 'The Greek ancestor of our English word “poem”! Believers are not assembly-line widgets; we are God’s hand-composed artistic masterpiece created for good works.',
        },
        {
          original: 'σεσῳσμένοι',
          transliteration: 'sesōsménoi',
          literalGloss: 'having been saved (with enduring ongoing result)',
          grammar: 'G4982 · Perfect Passive Participle',
          meaning: 'Greek perfect tense underscores settled security: saved by grace with a standing state that endures.',
        },
      ],
      preservedNuance:
        'In verse 10, English “workmanship” conceals the artistic delight of Greek poíēma (“poem / crafted masterpiece”). Saved NOT by works (v. 9), yet crafted FOR good works (v. 10) prepared ahead of us like footsteps along a trail.',
      historicalContext:
        'Ephesus housed the colossal marble Temple of Artemis (one of the Seven Wonders of the Ancient World); Paul’s Temple-of-living-stones metaphor (2:19–22) spoke straight into that architectural shadow.',
      esvText: 'For by grace you have been saved through faith... For we are his workmanship, created in Christ Jesus for good works.',
    },
    trial: {
      prompt: 'Which English artistic word derives directly from the Greek noun poíēma (ποίημα, “workmanship”) in Ephesians 2:10?',
      options: [
        '“Poem”—portraying redeemed people as God’s carefully composed creative masterpiece',
        '“Policy”—portraying Roman administrative statutes',
        '“Podium”—portraying athletic arenas',
      ],
      correctIndex: 0,
      insight: 'Illuminated! Grace never sidelines good works—it recrafts us as God’s living poíēma to walk in them.',
    },
  },
  {
    id: 'philippians',
    order: 50,
    name: 'Philippians',
    testament: 'new',
    division: 'acts-paul',
    towerId: 'tower-aegean',
    originalTitle: 'Πρὸς Φιλιππησίους',
    originalTitleTranslit: 'Pròs Philippēsíous',
    originalTitleMeaning: 'To the Philippians',
    language: 'greek',
    eraLabel: 'Written in Roman Chains (c. 61 CE)',
    approxYear: 61,
    chapters: 4,
    primaryLocation: 'Philippi (Macedonia, Via Egnatia)',
    modernLocation: 'Filippoi, Kavala, Northern Greece',
    lat: 41.013,
    lon: 24.287,
    waypointKind: 'church',
    summary:
      'Overflowing with joy from a Roman prison cell, Paul writes warmly to Europe’s first Christian congregation—quoting the soaring early Christ-hymn of self-emptying humility (kenōsis) as the pattern for Christian unity.',
    heroPathId: 'paul',
    passage: {
      reference: 'Philippians 2:6–7',
      language: 'greek',
      originalText:
        'ὃς ἐν μορφῇ θεοῦ ὑπάρχων οὐχ ἁρπαγμὸν ἡγήσατο τὸ εἶναι ἴσα θεῷ, ἀλλὰ ἑαυτὸν ἐκένωσεν μορφὴν δούλου λαβών.',
      transliteration:
        'Hòs en morphē̂ theoû hypárchōn ouch harpagmòn hēgḗsato tò eînai ísa theō̂, allà heautòn ekénōsen morphḕn doúlou labṓn.',
      lexemes: [
        {
          original: 'ἐκένωσεν',
          transliteration: 'ekénōsen',
          literalGloss: 'emptied Himself / poured Himself out',
          grammar: 'G2758 · Aorist Active Ind. (kenóō)',
          meaning: 'Does not mean discarding divinity—the participle explains HOW He emptied Himself: “by taking the form of a servant (doûlos),” laying aside privilege to love.',
        },
        {
          original: 'ἁρπαγμὸν',
          transliteration: 'harpagmón',
          literalGloss: 'something to exploit / cling to for self-advantage',
          grammar: 'G725 · Noun (Acc. Sg.)',
          meaning: 'Contrasts Adam grasping upward to be like God with Jesus—already equal with God—stooping downward in humility.',
        },
      ],
      preservedNuance:
        'Philippi was a proud Roman military colony where retired legionaries boasted of Roman citizenship (políteuma). In 3:20 Paul deliberately uses that exact civic word—declaring believers’ true citizenship belongs to heaven’s humble, crucified Lord!',
      historicalContext:
        'Founded by Paul at a riverside prayer gathering with purple-cloth merchant Lydia and a rescued Roman jailer (Acts 16).',
      esvText: 'Though he was in the form of God, did not count equality with God a thing to be grasped, but emptied himself, by taking the form of a servant.',
    },
    trial: {
      prompt: 'According to Philippians 2:7, how did Christ “empty himself” (heautòn ekénōsen)?',
      options: [
        'By laying aside self-serving privilege and voluntarily taking the humble form of a servant (morphḕn doúlou)',
        'By retreating to a distant mountaintop away from humanity',
        'By seizing military authority over Philippi',
      ],
      correctIndex: 0,
      insight: 'Illuminated! The Christ-hymn turns Roman status-climbing upside down into servant-hearted joy.',
    },
  },
];
