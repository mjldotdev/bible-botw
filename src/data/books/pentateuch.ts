import type { BibleBookEntry } from '../../types/bible';

/**
 * Checkpoint 1: The Pentateuch (Torah — Genesis through Deuteronomy)
 * Original Biblical Hebrew (Masoretic Text) first, lexical nuances preserved, ESV alongside.
 */
export const PENTATEUCH_BOOKS: BibleBookEntry[] = [
  {
    id: 'genesis',
    order: 1,
    name: 'Genesis',
    testament: 'old',
    division: 'pentateuch',
    towerId: 'tower-crescent',
    originalTitle: 'בְּרֵאשִׁית',
    originalTitleTranslit: 'Berēʾšîṯ',
    originalTitleMeaning: 'In the beginning',
    language: 'hebrew',
    eraLabel: 'Creation & Patriarchs (c. 2100–1800 BCE)',
    approxYear: -2000,
    chapters: 50,
    primaryLocation: 'Ur of the Chaldeans & Hebron',
    modernLocation: 'Dhi Qar, Iraq → Hebron, West Bank',
    lat: 30.962,
    lon: 46.103,
    waypointKind: 'covenant',
    summary:
      'Opens with cosmic creation ordered by divine speech, traces humanity’s rupture and exile from Eden, and follows God’s covenant promise to bless all families of the earth through Abraham, Isaac, Jacob, and Joseph.',
    heroPathId: 'abraham',
    passage: {
      reference: 'Genesis 1:1–2',
      language: 'hebrew',
      originalText:
        'בְּרֵאשִׁית בָּרָא אֱלֹהִים אֵת הַשָּׁמַיִם וְאֵת הָאָרֶץ׃ וְהָאָרֶץ הָיְתָה תֹהוּ וָבֹהוּ וְחֹשֶׁךְ עַל־פְּנֵי תְהוֹם וְרוּחַ אֱלֹהִים מְרַחֶפֶת עַל־פְּנֵי הַמָּיִם׃',
      transliteration:
        'Berēʾšîṯ bārāʾ ʾĔlōhîm ʾēṯ haššāmayim weʾēṯ hāʾāreṣ. Wehāʾāreṣ hāyeṯāh ṯōhû wāḇōhû weḥōšeḵ ʿal-penê ṯehôm werûaḥ ʾĔlōhîm meraḥep̄eṯ ʿal-penê hammāyim.',
      lexemes: [
        {
          original: 'בְּרֵאשִׁית',
          transliteration: 'berēʾšîṯ',
          literalGloss: 'in beginning / at the outset',
          grammar: 'H7225 · Prep. + Noun (f.s.)',
          meaning: 'Denotes the inaugural period or cosmic threshold of created time—not merely an abstract point, and also the Hebrew title of the book itself.',
        },
        {
          original: 'בָּרָא',
          transliteration: 'bārāʾ',
          literalGloss: 'created (exclusively divine)',
          grammar: 'H1254 · Qal Perfect (3ms)',
          meaning: 'In the Qal stem throughout the Hebrew Bible, only God is ever the subject of bārāʾ—signaling effortless, sovereign bringing-into-being and functional ordering.',
        },
        {
          original: 'תֹּהוּ וָבֹהוּ',
          transliteration: 'tōhû wāḇōhû',
          literalGloss: 'wild waste and emptiness',
          grammar: 'H8414 + H922 · Rhyming hendiadys',
          meaning: 'A rhythmic Hebrew wordplay describing uninhabitable wilderness—unformed and unfilled—before God forms realms (days 1–3) and fills them (days 4–6).',
        },
        {
          original: 'רוּחַ',
          transliteration: 'rûaḥ',
          literalGloss: 'Spirit / wind / breath',
          grammar: 'H7307 · Noun (f.s.)',
          meaning: 'Carries all three inseparable resonances: the living Breath of God, mighty rushing wind, and personal divine Spirit.',
        },
        {
          original: 'מְרַחֶפֶת',
          transliteration: 'meraḥep̄eṯ',
          literalGloss: 'hovering / fluttering over',
          grammar: 'H7363 · Piel Participle (f.s.)',
          meaning: 'Used in Deuteronomy 32:11 of an eagle fluttering protectively over its young—evoking tender, vibrant anticipation over the waters.',
        },
      ],
      preservedNuance:
        'English splits rûaḥ into either “Spirit” or “wind,” losing the double resonance of God’s breath stirring the dark waters. Meanwhile tōhû wāḇōhû is a poetic rhyming pair portraying wild wasteland awaiting ordered life, and meraḥep̄eṯ paints the eagle-like hovering care of God rather than cold detachment.',
      historicalContext:
        'Set against Ancient Near Eastern creation myths (like Babylon’s Enuma Elish) where gods arise out of primordial chaos and violent combat, Genesis 1 declares one sovereign God who calmly speaks light and order into existence without rival.',
      esvText:
        'In the beginning, God created the heavens and the earth. The earth was without form and void, and darkness was over the face of the deep. And the Spirit of God was hovering over the face of the waters.',
    },
    trial: {
      prompt: 'In Genesis 1:2, what vivid image does the rare Hebrew participle meraḥep̄eṯ (מְרַחֶפֶת) evoke?',
      options: [
        'A distant wind freezing the ancient ocean',
        'A bird or eagle fluttering protectively over its young (as in Deut 32:11)',
        'A warrior striking down sea monsters in battle',
      ],
      correctIndex: 1,
      insight: 'Illuminated! Meraḥep̄eṯ pairs with rûaḥ (Spirit/Breath) to show God’s nurturing, life-giving presence brooding over creation.',
    },
  },
  {
    id: 'exodus',
    order: 2,
    name: 'Exodus',
    testament: 'old',
    division: 'pentateuch',
    towerId: 'tower-sinai',
    originalTitle: 'שְׁמוֹת',
    originalTitleTranslit: 'Šemôṯ',
    originalTitleMeaning: 'Names',
    language: 'hebrew',
    eraLabel: 'Deliverance & Sinai Covenant (c. 1446 / 1260 BCE)',
    approxYear: -1446,
    chapters: 40,
    primaryLocation: 'Mount Sinai (Horeb)',
    modernLocation: 'Sinai Peninsula, Egypt',
    lat: 28.539,
    lon: 33.975,
    waypointKind: 'mountain',
    summary:
      'Israel’s groan under Egyptian bondage is heard by the God who remembers His covenant. Through signs, Passover, and the parting of the sea, YHWH liberates His people, reveals His Name at Sinai, and dwells in their midst in the Tabernacle.',
    heroPathId: 'moses',
    passage: {
      reference: 'Exodus 3:14',
      language: 'hebrew',
      originalText:
        'וַיֹּאמֶר אֱלֹהִים אֶל־מֹשֶׁה אֶהְיֶה אֲשֶׁר אֶהְיֶה וַיֹּאמֶר כֹּה תֹאמַר לִבְנֵי יִשְׂרָאֵל אֶהְיֶה שְׁלָחַנִי אֲלֵיכֶם׃',
      transliteration:
        'Wayyōʾmer ʾĔlōhîm ʾel-Mōšeh ʾehyeh ʾăšer ʾehyeh; wayyōʾmer kōh ṯōʾmar liḇnê Yiśrāʾēl ʾehyeh šelāḥanî ʾălêḵem.',
      lexemes: [
        {
          original: 'אֶהְיֶה אֲשֶׁר אֶהְיֶה',
          transliteration: 'ʾehyeh ʾăšer ʾehyeh',
          literalGloss: 'I AM WHO I AM / I WILL BE WHO I WILL BE',
          grammar: 'H1961 · Qal Imperfect (1cs) + Rel.',
          meaning: 'Hebrew imperfect expresses active, dynamic, ongoing presence—not static Greek metaphysics, but faithful covenantal presence (“I am / will actively be with you”). Directly linked to the sacred four-letter name YHWH (יְהוָה) in v. 15.',
        },
        {
          original: 'מֹשֶׁה',
          transliteration: 'Mōšeh',
          literalGloss: 'Moses (“drawn out”)',
          grammar: 'H4872 · Proper Noun',
          meaning: 'Resonates in both Egyptian (mose, “born of / son”) and Hebrew (māšāh, “to draw out of water”)—a bicultural deliverer raised between two worlds.',
        },
        {
          original: 'שְׁלָחַנִי',
          transliteration: 'šelāḥanî',
          literalGloss: 'has sent me',
          grammar: 'H7971 · Qal Perfect + 1cs suffix',
          meaning: 'Establishes the prophetic commissioning formula: Moses speaks not by imperial authority, but as envoy of the Living One.',
        },
      ],
      preservedNuance:
        'English “I AM WHO I AM” can sound abstract or philosophical, whereas Hebrew ʾehyeh is active and relational—echoing God’s promise two verses earlier (3:12), “I will be (ʾehyeh) with you.” God’s very Name is a pledge of active liberating presence.',
      historicalContext:
        'Spoken at Horeb (Sinai) while Moses tended Midianite flocks far from Pharaoh’s court, countering Egypt’s pantheon of regional deities with the self-existent Covenant God who cannot be manipulated by magic or confined to one territory.',
      esvText:
        'God said to Moses, “I AM WHO I AM.” And he said, “Say this to the people of Israel: ‘I AM has sent me to you.’”',
    },
    trial: {
      prompt: 'Why is the Hebrew verb form ʾehyeh (אֶהְיֶה) in Exodus 3:14 richer than a merely static definition of existence?',
      options: [
        'It means God only exists inside Mount Sinai',
        'It expresses dynamic, active covenant presence (“I am / will be faithfully with you”)',
        'It is an Egyptian royal title borrowed from Pharaoh',
      ],
      correctIndex: 1,
      insight: 'Illuminated! ʾEhyeh echoes Exodus 3:12 (“I will be with you”) and anchors the covenant Name YHWH in active deliverance.',
    },
  },
  {
    id: 'leviticus',
    order: 3,
    name: 'Leviticus',
    testament: 'old',
    division: 'pentateuch',
    towerId: 'tower-sinai',
    originalTitle: 'וַיִּקְרָא',
    originalTitleTranslit: 'Wayyiqrāʾ',
    originalTitleMeaning: 'And He called',
    language: 'hebrew',
    eraLabel: 'Encamped at Mount Sinai (c. 1445 BCE)',
    approxYear: -1445,
    chapters: 27,
    primaryLocation: 'Foot of Mount Sinai (Plain of ar-Rahah)',
    modernLocation: 'South Sinai, Egypt',
    lat: 28.57,
    lon: 33.96,
    waypointKind: 'temple',
    summary:
      'Set entirely at the newly erected Tabernacle at Sinai, Leviticus answers the urgent question: how can a mortal, flawed people live safely in the blazing presence of a holy God? Through atonement, sacred rhythms, and neighbor-love.',
    passage: {
      reference: 'Leviticus 19:18',
      language: 'hebrew',
      originalText:
        'לֹא־תִקֹּם וְלֹא־תִטֹּר אֶת־בְּנֵי עַמֶּךָ וְאָהַבְתָּ לְרֵעֲךָ כָּמוֹךָ אֲנִי יְהוָה׃',
      transliteration:
        'Lōʾ-ṯiqqōm welōʾ-ṯiṭṭōr ʾeṯ-benê ʿammeḵā, weʾāhaḇtā lerēʿăḵā kāmôḵā; ʾănî YHWH.',
      lexemes: [
        {
          original: 'וְאָהַבְתָּ',
          transliteration: 'weʾāhaḇtā',
          literalGloss: 'and you shall love (with loyal action)',
          grammar: 'H157 · Qal Weqatal (2ms)',
          meaning: 'In covenant contexts, ʾāhaḇ is far more than warm sentiment; it is concrete loyalty, economic justice, and protective care enacted in community.',
        },
        {
          original: 'לְרֵעֲךָ',
          transliteration: 'lerēʿăḵā',
          literalGloss: 'to/for your neighbor / fellow',
          grammar: 'H7453 · Prep. lamed + Noun',
          meaning: 'Note the Hebrew preposition le- (“to/toward”): literally “enact love toward your neighbor as someone who is just like you.” Soon extended explicitly to the resident foreigner (gēr) in 19:34!',
        },
        {
          original: 'כָּמוֹךָ',
          transliteration: 'kāmôḵā',
          literalGloss: 'as yourself / one like you',
          grammar: 'H3644 · Prep. + 2ms suffix',
          meaning: 'Can mean both “in the same measure as yourself” and “for he is a fellow human being like you.”',
        },
      ],
      preservedNuance:
        'People often assume “love your neighbor” originated in the New Testament, yet Jesus quotes Leviticus 19:18 directly. The Hebrew preposition le- frames love as active covenantal kindness directed toward another—not a private feeling—and Leviticus 19:34 immediately applies the exact same command to the immigrant stranger.',
      historicalContext:
        'Positioned at the literary heart of the Holiness Code (Leviticus 17–26), binding ritual purity directly to honest weights, leaving harvest edges for the poor, paying workers before sunset, and refusing grudges.',
      esvText:
        'You shall not take vengeance or bear a grudge against the sons of your own people, but you shall love your neighbor as yourself: I am the LORD.',
    },
    trial: {
      prompt: 'How does the Hebrew phrasing weʾāhaḇtā lerēʿăḵā (וְאָהַבְתָּ לְרֵעֲךָ) in Leviticus 19:18 shape the meaning of loving one’s neighbor?',
      options: [
        'It commands active covenantal care directed toward one’s fellow, grounded in YHWH’s own holiness',
        'It applies strictly to priests serving inside the altar courtyard',
        'It only refers to inner emotional affection without outward action',
      ],
      correctIndex: 0,
      insight: 'Illuminated! Holiness in Leviticus fuses worship with tangible justice and love—a verse Jesus calls the second greatest commandment.',
    },
  },
  {
    id: 'numbers',
    order: 4,
    name: 'Numbers',
    testament: 'old',
    division: 'pentateuch',
    towerId: 'tower-sinai',
    originalTitle: 'בְּמִדְבַּר',
    originalTitleTranslit: 'Bemiḏbar',
    originalTitleMeaning: 'In the wilderness',
    language: 'hebrew',
    eraLabel: 'Wilderness Journey (c. 1445–1406 BCE)',
    approxYear: -1425,
    chapters: 36,
    primaryLocation: 'Kadesh-barnea',
    modernLocation: 'Northern Sinai / Negev Border',
    lat: 30.648,
    lon: 34.422,
    waypointKind: 'wilderness',
    summary:
      'Far richer than its census-derived English name, the Hebrew title Bemiḏbar (“In the Wilderness”) chronicles Israel’s forty-year trek from Sinai to the Plains of Moab—marked by grumbling, rebellion, and God’s astonishing faithfulness.',
    heroPathId: 'moses',
    passage: {
      reference: 'Numbers 6:24–26',
      language: 'hebrew',
      originalText:
        'יְבָרֶכְךָ יְהוָה וְיִשְׁמְרֶךָ׃ יָאֵר יְהוָה פָּנָיו אֵלֶיךָ וִיחֻנֶּךָּ׃ יִשָּׂא יְהוָה פָּנָיו אֵלֶיךָ וְיָשֵׂם לְךָ שָׁלוֹם׃',
      transliteration:
        'Yeḇāreḵḵā YHWH weyišmereḵā. Yāʾēr YHWH pānāyw ʾēleḵā wîḥunnekkā. Yiśśāʾ YHWH pānāyw ʾēleḵā weyāśēm leḵā šālôm.',
      lexemes: [
        {
          original: 'וְיִשְׁמְרֶךָ',
          transliteration: 'weyišmereḵā',
          literalGloss: 'and guard / hedge you about',
          grammar: 'H8104 · Qal Imperfect (Jussive)',
          meaning: 'From šāmar—to watch over vigilantly like a shepherd guarding a flock at night.',
        },
        {
          original: 'פָּנָיו',
          transliteration: 'pānāyw',
          literalGloss: 'His face / presence',
          grammar: 'H6440 · Noun (plural in form)',
          meaning: 'In Hebrew, “face” (pānîm) is always plural, signifying fullness of personal attention and radiant favor (“shining face” = smiling delight).',
        },
        {
          original: 'שָׁלוֹם',
          transliteration: 'šālôm',
          literalGloss: 'wholeness / flourishing peace',
          grammar: 'H7965 · Noun (m.s.)',
          meaning: 'Far deeper than absence of war: complete wellbeing, harmony with God, health, justice, and untroubled rest.',
        },
      ],
      preservedNuance:
        'The Aaronic Blessing builds in a deliberate Hebrew pyramid: 3 words (15 letters) → 5 words (20 letters) → 7 words (25 letters), culminating in šālôm—wholeness of life. Even its ancient silver-scroll discovery at Ketef Hinnom (7th century BCE) is the oldest surviving biblical text ever unearthed!',
      historicalContext:
        'Spoken over the twelve tribes encamped around the Tabernacle just before marching into the harsh Paran wilderness; inscribed on tiny silver amulets found near Jerusalem dating before the Babylonian exile.',
      esvText:
        'The LORD bless you and keep you; the LORD make his face to shine upon you and be gracious to you; the LORD lift up his countenance upon you and give you peace.',
    },
    trial: {
      prompt: 'What does the climactic Hebrew word šālôm (שָׁלוֹם) at the end of the Aaronic Blessing encompass?',
      options: [
        'Merely a temporary military ceasefire',
        'Complete wholeness, relational harmony, flourishing, and God’s settled favor',
        'Strict silence during wilderness marches',
      ],
      correctIndex: 1,
      insight: 'Illuminated! Šālôm crowns the 3–5–7 word Hebrew crescendo of Numbers 6:24–26 with comprehensive wholeness.',
    },
  },
  {
    id: 'deuteronomy',
    order: 5,
    name: 'Deuteronomy',
    testament: 'old',
    division: 'pentateuch',
    towerId: 'tower-zion',
    originalTitle: 'דְּבָרִים',
    originalTitleTranslit: 'Deḇārîm',
    originalTitleMeaning: 'Words',
    language: 'hebrew',
    eraLabel: 'Plains of Moab (c. 1406 BCE)',
    approxYear: -1406,
    chapters: 34,
    primaryLocation: 'Mount Nebo & Plains of Moab',
    modernLocation: 'Madaba Governorate, Jordan',
    lat: 31.768,
    lon: 35.725,
    waypointKind: 'mountain',
    summary:
      'On the eastern edge of the Jordan overlooking the Promised Land, an aging Moses delivers his farewell covenant speeches to the new generation—summoning Israel to whole-hearted love, memory, and fidelity before he ascends Mount Nebo.',
    heroPathId: 'moses',
    passage: {
      reference: 'Deuteronomy 6:4–5',
      language: 'hebrew',
      originalText:
        'שְׁמַע יִשְׂרָאֵל יְהוָה אֱלֹהֵינוּ יְהוָה אֶחָד׃ וְאָהַבְתָּ אֵת יְהוָה אֱלֹהֶיךָ בְּכָל־לְבָבְךָ וּבְכָל־נַפְשְׁךָ וּבְכָל־מְאֹדֶךָ׃',
      transliteration:
        'Šemaʿ Yiśrāʾēl YHWH ʾĔlōhênû YHWH ʾeḥāḏ. Weʾāhaḇtā ʾēṯ YHWH ʾĔlōheḵā beḵol-leḇāḇḵā ûḇeḵol-nap̄šeḵā ûḇeḵol-meʾōḏeḵā.',
      lexemes: [
        {
          original: 'שְׁמַע',
          transliteration: 'šemaʿ',
          literalGloss: 'hear & obey / heed',
          grammar: 'H8085 · Qal Imperative (2ms)',
          meaning: 'Hebrew has no separate word for “obey” apart from “hear”; to truly šemaʿ is to listen so deeply that action follows.',
        },
        {
          original: 'אֶחָד',
          transliteration: 'ʾeḥāḏ',
          literalGloss: 'one / unique / united',
          grammar: 'H259 · Adjective (m.s.)',
          meaning: 'Declares both YHWH’s oneness and unrivaled singularity—Israel’s undivided allegiance belongs to Him alone.',
        },
        {
          original: 'לְבָבְךָ',
          transliteration: 'leḇāḇḵā',
          literalGloss: 'your heart (mind, will & emotions)',
          grammar: 'H3824 · Noun + 2ms suffix',
          meaning: 'In Hebrew anthropology, the lēḇ/lēḇāḇ is the center of intellect, choice, and affection combined—not just feelings.',
        },
        {
          original: 'נַפְשְׁךָ',
          transliteration: 'nap̄šeḵā',
          literalGloss: 'your whole living self / throat / life',
          grammar: 'H5315 · Noun + 2ms suffix',
          meaning: 'Nep̄eš does not mean a disembodied ghost; it means your entire breathing, embodied life and appetite.',
        },
        {
          original: 'מְאֹדֶךָ',
          transliteration: 'meʾōḏeḵā',
          literalGloss: 'your “muchness” / utmost capacity',
          grammar: 'H3966 · Adverb used as Noun',
          meaning: 'Normally the adverb “very/exceedingly” (as in Gen 1:31 “very good”); turned into a noun here, it means every ounce of strength, resource, and possibility you possess!',
        },
      ],
      preservedNuance:
        'Three Hebrew dimensions of love are flattened in casual English: šemaʿ fuses hearing with active obedience; nep̄eš means your entire embodied life rather than an immaterial soul; and meʾōḏ is literally your “very-muchness”—every capacity and resource you have.',
      historicalContext:
        'Modeled structurally like an Ancient Near Eastern suzerain-vassal treaty (preamble, historical prologue, stipulations, witnesses, blessings/curses), yet radically transformed into a relationship centered on wholehearted love.',
      esvText:
        'Hear, O Israel: The LORD our God, the LORD is one. You shall love the LORD your God with all your heart and with all your soul and with all your might.',
    },
    trial: {
      prompt: 'In the Shema (Deut 6:5), what is striking about the Hebrew word meʾōḏ (מְאֹד, rendered “might”)?',
      options: [
        'It is normally an adverb meaning “very / exceedingly,” turned into a noun meaning all your “muchness” and capacity',
        'It refers exclusively to physical lifting strength',
        'It is a Greek loanword for military armor',
      ],
      correctIndex: 0,
      insight: 'Illuminated! Loving God with all your meʾōḏ means pouring every resource, capacity, and ounce of your “muchness” into covenant loyalty.',
    },
  },
];
