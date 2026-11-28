import type { BibleBookEntry } from '../../types/bible';

/**
 * Checkpoint 4C: Minor Prophets Part II (Nahum through Malachi — Books 34–39)
 * Completes the 39-book Hebrew Bible (Old Testament).
 * Original Masoretic Hebrew first, preserved lexical nuance, concise attributed ESV key phrase.
 */
export const MINOR_PROPHETS_B_BOOKS: BibleBookEntry[] = [
  {
    id: 'nahum',
    order: 34,
    name: 'Nahum',
    testament: 'old',
    division: 'minor-prophets',
    towerId: 'tower-crescent',
    originalTitle: 'נַחוּם',
    originalTitleTranslit: 'Naḥûm',
    originalTitleMeaning: 'Comfort / Comforter',
    language: 'hebrew',
    eraLabel: 'Eve of Nineveh’s Fall (c. 663–612 BCE)',
    approxYear: -630,
    chapters: 3,
    primaryLocation: 'Elkosh & Nineveh (Tigris)',
    modernLocation: 'Northern Iraq (Mosul / Alqosh)',
    lat: 36.42,
    lon: 43.11,
    waypointKind: 'trial',
    summary:
      'A century after Jonah’s revival faded, brutal Assyria returned to terrorizing small nations. Nahum announces that Nineveh’s empire of violence will collapse—offering “comfort” (Naḥûm) to the oppressed who take refuge in YHWH.',
    passage: {
      reference: 'Nahum 1:7',
      language: 'hebrew',
      originalText:
        'טוֹב יְהוָה לְמָעוֹז בְּיוֹם צָרָה וְיֹדֵעַ חֹסֵי בוֹ׃',
      transliteration:
        'Ṭôḇ YHWH lemāʿôz beyôm ṣārāh, weyōḏēaʿ ḥōsê ḇô.',
      lexemes: [
        {
          original: 'לְמָעוֹז',
          transliteration: 'lemāʿôz',
          literalGloss: 'as a mountain stronghold / fortress',
          grammar: 'H4581 · Prep. + Noun (m.s.)',
          meaning: 'Pictures an impregnable rocky crag sheltering travelers when armies sweep through the valley.',
        },
        {
          original: 'צָרָה',
          transliteration: 'ṣārāh',
          literalGloss: 'tight straits / crushing distress',
          grammar: 'H6869 · Noun (f.s.)',
          meaning: 'From ṣārar (“to hem in tightly”)—literally a suffocating day when every escape seems walled off.',
        },
        {
          original: 'חֹסֵי בוֹ',
          transliteration: 'ḥōsê ḇô',
          literalGloss: 'those fleeing for shelter in Him',
          grammar: 'H2620 · Qal Participle (m.p.)',
          meaning: 'Used in Ruth 2:12 for fledglings tucking under protective wings—active trust in action.',
        },
      ],
      preservedNuance:
        'Nahum 1 opens with a partial Hebrew acrostic poem (Aleph to Kaf) depicting cosmic storm, then pauses right on the letter Teth (טוֹב, “Good!”) to contrast Assyria’s roaring chariots with YHWH’s personal knowing (yōḏēaʿ) of every soul who shelters in Him.',
      historicalContext:
        'Composed between Assyria’s sack of Thebes (663 BCE, cited in 3:8) and Babylon’s flooding and fall of Nineveh in 612 BCE.',
      esvText: 'The LORD is good, a stronghold in the day of trouble; he knows those who take refuge in him.',
    },
    trial: {
      prompt: 'What physical image lies beneath the Hebrew noun ṣārāh (צָרָה, “trouble”) in Nahum 1:7?',
      options: [
        'Being hemmed into tight, suffocating straits—answered by YHWH’s open mountain fortress (māʿôz)',
        'A calm summer harvest breeze',
        'A treaty parchment sealed with wax',
      ],
      correctIndex: 0,
      insight: 'Illuminated! Even when ruthless empires trap a people in tight straits, YHWH remains an unbreakable refuge.',
    },
  },
  {
    id: 'habakkuk',
    order: 35,
    name: 'Habakkuk',
    testament: 'old',
    division: 'minor-prophets',
    towerId: 'tower-zion',
    originalTitle: 'חֲבַקּוּק',
    originalTitleTranslit: 'Ḥăḇaqqûq',
    originalTitleMeaning: 'Embrace / Wrestler',
    language: 'hebrew',
    eraLabel: 'Rise of Babylon (c. 608 BCE)',
    approxYear: -608,
    chapters: 3,
    primaryLocation: 'Jerusalem Watchtower',
    modernLocation: 'Jerusalem',
    lat: 31.766,
    lon: 35.228,
    waypointKind: 'trial',
    summary:
      'Instead of lecturing Israel, Habakkuk climbs a watchtower and argues straight with God: why does injustice go unanswered, and why use an even fiercer Babylon to judge Judah? His wrestling transforms into radiant trust even when fig trees stand bare.',
    passage: {
      reference: 'Habakkuk 2:4',
      language: 'hebrew',
      originalText:
        'הִנֵּה עֻפְּלָה לֹא־יָשְׁרָה נַפְשׁוֹ בּוֹ וְצַדִּיק בֶּאֱמוּנָתוֹ יִחְיֶה׃',
      transliteration:
        'Hinnēh ʿuppəlāh lōʾ-yāšrāh nap̄šô bô; weṣaddîq beʾĕmûnāṯô yiḥyeh.',
      lexemes: [
        {
          original: 'בֶּאֱמוּנָתוֹ',
          transliteration: 'beʾĕmûnāṯô',
          literalGloss: 'by his steadfast faithfulness / enduring trust',
          grammar: 'H530 · Prep. + Noun (f.s.) + 3ms suffix',
          meaning: 'From the ʾ-m-n root (“firm, reliable, Amen”): blends trusting God’s word with steadfast loyalty while waiting through dark seasons. Later quoted in Romans 1:17, Galatians 3:11, and Hebrews 10:38!',
        },
        {
          original: 'יִחְיֶה',
          transliteration: 'yiḥyeh',
          literalGloss: 'shall truly live / endure',
          grammar: 'H2421 · Qal Imperfect (ḥāyāh)',
          meaning: 'Survives imperial collapse and flourishes in covenant communion.',
        },
      ],
      preservedNuance:
        'English splits “faith” (belief) and “faithfulness” (steadfast endurance), yet Hebrew ʾĕmûnāh holds both together in one sturdy word—explaining how Habakkuk 2:4 became both an Old Testament lifeline during Babylon’s invasion and the cornerstone verse of Paul’s letter to the Romans.',
      historicalContext:
        'Written just after Assyria fell and Nebuchadnezzar’s Chaldean cavalry began sweeping west toward Judah.',
      esvText: 'The righteous shall live by his faith.',
    },
    trial: {
      prompt: 'What dual richness is united inside the Hebrew noun ʾĕmûnāh (אֱמוּנָה) in Habakkuk 2:4?',
      options: [
        'Active trust in God’s promise paired with steadfast, enduring faithfulness',
        'A purely intellectual guess about future weather',
        'Silent withdrawal from public prayer',
      ],
      correctIndex: 0,
      insight: 'Illuminated! ʾĔmûnāh carries Habakkuk from perplexed watchtower lament to his closing song of joy on the heights (3:17–19).',
    },
  },
  {
    id: 'zephaniah',
    order: 36,
    name: 'Zephaniah',
    testament: 'old',
    division: 'minor-prophets',
    towerId: 'tower-zion',
    originalTitle: 'צְפַנְיָה',
    originalTitleTranslit: 'Ṣep̄anyāh',
    originalTitleMeaning: 'YHWH has treasured / sheltered',
    language: 'hebrew',
    eraLabel: 'Reign of King Josiah (c. 630 BCE)',
    approxYear: -630,
    chapters: 3,
    primaryLocation: 'Jerusalem (Fish Gate & Second Quarter)',
    modernLocation: 'Old City, Jerusalem',
    lat: 31.781,
    lon: 35.233,
    waypointKind: 'covenant',
    summary:
      'A royal great-great-grandson of King Hezekiah, Zephaniah shakes complacent Judah awake before Josiah’s reforms—warning of a fiery Day of purification that culminates in one of Scripture’s tenderest pictures: YHWH singing with joy over His restored people.',
    passage: {
      reference: 'Zephaniah 3:17',
      language: 'hebrew',
      originalText:
        'יְהוָה אֱלֹהַיִךְ בְּקִרְבֵּךְ גִּבּוֹר יוֹשִׁיעַ יָשִׂישׂ עָלַיִךְ בְּשִׂמְחָה יַחֲרִישׁ בְּאַהֲבָתוֹ יָגִיל עָלַיִךְ בְּרִנָּה׃',
      transliteration:
        'YHWH ʾĔlōhayiḵ beqirbēḵ gibbôr yôšîaʿ; yāśîś ʿālayiḵ beśimḥāh, yaḥărîš beʾahăḇāṯô, yāḡîl ʿālayiḵ berinnāh.',
      lexemes: [
        {
          original: 'גִּבּוֹר יוֹשִׁיעַ',
          transliteration: 'gibbôr yôšîaʿ',
          literalGloss: 'a Mighty Warrior who saves',
          grammar: 'H1368 + H3467',
          meaning: 'Unites fierce protective power with rescuing mercy right “in your midst” (beqirbēḵ).',
        },
        {
          original: 'יָגִיל ... בְּרִנָּה',
          transliteration: 'yāḡîl ... berinnāh',
          literalGloss: 'spins/exults with ringing jubilant song',
          grammar: 'H1523 + H7440',
          meaning: 'Rinnāh is a loud, resonant shout of ecstatic celebration—astonishingly, here it is GOD singing over His people!',
        },
        {
          original: 'יַחֲרִישׁ בְּאַהֲבָתוֹ',
          transliteration: 'yaḥărîš beʾahăḇāṯô',
          literalGloss: 'quiets you (or rests silently in awe) in His love',
          grammar: 'H2790 · Hiphil Imperfect',
          meaning: 'The Hebrew verb ḥāraš means both “to be hush-quiet” (speechless delight) and “to quiet/soothe” an anxious beloved.',
        },
      ],
      preservedNuance:
        'Rarely does ancient literature invert worship like Zephaniah 3:17: not merely Israel singing to God, but the Mighty Warrior YHWH quieting His people in love (yaḥărîš beʾahăḇāṯô) and bursting into ringing song (rinnāh) over them.',
      historicalContext:
        'Names specific Jerusalem districts—the Fish Gate, the Mortar (Maktesh), and the Second Quarter—reflecting eyewitness knowledge during King Josiah’s youth.',
      esvText: 'The LORD your God is in your midst, a mighty one who will save; he will rejoice over you with gladness.',
    },
    trial: {
      prompt: 'What astonishing reversal of worship appears in Zephaniah 3:17 through the Hebrew phrase yāḡîl ʿālayiḵ berinnāh?',
      options: [
        'YHWH Himself exults with ringing joyful song over His restored people',
        'Only royal trumpeters are permitted to sing inside the city gate',
        'Music is silenced permanently after exile',
      ],
      correctIndex: 0,
      insight: 'Illuminated! The Mighty One who purifies injustice also sings with jubilant love over the redeemed.',
    },
  },
  {
    id: 'haggai',
    order: 37,
    name: 'Haggai',
    testament: 'old',
    division: 'minor-prophets',
    towerId: 'tower-zion',
    originalTitle: 'חַגַּי',
    originalTitleTranslit: 'Ḥaggay',
    originalTitleMeaning: 'Festal / Born on a Feast Day',
    language: 'hebrew',
    eraLabel: 'Rebuilding the Second Temple (520 BCE)',
    approxYear: -520,
    chapters: 2,
    primaryLocation: 'Jerusalem Temple Foundation',
    modernLocation: 'Temple Mount, Jerusalem',
    lat: 31.779,
    lon: 35.238,
    waypointKind: 'temple',
    summary:
      'Dated precisely to exact months and days in 520 BCE, Haggai rouses discouraged returnees who paneled their own homes while the Temple lay in ruins—promising that despite humble stones, “I am with you” and future glory will surpass the first.',
    passage: {
      reference: 'Haggai 2:4–5',
      language: 'hebrew',
      originalText:
        'וְעַתָּה חֲזַק זְרֻבָּבֶל נְאֻם־יְהוָה ... וַעֲשׂוּ כִּי־אֲנִי אִתְּכֶם ... וְרוּחִי עֹמֶדֶת בְּתוֹכְכֶם אַל־תִּירָאוּ׃',
      transliteration:
        'Weʿattāh ḥăzaq Zerubbāḇel, neʾum-YHWH... waʿăśû kî-ʾănî ʾitteḵem... Werûḥî ʿōmeḏeṯ beṯôḵeḵem; ʾal-tîrāʾû.',
      lexemes: [
        {
          original: 'וְרוּחִי עֹמֶדֶת בְּתוֹכְכֶם',
          transliteration: 'werûḥî ʿōmeḏeṯ beṯôḵeḵem',
          literalGloss: 'and My Spirit stands steady in your midst',
          grammar: 'H7307 + H5975 · Participle (f.s.)',
          meaning: 'The continuous participle ʿōmeḏeṯ (“standing firm/abiding”) reassures impoverished builders that the same Exodus Spirit remains anchored among them.',
        },
        {
          original: 'חֲזַק',
          transliteration: 'ḥăzaq',
          literalGloss: 'be firm / take courage',
          grammar: 'H2388 · Qal Imperative',
          meaning: 'Repeated three times in v. 4—to governor Zerubbabel, priest Joshua, and all the people—echoing Joshua 1.',
        },
      ],
      preservedNuance:
        'Elders wept because the rebuilt foundation looked tiny beside Solomon’s golden memory. Haggai anchors their courage not in architectural splendor, but in the Hebrew participle ʿōmeḏeṯ: God’s Spirit stands abiding right in their midst.',
      historicalContext:
        'Spoken during the second year of Persian King Darius I (August–December 520 BCE), reigniting construction completed four years later.',
      esvText: 'Work, for I am with you, declares the LORD of hosts... My Spirit remains in your midst. Fear not.',
    },
    trial: {
      prompt: 'How does the Hebrew participle ʿōmeḏeṯ (עֹמֶדֶת) in Haggai 2:5 encourage discouraged Temple builders?',
      options: [
        'It pictures YHWH’s Spirit standing steady and abiding continuously right in their midst',
        'It commands them to pause building for seventy more years',
        'It predicts an earthquake toppling Mount Zion',
      ],
      correctIndex: 0,
      insight: 'Illuminated! Humble beginnings never lack glory when God’s Spirit stands in the community’s midst.',
    },
  },
  {
    id: 'zechariah',
    order: 38,
    name: 'Zechariah',
    testament: 'old',
    division: 'minor-prophets',
    towerId: 'tower-zion',
    originalTitle: 'זְכַרְיָה',
    originalTitleTranslit: 'Zeḵaryāh',
    originalTitleMeaning: 'YHWH remembers',
    language: 'hebrew',
    eraLabel: 'Post-Exilic Night Visions (520–518 BCE)',
    approxYear: -519,
    chapters: 14,
    primaryLocation: 'Jerusalem & Mount of Olives',
    modernLocation: 'Jerusalem / Mount of Olives',
    lat: 31.778,
    lon: 35.246,
    waypointKind: 'mountain',
    summary:
      'Partnering with Haggai through vivid night visions and messianic oracles, Zechariah declares that God’s work advances by Spirit rather than empire—and paints the unforgettable portrait of a humble King riding into Jerusalem on a donkey’s colt.',
    passage: {
      reference: 'Zechariah 4:6; 9:9',
      language: 'hebrew',
      originalText:
        'לֹא בְחַיִל וְלֹא בְכֹחַ כִּי אִם־בְּרוּחִי אָמַר יְהוָה צְבָאוֹת׃ ... הִנֵּה מַלְכֵּךְ יָבוֹא לָךְ ... עָנִי וְרֹכֵב עַל־חֲמוֹר׃',
      transliteration:
        'Lōʾ ḇeḥayil welōʾ ḇeḵōaḥ, kî ʾim-berûḥî, ʾāmar YHWH ṣeḇāʾôṯ... Hinnēh malkēḵ yāḇôʾ lāḵ... ʿānî werōḵēḇ ʿal-ḥămôr.',
      lexemes: [
        {
          original: 'בְחַיִל / בְּרוּחִי',
          transliteration: 'beḥayil / berûḥî',
          literalGloss: 'by armed force vs. by My Spirit',
          grammar: 'H2428 vs. H7307',
          meaning: 'Ḥayil denotes military host or material clout; rûḥî is YHWH’s own animating Breath—turning mountains into level plains.',
        },
        {
          original: 'עָנִי וְרֹכֵב עַל־חֲמוֹר',
          transliteration: 'ʿānî werōḵēḇ ʿal-ḥămôr',
          literalGloss: 'humble/afflicted and riding on a donkey',
          grammar: 'H6041 + H7392 + H2543',
          meaning: 'In ancient royal custom, war horses signaled conquest while a donkey signaled peace—directly enacted by Jesus on Palm Sunday (Matt 21:5; John 12:15)!',
        },
      ],
      preservedNuance:
        'Zechariah is the most quoted Minor Prophet in the Passion narratives of the Gospels: the donkey-riding King (9:9), thirty pieces of silver (11:12–13), looking upon “me, on him whom they have pierced” (12:10), and the struck Shepherd (13:7).',
      historicalContext:
        'Delivered in Jerusalem while Judah remained a tiny, defenseless Persian province with no army of its own.',
      esvText: 'Not by might, nor by power, but by my Spirit, says the LORD of hosts.',
    },
    trial: {
      prompt: 'In Zechariah 9:9, why does the coming King ride a donkey (ḥămôr) rather than a warhorse?',
      options: [
        'To signal a humble King who brings peace rather than violent imperial conquest—enacted by Jesus on Palm Sunday',
        'Because horses were unknown in the Persian Empire',
        'To indicate a secret flight into Egypt',
      ],
      correctIndex: 0,
      insight: 'Illuminated! Zechariah bridges post-exilic rebuilding directly to the humble triumph of Passion Week.',
    },
  },
  {
    id: 'malachi',
    order: 39,
    name: 'Malachi',
    testament: 'old',
    division: 'minor-prophets',
    towerId: 'tower-zion',
    originalTitle: 'מַלְאָכִי',
    originalTitleTranslit: 'Malʾāḵî',
    originalTitleMeaning: 'My Messenger',
    language: 'hebrew',
    eraLabel: 'Closing Voice of Old Testament (c. 435 BCE)',
    approxYear: -435,
    chapters: 4,
    primaryLocation: 'Jerusalem Second Temple',
    modernLocation: 'Jerusalem',
    lat: 31.776,
    lon: 35.231,
    waypointKind: 'temple',
    summary:
      'Confronting cynical priests and weary worshipers through six sharp disputation dialogues, Malachi closes the Old Testament pointing forward to “My messenger” (Malʾāḵî) and Elijah’s return to turn parents’ and children’s hearts toward one another.',
    passage: {
      reference: 'Malachi 4:2 (MT 3:20)',
      language: 'hebrew',
      originalText:
        'וְזָרְחָה לָכֶם יִרְאֵי שְׁמִי שֶׁמֶשׁ צְדָקָה וּמַרְפֵּא בִּכְנָפֶיהָ׃',
      transliteration:
        'Wezāreḥāh lāḵem yirʾê šemî šemeš ṣeḏāqāh ûmarpēʾ biḵnāp̄ehā.',
      lexemes: [
        {
          original: 'מַלְאָכִי',
          transliteration: 'Malʾāḵî',
          literalGloss: 'My Messenger (book title & 3:1)',
          grammar: 'H4401 · Noun + 1cs suffix',
          meaning: 'The exact Hebrew word in 3:1 (“Behold, I send my messenger”)—directly applied by Jesus to John the Baptist (Matt 11:10; Mark 1:2).',
        },
        {
          original: 'שֶׁמֶשׁ צְדָקָה וּמַרְפֵּא בִּכְנָפֶיהָ',
          transliteration: 'šemeš ṣeḏāqāh ûmarpēʾ biḵnāp̄ehā',
          literalGloss: 'sun of righteousness with healing in its wings/rays',
          grammar: 'H8121 + H6666 + H4832 + H3671',
          meaning: 'Kenāp̄ayim (“wings”) poetically describes both the spreading golden rays of dawn and the protective corners/fringes of a garment (echoing Ruth 2:12 and the woman touching Jesus’ garment fringe!).',
        },
      ],
      preservedNuance:
        'Hebrew kenāp̄ayim means both “wings/sunbeams” and the “corners/fringes” of a prayer cloak! Thus Malachi ends the Hebrew prophetic era on a dawn-lit image of healing rays preparing the world for the coming Messiah and His forerunner.',
      historicalContext:
        'Written roughly a century after the return from Babylon, during Nehemiah’s era, just before four centuries of prophetic silence ended at the Jordan River with John the Baptist.',
      esvText: 'But for you who fear my name, the sun of righteousness shall rise with healing in its wings.',
    },
    trial: {
      prompt: 'How does the book’s Hebrew title Malʾāḵî (מַלְאָכִי, “My Messenger”) connect the end of the Old Testament to the opening of the Gospels?',
      options: [
        'Malachi 3:1 & 4:5–6 announce the coming messenger in the spirit of Elijah—directly fulfilled in John the Baptist preparing the way for Jesus',
        'It names the Babylonian scribe who copied Genesis',
        'It describes an angel guarding Mount Sinai forever',
      ],
      correctIndex: 0,
      insight: 'Illuminated! You have reached the closing threshold of all 39 Old Testament scrolls—poised for the dawn of the Gospels.',
    },
  },
];
