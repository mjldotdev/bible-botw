import type { BibleBookEntry } from '../../types/bible';

/**
 * Checkpoint 3: Wisdom & Poetry Books (Job through Song of Solomon — Books 18–22)
 * Preserving Hebrew poetic parallelism, soundplay, wisdom vocabulary, and exact ESV quotations.
 */
export const WISDOM_BOOKS: BibleBookEntry[] = [
  {
    id: 'job',
    order: 18,
    name: 'Job',
    testament: 'old',
    division: 'wisdom',
    towerId: 'tower-crescent',
    originalTitle: 'אִיּוֹב',
    originalTitleTranslit: 'ʾIyyôḇ',
    originalTitleMeaning: 'Where is the Father? / Persecuted',
    language: 'hebrew',
    eraLabel: 'Patriarchal Setting (Land of Uz)',
    approxYear: -1900,
    chapters: 42,
    primaryLocation: 'Land of Uz (East of Jordan / Edom)',
    modernLocation: 'Northern Arabia / Southern Jordan Border',
    lat: 30.15,
    lon: 36.85,
    waypointKind: 'trial',
    summary:
      'Refusing glib formulas that equate suffering with hidden guilt, Job wrestles in soaring Hebrew poetry from an ash heap until YHWH answers out of the whirlwind—expanding Job’s vision beyond human ledger-keeping to cosmic wonder.',
    passage: {
      reference: 'Job 19:25',
      language: 'hebrew',
      originalText:
        'וַאֲנִי יָדַעְתִּי גֹּאֲלִי חָי וְאַחֲרוֹן עַל־עָפָר יָקוּם׃',
      transliteration:
        'Waʾănî yāḏaʿtî gōʾălî ḥāy, weʾaḥărôn ʿal-ʿāp̄ār yāqûm.',
      lexemes: [
        {
          original: 'גֹּאֲלִי',
          transliteration: 'gōʾălî',
          literalGloss: 'my Kinsman-Redeemer / Vindicator',
          grammar: 'H1350 · Qal Participle + 1cs suffix',
          meaning: 'The exact legal term from Ruth (gōʾēl): a next-of-kin advocate who stands up in court to vindicate the ruined and defend the honor of one silenced by death.',
        },
        {
          original: 'חָי',
          transliteration: 'ḥāy',
          literalGloss: 'living / alive',
          grammar: 'H2416 · Adjective (m.s.)',
          meaning: 'Even as Job’s flesh wastes away, his Advocate is vibrantly alive and endures beyond dust.',
        },
        {
          original: 'עַל־עָפָר',
          transliteration: 'ʿal-ʿāp̄ār',
          literalGloss: 'upon the dust (earth / grave)',
          grammar: 'H6083 · Prep. + Noun',
          meaning: 'ʿĀp̄ār evokes both the earth itself and the dust of mortality (Gen 3:19) where Job’s Vindicator will take the stand.',
        },
      ],
      preservedNuance:
        'In the middle of accusing friends, Job’s cry “I know that my gōʾēl lives” uses Israel’s family-law term for a Kinsman-Vindicator who refuses to let an innocent relative’s name perish in the dust—long before Handel’s Messiah set it to music.',
      historicalContext:
        'Set in the Land of Uz east of Israel among ancient Semitic sages; written in some of the densest, richest classical Hebrew poetry in the entire canon.',
      esvText:
        'For I know that my Redeemer lives, and at the last he will stand upon the earth.',
    },
    trial: {
      prompt: 'What ancient family-law role does Job invoke with the Hebrew term gōʾălî (גֹּאֲלִי, “my Redeemer”) in Job 19:25?',
      options: [
        'A next-of-kin advocate who stands up to defend, buy back, and vindicate a helpless relative',
        'A Babylonian astronomer predicting eclipses',
        'A military commander leading a chariot charge',
      ],
      correctIndex: 0,
      insight: 'Illuminated! The same Hebrew gōʾēl that shines in Ruth erupts out of Job’s deepest grief as unshakable hope.',
    },
  },
  {
    id: 'psalms',
    order: 19,
    name: 'Psalms',
    testament: 'old',
    division: 'wisdom',
    towerId: 'tower-zion',
    originalTitle: 'תְּהִלִּים',
    originalTitleTranslit: 'Tehillîm',
    originalTitleMeaning: 'Praises',
    language: 'hebrew',
    eraLabel: 'Moses to Post-Exile (c. 1400–450 BCE)',
    approxYear: -1000,
    chapters: 150,
    primaryLocation: 'Mount Zion & Kidron Valley',
    modernLocation: 'Jerusalem',
    lat: 31.77,
    lon: 35.232,
    waypointKind: 'temple',
    summary:
      'Israel’s five-book prayerbook and hymnal—giving honest voice to every human season from rapturous praise and coronation to raw lament, desert thirst, repentance, and quiet trust in the Shepherd.',
    passage: {
      reference: 'Psalm 23:1, 4, 6',
      language: 'hebrew',
      originalText:
        'יְהוָה רֹעִי לֹא אֶחְסָר׃ ... גַּם כִּי־אֵלֵךְ בְּגֵיא צַלְמָוֶת לֹא־אִירָא רָע כִּי־אַתָּה עִמָּדִי ... אַךְ טוֹב וָחֶסֶד יִרְדְּפוּנִי כָּל־יְמֵי חַיָּי וְשַׁבְתִּי בְּבֵית־יְהוָה לְאֹרֶךְ יָמִים׃',
      transliteration:
        'YHWH rōʿî lōʾ ʾeḥsār... Gam kî-ʾēlēḵ begêʾ ṣalmāweṯ lōʾ-ʾîrāʾ rāʿ, kî-ʾattāh ʿimmāḏî... ʾAḵ ṭôḇ wāḥeseḏ yirdep̄ûnî kol-yemê ḥayyāy, wešaḇtî beḇêṯ-YHWH leʾōreḵ yāmîm.',
      lexemes: [
        {
          original: 'צַלְמָוֶת',
          transliteration: 'ṣalmāweṯ',
          literalGloss: 'deepest gloom / shadow of death',
          grammar: 'H6757 · Noun (m.s.)',
          meaning: 'A dark wadi canyon in the Judean desert where flash floods and predators hide—traditionally vocalized as a poetic compound of ṣēl (“shadow”) + māweṯ (“death”).',
        },
        {
          original: 'יִרְדְּפוּנִי',
          transliteration: 'yirdep̄ûnî',
          literalGloss: 'shall actively pursue / chase after me',
          grammar: 'H7291 · Qal Imperfect (rāḏap̄)',
          meaning: 'Astonishingly vivid verb! Everywhere else in David’s psalms, rāḏap̄ describes enemies hunting him down. Here God’s goodness and ḥeseḏ relentlessly pursue him!',
        },
        {
          original: 'חֶסֶד',
          transliteration: 'ḥeseḏ',
          literalGloss: 'steadfast covenant love / loyal mercy',
          grammar: 'H2617 · Noun (m.s.)',
          meaning: 'Unbreakable covenant affection—far warmer and sturdier than casual “mercy.”',
        },
      ],
      preservedNuance:
        'Two breathtaking Hebrew strokes vanish in passive English: first, Psalm 23 switches from third-person (“He leads me”) to intimate second-person (“You are with me”) right at the exact center of the dark valley (v. 4); second, yirdep̄ûnî (“shall follow me”) actually means “shall relentlessly pursue/chase me”—goodness and ḥeseḏ hunt David down faster than any enemy!',
      historicalContext:
        'Shaped by the stark geography of the Judean wilderness (Wadi Qelt between Jerusalem and Jericho), where shepherds led flocks along narrow canyon ledges toward hidden springs.',
      esvText:
        'The LORD is my shepherd; I shall not want. ... Even though I walk through the valley of the shadow of death, I will fear no evil, for you are with me... Surely goodness and mercy shall follow me all the days of my life, and I shall dwell in the house of the LORD forever.',
    },
    trial: {
      prompt: 'What surprising force does the Hebrew verb yirdep̄ûnî (יִרְדְּפוּנִי, “shall follow me”) carry in Psalm 23:6?',
      options: [
        'It gently suggests lagging behind at a distance',
        'It uses the intense verb rāḏap̄ (“to pursue / chase down”)—picturing God’s goodness and ḥeseḏ relentlessly hunting the believer down',
        'It refers to sheep walking in a circle',
      ],
      correctIndex: 1,
      insight: 'Illuminated! David repurposes the language of pursuing enemies to portray God’s relentless, pursuing covenant love.',
    },
  },
  {
    id: 'proverbs',
    order: 20,
    name: 'Proverbs',
    testament: 'old',
    division: 'wisdom',
    towerId: 'tower-zion',
    originalTitle: 'מִשְׁלֵי',
    originalTitleTranslit: 'Mišlê',
    originalTitleMeaning: 'Proverbs / Compendious Sayings',
    language: 'hebrew',
    eraLabel: 'Solomon to Hezekiah’s Scribes (c. 950–700 BCE)',
    approxYear: -950,
    chapters: 31,
    primaryLocation: 'Jerusalem Royal Court & City Gates',
    modernLocation: 'Ophel Royal Quarter, Jerusalem',
    lat: 31.776,
    lon: 35.236,
    waypointKind: 'city',
    summary:
      'Skillful living in God’s ordered world: personified Lady Wisdom calls out in bustling city markets, offering practical discernment for speech, work, friendship, justice, and humility rooted in reverence for YHWH.',
    passage: {
      reference: 'Proverbs 1:7',
      language: 'hebrew',
      originalText:
        'יִרְאַת יְהוָה רֵאשִׁית דָּעַת חָכְמָה וּמוּסָר אֱוִילִים בָּזוּ׃',
      transliteration:
        'Yirʾaṯ YHWH rēʾšîṯ dāʿaṯ; ḥoḵmāh ûmûsār ʾĕwîlîm bāzû.',
      lexemes: [
        {
          original: 'יִרְאַת יְהוָה',
          transliteration: 'yirʾaṯ YHWH',
          literalGloss: 'reverent awe of YHWH',
          grammar: 'H3374 · Construct Noun',
          meaning: 'Not cowering terror, but wakeful moral awe—living every ordinary decision aware that you stand before the Creator.',
        },
        {
          original: 'רֵאשִׁית',
          transliteration: 'rēʾšîṯ',
          literalGloss: 'beginning / chief foundation / firstfruits',
          grammar: 'H7225 · Noun (f.s.)',
          meaning: 'The exact word from Genesis 1:1 (berēʾšîṯ)! Means both the starting point and the governing centerpiece—not an introductory step you graduate past.',
        },
        {
          original: 'חָכְמָה',
          transliteration: 'ḥoḵmāh',
          literalGloss: 'applied skill in living / craftsmanship',
          grammar: 'H2451 · Noun (f.s.)',
          meaning: 'Used in Exodus 31 for master artisans carving gold and weaving linen—wisdom is hands-on craft for navigating real life well, not detached IQ.',
        },
      ],
      preservedNuance:
        'English “wisdom” sounds academic, whereas Hebrew ḥoḵmāh is artisanal craft—the skill of navigating relationships, speech, and work harmoniously. And rēʾšîṯ echoes Genesis 1:1: awe of God is not merely step one, it is the foundational principle holding all knowledge together.',
      historicalContext:
        'Compiled from Solomon’s court proverbs, sayings copied by King Hezekiah’s scribes (25:1), and wisdom from non-Israelite sages Agur and King Lemuel (chs. 30–31).',
      esvText:
        'The fear of the LORD is the beginning of knowledge; fools despise wisdom and instruction.',
    },
    trial: {
      prompt: 'How is the Hebrew word ḥoḵmāh (חָכְמָה, “wisdom”) used elsewhere in the Torah (e.g., Exodus 31)?',
      options: [
        'For skilled craftsmanship and practical artistry—showing wisdom is lived skill, not mere abstract theory',
        'For secret passwords spoken only by kings',
        'For desert navigation by stars alone',
      ],
      correctIndex: 0,
      insight: 'Illuminated! Biblical wisdom is artistic mastery in everyday speech, integrity, and stewardship.',
    },
  },
  {
    id: 'ecclesiastes',
    order: 21,
    name: 'Ecclesiastes',
    testament: 'old',
    division: 'wisdom',
    towerId: 'tower-zion',
    originalTitle: 'קֹהֶלֶת',
    originalTitleTranslit: 'Qōheleṯ',
    originalTitleMeaning: 'The Assembler / Teacher',
    language: 'hebrew',
    eraLabel: 'Royal Wisdom Reflection (c. 935 BCE)',
    approxYear: -935,
    chapters: 12,
    primaryLocation: 'Solomon’s Pools & Gardens',
    modernLocation: 'Solomon’s Pools (near Bethlehem)',
    lat: 31.69,
    lon: 35.17,
    waypointKind: 'city',
    summary:
      'With bracing honesty, Qoheleth tests wealth, pleasure, toil, and status “under the sun”—exposing how fleeting every attempt to control life is, and calling readers to savor daily bread, joy, and reverence for God.',
    passage: {
      reference: 'Ecclesiastes 1:2; 3:11b',
      language: 'hebrew',
      originalText:
        'הֲבֵל הֲבָלִים אָמַר קֹהֶלֶת הֲבֵל הֲבָלִים הַכֹּל הָבֶל׃ ... גַּם אֶת־הָעֹלָם נָתַן בְּלִבָּם',
      transliteration:
        'Hăḇēl hăḇālîm ʾāmar Qōheleṯ, hăḇēl hăḇālîm hakkōl hāḇel... Gam ʾeṯ-hāʿōlām nāṯan belibbām.',
      lexemes: [
        {
          original: 'הֶבֶל',
          transliteration: 'heḇel',
          literalGloss: 'vapor / breath / morning mist',
          grammar: 'H1892 · Noun (m.s.)',
          meaning: 'Crucial “no lost in translation” word! Heḇel does NOT primarily mean “worthless”—it literally means smoke or breath on a chilly morning: real, fleeting, impossible to clutch in your fist. (Also the Hebrew name of Abel in Gen 4!)',
        },
        {
          original: 'הָעֹלָם',
          transliteration: 'hāʿōlām',
          literalGloss: 'eternity / deep horizon of time',
          grammar: 'H5769 · Noun (m.s.)',
          meaning: 'God planted a longing for enduring meaning inside finite mortal hearts—creating the ache that only God Himself satisfies.',
        },
      ],
      preservedNuance:
        'Translating heḇel (38 times in Ecclesiastes!) as “vanity” or “meaningless” makes Qoheleth sound cynical. Literally heḇel means “vapor / breath”—life isn’t worthless, it is ephemeral and ungraspable like mist, meant to be received as a gift rather than hoarded as an idol!',
      historicalContext:
        'Part of the Hebrew Bible’s Five Festal Scrolls (Megillot), read aloud during the joyful autumn Feast of Booths (Sukkot) under temporary leafy shelters to celebrate God’s gifts amidst life’s transience.',
      esvText:
        'Vanity of vanities, says the Preacher, vanity of vanities! All is vanity. ... Also, he has put eternity into man’s heart, ...',
    },
    trial: {
      prompt: 'What is the literal physical meaning of the recurring Hebrew word heḇel (הֶבֶל, rendered “vanity”) in Ecclesiastes 1:2?',
      options: [
        'Breath, smoke, or fleeting mist—real and visible, yet impossible to trap in your hand',
        'A cracked mirror reflecting pride',
        'A heavy boulder blocking a road',
      ],
      correctIndex: 0,
      insight: 'Illuminated! Hearing heḇel as “vapor/breath” transforms Ecclesiastes from bleak nihilism into radical gratitude for fleeting, God-given days.',
    },
  },
  {
    id: 'song-of-solomon',
    order: 22,
    name: 'Song of Solomon',
    testament: 'old',
    division: 'wisdom',
    towerId: 'tower-zion',
    originalTitle: 'שִׁיר הַשִּׁירִים',
    originalTitleTranslit: 'Šîr Haššîrîm',
    originalTitleMeaning: 'The Song of Songs (The Greatest Song)',
    language: 'hebrew',
    eraLabel: 'Solomonic Lyric Poetry (c. 960 BCE)',
    approxYear: -960,
    chapters: 8,
    primaryLocation: 'En-gedi Vineyards & Sharon Plain',
    modernLocation: 'Ein Gedi & Coastal Israel / Lebanon',
    lat: 31.462,
    lon: 35.388,
    waypointKind: 'covenant',
    summary:
      'A lush, unashamed symphony of Hebrew love poetry celebrating mutual delight, longing, sensory beauty across Israel’s landscapes from Lebanon to En-gedi, and covenant love blazing stronger than death.',
    passage: {
      reference: 'Song of Solomon 8:6',
      language: 'hebrew',
      originalText:
        'שִׂימֵנִי כַחוֹתָם עַל־לִבֶּךָ כַּחוֹתָם עַל־זְרוֹעֶךָ כִּי־עַזָּה כַמָּוֶת אַהֲבָה ... רְשָׁפֶיהָ רִשְׁפֵּי אֵשׁ שַׁלְהֶבֶתְיָה׃',
      transliteration:
        'Śîmēnî ḵaḥôṯām ʿal-libbeḵā, kaḥôṯām ʿal-zerôʿeḵā, kî-ʿazzāh ḵammāweṯ ʾahăḇāh... rešāp̄ehā rišpê ʾēš šalheḇeṯyāh.',
      lexemes: [
        {
          original: 'חוֹתָם',
          transliteration: 'ḥôṯām',
          literalGloss: 'signet seal (worn over heart / arm)',
          grammar: 'H2368 · Noun (m.s.)',
          meaning: 'A priceless engraved stone bearing one’s unique identity, worn on a cord over the chest or on the wrist—an emblem of permanent belonging.',
        },
        {
          original: 'שַׁלְהֶבֶתְיָה',
          transliteration: 'šalheḇeṯyāh',
          literalGloss: 'a blazing flame of Yah (YHWH)',
          grammar: 'H7957 + H3050 · Compound Noun',
          meaning: 'The sole appearance of God’s poetic name Yah (-yāh) in the entire Song! True love is not a passing spark—it is literally “the very flame of YHWH.”',
        },
      ],
      preservedNuance:
        'Look at the breathtaking climax word šalheḇeṯyāh: a single compound Hebrew word uniting “blazing flame” with Yah (the short sacred name of YHWH)—declaring that faithful, self-giving human love is itself a spark of God’s own undying fire.',
      historicalContext:
        'Spans the whole geography of the biblical land—cedars of Lebanon, lilies of Sharon, vineyards of En-gedi, watchmen on Jerusalem’s walls—echoing Eden’s restored delight.',
      esvText:
        'Set me as a seal upon your heart, as a seal upon your arm, for love is strong as death... Its flashes are flashes of fire, the very flame of the LORD.',
    },
    trial: {
      prompt: 'What is extraordinary about the compound Hebrew word šalheḇeṯyāh (שַׁלְהֶבֶתְיָה) at the climax of Song of Solomon 8:6?',
      options: [
        'It fuses “blazing flame” with “Yah” (the poetic name of YHWH), naming covenant love as the very flame of God',
        'It is the name of a vineyard near Jericho',
        'It refers to cooling rain ending the harvest',
      ],
      correctIndex: 0,
      insight: 'Illuminated! Šalheḇeṯyāh crowns the entire Song—showing that covenantal love shares the fierce permanence of God Himself.',
    },
  },
];
