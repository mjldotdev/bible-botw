import type { BibleBookEntry } from '../../types/bible';

/**
 * Checkpoint 4B: Minor Prophets Part I (Hosea through Micah — Books 28–33)
 * Original Masoretic Hebrew first, preserved nuance, brief attributed ESV citations.
 */
export const MINOR_PROPHETS_A_BOOKS: BibleBookEntry[] = [
  {
    id: 'hosea',
    order: 28,
    name: 'Hosea',
    testament: 'old',
    division: 'minor-prophets',
    towerId: 'tower-galilee',
    originalTitle: 'הוֹשֵׁעַ',
    originalTitleTranslit: 'Hôšēaʿ',
    originalTitleMeaning: 'Salvation / He saves',
    language: 'hebrew',
    eraLabel: 'Northern Kingdom Twilight (c. 755–715 BCE)',
    approxYear: -740,
    chapters: 14,
    primaryLocation: 'Samaria & Jezreel',
    modernLocation: 'Northern West Bank / Jezreel Valley',
    lat: 32.558,
    lon: 35.327,
    waypointKind: 'covenant',
    summary:
      'Through Hosea’s heartbreaking marriage to unfaithful Gomer, YHWH dramatizes His own wounded yet relentless covenant love for idolatrous northern Israel—calling for steadfast love (ḥeseḏ) over hollow ritual.',
    passage: {
      reference: 'Hosea 6:6',
      language: 'hebrew',
      originalText:
        'כִּי חֶסֶד חָפַצְתִּי וְלֹא־זָבַח וְדַעַת אֱלֹהִים מֵעֹלוֹת׃',
      transliteration:
        'Kî ḥeseḏ ḥāp̄aṣtî welōʾ-zāḇaḥ, weḏaʿaṯ ʾĔlōhîm mēʿōlôṯ.',
      lexemes: [
        {
          original: 'חֶסֶד',
          transliteration: 'ḥeseḏ',
          literalGloss: 'steadfast covenant love / loyal kindness',
          grammar: 'H2617 · Noun (m.s.)',
          meaning: 'Quoted twice by Jesus in Matthew 9:13 and 12:7 (via Greek éleos, “mercy”); means active covenant fidelity that loves God and cares for the vulnerable.',
        },
        {
          original: 'דַעַת אֱלֹהִים',
          transliteration: 'daʿaṯ ʾĔlōhîm',
          literalGloss: 'intimate knowing of God',
          grammar: 'H1847 + H430',
          meaning: 'In Hebrew, yāḏaʿ (“know”) is deeply relational and covenantal—never mere classroom information.',
        },
      ],
      preservedNuance:
        'Hebrew poetic negation (“not X, but Y”) works idiomatically as comparative priority (“far more than burnt offerings”), confirmed by the second parallel line using mē- (“more than”). Jesus wields this exact verse when defending dining with outcasts.',
      historicalContext:
        'Spoken during Jeroboam II’s prosperous yet corrupt reign in northern Israel just decades before Assyria destroyed Samaria in 722 BCE.',
      esvText:
        'For I desire steadfast love and not sacrifice, the knowledge of God rather than burnt offerings.',
    },
    trial: {
      prompt: 'Which pivotal Hebrew word in Hosea 6:6 did Jesus quote twice in Matthew’s Gospel to define what God values above empty ritual?',
      options: [
        'Ḥeseḏ (חֶסֶד)—steadfast covenant love and active mercy',
        'Zāḇaḥ (זָבַח)—ceremonial slaughter',
        'Ḥereḇ (חֶרֶב)—the iron sword',
      ],
      correctIndex: 0,
      insight: 'Illuminated! Hosea 6:6 links prophetic Hebrew ḥeseḏ straight into Jesus’ table fellowship with sinners.',
    },
  },
  {
    id: 'joel',
    order: 29,
    name: 'Joel',
    testament: 'old',
    division: 'minor-prophets',
    towerId: 'tower-zion',
    originalTitle: 'יוֹאֵל',
    originalTitleTranslit: 'Yôʾēl',
    originalTitleMeaning: 'YHWH is God',
    language: 'hebrew',
    eraLabel: 'Locust Crisis & Day of the LORD (c. 835 / 500 BCE)',
    approxYear: -800,
    chapters: 3,
    primaryLocation: 'Jerusalem & Valley of Jehoshaphat',
    modernLocation: 'Kidron Valley / Jerusalem',
    lat: 31.773,
    lon: 35.242,
    waypointKind: 'temple',
    summary:
      'Turning a devastating locust swarm into a prophetic wake-up call, Joel pleads with Judah to rend hearts rather than garments—and foretells the day YHWH pours out His Spirit (rûaḥ) on every age, gender, and station.',
    passage: {
      reference: 'Joel 2:28 (MT 3:1)',
      language: 'hebrew',
      originalText:
        'וְהָיָה אַחֲרֵי־כֵן אֶשְׁפּוֹךְ אֶת־רוּחִי עַל־כָּל־בָּשָׂר וְנִבְּאוּ בְּנֵיכֶם וּבְנוֹתֵיכֶם׃',
      transliteration:
        'Wehāyāh ʾaḥărê-ḵēn ʾešpôḵ ʾeṯ-rûḥî ʿal-kol-bāśār, wenibbeʾû benêḵem ûḇenôṯêḵem.',
      lexemes: [
        {
          original: 'אֶשְׁפּוֹךְ אֶת־רוּחִי',
          transliteration: 'ʾešpôḵ ʾeṯ-rûḥî',
          literalGloss: 'I will pour out My Spirit like rain',
          grammar: 'H8210 + H7307',
          meaning: 'Šāp̄aḵ is liquid abundance—contrasting the drought-baked land with a torrential outpouring of divine life.',
        },
        {
          original: 'עַל־כָּל־בָּשָׂר',
          transliteration: 'ʿal-kol-bāśār',
          literalGloss: 'upon all flesh (all humanity)',
          grammar: 'H3605 + H1320',
          meaning: 'Breaks open prophetic empowerment beyond elite kings and priests to daughters, youths, elders, and servants alike—quoted by Peter at Pentecost (Acts 2:17).',
        },
      ],
      preservedNuance:
        'Notice the Hebrew verse numbering difference (Joel 3:1 in the Hebrew Tanakh vs. 2:28 in English Bibles) and the radical democratization of rûaḥ: previously resting selectively on Moses or prophets, God’s Spirit will saturate kol-bāśār (“all flesh”).',
      historicalContext:
        'Delivered in Jerusalem’s Temple courts after waves of locusts stripped Judah’s vineyards and grain offerings bare.',
      esvText:
        'And it shall come to pass afterward, that I will pour out my Spirit on all flesh; your sons and your daughters shall prophesy.',
    },
    trial: {
      prompt: 'How did the apostle Peter connect Joel 2:28 (Hebrew 3:1) to the birth of the Church in Acts 2?',
      options: [
        'He declared Pentecost to be the outpouring of YHWH’s rûaḥ (Spirit) upon sons, daughters, and all flesh',
        'He cited it to explain Roman taxation laws',
        'He argued the promise applied only to Temple Levites',
      ],
      correctIndex: 0,
      insight: 'Illuminated! Joel’s promise of Spirit-poured renewal leaps straight from Jerusalem’s locust valley to Pentecost.',
    },
  },
  {
    id: 'amos',
    order: 30,
    name: 'Amos',
    testament: 'old',
    division: 'minor-prophets',
    towerId: 'tower-zion',
    originalTitle: 'עָמוֹס',
    originalTitleTranslit: 'ʿĀmôs',
    originalTitleMeaning: 'Burden-bearer',
    language: 'hebrew',
    eraLabel: 'Reign of Jeroboam II (c. 760 BCE)',
    approxYear: -760,
    chapters: 9,
    primaryLocation: 'Tekoa (Judah) → Bethel (Israel)',
    modernLocation: 'Teqoa, Judean Desert Edge',
    lat: 31.635,
    lon: 35.214,
    waypointKind: 'trial',
    summary:
      'A Judean shepherd and sycamore-fig dresser called north to royal Bethel, Amos thunders against lavish ivory palaces built on crushing the poor—demanding unceasing justice and righteousness rather than noisy festivals.',
    passage: {
      reference: 'Amos 5:24',
      language: 'hebrew',
      originalText:
        'וְיִגַּל כַּמַּיִם מִשְׁפָּט וּצְדָקָה כְּנַחַל אֵיתָן׃',
      transliteration:
        'Weyiggal kammayim mišpāṭ, ûṣeḏāqāh kenaḥal ʾêṯān.',
      lexemes: [
        {
          original: 'מִשְׁפָּט וּצְדָקָה',
          transliteration: 'mišpāṭ ûṣeḏāqāh',
          literalGloss: 'restorative justice and right-relatedness',
          grammar: 'H4941 + H6666 · Paired Covenant Nouns',
          meaning: 'The twin pillars of Hebrew social ethics: mišpāṭ defends the vulnerable and rights wrongs; ṣeḏāqāh fosters generous, faithful community.',
        },
        {
          original: 'נַחַל אֵיתָן',
          transliteration: 'naḥal ʾêṯān',
          literalGloss: 'a perennial, never-drying wadi stream',
          grammar: 'H5158 + H386',
          meaning: 'Most Judean desert wadis run dry nine months a year! A naḥal ʾêṯān flows year-round without failing—justice cannot be a seasonal charity gesture.',
        },
      ],
      preservedNuance:
        'Every listener near Tekoa’s arid wadis immediately felt the force of naḥal ʾêṯān: seasonal flash-flood religion dries up in summer, whereas real mišpāṭ (justice) and ṣeḏāqāh (righteousness) flow like an ever-flowing mountain spring.',
      historicalContext:
        'Spoken during an economic boom in Samaria and Bethel when wealthy elites foreclosed on poor farmers for “a pair of sandals” (Amos 2:6).',
      esvText:
        'But let justice roll down like waters, and righteousness like an ever-flowing stream.',
    },
    trial: {
      prompt: 'Why did the shepherd Amos choose the specific geographic phrase naḥal ʾêṯān (נַחַל אֵיתָן) in Amos 5:24?',
      options: [
        'Unlike seasonal desert wadis that dry up, a perennial stream flows unfailingly year-round—just as justice must never cease',
        'It named the sea port where he traded figs',
        'It referred to a dry cistern used for storing grain',
      ],
      correctIndex: 0,
      insight: 'Illuminated! Geography and Hebrew vocabulary unite: true worship pours out continuous justice and right-relatedness.',
    },
  },
  {
    id: 'obadiah',
    order: 31,
    name: 'Obadiah',
    testament: 'old',
    division: 'minor-prophets',
    towerId: 'tower-zion',
    originalTitle: 'עֹבַדְיָה',
    originalTitleTranslit: 'ʿŌḇaḏyāh',
    originalTitleMeaning: 'Servant of YHWH',
    language: 'hebrew',
    eraLabel: 'After Jerusalem’s Fall (c. 586 BCE)',
    approxYear: -585,
    chapters: 1,
    primaryLocation: 'Sela / Highlands of Edom',
    modernLocation: 'Petra / Tafilah Highlands, Jordan',
    lat: 30.328,
    lon: 35.444,
    waypointKind: 'mountain',
    summary:
      'The shortest book in the Old Testament (21 verses) confronts Edom—descendants of Esau perched in red sandstone cliffs—for gloating and looting their brother Judah when Jerusalem fell, promising that YHWH’s kingdom will outlast proud fortresses.',
    passage: {
      reference: 'Obadiah 1:15',
      language: 'hebrew',
      originalText:
        'כִּי־קָרוֹב יוֹם־יְהוָה עַל־כָּל־הַגּוֹיִם כַּאֲשֶׁר עָשִׂיתָ יֵעָשֶׂה לָּךְ׃',
      transliteration:
        'Kî-qārôḇ yôm-YHWH ʿal-kol-haggôyim; kaʾăšer ʿāśîṯā yēʿāśeh lāḵ.',
      lexemes: [
        {
          original: 'יוֹם־יְהוָה',
          transliteration: 'yôm-YHWH',
          literalGloss: 'the Day of YHWH',
          grammar: 'H3117 + H3068',
          meaning: 'The decisive reckoning when God overturns human arrogance and vindicates the oppressed across all nations (kol-haggôyim).',
        },
        {
          original: 'סֶלַע',
          transliteration: 'selaʿ',
          literalGloss: 'rock crag / cliff-fortress (v. 3)',
          grammar: 'H5553 · Noun (m.s.)',
          meaning: 'Wordplay on Edom’s dizzying red-rock strongholds in southern Jordan (near modern Petra), where Edom boasted “Who will bring me down?”',
        },
      ],
      preservedNuance:
        'Obadiah 1:3 mocks Edom’s cliff-dwelling pride with a pun on selaʿ (“rock-cleft / Sela”). Verse 15 widens the lens from one brotherly betrayal to universal accountability: “as you have done, it shall be done to you.”',
      historicalContext:
        'Rooted in the ancient sibling rivalry of Jacob and Esau, peaking when Edomite raiders blocked fleeing Judean refugees in 586 BCE.',
      esvText:
        'For the day of the LORD is near upon all the nations. As you have done, it shall be done to you.',
    },
    trial: {
      prompt: 'Which rugged landscape east of the Arabah Rift shapes Obadiah’s imagery of eagle-nest cliffs?',
      options: [
        'Edom’s red sandstone highlands around Sela (modern southern Jordan near Petra)',
        'The flat delta marshes of Egypt',
        'The cedar forests of northern Lebanon',
      ],
      correctIndex: 0,
      insight: 'Illuminated! No high cliff fortress can shield arrogance from the justice of YHWH’s kingdom.',
    },
  },
  {
    id: 'jonah',
    order: 32,
    name: 'Jonah',
    testament: 'old',
    division: 'minor-prophets',
    towerId: 'tower-crescent',
    originalTitle: 'יוֹנָה',
    originalTitleTranslit: 'Yônāh',
    originalTitleMeaning: 'Dove',
    language: 'hebrew',
    eraLabel: 'Assyrian Ascendancy (c. 760 BCE)',
    approxYear: -760,
    chapters: 4,
    primaryLocation: 'Nineveh (on the Tigris)',
    modernLocation: 'Mosul, Northern Iraq',
    lat: 36.359,
    lon: 43.153,
    waypointKind: 'sea',
    summary:
      'A brilliant narrative satire challenging narrow nationalism: the prophet “Dove” flees across the sea to avoid preaching mercy to Israel’s brutal enemies in Nineveh—discovering that sailors, fish, storm, and Assyrians obey faster than he does.',
    heroPathId: 'jonah',
    passage: {
      reference: 'Jonah 4:2',
      language: 'hebrew',
      originalText:
        'כִּי יָדַעְתִּי כִּי אַתָּה אֵל־חַנּוּן וְרַחוּם אֶרֶךְ אַפַּיִם וְרַב־חֶסֶד וְנִחָם עַל־הָרָעָה׃',
      transliteration:
        'Kî yāḏaʿtî kî ʾattāh ʾēl-ḥannûn weraḥûm, ʾereḵ ʾappayim weraḇ-ḥeseḏ, weniḥām ʿal-hārāʿāh.',
      lexemes: [
        {
          original: 'אֶרֶךְ אַפַּיִם',
          transliteration: 'ʾereḵ ʾappayim',
          literalGloss: 'long of nostrils (slow to flare in anger)',
          grammar: 'H750 + H639 · Hebrew Idiom',
          meaning: 'A vivid earthy Hebrew idiom! Literally “long-nosed”—taking a long, deep breath before reacting in hot fury.',
        },
        {
          original: 'רַב־חֶסֶד',
          transliteration: 'raḇ-ḥeseḏ',
          literalGloss: 'overflowing in steadfast love',
          grammar: 'H7227 + H2617',
          meaning: 'Jonah quotes Israel’s own Exodus 34:6 confession—ironically as a complaint because God extends that very mercy to despised Nineveh!',
        },
      ],
      preservedNuance:
        'Jonah’s real scandal isn’t fear of failure—it’s fear of success! He quotes Exodus 34:6 (“gracious and merciful, long-of-nostrils, abounding in ḥeseḏ”) as an accusation, exposing the reader’s own reluctance to rejoice when enemies receive grace.',
      historicalContext:
        'Nineveh on the Tigris was the sprawling imperial hub of Assyria, notorious across the Near East for cruelty—making God’s closing concern even for Nineveh’s “much cattle” (4:11) hilariously disarming.',
      esvText:
        'For I knew that you are a gracious God and merciful, slow to anger and abounding in steadfast love, and relenting from disaster.',
    },
    trial: {
      prompt: 'What vivid physical Hebrew idiom stands behind “slow to anger” (ʾereḵ ʾappayim, אֶרֶךְ אַפַּיִם) in Jonah 4:2?',
      options: [
        'Literally “long of nostrils”—picturing deep patience before anger flares',
        'Literally “heavy of foot”—walking slowly',
        'Literally “silent of lip”—refusing to speak',
      ],
      correctIndex: 0,
      insight: 'Illuminated! Jonah quotes God’s self-revelation from Sinai (Exod 34:6) and learns that YHWH’s patience stretches even to Nineveh.',
    },
  },
  {
    id: 'micah',
    order: 33,
    name: 'Micah',
    testament: 'old',
    division: 'minor-prophets',
    towerId: 'tower-zion',
    originalTitle: 'מִיכָה',
    originalTitleTranslit: 'Mîḵāh',
    originalTitleMeaning: 'Who is like YHWH?',
    language: 'hebrew',
    eraLabel: 'Assyrian Invasion Era (c. 735–700 BCE)',
    approxYear: -720,
    chapters: 7,
    primaryLocation: 'Moresheth-gath (Judean Foothills)',
    modernLocation: 'Tel Goded / Shephelah, Israel',
    lat: 31.633,
    lon: 34.918,
    waypointKind: 'city',
    summary:
      'A country prophet from Judah’s foothills confronting corrupt Jerusalem elites, Micah foretells a shepherd-ruler born in humble Bethlehem-Ephrathah (5:2) and distills covenant faithfulness into three unforgettable imperatives.',
    passage: {
      reference: 'Micah 6:8',
      language: 'hebrew',
      originalText:
        'הִגִּיד לְךָ אָדָם מַה־טּוֹב וּמָה־יְהוָה דּוֹרֵשׁ מִמְּךָ כִּי אִם־עֲשׂוֹת מִשְׁפָּט וְאַהֲבַת חֶסֶד וְהַצְנֵעַ לֶכֶת עִם־אֱלֹהֶיךָ׃',
      transliteration:
        'Higgîḏ leḵā ʾāḏām mah-ṭṭôḇ; ûmāh-YHWH dôrēš mimmḵā, kî ʾim-ʿăśôṯ mišpāṭ weʾahăḇaṯ ḥeseḏ wehaṣnēaʿ leḵeṯ ʿim-ʾĔlōheḵā.',
      lexemes: [
        {
          original: 'עֲשׂוֹת מִשְׁפָּט',
          transliteration: 'ʿăśôṯ mišpāṭ',
          literalGloss: 'to enact justice',
          grammar: 'H6213 + H4941',
          meaning: 'Concrete equitable action—not merely admiring justice in theory.',
        },
        {
          original: 'אַהֲבַת חֶסֶד',
          transliteration: 'ʾahăḇaṯ ḥeseḏ',
          literalGloss: 'to cherish steadfast covenant love',
          grammar: 'H160 + H2617',
          meaning: 'Warm, loyal generosity toward neighbor and stranger alike.',
        },
        {
          original: 'הַצְנֵעַ לֶכֶת',
          transliteration: 'haṣnēaʿ leḵeṯ',
          literalGloss: 'to walk attentively / modestly / wisely',
          grammar: 'H6800 · Hiphil Inf. Abs. + walk',
          meaning: 'Ṣānaʿ appears only twice in the Hebrew Bible (here and Prov 11:2); it blends unassuming humility with attentive, careful awareness of God’s step beside you.',
        },
      ],
      preservedNuance:
        'Notice Micah’s subtle closing pun in 7:18 (“Who is a God like you?” = Mî-ʾēl kāmôḵā), echoing his own name Micah (“Who is like YHWH?”). And in 6:8, haṣnēaʿ leḵeṯ portrays attentive, unpretentious companionship with God rather than self-deprecating gloom.',
      historicalContext:
        'Contemporary of Isaiah during Sennacherib’s march across the Judean Shephelah—whose village Moresheth lay right in the invader’s path.',
      esvText:
        'He has told you, O man, what is good; and what does the LORD require of you but to do justice, and to love kindness, and to walk humbly with your God?',
    },
    trial: {
      prompt: 'How does the rare Hebrew infinitive haṣnēaʿ (הַצְנֵעַ, “humbly”) enrich “walk humbly with your God” in Micah 6:8?',
      options: [
        'It conveys attentive, unpretentious, thoughtful companionship as you match stride with God',
        'It prescribes walking barefoot to Jerusalem once a year',
        'It refers to retreating into solitary silence away from neighbors',
      ],
      correctIndex: 0,
      insight: 'Illuminated! Enacting justice, cherishing ḥeseḏ, and walking attentively with God summarize the Law and the Prophets.',
    },
  },
];
