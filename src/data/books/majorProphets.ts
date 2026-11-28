import type { BibleBookEntry } from '../../types/bible';

/**
 * Checkpoint 4A: Major Prophets (Isaiah through Daniel — Books 23–27)
 * Preserving original Masoretic Hebrew and Biblical Aramaic (Daniel 2–7) first,
 * with concise, attributed ESV citations alongside.
 */
export const MAJOR_PROPHETS_BOOKS: BibleBookEntry[] = [
  {
    id: 'isaiah',
    order: 23,
    name: 'Isaiah',
    testament: 'old',
    division: 'major-prophets',
    towerId: 'tower-zion',
    originalTitle: 'יְשַׁעְיָהוּ',
    originalTitleTranslit: 'Yešaʿyāhû',
    originalTitleMeaning: 'YHWH is salvation',
    language: 'hebrew',
    eraLabel: 'Assyrian Crisis & Future Exile Hope (c. 740–681 BCE)',
    approxYear: -710,
    chapters: 66,
    primaryLocation: 'Jerusalem (Upper Pool & Temple)',
    modernLocation: 'Jerusalem',
    lat: 31.78,
    lon: 35.226,
    waypointKind: 'temple',
    summary:
      'Spanning sixty-six chapters from the holiness vision in Jerusalem’s Temple through Assyrian siege to comfort for Babylonian exiles, Isaiah unveils the Suffering Servant who bears the world’s wounds and heralds a renewed creation.',
    passage: {
      reference: 'Isaiah 53:5',
      language: 'hebrew',
      originalText:
        'וְהוּא מְחֹלָל מִפְּשָׁעֵנוּ מְדֻכָּא מֵעֲוֺנֹתֵינוּ מוּסַר שְׁלוֹמֵנוּ עָלָיו וּבַחֲבֻרָתוֹ נִרְפָּא־לָנוּ׃',
      transliteration:
        'Wehûʾ meḥōlāl mippešāʿēnû, meḏukkāʾ mēʿăwōnōṯênû; mûsar šelômēnû ʿālāyw, ûḇaḥăḇurāṯô nirpāʾ-lānû.',
      lexemes: [
        {
          original: 'מְחֹלָל',
          transliteration: 'meḥōlāl',
          literalGloss: 'pierced through / fatally wounded',
          grammar: 'H2490 · Poal Participle',
          meaning: 'From ḥālal—to bore or pierce through, conveying violent wounding rather than accidental bruising.',
        },
        {
          original: 'שְׁלוֹמֵנוּ',
          transliteration: 'šelômēnû',
          literalGloss: 'our wholeness / peace',
          grammar: 'H7965 · Noun + 1cp suffix',
          meaning: 'The corrective suffering that brings šālôm—our complete restoration and reconciliation with God—landed on Him.',
        },
        {
          original: 'חֲבֻרָתוֹ',
          transliteration: 'ḥăḇurāṯô',
          literalGloss: 'his welt / bruise / stripe (singular collective)',
          grammar: 'H2250 · Noun (f.s.)',
          meaning: 'Notably singular in Masoretic Hebrew and the Great Isaiah Scroll from Qumran—portraying His body as one continuous wound through which healing flows to us.',
        },
      ],
      preservedNuance:
        'The Hebrew passive impersonal construction nirpāʾ-lānû (“there has been healing for us”) and singular ḥăḇurāṯô (“his welt/wound”) contrast the Servant’s solitary bearing of our fractures with the corporate šālôm (wholeness) won for many.',
      historicalContext:
        'Preserved virtually letter-for-letter in the Great Isaiah Scroll (1QIsaᵃ, c. 125 BCE) discovered at Qumran by the Dead Sea—over a century before Jesus of Nazareth.',
      esvText:
        'But he was pierced for our transgressions; he was crushed for our iniquities; upon him was the chastisement that brought us peace, and with his wounds we are healed.',
    },
    trial: {
      prompt: 'What does mûsar šelômēnû (מוּסַר שְׁלוֹמֵנוּ) in Isaiah 53:5 signify about the Suffering Servant’s affliction?',
      options: [
        'He absorbed the chastisement that restores our šālôm—complete wholeness and peace with God',
        'He paid tribute gold to Nineveh’s treasury',
        'He built a wall separating Judah from the nations',
      ],
      correctIndex: 0,
      insight: 'Illuminated! Isaiah’s fourth Servant Song links substitutionary wounding directly to restored šālôm.',
    },
  },
  {
    id: 'jeremiah',
    order: 24,
    name: 'Jeremiah',
    testament: 'old',
    division: 'major-prophets',
    towerId: 'tower-zion',
    originalTitle: 'יִרְמְיָהוּ',
    originalTitleTranslit: 'Yirmeyāhû',
    originalTitleMeaning: 'YHWH exalts / appoints',
    language: 'hebrew',
    eraLabel: 'Final Decades of Judah (c. 627–580 BCE)',
    approxYear: -597,
    chapters: 52,
    primaryLocation: 'Anathoth & Jerusalem',
    modernLocation: 'Anata / Northeast Jerusalem',
    lat: 31.815,
    lon: 35.262,
    waypointKind: 'trial',
    summary:
      'Known as the weeping prophet, Jeremiah pleads with a complacent Jerusalem as Babylon closes in—imprisoned in a muddy cistern, yet promised a New Covenant written not on stone tablets, but upon transformed human hearts.',
    passage: {
      reference: 'Jeremiah 31:31, 33',
      language: 'hebrew',
      originalText:
        'הִנֵּה יָמִים בָּאִים נְאֻם־יְהוָה וְכָרַתִּי אֶת־בֵּית יִשְׂרָאֵל וְאֶת־בֵּית יְהוּדָה בְּרִית חֲדָשָׁה׃ ... נָתַתִּי אֶת־תּוֹרָתִי בְּקִרְבָּם וְעַל־לִבָּם אֶכְתְּבֶנָּה׃',
      transliteration:
        'Hinnēh yāmîm bāʾîm, neʾum-YHWH, weḵārattî ʾeṯ-bêṯ Yiśrāʾēl weʾeṯ-bêṯ Yehûḏāh berîṯ ḥăḏāšāh... Nāṯattî ʾeṯ-tôrāṯî beqirbām, weʿal-libbām ʾeḵteḇennāh.',
      lexemes: [
        {
          original: 'בְּרִית חֲדָשָׁה',
          transliteration: 'berîṯ ḥăḏāšāh',
          literalGloss: 'a new / renewed covenant',
          grammar: 'H1285 + H2319 · Noun + Adj.',
          meaning: 'The sole Old Testament occurrence of the phrase “New Covenant”—quoted directly by Jesus at the Last Supper (Luke 22:20) and in Hebrews 8.',
        },
        {
          original: 'וְכָרַתִּי',
          transliteration: 'weḵārattî',
          literalGloss: 'and I will “cut” (a covenant)',
          grammar: 'H3772 · Qal Weqatal (kāraṯ)',
          meaning: 'Hebrew never says “make” a covenant—it literally says “cut” a covenant, echoing Genesis 15’s solemn sacrificial oath.',
        },
        {
          original: 'תּוֹרָתִי בְּקִרְבָּם',
          transliteration: 'tôrāṯî beqirbām',
          literalGloss: 'My instruction within their inward parts',
          grammar: 'H8451 + H7130',
          meaning: 'Tôrāh means loving fatherly instruction/direction—moved from external stone onto the living center of desire and will (lēḇ).',
        },
      ],
      preservedNuance:
        'Hebrew always “cuts” (kāraṯ) a covenant rather than casually signing one. Crucially, the New Covenant does not discard God’s tôrāh (“instruction”); it internalizes it inside the heart (lēḇ) so obedience springs from intimate knowledge of God.',
      historicalContext:
        'Spoken inside the “Book of Consolation” (Jer 30–33) while Babylonian siege ramps pressed against Jerusalem’s gates—and Jeremiah bought a family field at Anathoth as an act of defiant hope.',
      esvText:
        'Behold, the days are coming, declares the LORD, when I will make a new covenant with the house of Israel and the house of Judah... I will put my law within them, and I will write it on their hearts.',
    },
    trial: {
      prompt: 'What literal Hebrew verb is used for establishing the New Covenant (weḵārattî, וְכָרַתִּי) in Jeremiah 31:31?',
      options: [
        '“Cut” (kāraṯ)—recalling the solemn ancient covenant ritual of Genesis 15',
        '“Purchase” (qānāh)—a commercial temple receipt',
        '“Bury” (qāḇar)—hiding a scroll underground',
      ],
      correctIndex: 0,
      insight: 'Illuminated! Cutting a berîṯ ḥăḏāšāh directly prepares the way for Jesus’ cup at the Last Supper.',
    },
  },
  {
    id: 'lamentations',
    order: 25,
    name: 'Lamentations',
    testament: 'old',
    division: 'major-prophets',
    towerId: 'tower-zion',
    originalTitle: 'אֵיכָה',
    originalTitleTranslit: 'ʾÊḵāh',
    originalTitleMeaning: 'How! (A cry of funeral grief)',
    language: 'hebrew',
    eraLabel: 'After Jerusalem’s Fall (586 BCE)',
    approxYear: -586,
    chapters: 5,
    primaryLocation: 'Ruined Jerusalem',
    modernLocation: 'Old City, Jerusalem',
    lat: 31.777,
    lon: 35.234,
    waypointKind: 'trial',
    summary:
      'Five haunting funeral poems sung over Jerusalem’s smoking stones—crafted as intricate Hebrew alphabet acrostics (Aleph to Tav) so grief stays structured rather than dissolving into despair, with steadfast mercy shining at the exact center.',
    passage: {
      reference: 'Lamentations 3:22–23',
      language: 'hebrew',
      originalText:
        'חַסְדֵי יְהוָה כִּי לֹא־תָמְנוּ כִּי לֹא־כָלוּ רַחֲמָיו׃ חֲדָשִׁים לַבְּקָרִים רַבָּה אֱמוּנָתֶךָ׃',
      transliteration:
        'Ḥasḏê YHWH kî lōʾ-ṯāmnû, kî lōʾ-ḵālû raḥămāyw. Ḥăḏāšîm labbeqārîm; rabbāh ʾĕmûnāṯeḵā.',
      lexemes: [
        {
          original: 'רַחֲמָיו',
          transliteration: 'raḥămāyw',
          literalGloss: 'His womb-deep compassions',
          grammar: 'H7356 · Noun (m.p.) + 3ms suffix',
          meaning: 'Rooted in reḥem (רֶחֶם, “womb”)—portraying visceral, maternal tenderness that refuses to abandon a suffering child.',
        },
        {
          original: 'חַסְדֵי יְהוָה',
          transliteration: 'ḥasḏê YHWH',
          literalGloss: 'covenant loyalties (plural!) of YHWH',
          grammar: 'H2617 · Construct Plural',
          meaning: 'Plural ḥasḏê signals overflowing, repeated acts of covenant love—and every line of this stanza starts with the Hebrew letter Ḥēṯ (ח)!',
        },
        {
          original: 'אֱמוּנָתֶךָ',
          transliteration: 'ʾĕmûnāṯeḵā',
          literalGloss: 'Your steadiness / faithfulness',
          grammar: 'H530 · Noun (f.s.)',
          meaning: 'From ʾ-m-n (firm, steadfast)—the rock-solid reliability that survives when the city falls.',
        },
      ],
      preservedNuance:
        'Lamentations 3 is a triple alphabetical acrostic (66 verses, three per Hebrew letter). Right at the geometric midpoint of the entire scroll, the Ḥēṯ stanza erupts with plural ḥasḏê (“covenant loves”) and raḥămîm (“womb-like compassions”)—proving hope is not denial of grief, but a dawn inside the rubble.',
      historicalContext:
        'Composed immediately after Nebuchadnezzar’s Babylonian forces razed Jerusalem and Solomon’s Temple in the fifth month (Av) of 586 BCE.',
      esvText:
        'The steadfast love of the LORD never ceases; his mercies never come to an end; they are new every morning; great is your faithfulness.',
    },
    trial: {
      prompt: 'What intimate Hebrew root underlies raḥămîm (רַחֲמִים, “mercies”) in Lamentations 3:22?',
      options: [
        'Reḥem (“womb”)—evoking deep, maternal compassion toward a hurting child',
        'Rûaḥ (“wind”)—evoking desert storms',
        'Rōš (“head”)—evoking royal crowns',
      ],
      correctIndex: 0,
      insight: 'Illuminated! Even amid Jerusalem’s ruins, God’s mercies carry maternal, unceasing tenderness.',
    },
  },
  {
    id: 'ezekiel',
    order: 26,
    name: 'Ezekiel',
    testament: 'old',
    division: 'major-prophets',
    towerId: 'tower-crescent',
    originalTitle: 'יְחֶזְקֵאל',
    originalTitleTranslit: 'Yeḥezqēʾl',
    originalTitleMeaning: 'God strengthens',
    language: 'hebrew',
    eraLabel: 'Babylonian Exile (593–571 BCE)',
    approxYear: -592,
    chapters: 48,
    primaryLocation: 'Chebar Canal near Nippur (Babylonia)',
    modernLocation: 'Al-Qadisiyyah, Southern Iraq',
    lat: 32.126,
    lon: 45.23,
    waypointKind: 'wilderness',
    summary:
      'Deported priest-prophet on Babylon’s irrigation canals, Ezekiel sees YHWH’s wheel-borne glory-throne travel outside Jerusalem to meet exiles—promising a heart of flesh, dry bones resurrected by divine Breath (rûaḥ), and a healing river flowing from a new Temple.',
    heroPathId: 'daniel-exile',
    passage: {
      reference: 'Ezekiel 36:26',
      language: 'hebrew',
      originalText:
        'וְנָתַתִּי לָכֶם לֵב חָדָשׁ וְרוּחַ חֲדָשָׁה אֶתֵּן בְּקִרְבְּכֶם וַהֲסִרֹתִי אֶת־לֵב הָאֶבֶן מִבְּשַׂרְכֶם וְנָתַתִּי לָכֶם לֵב בָּשָׂר׃',
      transliteration:
        'Wenāṯattî lāḵem lēḇ ḥāḏāš, werûaḥ ḥăḏāšāh ʾettēn beqirbeḵem; wahăsirōṯî ʾeṯ-lēḇ hāʾeḇen mibbeśarḵem wenāṯattî lāḵem lēḇ bāśār.',
      lexemes: [
        {
          original: 'לֵב הָאֶבֶן / לֵב בָּשָׂר',
          transliteration: 'lēḇ hāʾeḇen / lēḇ bāśār',
          literalGloss: 'heart of stone vs. heart of living flesh',
          grammar: 'H3820 + H68 / H1320',
          meaning: 'Stone is numb, cold, and unyielding like an idol; living flesh is warm, responsive, and tender to God’s touch.',
        },
        {
          original: 'רוּחַ חֲדָשָׁה',
          transliteration: 'rûaḥ ḥăḏāšāh',
          literalGloss: 'a new Spirit / breath',
          grammar: 'H7307 + H2319',
          meaning: 'Prepares directly for chapter 37’s Valley of Dry Bones, where rûaḥ plays across all three meanings simultaneously: wind, human breath, and God’s Spirit!',
        },
      ],
      preservedNuance:
        'In Ezekiel 36–37, the single Hebrew noun rûaḥ unifies what English fractures into “wind,” “breath,” and “Spirit.” Jesus directly alludes to Ezekiel 36:25–27 (“water and Spirit”) when telling Nicodemus he must be born from above (John 3:5).',
      historicalContext:
        'Spoken at Tel-abib along the Kebar irrigation canal southeast of Babylon among stunned exiles who feared YHWH had abandoned them with Jerusalem’s ruins.',
      esvText:
        'And I will give you a new heart, and a new spirit I will put within you. And I will remove the heart of stone from your flesh and give you a heart of flesh.',
    },
    trial: {
      prompt: 'Which triple-meaning Hebrew word ties Ezekiel 36:26 (“new spirit”) directly to the Valley of Dry Bones in Ezekiel 37?',
      options: [
        'Rûaḥ (רוּחַ)—meaning wind, breath, and Spirit all at once',
        'Šālôm (שָׁלוֹם)—meaning peace and wholeness',
        'Dāḇār (דָּבָר)—meaning word and event',
      ],
      correctIndex: 0,
      insight: 'Illuminated! In Ezekiel 37:9, the prophet prophesies to the rûaḥ (wind) to blow rûaḥ (breath) into dry bones—mirroring God’s rûaḥ (Spirit) restoring Israel.',
    },
  },
  {
    id: 'daniel',
    order: 27,
    name: 'Daniel',
    testament: 'old',
    division: 'major-prophets',
    towerId: 'tower-crescent',
    originalTitle: 'דָּנִיֵּאל',
    originalTitleTranslit: 'Dāniyyēʾl',
    originalTitleMeaning: 'God is my judge',
    language: 'aramaic',
    eraLabel: 'Babylonian & Persian Courts (605–536 BCE)',
    approxYear: -550,
    chapters: 12,
    primaryLocation: 'Babylon (Ishtar Gate & Palace)',
    modernLocation: 'Hillah, Babil Governorate, Iraq',
    lat: 32.542,
    lon: 44.421,
    waypointKind: 'city',
    summary:
      'Composed bilingually in Hebrew (chs. 1, 8–12) and Imperial Aramaic (chs. 2–7)—the international language of the empires—Daniel models courageous faithfulness in exile and reveals an everlasting kingdom given to “one like a son of man.”',
    heroPathId: 'daniel-exile',
    passage: {
      reference: 'Daniel 7:13–14 (Biblical Aramaic)',
      language: 'aramaic',
      originalText:
        'וַאֲרוּ עִם־עֲנָנֵי שְׁמַיָּא כְּבַר אֱנָשׁ אָתֵה הֲוָה ... וְלֵהּ יְהִב שָׁלְטָן וִיקָר וּמַלְכוּ ... שָׁלְטָנֵהּ שָׁלְטָן עָלַם ...',
      transliteration:
        'Waʾărû ʿim-ʿănānê šemayyāʾ kəḇar ʾĕnāš ʾāṯēh hăwāh... Welēh yehîḇ šolṭān wîqār ûmalḵû... Šolṭānēh šolṭān ʿālam...',
      lexemes: [
        {
          original: 'כְּבַר אֱנָשׁ',
          transliteration: 'kəḇar ʾĕnāš',
          literalGloss: 'like a son of man (a truly human one)',
          grammar: 'Aramaic H1247 + H606',
          meaning: 'Contrasted with the ferocious hybrid beasts representing violent empires (vv. 3–7), God’s true king looks genuinely human—yet rides the clouds of heaven (a prerogative of God alone)! This is Jesus’ favorite self-designation in the Gospels.',
        },
        {
          original: 'שָׁלְטָן עָלַם',
          transliteration: 'šolṭān ʿālam',
          literalGloss: 'everlasting dominion / sovereignty',
          grammar: 'Aramaic H7985 + H5957',
          meaning: 'Unlike Babylon, Persia, Greece, and Rome—all temporary—this dominion never passes away.',
        },
      ],
      preservedNuance:
        'Daniel 2:4b–7:28 is written in Imperial Aramaic (notice bar for “son” instead of Hebrew ben!). Because Jesus spoke Aramaic and called Himself “the Son of Man” (bar ʾĕnāš), His audience immediately heard Daniel 7’s cloud-riding human king who receives everlasting dominion over every nation.',
      historicalContext:
        'Set during Belshazzar’s reign in Babylon (c. 553 BCE); the Aramaic section forms a giant concentric chiasm uniting chapters 2–7 around the theme that heaven rules over proud human empires.',
      esvText:
        '... and behold, with the clouds of heaven there came one like a son of man, ... And to him was given dominion and glory and a kingdom, ... his dominion is an everlasting dominion, ...',
    },
    trial: {
      prompt: 'In what original language is Daniel 7:13–14 (“one like a son of man,” keḇar ʾĕnāš) written?',
      options: [
        'Biblical Aramaic—the international language of the Babylonian and Persian empires (Daniel 2:4b–7:28)',
        'Koine Greek—written in Athens',
        'Classical Latin—written in Rome',
      ],
      correctIndex: 0,
      insight: 'Illuminated! Switching into Imperial Aramaic proclaimed God’s everlasting kingdom in the very tongue of the ruling empires.',
    },
  },
];
