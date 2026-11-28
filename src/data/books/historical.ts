import type { BibleBookEntry } from '../../types/bible';

/**
 * Checkpoint 2: The Historical Books (Joshua through Esther — 12 Books)
 * Original Masoretic Hebrew first, lexical nuances preserved, ESV alongside.
 */
export const HISTORICAL_BOOKS: BibleBookEntry[] = [
  {
    id: 'joshua',
    order: 6,
    name: 'Joshua',
    testament: 'old',
    division: 'historical',
    towerId: 'tower-zion',
    originalTitle: 'יְהוֹשֻׁעַ',
    originalTitleTranslit: 'Yehôšuaʿ',
    originalTitleMeaning: 'YHWH saves',
    language: 'hebrew',
    eraLabel: 'Entry & Land Allotment (c. 1406–1375 BCE)',
    approxYear: -1406,
    chapters: 24,
    primaryLocation: 'Jericho & Shechem',
    modernLocation: 'Jericho, Jordan Valley, West Bank',
    lat: 31.871,
    lon: 35.444,
    waypointKind: 'city',
    summary:
      'Crossing the flooded Jordan on dry ground just as Israel crossed the Red Sea, Joshua leads the tribes into Canaan, allots tribal inheritances from Shiloh, and renews the covenant at Shechem.',
    heroPathId: 'joshua',
    passage: {
      reference: 'Joshua 1:9',
      language: 'hebrew',
      originalText:
        'הֲלוֹא צִוִּיתִיךָ חֲזַק וֶאֱמָץ אַל־תַּעֲרֹץ וְאַל־תֵּחָת כִּי עִמְּךָ יְהוָה אֱלֹהֶיךָ בְּכֹל אֲשֶׁר תֵּלֵךְ׃',
      transliteration:
        'Hălôʾ ṣiwwîṯîḵā ḥăzaq weʾĕmāṣ; ʾal-taʿărōṣ weʾal-tēḥāṯ, kî ʿimmḵā YHWH ʾĔlōheḵā beḵōl ʾăšer tēlēḵ.',
      lexemes: [
        {
          original: 'חֲזַק וֶאֱמָץ',
          transliteration: 'ḥăzaq weʾĕmāṣ',
          literalGloss: 'be firm in grip and resolute in stride',
          grammar: 'H2388 + H553 · Qal Imperatives',
          meaning: 'Paired Hebrew verbs depicting physical steadiness of hands (ḥăzaq) and unwavering resolve of knees/heart (ʾāmēṣ) when stepping into daunting responsibility.',
        },
        {
          original: 'אַל־תֵּחָת',
          transliteration: 'ʾal-tēḥāṯ',
          literalGloss: 'do not be shattered / broken down',
          grammar: 'H2865 · Niphal Jussive',
          meaning: 'From ḥāṯaṯ—literally to be fractured like pottery under terror; far stronger than mild “dismay.”',
        },
        {
          original: 'עִמְּךָ',
          transliteration: 'ʿimmḵā',
          literalGloss: 'with you (accompanied presence)',
          grammar: 'H5973 · Prep. + 2ms suffix',
          meaning: 'Echoes God’s burning-bush promise to Moses (Exod 3:12): courage comes not from self-confidence, but from YHWH’s accompanying presence.',
        },
      ],
      preservedNuance:
        'The paired commands ḥăzaq weʾĕmāṣ are grounded in a covenant promise, not self-help grit. And ʾal-tēḥāṯ (“do not be shattered”) acknowledges real fear—answering terror not with denial, but with the presence of YHWH wherever Joshua walks.',
      historicalContext:
        'Spoken immediately after Moses’ death while Israel camped at Shittim opposite Jericho’s formidable spring-fed oasis fortress.',
      esvText:
        'Have I not commanded you? Be strong and courageous. Do not be frightened, and do not be dismayed, for the LORD your God is with you wherever you go.',
    },
    trial: {
      prompt: 'What does the Hebrew name Yehôšuaʿ (יְהוֹשֻׁעַ, Joshua) literally mean—and what later New Testament name shares the exact same Hebrew root?',
      options: [
        '“Conqueror of walls” — unrelated to the New Testament',
        '“YHWH saves” — the same Hebrew name as Yeshua / Jesus',
        '“Keeper of the Jordan” — shared with John the Baptist',
      ],
      correctIndex: 1,
      insight: 'Illuminated! Yehôšuaʿ (“YHWH saves”) is shortened in post-exilic Hebrew/Aramaic to Yeshua—rendered in Greek as Iēsous (Jesus).',
    },
  },
  {
    id: 'judges',
    order: 7,
    name: 'Judges',
    testament: 'old',
    division: 'historical',
    towerId: 'tower-galilee',
    originalTitle: 'שׁוֹפְטִים',
    originalTitleTranslit: 'Šōp̄eṭîm',
    originalTitleMeaning: 'Deliverers / Chieftains',
    language: 'hebrew',
    eraLabel: 'Tribal Confederacy (c. 1375–1050 BCE)',
    approxYear: -1200,
    chapters: 21,
    primaryLocation: 'Mount Tabor & Jezreel Valley',
    modernLocation: 'Lower Galilee, Israel',
    lat: 32.687,
    lon: 35.39,
    waypointKind: 'trial',
    summary:
      'A downward spiral of covenant amnesia, oppression, crying out, and flawed deliverers—Deborah, Gideon, Jephthah, Samson—ending with the haunting refrain that everyone did what was right in their own eyes.',
    passage: {
      reference: 'Judges 21:25',
      language: 'hebrew',
      originalText:
        'בַּיָּמִים הָהֵם אֵין מֶלֶךְ בְּיִשְׂרָאֵל אִישׁ הַיָּשָׁר בְּעֵינָיו יַעֲשֶׂה׃',
      transliteration:
        'Bayyāmîm hāhēm ʾên meleḵ beYiśrāʾēl; ʾîš hayyāšār beʿênāyw yaʿăśeh.',
      lexemes: [
        {
          original: 'שׁוֹפְטִים',
          transliteration: 'šōp̄eṭîm',
          literalGloss: 'deliverers / governing rescuers',
          grammar: 'H8199 · Qal Participle (m.p.)',
          meaning: 'Not courtroom robes with gavels—biblical “judges” were Spirit-empowered liberators who set right injustice and rescued Israel from oppressors.',
        },
        {
          original: 'הַיָּשָׁר בְּעֵינָיו',
          transliteration: 'hayyāšār beʿênāyw',
          literalGloss: 'what is straight/right in his own eyes',
          grammar: 'H3477 + H5869',
          meaning: 'Directly reverses Deuteronomy 12:8 & 12:28 (“what is right in the eyes of YHWH”), diagnosing moral fragmentation.',
        },
      ],
      preservedNuance:
        'English “Judges” misleads modern ears into picturing courtroom magistrates; Hebrew šōp̄eṭîm are charismatic deliverers. Meanwhile the closing line “right in his own eyes” is a tragic echo of Deuteronomy 12:8, showing Israel drifting from YHWH’s kingship.',
      historicalContext:
        'Bridges the Iron Age I tribal hill-country settlements before Israel’s monarchy, when Philistine, Midianite, and Canaanite coalitions pressed the ununited tribes.',
      esvText:
        'In those days there was no king in Israel. Everyone did what was right in his own eyes.',
    },
    trial: {
      prompt: 'Why is the English title “Judges” (translating Hebrew šōp̄eṭîm, שׁוֹפְטִים) often misunderstood?',
      options: [
        'Šōp̄eṭîm were charismatic deliverers and regional rescuers who set justice right, not merely courtroom magistrates',
        'Šōp̄eṭîm referred exclusively to Temple musicians',
        'Šōp̄eṭîm were foreign kings ruling over Israel',
      ],
      correctIndex: 0,
      insight: 'Illuminated! In the ancient Levant (including Phoenician suffetes), a šōp̄ēṭ governed and rescued the community from oppression.',
    },
  },
  {
    id: 'ruth',
    order: 8,
    name: 'Ruth',
    testament: 'old',
    division: 'historical',
    towerId: 'tower-zion',
    originalTitle: 'רוּת',
    originalTitleTranslit: 'Rûṯ',
    originalTitleMeaning: 'Companion / Friendship',
    language: 'hebrew',
    eraLabel: 'Days of the Judges (c. 1150 BCE)',
    approxYear: -1150,
    chapters: 4,
    primaryLocation: 'Bethlehem of Judah',
    modernLocation: 'Bethlehem, West Bank',
    lat: 31.705,
    lon: 35.202,
    waypointKind: 'covenant',
    summary:
      'Set during the dark era of the Judges, this luminous story follows Moabite widow Ruth’s self-giving covenant loyalty (ḥeseḏ) to Naomi—turning famine and grief into redemption in Boaz’s barley fields and the lineage of King David.',
    heroPathId: 'ruth',
    passage: {
      reference: 'Ruth 1:16',
      language: 'hebrew',
      originalText:
        'וַתֹּאמֶר רוּת אַל־תִּפְגְּעִי־בִי לְעָזְבֵךְ לָשׁוּב מֵאַחֲרָיִךְ כִּי אֶל־אֲשֶׁר תֵּלְכִי אֵלֵךְ וּבַאֲשֶׁר תָּלִינִי אָלִין עַמֵּךְ עַמִּי וֵאלֹהַיִךְ אֱלֹהָי׃',
      transliteration:
        'Wattōʾmer Rûṯ ʾal-tip̄geʿî-ḇî leʿāzḇēḵ lāšûḇ mēʾaḥărāyiḵ, kî ʾel-ʾăšer tēleḵî ʾēlēḵ, ûḇaʾăšer tālînî ʾālîn; ʿammēḵ ʿammî wēʾlōhayiḵ ʾĔlōhāy.',
      lexemes: [
        {
          original: 'חֶסֶד',
          transliteration: 'ḥeseḏ',
          literalGloss: 'steadfast covenant loyalty (book theme)',
          grammar: 'H2617 · Noun (m.s.)',
          meaning: 'Although named explicitly in Ruth 1:8, 2:20, and 3:10, Ruth’s vow here is ḥeseḏ incarnate—uncoerced, sacrificial faithfulness beyond legal duty.',
        },
        {
          original: 'בֵּית לֶחֶם',
          transliteration: 'Bêṯ-Leḥem',
          literalGloss: 'House of Bread',
          grammar: 'H1035 · Proper Noun',
          meaning: 'Deep irony opens the scroll: famine strikes the “House of Bread” in 1:1, yet God restores abundant grain and a Redeemer there by chapter 4.',
        },
        {
          original: 'גֹּאֵל',
          transliteration: 'gōʾēl',
          literalGloss: 'kinsman-redeemer',
          grammar: 'H1350 · Qal Participle',
          meaning: 'A family member who buys back lost land and raises up an heir for the vulnerable—Boaz’s role foreshadowing ultimate divine redemption.',
        },
      ],
      preservedNuance:
        'Ruth’s vow is often read at weddings, yet it was originally spoken by a destitute Moabite daughter-in-law to a grieving Jewish widow on a dusty mountain road! Note also the poetic irony of Bethlehem (“House of Bread”) starting in famine and ending in harvest.',
      historicalContext:
        'Demonstrates Torah gleaning laws (Lev 19:9–10) and kinsman-redeemer customs in action during a lawless age—culminating in the genealogy of King David (and later Matthew 1).',
      esvText:
        'But Ruth said, “Do not urge me to leave you or to return from following you. For where you go I will go, and where you lodge I will lodge. Your people shall be my people, and your God my God.”',
    },
    trial: {
      prompt: 'What striking irony is embedded in the Hebrew name of Bethlehem (בֵּית לֶחֶם, Bêṯ-Leḥem) at the start of Ruth?',
      options: [
        'It means “House of Bread,” yet the story begins with a famine driving Naomi’s family away until God restores harvest there',
        'It means “City of Ships,” though it sits high in the Judean hills',
        'It means “Gate of Moab,” located east of the Dead Sea',
      ],
      correctIndex: 0,
      insight: 'Illuminated! From famine in the “House of Bread” to Boaz’s harvest, Ruth turns emptiness into fullness through ḥeseḏ.',
    },
  },
  {
    id: '1-samuel',
    order: 9,
    name: '1 Samuel',
    testament: 'old',
    division: 'historical',
    towerId: 'tower-zion',
    originalTitle: 'שְׁמוּאֵל א׳',
    originalTitleTranslit: 'Šemûʾēl Alep̄',
    originalTitleMeaning: 'Heard by God (Part I)',
    language: 'hebrew',
    eraLabel: 'Rise of the Monarchy (c. 1100–1010 BCE)',
    approxYear: -1050,
    chapters: 31,
    primaryLocation: 'Shiloh & Valley of Elah',
    modernLocation: 'Central Hill Country & Judean Shephelah',
    lat: 32.055,
    lon: 35.289,
    waypointKind: 'city',
    summary:
      'Opens with Hannah’s tearful prayer at Shiloh, traces the prophet Samuel’s ministry, Israel’s demand for a king like the nations, Saul’s tragic rise and fall, and the anointing and wilderness exile of young David.',
    heroPathId: 'david',
    passage: {
      reference: '1 Samuel 16:7',
      language: 'hebrew',
      originalText:
        'כִּי לֹא אֲשֶׁר יִרְאֶה הָאָדָם כִּי הָאָדָם יִרְאֶה לַעֵינַיִם וַיהוָה יִרְאֶה לַלֵּבָב׃',
      transliteration:
        'Kî lōʾ ʾăšer yirʾeh hāʾāḏām, kî hāʾāḏām yirʾeh laʿênayim, waYHWH yirʾeh lallēḇāḇ.',
      lexemes: [
        {
          original: 'לַעֵינַיִם',
          transliteration: 'laʿênayim',
          literalGloss: 'to the eyes (surface optics)',
          grammar: 'H5869 · Prep. + Dual Noun',
          meaning: 'Literally “man looks at what strikes the eyes”—stature, royal polish, visible prestige.',
        },
        {
          original: 'לַלֵּבָב',
          transliteration: 'lallēḇāḇ',
          literalGloss: 'to the heart (inner center)',
          grammar: 'H3824 · Prep. + Noun',
          meaning: 'The seat of allegiance, moral character, and unspoken intention—where YHWH discerns true kingship.',
        },
      ],
      preservedNuance:
        'Notice the crisp Hebrew wordplay on yirʾeh (“sees”): repeated three times in one sentence to contrast human surface sight (laʿênayim, literally “to the eyes”) against God’s penetrating gaze into the lēḇāḇ (mind, will, and core allegiance).',
      historicalContext:
        'Spoken in Bethlehem when Samuel was impressed by Jesse’s tall eldest son Eliab, reminding Israel why tall King Saul failed despite looking every inch a monarch.',
      esvText:
        'For the LORD sees not as man sees: man looks on the outward appearance, but the LORD looks on the heart.',
    },
    trial: {
      prompt: 'What contrasting pair of Hebrew body terms anchors 1 Samuel 16:7?',
      options: [
        'ʿênayim (eyes / visible exterior) vs. lēḇāḇ (heart / inner will and character)',
        'yāḏ (hand) vs. reḡel (foot)',
        'ʾōzen (ear) vs. lāšôn (tongue)',
      ],
      correctIndex: 0,
      insight: 'Illuminated! YHWH passes over towering Eliab and anoints the overlooked shepherd boy David.',
    },
  },
  {
    id: '2-samuel',
    order: 10,
    name: '2 Samuel',
    testament: 'old',
    division: 'historical',
    towerId: 'tower-zion',
    originalTitle: 'שְׁמוּאֵל ב׳',
    originalTitleTranslit: 'Šemûʾēl Bêṯ',
    originalTitleMeaning: 'Heard by God (Part II)',
    language: 'hebrew',
    eraLabel: 'Reign of King David (c. 1010–970 BCE)',
    approxYear: -1000,
    chapters: 24,
    primaryLocation: 'Jerusalem (City of David)',
    modernLocation: 'East Jerusalem (Silwan Ridge)',
    lat: 31.773,
    lon: 35.236,
    waypointKind: 'city',
    summary:
      'David unites Israel, makes Jerusalem his capital, receives the eternal Davidic Covenant (ch. 7), yet falls catastrophically with Bathsheba and Uriah—experiencing bitter family fracture alongside deep repentance.',
    heroPathId: 'david',
    passage: {
      reference: '2 Samuel 7:16',
      language: 'hebrew',
      originalText:
        'וְנֶאְמַן בֵּיתְךָ וּמַמְלַכְתְּךָ עַד־עוֹלָם לְפָנֶיךָ כִּסְאֲךָ יִהְיֶה נָכוֹן עַד־עוֹלָם׃',
      transliteration:
        'Weneʾman bêṯeḵā ûmamlaḵteḵā ʿaḏ-ʿôlām lep̄āneḵā; kisʾăḵā yihyeh nāḵôn ʿaḏ-ʿôlām.',
      lexemes: [
        {
          original: 'בֵּיתְךָ',
          transliteration: 'bêṯeḵā',
          literalGloss: 'your house / dynasty',
          grammar: 'H1004 · Noun + 2ms suffix',
          meaning: 'Pivot of the chapter’s brilliant double entendre: David offered to build God a “house” (bayiṯ = temple), and God flips it—YHWH will build David a “house” (bayiṯ = eternal royal dynasty)!',
        },
        {
          original: 'וְנֶאְמַן',
          transliteration: 'weneʾman',
          literalGloss: 'shall be made sure / faithful / steadfast',
          grammar: 'H539 · Niphal Perfect (root ʾ-m-n)',
          meaning: 'Shares the root of “Amen” (ʾāmēn)—unshakeable reliability guaranteed by God’s own oath.',
        },
        {
          original: 'עַד־עוֹלָם',
          transliteration: 'ʿaḏ-ʿôlām',
          literalGloss: 'forever / unto the horizon of eternity',
          grammar: 'H5769 · Prep. + Noun',
          meaning: 'Extends beyond any mortal reign, generating Israel’s messianic expectation of an everlasting Son of David.',
        },
      ],
      preservedNuance:
        'The entire oracle of 2 Samuel 7 turns on a pun on the Hebrew word bayiṯ (“house”): David lives in a cedar house and wants to build God a temple-house, but YHWH reverses roles—God will build David a dynasty-house established forever (weneʾman, from the root of “Amen”).',
      historicalContext:
        'Delivered through the prophet Nathan shortly after David brought the Ark of the Covenant into newly captured Jerusalem.',
      esvText:
        'And your house and your kingdom shall be made sure forever before me. Your throne shall be established forever.',
    },
    trial: {
      prompt: 'What brilliant Hebrew wordplay anchors the Davidic Covenant in 2 Samuel 7?',
      options: [
        'Bayiṯ (“house”): David offers to build God a temple-house, and God promises instead to build David an eternal royal house (dynasty)',
        'Šālôm (“peace”): David asks for gold and receives a river',
        'Rûaḥ (“wind”): David builds a ship on the Dead Sea',
      ],
      correctIndex: 0,
      insight: 'Illuminated! The reversal of bayiṯ transforms human initiative into divine grace—launching the messianic promise.',
    },
  },
  {
    id: '1-kings',
    order: 11,
    name: '1 Kings',
    testament: 'old',
    division: 'historical',
    towerId: 'tower-galilee',
    originalTitle: 'מְלָכִים א׳',
    originalTitleTranslit: 'Melāḵîm Alep̄',
    originalTitleMeaning: 'Kings (Part I)',
    language: 'hebrew',
    eraLabel: 'Solomon’s Temple to Divided Kingdom (c. 970–853 BCE)',
    approxYear: -960,
    chapters: 22,
    primaryLocation: 'Mount Carmel & Jerusalem',
    modernLocation: 'Haifa / Mount Carmel, Israel',
    lat: 32.735,
    lon: 35.044,
    waypointKind: 'mountain',
    summary:
      'Opens at the golden zenith of Solomon’s wisdom and Temple dedication, watches idolatry fracture Israel into Northern and Southern kingdoms, and introduces the fearless prophet Elijah confronting Baal on Mount Carmel.',
    heroPathId: 'elijah',
    passage: {
      reference: '1 Kings 19:12',
      language: 'hebrew',
      originalText:
        'וְאַחַר הָרַעַשׁ אֵשׁ לֹא בָאֵשׁ יְהוָה וְאַחַר הָאֵשׁ קוֹל דְּמָמָה דַקָּה׃',
      transliteration:
        'Weʾaḥar hāraʿaš ʾēš, lōʾ ḇāʾēš YHWH; weʾaḥar hāʾēš qôl demāmāh ḏaqqāh.',
      lexemes: [
        {
          original: 'קוֹל דְּמָמָה דַקָּה',
          transliteration: 'qôl demāmāh ḏaqqāh',
          literalGloss: 'a voice/sound of sheer thin stillness',
          grammar: 'H6963 + H1827 + H1851',
          meaning: 'Literally a paradox—“the sound of crushed-fine silence.” After Baal-like storm theatrics (wind, quake, fire), YHWH meets exhausted Elijah in intimate, quiet presence.',
        },
        {
          original: 'הָרַעַשׁ',
          transliteration: 'hāraʿaš',
          literalGloss: 'the earthquake / violent shaking',
          grammar: 'H7494 · Noun (m.s.)',
          meaning: 'Traditional storm-god spectacle; YHWH transcends loud coercion.',
        },
      ],
      preservedNuance:
        'English “a low whisper” softens an astonishing Hebrew oxymoron: qôl demāmāh ḏaqqāh literally means “a sound of fine/sheer silence.” After spectacular fire on Carmel failed to convert Israel, God meets burned-out Elijah at Sinai/Horeb in tender quiet.',
      historicalContext:
        'Elijah fled 40 days south to Mount Horeb (the exact mountain of Moses’ burning bush!) after Jezebel threatened his life following the Mount Carmel showdown.',
      esvText:
        'And after the earthquake a fire, but the LORD was not in the fire. And after the fire the sound of a low whisper.',
    },
    trial: {
      prompt: 'What literal Hebrew paradox lies behind the phrase “the sound of a low whisper” (qôl demāmāh ḏaqqāh) in 1 Kings 19:12?',
      options: [
        'A sound of sheer, thin silence',
        'A roaring trumpet of war',
        'A thunderbolt from Mount Carmel',
      ],
      correctIndex: 0,
      insight: 'Illuminated! Qôl demāmāh ḏaqqāh teaches Elijah that YHWH works not only in Mount Carmel fire, but in quiet perseverance and 7,000 faithful witnesses.',
    },
  },
  {
    id: '2-kings',
    order: 12,
    name: '2 Kings',
    testament: 'old',
    division: 'historical',
    towerId: 'tower-galilee',
    originalTitle: 'מְלָכִים ב׳',
    originalTitleTranslit: 'Melāḵîm Bêṯ',
    originalTitleMeaning: 'Kings (Part II)',
    language: 'hebrew',
    eraLabel: 'Elijah’s Ascent to Babylonian Exile (c. 853–560 BCE)',
    approxYear: -722,
    chapters: 25,
    primaryLocation: 'Samaria & Dothan',
    modernLocation: 'Sebastia / Northern West Bank',
    lat: 32.276,
    lon: 35.195,
    waypointKind: 'trial',
    summary:
      'Elijah passes his prophetic mantle to Elisha across the Jordan; despite miracles and godly reformers like Hezekiah and Josiah, entrenched idolatry leads to Samaria’s fall to Assyria (722 BCE) and Jerusalem’s destruction by Babylon (586 BCE).',
    heroPathId: 'elijah',
    passage: {
      reference: '2 Kings 6:16–17',
      language: 'hebrew',
      originalText:
        'וַיֹּאמֶר אַל־תִּירָא כִּי רַבִּים אֲשֶׁר אִתָּנוּ מֵאֲשֶׁר אוֹתָם׃ וַיִּתְפַּלֵּל אֱלִישָׁע וַיֹּאמַר יְהוָה פְּקַח־נָא אֶת־עֵינָיו וְיִרְאֶה׃',
      transliteration:
        'Wayyōʾmer ʾal-tîrāʾ, kî rabbîm ʾăšer ʾittānû mēʾăšer ʾôṯām. Wayyiṯpallēl ʾĔlîšāʿ wayyōʾmar YHWH peqaḥ-nāʾ ʾeṯ-ʿênāyw weyirʾeh.',
      lexemes: [
        {
          original: 'פְּקַח־נָא אֶת־עֵינָיו',
          transliteration: 'peqaḥ-nāʾ ʾeṯ-ʿênāyw',
          literalGloss: 'please unseal / open wide his eyes',
          grammar: 'H6491 · Qal Imperative + particle nāʾ',
          meaning: 'Pāqaḥ specifically denotes opening eyes or ears to perceive reality already present—spiritual vision rather than creating a new army.',
        },
        {
          original: 'אִתָּנוּ',
          transliteration: 'ʾittānû',
          literalGloss: 'with us',
          grammar: 'H854 · Prep. + 1cp suffix',
          meaning: 'The mountain ridge around Dothan is already filled with heavenly horses and chariots of fire.',
        },
      ],
      preservedNuance:
        'Elisha does not pray for God to send reinforcements; he uses the verb pāqaḥ (“open wide”)—asking that his terrified servant simply perceive the unseen heavenly reality already surrounding Dothan.',
      historicalContext:
        'Surrounded at dawn in the hilltop town of Dothan by Aramean cavalry from Damascus sent to capture Elisha.',
      esvText:
        'He said, “Do not be afraid, for those who are with us are more than those who are with them.” Then Elisha prayed and said, “O LORD, please open his eyes that he may see.”',
    },
    trial: {
      prompt: 'What does Elisha’s prayer peqaḥ-nāʾ ʾeṯ-ʿênāyw (“please open his eyes”) reveal in 2 Kings 6:17?',
      options: [
        'That God’s protective presence was already surrounding Dothan, waiting to be perceived',
        'That Elisha’s servant was physically blind from birth',
        'That Israel’s army arrived late from Jerusalem',
      ],
      correctIndex: 0,
      insight: 'Illuminated! Spiritual sight perceives unseen faithfulness even when encircled by hostile empires.',
    },
  },
  {
    id: '1-chronicles',
    order: 13,
    name: '1 Chronicles',
    testament: 'old',
    division: 'historical',
    towerId: 'tower-zion',
    originalTitle: 'דִּבְרֵי הַיָּמִים א׳',
    originalTitleTranslit: 'Diḇrê Hayyāmîm Alep̄',
    originalTitleMeaning: 'Events / Words of the Days (Part I)',
    language: 'hebrew',
    eraLabel: 'Post-Exilic Memory of David (c. 450 BCE)',
    approxYear: -450,
    chapters: 29,
    primaryLocation: 'Jerusalem (Mount Zion)',
    modernLocation: 'Jerusalem',
    lat: 31.771,
    lon: 35.229,
    waypointKind: 'temple',
    summary:
      'Written to returning exiles rebuilding identity from ashes, 1 Chronicles traces Israel’s lineage all the way back to Adam and highlights David’s passionate preparation for Temple worship and joyful praise.',
    passage: {
      reference: '1 Chronicles 29:11',
      language: 'hebrew',
      originalText:
        'לְךָ יְהוָה הַגְּדֻלָּה וְהַגְּבוּרָה וְהַתִּפְאֶרֶת וְהַנֵּצַח וְהַהוֹד כִּי־כֹל בַּשָּׁמַיִם וּבָאָרֶץ לְךָ יְהוָה הַמַּמְלָכָה׃',
      transliteration:
        'Leḵā YHWH haggedullāh wehaggeḇûrāh wehattip̄ʾereṯ wehannēṣaḥ wehahôḏ, kî-ḵōl baššāmayim ûḇāʾāreṣ; leḵā YHWH hammamlāḵāh.',
      lexemes: [
        {
          original: 'הַנֵּצַח',
          transliteration: 'hannēṣaḥ',
          literalGloss: 'enduring victory / eminence / splendor',
          grammar: 'H5331 · Noun (m.s.)',
          meaning: 'Conveys both radiant permanence and unfailing triumph across generations.',
        },
        {
          original: 'לְךָ',
          transliteration: 'leḵā',
          literalGloss: 'to You / Yours alone',
          grammar: 'Prep. + 2ms suffix',
          meaning: 'Fronted twice in Hebrew word order for total emphasis: every earthly throne is merely on loan from YHWH.',
        },
      ],
      preservedNuance:
        'Fronting leḵā (“Yours!”) at the start of both clauses turns David’s final public prayer into an anti-imperial declaration for post-exilic readers living under Persian kings: ultimate sovereignty belongs to YHWH alone.',
      historicalContext:
        'Recorded as David’s climactic benediction when Israel freely donated gold, silver, and stone for Solomon’s future Temple; echoed centuries later in the doxology attached to the Lord’s Prayer.',
      esvText:
        'Yours, O LORD, is the greatness and the power and the glory and the victory and the majesty, for all that is in the heavens and in the earth is yours. Yours is the kingdom, O LORD.',
    },
    trial: {
      prompt: 'Why did the Chronicler emphasize David’s doxology “Yours is the kingdom, O LORD” to post-exilic readers?',
      options: [
        'To remind a small, Persia-ruled community that YHWH—not earthly empires—remains true King of heaven and earth',
        'To announce that Solomon had just conquered Rome',
        'To replace the Torah with new laws',
      ],
      correctIndex: 0,
      insight: 'Illuminated! Chronicles reframes Israel’s history around worship, covenant continuity, and hope.',
    },
  },
  {
    id: '2-chronicles',
    order: 14,
    name: '2 Chronicles',
    testament: 'old',
    division: 'historical',
    towerId: 'tower-zion',
    originalTitle: 'דִּבְרֵי הַיָּמִים ב׳',
    originalTitleTranslit: 'Diḇrê Hayyāmîm Bêṯ',
    originalTitleMeaning: 'Events / Words of the Days (Part II)',
    language: 'hebrew',
    eraLabel: 'Temple Dedication to Cyrus’s Decree (c. 960–538 BCE)',
    approxYear: -538,
    chapters: 36,
    primaryLocation: 'Temple Mount, Jerusalem',
    modernLocation: 'Old City, Jerusalem',
    lat: 31.778,
    lon: 35.235,
    waypointKind: 'temple',
    summary:
      'Focuses on Solomon’s Temple and the southern kings of Judah—highlighting prayer, repentance, and revival—and ends the entire Hebrew Bible (Tanakh) on an open-ended word of hope: Cyrus’s call, “Let him go up!”',
    passage: {
      reference: '2 Chronicles 7:14',
      language: 'hebrew',
      originalText:
        'וְיִכָּנְעוּ עַמִּי אֲשֶׁר נִקְרָא־שְׁמִי עֲלֵיהֶם וְיִתְפַּלְלוּ וִיבַקְשׁוּ פָנַי וְיָשֻׁבוּ מִדַּרְכֵיהֶם הָרָעִים וַאֲנִי אֶשְׁמַע מִן־הַשָּׁמַיִם וְאֶסְלַח לְחַטָּאתָם וְאֶרְפָּא אֶת־אַרְצָם׃',
      transliteration:
        'Weyikkānʿû ʿammî ʾăšer niqrāʾ-šemî ʿălêhem weyiṯpallelû wîḇaqšû p̄ānay weyāšuḇû middarḵêhem hārāʿîm, waʾănî ʾešmaʿ min-haššāmayim weʾeslaḥ leḥaṭṭāʾṯām weʾerpāʾ ʾeṯ-ʾarṣām.',
      lexemes: [
        {
          original: 'וְיָשֻׁבוּ',
          transliteration: 'weyāšuḇû',
          literalGloss: 'and turn back / return',
          grammar: 'H7725 · Qal Imperfect (šûḇ)',
          meaning: 'The cornerstone Hebrew verb for repentance—šûḇ is directional, not merely feeling sorry: literally turning around on the road back toward God.',
        },
        {
          original: 'וְאֶרְפָּא',
          transliteration: 'weʾerpāʾ',
          literalGloss: 'and I will heal / mend',
          grammar: 'H7495 · Qal Imperfect (rāp̄āʾ)',
          meaning: 'Portrays the wounded, drought-stricken land as a patient restored by the Divine Physician.',
        },
      ],
      preservedNuance:
        'In Hebrew Scripture, repentance (šûḇ) is a physical metaphor of turning around on a journey. Notice too how 2 Chronicles closes the entire Hebrew canon (36:23) mid-sentence with “weyaʿal” (“let him go up!”)—leaving Israel poised for restoration.',
      historicalContext:
        'God’s night vision answering Solomon’s dedication prayer for the newly built Jerusalem Temple, giving exiles a covenant path home when disaster strikes.',
      esvText:
        'If my people who are called by my name humble themselves, and pray and seek my face and turn from their wicked ways, then I will hear from heaven and will forgive their sin and heal their land.',
    },
    trial: {
      prompt: 'What concrete Hebrew image lies behind the verb šûḇ (שׁוּב, “turn”) in 2 Chronicles 7:14?',
      options: [
        'Turning around on one’s path and walking back toward God',
        'Sitting silently in remorse without changing direction',
        'Building higher city walls around Jerusalem',
      ],
      correctIndex: 0,
      insight: 'Illuminated! Throughout the Hebrew Bible, šûḇ pairs inner humility with an actual change of direction.',
    },
  },
  {
    id: 'ezra',
    order: 15,
    name: 'Ezra',
    testament: 'old',
    division: 'historical',
    towerId: 'tower-crescent',
    originalTitle: 'עֶזְרָא',
    originalTitleTranslit: 'ʿEzrāʾ',
    originalTitleMeaning: 'Help',
    language: 'hebrew',
    eraLabel: 'Return from Exile & Second Temple (c. 538–457 BCE)',
    approxYear: -458,
    chapters: 10,
    primaryLocation: 'Babylon to Jerusalem (Ahava Canal)',
    modernLocation: 'Central Iraq → Jerusalem',
    lat: 32.85,
    lon: 44.1,
    waypointKind: 'temple',
    summary:
      'Preserving original Persian-era Aramaic imperial decrees alongside Hebrew narrative, Ezra chronicles the exiles’ return under Zerubbabel to rebuild the Temple and scribe Ezra’s mission to re-anchor the community in Torah.',
    heroPathId: 'daniel-exile',
    passage: {
      reference: 'Ezra 7:10',
      language: 'hebrew',
      originalText:
        'כִּי עֶזְרָא הֵכִין לְבָבוֹ לִדְרוֹשׁ אֶת־תּוֹרַת יְהוָה וְלַעֲשֹׂת וּלְלַמֵּד בְּיִשְׂרָאֵל חֹק וּמִשְׁפָּט׃',
      transliteration:
        'Kî ʿEzrāʾ hēḵîn leḇāḇô liḏrôš ʾeṯ-tôraṯ YHWH welaʿăśōṯ ûlelammēḏ beYiśrāʾēl ḥōq ûmišpāṭ.',
      lexemes: [
        {
          original: 'לִדְרוֹשׁ',
          transliteration: 'liḏrôš',
          literalGloss: 'to seek diligently / inquire deeply',
          grammar: 'H1875 · Qal Infinitive (root d-r-š)',
          meaning: 'The root of Midrash—searching Scripture with passionate inquiry, not dry skimming.',
        },
        {
          original: 'וְלַעֲשֹׂת וּלְלַמֵּד',
          transliteration: 'welaʿăśōṯ ûlelammēḏ',
          literalGloss: 'and to practice, and to teach',
          grammar: 'H6213 + H3925 · Infinitives',
          meaning: 'Deliberate three-step Hebrew order: Study (dāraš) → Do (ʿāśāh) → only then Teach (lāmaḏ)!',
        },
      ],
      preservedNuance:
        'Ezra’s three verbs establish the timeless order of authentic biblical literacy: inquire deeply (liḏrôš), embody in practice (laʿăśōṯ), and only after living it, teach others (lelammēḏ). Note also that Ezra 4:8–6:18 and 7:12–26 shift seamlessly into Imperial Aramaic—quoting actual Persian court correspondence.',
      historicalContext:
        'Commissioned by Persian King Artaxerxes I in 458 BCE, Ezra led a four-month caravan of returning exiles over 1,400 km from Babylonia to Jerusalem without an armed escort.',
      esvText:
        'For Ezra had set his heart to study the Law of the LORD, and to do it and to teach his statutes and rules in Israel.',
    },
    trial: {
      prompt: 'In Ezra 7:10, what is the deliberate sequence of Ezra’s three Hebrew verbs regarding Torah?',
      options: [
        'Teach first, then debate, then write',
        'Seek/study deeply (dāraš), practice it (ʿāśāh), and then teach (lāmaḏ)',
        'Memorize without acting until the Temple is complete',
      ],
      correctIndex: 1,
      insight: 'Illuminated! Living the text bridges studying the text and teaching it faithfully.',
    },
  },
  {
    id: 'nehemiah',
    order: 16,
    name: 'Nehemiah',
    testament: 'old',
    division: 'historical',
    towerId: 'tower-zion',
    originalTitle: 'נְחֶמְיָה',
    originalTitleTranslit: 'Neḥemyāh',
    originalTitleMeaning: 'YHWH comforts',
    language: 'hebrew',
    eraLabel: 'Rebuilding Jerusalem’s Walls (c. 445–432 BCE)',
    approxYear: -445,
    chapters: 13,
    primaryLocation: 'Jerusalem (Water Gate & Walls)',
    modernLocation: 'Old City, Jerusalem',
    lat: 31.775,
    lon: 35.239,
    waypointKind: 'city',
    summary:
      'Cupbearer to the Persian king in Susa, Nehemiah weeps over Jerusalem’s ruined walls, secures royal authorization, organizes families to rebuild the fortifications in 52 days despite sabotage, and leads public Scripture renewal.',
    heroPathId: 'daniel-exile',
    passage: {
      reference: 'Nehemiah 8:10',
      language: 'hebrew',
      originalText:
        'וְאַל־תֵּעָצֵבוּ כִּי־חֶדְוַת יְהוָה הִיא מָעֻזְּכֶם׃',
      transliteration:
        'Weʾal-tēʿāṣēḇû, kî-ḥeḏwaṯ YHWH hîʾ māʿuzzḵem.',
      lexemes: [
        {
          original: 'חֶדְוַת יְהוָה',
          transliteration: 'ḥeḏwaṯ YHWH',
          literalGloss: 'the gladness/joy of YHWH',
          grammar: 'H2304 · Construct Noun (f.s.)',
          meaning: 'A rare late-Hebrew/Aramaic-colored word for radiant gladness—encompassing both the joy God gives and God’s own delight over His restored people.',
        },
        {
          original: 'מָעֻזְּכֶם',
          transliteration: 'māʿuzzḵem',
          literalGloss: 'your mountain stronghold / fortress',
          grammar: 'H4581 · Noun + 2mp suffix',
          meaning: 'Literally a rock-fortress or refuge—spoken right beside Jerusalem’s newly rebuilt stone walls to show that real security isn’t masonry, but YHWH’s joy!',
        },
      ],
      preservedNuance:
        'When the exiles finally rebuilt stone walls and heard Ezra translate Hebrew Torah into everyday Aramaic (Neh 8:8), they wept in conviction. Nehemiah told them to feast instead—calling YHWH’s joy their true māʿôz (“fortress/stronghold”), far mightier than stone ramparts.',
      historicalContext:
        'Spoken at the Water Gate square in Jerusalem during the Festival of Trumpets (Tishri 1, 445 BCE), marking the birth of public interpretive Scripture reading.',
      esvText:
        'And do not be grieved, for the joy of the LORD is your strength.',
    },
    trial: {
      prompt: 'Standing right beside Jerusalem’s freshly rebuilt walls, what concrete image does māʿuzzḵem (מָעֻזְּכֶם, “your strength”) carry in Nehemiah 8:10?',
      options: [
        'A fortified mountain stronghold / refuge—showing God’s joy protects them more surely than stone walls',
        'A harvest sickle used in the fields',
        'A Persian royal tax ledger',
      ],
      correctIndex: 0,
      insight: 'Illuminated! Stone walls alone cannot guard a fragile community—the joy of YHWH is their true fortress.',
    },
  },
  {
    id: 'esther',
    order: 17,
    name: 'Esther',
    testament: 'old',
    division: 'historical',
    towerId: 'tower-persia',
    originalTitle: 'אֶסְתֵּר',
    originalTitleTranslit: 'ʾEstēr',
    originalTitleMeaning: 'Star (Persian) / Hidden (Hebrew resonance)',
    language: 'hebrew',
    eraLabel: 'Persian Empire under Xerxes (c. 483–473 BCE)',
    approxYear: -474,
    chapters: 10,
    primaryLocation: 'Susa (Shushan Citadel)',
    modernLocation: 'Shush, Khuzestan, Iran',
    lat: 32.189,
    lon: 48.243,
    waypointKind: 'city',
    summary:
      'Set in the opulent winter citadel of Susa, Esther never once mentions the name of God—yet every reversal, sleepless night, and courageous gamble reveals providence working quietly behind the curtain to save the Jewish people from annihilation.',
    passage: {
      reference: 'Esther 4:14',
      language: 'hebrew',
      originalText:
        'כִּי אִם־הַחֲרֵשׁ תַּחֲרִישִׁי בָּעֵת הַזֹּאת רֶוַח וְהַצָּלָה יַעֲמוֹד לַיְּהוּדִים מִמָּקוֹם אַחֵר וּמִי יוֹדֵעַ אִם־לְעֵת כָּזֹאת הִגַּעַתְּ לַמַּלְכוּת׃',
      transliteration:
        'Kî ʾim-haḥărēš taḥărîšî bāʿēṯ hazzōʾṯ, rewaḥ wehaṣṣālāh yaʿămôḏ layyehûḏîm mimmāqôm ʾaḥēr... ûmî yôḏēaʿ ʾim-leʿēṯ kāzōʾṯ higgaʿat lammalkûṯ.',
      lexemes: [
        {
          original: 'רֶוַח',
          transliteration: 'rewaḥ',
          literalGloss: 'breathing room / open space / relief',
          grammar: 'H7305 · Noun (m.s.)',
          meaning: 'Related to rûaḥ (wind/breath)—literally wide breathing space when oppression suffocates.',
        },
        {
          original: 'מִמָּקוֹם אַחֵר',
          transliteration: 'mimmāqôm ʾaḥēr',
          literalGloss: 'from another Place',
          grammar: 'H4725 + H312',
          meaning: 'In later Jewish idiom, HaMāqôm (“The Place”) became a reverent circumlocution for God—a subtle nod to divine providence in a book that conceals God’s name.',
        },
        {
          original: 'הַחֲרֵשׁ תַּחֲרִישִׁי',
          transliteration: 'haḥărēš taḥărîšî',
          literalGloss: 'keep utterly silent (emphatic doubling)',
          grammar: 'H2790 · Hiphil Inf. Abs. + Impf.',
          meaning: 'Hebrew infinitive absolute doubles the verb for urgent intensity: “if you persist in total silence…”',
        },
      ],
      preservedNuance:
        'Esther’s Hebrew name Hadassah (“Myrtle”) and Persian name Esther (echoing Hebrew sāṯar, “hidden”) mirror the book’s theology: God’s name stays hidden on the page, yet Mordecai’s phrase “breathing space (rewaḥ) and deliverance from another place” whispers unmistakable trust in providence.',
      historicalContext:
        'Susa was the winter capital of Achaemenid Emperor Xerxes I (Ahasuerus), spanning 127 provinces from India to Cush—archaeology has confirmed the exact layout of its royal court and gate.',
      esvText:
        'For if you keep silent at this time, relief and deliverance will rise for the Jews from another place, but you and your father’s house will perish. And who knows whether you have not come to the kingdom for such a time as this?',
    },
    trial: {
      prompt: 'What vivid literal meaning does the Hebrew word rewaḥ (רֶוַח, “relief”) convey in Mordecai’s challenge to Esther (4:14)?',
      options: [
        'Breathing room / spacious deliverance when trapped under suffocating threat',
        'A secret military tunnel under Susa',
        'A golden scepter given to foreign envoys',
      ],
      correctIndex: 0,
      insight: 'Illuminated! Rewaḥ (akin to rûaḥ, breath) promises that even when God feels hidden, deliverance will breathe life into His people.',
    },
  },
];
