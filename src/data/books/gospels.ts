import type { BibleBookEntry } from '../../types/bible';

/**
 * Checkpoint 5: The Four Gospels (Matthew, Mark, Luke, John — Books 40–43)
 * Polytonic Koine Greek (SBLGNT/NA28) + Aramaic resonances first, concise attributed ESV alongside.
 */
export const GOSPELS_BOOKS: BibleBookEntry[] = [
  {
    id: 'matthew',
    order: 40,
    name: 'Matthew',
    testament: 'new',
    division: 'gospels',
    towerId: 'tower-galilee',
    originalTitle: 'Κατὰ Μαθθαῖον',
    originalTitleTranslit: 'Katà Maththaîon',
    originalTitleMeaning: 'According to Matthew (Gift of YHWH)',
    language: 'greek',
    eraLabel: 'c. 4 BCE – 30 CE · Written c. 55–65 CE',
    approxYear: 30,
    chapters: 28,
    primaryLocation: 'Mount of Beatitudes (Capernaum Hills)',
    modernLocation: 'Northwest Shore of Lake Kinneret, Israel',
    lat: 32.881,
    lon: 35.556,
    waypointKind: 'mountain',
    summary:
      'Bridging the Hebrew Scriptures directly into Jesus’ royal lineage from Abraham and David, Matthew structures Jesus’ teaching into five great discourses echoing the five books of Moses—opening with “God with us” (Immanuel) and closing with “I am with you always.”',
    heroPathId: 'jesus',
    passage: {
      reference: 'Matthew 5:3, 17',
      language: 'greek',
      originalText:
        'Μακάριοι οἱ πτωχοὶ τῷ πνεύματι, ὅτι αὐτῶν ἐστιν ἡ βασιλεία τῶν οὐρανῶν. ... Μὴ νομίσητε ὅτι ἦλθον καταλῦσαι τὸν νόμον ἢ τοὺς προφήτας· οὐκ ἦλθον καταλῦσαι ἀλλὰ πληρῶσαι.',
      transliteration:
        'Makárioi hoi ptōchoì tō̂ pneúmati, hóti autō̂n estin hē basileía tō̂n ouranō̂n... Mḕ nomísēte hóti ē̂lthon katalŷsai tòn nómon ḕ toùs prophḗtas; ouk ē̂lthon katalŷsai allà plērō̂sai.',
      lexemes: [
        {
          original: 'Μακάριοι',
          transliteration: 'makárioi',
          literalGloss: 'deeply flourishing / honored / fortunate',
          grammar: 'G3107 · Adj. (Nom. Pl.)',
          meaning: 'Translates Hebrew ʾašrê (Psalm 1:1): not a passing mood, but the joyful status of those welcomed into God’s favor—even when destitute by worldly metrics.',
        },
        {
          original: 'πτωχοί',
          transliteration: 'ptōchoí',
          literalGloss: 'utterly destitute / empty-handed beggars',
          grammar: 'G4434 · Adj. (Nom. Pl.)',
          meaning: 'Stronger than ordinary working poor (pénēs): describes those who know they have zero spiritual leverage and depend entirely on God’s mercy.',
        },
        {
          original: 'πληρῶσαι',
          transliteration: 'plērō̂sai',
          literalGloss: 'to fill to the brim / bring to intended fullness',
          grammar: 'G4137 · Aorist Active Infinitive',
          meaning: 'Contrasted with katalŷsai (“tear down / abolish”); Jesus brings Torah and the Prophets to their full intended bloom—not erasing them, nor trapping them in bare literalism.',
        },
      ],
      preservedNuance:
        'When Jesus opens the Sermon on the Mount on a Galilean hillside, Matthew intentionally mirrors Moses on Mount Sinai. Notice “kingdom of heaven” (basileía tō̂n ouranō̂n)—a reverent Jewish idiom for God’s active reign (“heaven” standing for God’s Name), not a faraway escape from earth.',
      historicalContext:
        'Spoken above the basalt slopes near Capernaum to Galilean fishermen, peasants, tax collectors, and scribes living under Roman taxation.',
      esvText:
        'Blessed are the poor in spirit, for theirs is the kingdom of heaven. ... Do not think that I have come to abolish the Law or the Prophets; I have not come to abolish them but to fulfill them.',
    },
    trial: {
      prompt: 'What does the Greek verb plērō̂sai (πληρῶσαι, “fulfill”) in Matthew 5:17 indicate about Jesus’ relationship to the Law and the Prophets?',
      options: [
        'He fills them to their complete, intended purpose rather than tearing them down (katalŷsai)',
        'He cancels the Hebrew Scriptures and replaces them with Roman philosophy',
        'He restricts Torah strictly to the Temple courts',
      ],
      correctIndex: 0,
      insight: 'Illuminated! Matthew frames Jesus as the true fulfillment of Israel’s story—from Moses’ mountain to the Great Commission.',
    },
  },
  {
    id: 'mark',
    order: 41,
    name: 'Mark',
    testament: 'new',
    division: 'gospels',
    towerId: 'tower-galilee',
    originalTitle: 'Κατὰ Μᾶρκον',
    originalTitleTranslit: 'Katà Mârkon',
    originalTitleMeaning: 'According to Mark',
    language: 'greek',
    eraLabel: 'c. 27–30 CE · Written c. 55–68 CE',
    approxYear: 29,
    chapters: 16,
    primaryLocation: 'Capernaum → Caesarea Philippi → Jerusalem',
    modernLocation: 'Tell Hum (Capernaum) → Banias → Jerusalem',
    lat: 32.881,
    lon: 35.575,
    waypointKind: 'sea',
    summary:
      'Urgent, cinematic, and breathless (repeating Greek euthýs, “immediately!” over forty times), Mark preserves Peter’s eyewitness memories—including Jesus’ actual Aramaic words—leading inexorably to the cross where a Roman centurion confesses Him Son of God.',
    heroPathId: 'jesus',
    passage: {
      reference: 'Mark 1:15; 10:45',
      language: 'greek',
      originalText:
        'Πεπλήρωται ὁ καιρὸς καὶ ἤγγικεν ἡ βασιλεία τοῦ θεοῦ· μετανοεῖτε καὶ πιστεύετε ἐν τῷ εὐαγγελίῳ. ... καὶ γὰρ ὁ υἱὸς τοῦ ἀνθρώπου οὐκ ἦλθεν διακονηθῆναι ἀλλὰ διακονῆσαι καὶ δοῦναι τὴν ψυχὴν αὐτοῦ λύτρον ἀντὶ πολλῶν.',
      transliteration:
        'Peplḗrōtai ho kairòs kaì ḗngiken hē basileía toû theoû; metanoeîte kaì pisteúete en tō̂ euangelíō... kaì gàr ho huiòs toû anthrṓpou ouk ē̂lthen diakonēthē̂nai allà diakonē̂sai kaì doûnai tḕn psychḕn autoû lýtron antì pollō̂n.',
      lexemes: [
        {
          original: 'καιρός',
          transliteration: 'kairós',
          literalGloss: 'decisive, appointed turning-point time',
          grammar: 'G2540 · Noun (Nom. Sg.)',
          meaning: 'Distinct from chrónos (ticking clock time): kairós is the ripe, history-splitting moment God has prepared.',
        },
        {
          original: 'μετανοεῖτε',
          transliteration: 'metanoeîte',
          literalGloss: 'reorient your whole mind & life (present ongoing!)',
          grammar: 'G3340 · Present Active Imperative',
          meaning: 'From metá (“change/beyond”) + noûs (“mind/worldview”); paired with Hebrew šûḇ (“turn around”), it invites joyful reorientation toward God’s arriving reign—not mere guilt.',
        },
        {
          original: 'εὐαγγελίῳ',
          transliteration: 'euangelíō',
          literalGloss: 'royal herald of good news (Gospel)',
          grammar: 'G2098 · Noun (Dat. Sg.)',
          meaning: 'In the Roman Empire, euangélion announced a new Caesar’s birth or victory; in Isaiah 52:7 (LXX), it heralded YHWH’s reign returning to Zion. Mark subverts Rome’s imperial slogan from line one!',
        },
        {
          original: 'λύτρον',
          transliteration: 'lýtron',
          literalGloss: 'ransom price freeing a captive/slave',
          grammar: 'G3083 · Noun (Acc. Sg.)',
          meaning: 'The exact market/covenant price paid to liberate prisoners or enslaved persons—echoing Isaiah 53’s Suffering Servant.',
        },
      ],
      preservedNuance:
        'Mark preserves Jesus’ living Aramaic voice right inside his Greek scroll—Talitha cumi (“Little girl, get up!”, 5:41), Ephphatha (“Be opened!”, 7:34), Abba (“Father!”, 14:36), and Eloi, Eloi, lema sabachthani (15:34)—grounding every scene in firsthand Galilean memory.',
      historicalContext:
        'Early church testimony (Papias, c. 110 CE) links Mark directly to Simon Peter’s preaching in Rome—explaining why Mark translates Aramaic phrases and Jewish customs for Gentile readers facing persecution.',
      esvText:
        'The time is fulfilled, and the kingdom of God is at hand; repent and believe in the gospel. ... For even the Son of Man came not to be served but to serve, and to give his life as a ransom for many.',
    },
    trial: {
      prompt: 'How did Mark’s first-century Greco-Roman audience hear the Greek noun euangélion (εὐαγγέλιον, “gospel”)?',
      options: [
        'As a royal proclamation heralding a new king’s accession and victory—echoing Isaiah 52:7 while rivaling Caesar’s imperial announcements',
        'As a private diary entry kept by fishermen',
        'As a philosophical debate club in Athens',
      ],
      correctIndex: 0,
      insight: 'Illuminated! Mark opens boldly with “The beginning of the gospel of Jesus Christ, the Son of God”—claiming royal allegiance for a crucified Servant King.',
    },
  },
  {
    id: 'luke',
    order: 42,
    name: 'Luke',
    testament: 'new',
    division: 'gospels',
    towerId: 'tower-zion',
    originalTitle: 'Κατὰ Λουκᾶν',
    originalTitleTranslit: 'Katà Loukân',
    originalTitleMeaning: 'According to Luke',
    language: 'greek',
    eraLabel: 'c. 4 BCE – 30 CE · Written c. 60–62 CE',
    approxYear: 30,
    chapters: 24,
    primaryLocation: 'Nazareth, Jericho & Emmaus Road',
    modernLocation: 'Nazareth → Jericho → Jerusalem → Emmaus, Israel / West Bank',
    lat: 32.702,
    lon: 35.298,
    waypointKind: 'city',
    summary:
      'Researched like a careful classical historian by physician Luke for Theophilus, this Gospel spotlights God’s tender mercy toward outsiders—women, Samaritans, tax collectors, shepherds, and the poor—unfolding along Jesus’ resolute travel narrative toward Jerusalem and the road to Emmaus.',
    heroPathId: 'jesus',
    passage: {
      reference: 'Luke 4:18; 19:10',
      language: 'greek',
      originalText:
        'Πνεῦμα κυρίου ἐπʼ ἐμέ, οὗ εἵνεκεν ἔχρισέν με εὐαγγελίσασθαι πτωχοῖς... ἦλθεν γὰρ ὁ υἱὸς τοῦ ἀνθρώπου ζητῆσαι καὶ σῶσαι τὸ ἀπολωλός.',
      transliteration:
        'Pneûma kyríou ep’ emé, hoû heíneken échrisén me euangelísasthai ptōchoîs... ē̂lthen gàr ho huiòs toû anthrṓpou zētē̂sai kaì sō̂sai tò apolōlós.',
      lexemes: [
        {
          original: 'ἔχρισεν',
          transliteration: 'échrisen',
          literalGloss: 'He anointed (origin of Christós / Messiah)',
          grammar: 'G5548 · Aorist Active Ind. (chríō)',
          meaning: 'The verb behind Christós (Messiah / Hebrew Māšîaḥ)! Jesus reads Isaiah 61 in Nazareth’s synagogue and claims His anointing is to proclaim Jubilee liberation to the poor and broken.',
        },
        {
          original: 'τὸ ἀπολωλός',
          transliteration: 'tò apolōlós',
          literalGloss: 'what was lost / perished / strayed',
          grammar: 'G622 · Perfect Active Participle',
          meaning: 'Echoes Ezekiel 34’s promise that God Himself will seek His scattered sheep—spoken right at tax collector Zacchaeus’s dinner table in Jericho.',
        },
      ],
      preservedNuance:
        'Luke uses the Greek verb sṓzō (“save / heal / make whole”) across physical healing, social restoration, and spiritual forgiveness alike—refusing to split body and soul. Even his closing Emmaus meal (24:30–31) mirrors the Last Supper so disciples recognize the risen Lord in the breaking of bread.',
      historicalContext:
        'Part one of a two-volume literary work (Luke–Acts), anchored explicitly to Roman governors (Quirinius, Pilate) and Judean tetrarchs (Herod, Lysanias).',
      esvText:
        'The Spirit of the Lord is upon me, because he has anointed me to proclaim good news to the poor... For the Son of Man came to seek and to save the lost.',
    },
    trial: {
      prompt: 'Which Greek verb in Luke 4:18 (quoting Isaiah 61:1) directly explains the meaning of the title “Christ” (Christós / Hebrew Māšîaḥ)?',
      options: [
        'Échrisen (ἔχρισεν, “He anointed”)—marking Jesus as God’s Spirit-anointed liberator',
        'Égrapsen (ἔγραψεν, “He wrote”)',
        'Épempse (ἔπεμψε, “He built”)',
      ],
      correctIndex: 0,
      insight: 'Illuminated! “Christ” is not Jesus’ last name—it is the Greek translation of Hebrew Māšîaḥ (“Anointed One”), proclaimed in Nazareth’s synagogue.',
    },
  },
  {
    id: 'john',
    order: 43,
    name: 'John',
    testament: 'new',
    division: 'gospels',
    towerId: 'tower-galilee',
    originalTitle: 'Κατὰ Ἰωάννην',
    originalTitleTranslit: 'Katà Iōánnēn',
    originalTitleMeaning: 'According to John (YHWH is gracious)',
    language: 'greek',
    eraLabel: 'c. 27–30 CE · Written c. 85–95 CE',
    approxYear: 30,
    chapters: 21,
    primaryLocation: 'Cana, Sychar & Jerusalem',
    modernLocation: 'Galilee, Nablus & Jerusalem',
    lat: 32.747,
    lon: 35.339,
    waypointKind: 'covenant',
    summary:
      'Opening with a deliberate echo of Genesis 1:1 (“In the beginning was the Word”), John weaves seven miraculous signs and seven “I AM” declarations into an intimate theological meditation on eternal life found in beholding the incarnate Logos.',
    heroPathId: 'jesus',
    passage: {
      reference: 'John 1:1, 14',
      language: 'greek',
      originalText:
        'Ἐν ἀρχῇ ἦν ὁ λόγος, καὶ ὁ λόγος ἦν πρὸς τὸν θεόν, καὶ θεὸς ἦν ὁ λόγος. ... Καὶ ὁ λόγος σὰρξ ἐγένετο καὶ ἐσκήνωσεν ἐν ἡμῖν.',
      transliteration:
        'En archē̂ ē̂n ho lógos, kaì ho lógos ē̂n pròs tòn theón, kaì theòs ē̂n ho lógos... Kaì ho lógos sàrx egéneto kaì eskḗnōsen en hēmîn.',
      lexemes: [
        {
          original: 'ὁ λόγος',
          transliteration: 'ho lógos',
          literalGloss: 'the Word / creative divine Speech & ordering Reason',
          grammar: 'G3056 · Noun (Nom. Sg.)',
          meaning: 'Speaks simultaneously to Jews (God’s creative dāḇār in Genesis 1 and Psalm 33:6) and Greeks (the cosmic rational principle ordering the universe)—revealing that ultimate Reality is a Person.',
        },
        {
          original: 'πρὸς τὸν θεόν',
          transliteration: 'pròs tòn theón',
          literalGloss: 'face-to-face toward God',
          grammar: 'G4314 · Prep. + Accusative',
          meaning: 'The preposition prós with the accusative signifies dynamic, intimate, face-to-face relational communion—distinct yet one with God.',
        },
        {
          original: 'ἐσκήνωσεν',
          transliteration: 'eskḗnōsen',
          literalGloss: 'pitched His tent / tabernacled',
          grammar: 'G4637 · Aorist Active Ind. (skēnóō)',
          meaning: 'Extraordinary “no lost in translation” gem! English “dwelt” misses Exodus 40: skēnḗ is the Greek Septuagint word for Israel’s wilderness Tabernacle! God’s glory literally pitched His tent right in our neighborhood in human flesh (sárx)!',
        },
      ],
      preservedNuance:
        'English “dwelt among us” flattens one of the Bible’s most breathtaking verbs: eskḗnōsen literally means “pitched His tent / tabernacled among us”—even echoing the consonants of Hebrew šāḵan / Shekinah (God’s dwelling glory)! And on the cross in 19:30, Jesus’ single Greek cry Tetélestai (τετέλεσται) was a first-century commercial stamp meaning “Paid in full / Mission accomplished!”',
      historicalContext:
        'Rich with vivid Palestinian topography—Jacob’s Well at Sychar, the five-colonnaded Pool of Bethesda (confirmed by archaeology!), the Pool of Siloam, and the Stone Pavement (Gabbatha).',
      esvText:
        'In the beginning was the Word, and the Word was with God, and the Word was God... And the Word became flesh and dwelt among us.',
    },
    trial: {
      prompt: 'What Old Testament imagery is hidden inside the Greek verb eskḗnōsen (ἐσκήνωσεν, translated “dwelt”) in John 1:14?',
      options: [
        'It literally means “pitched His tent / tabernacled”—recalling God’s glory filling Israel’s wilderness Tabernacle in Exodus 40',
        'It means “wrote upon stone tablets”',
        'It means “sailed across the sea to Ephesus”',
      ],
      correctIndex: 0,
      insight: 'Illuminated! The eternal Logos became tangible flesh (sárx) and pitched His Tabernacle right in our midst.',
    },
  },
];
