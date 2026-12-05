// Syntaxis pilot corpus. Segment tuple: surface, morphology, function, contextual translation, lexical keys.
// Lexicon tuple: lemma, nonitalic annotation, in course vocabulary, contextual gloss (outside course only).
// Course vocabulary cross-checked against the supplied notebooks; article supplied as a grammatical aid.
window.CORPUS = [
  {
    "id": "lat4",
    "lang": "la",
    "unit": 4,
    "title": "El regreso de los soldados",
    "sentences": [
      [
        [
          "Milites Romani",
          "Nom. pl. m.",
          "Suj.",
          "Los soldados romanos",
          "miles romanus"
        ],
        [
          "ad oppidum",
          "Prep. + ac. s.",
          "CC",
          "a la ciudad",
          "ad oppidum"
        ],
        [
          "venerunt.",
          "3.ª pl. perf. ind. act.",
          "V",
          "llegaron",
          "venio"
        ]
      ],
      [
        [
          "Dux",
          "Nom. s. m.",
          "Suj.",
          "El general",
          "dux"
        ],
        [
          "militum,",
          "Gen. pl. m.",
          "CN",
          "de los soldados",
          "miles"
        ],
        [
          "Marcus,",
          "Nom. s. m.",
          "Apos.",
          "Marco",
          "marcus"
        ],
        [
          "cum paucis amicis",
          "Prep. + abl. pl.",
          "CC",
          "con unos pocos amigos",
          "cum paucus amicus"
        ],
        [
          "in magna urbe",
          "Prep. + abl. s.",
          "CC",
          "en la gran ciudad",
          "in magnus urbs"
        ],
        [
          "manserat.",
          "3.ª s. plusc. ind. act.",
          "V",
          "había permanecido",
          "maneo"
        ]
      ],
      [
        [
          "Oppidum",
          "Nom. s. n.",
          "Suj.",
          "La ciudad",
          "oppidum"
        ],
        [
          "flumini",
          "Dat. s. n.",
          "CAdj.",
          "al río",
          "flumen"
        ],
        [
          "proximum",
          "Nom. s. n.",
          "Atr.",
          "cercana",
          "proximus"
        ],
        [
          "erat.",
          "3.ª s. impf. ind. act.",
          "V",
          "estaba",
          "sum"
        ]
      ],
      [
        [
          "Hostes",
          "Nom. pl. m.",
          "Suj.",
          "Los enemigos",
          "hostis"
        ],
        [
          "antea",
          "Adv.",
          "CC",
          "antes",
          "antea"
        ],
        [
          "magnam partem",
          "Ac. s. f.",
          "CD",
          "gran parte",
          "magnus pars"
        ],
        [
          "agrorum",
          "Gen. pl. m.",
          "CN",
          "de los campos",
          "ager"
        ],
        [
          "ceperant,",
          "3.ª pl. plusc. ind. act.",
          "V",
          "habían tomado",
          "capio"
        ],
        [
          "sed",
          "Nx.",
          "Nx.",
          "pero",
          "sed"
        ],
        [
          "milites",
          "Nom. pl. m.",
          "Suj.",
          "los soldados",
          "miles"
        ],
        [
          "oppidum",
          "Ac. s. n.",
          "CD",
          "la ciudad",
          "oppidum"
        ],
        [
          "defenderunt.",
          "3.ª pl. perf. ind. act.",
          "V",
          "defendieron",
          "defendo"
        ]
      ],
      [
        [
          "Postea",
          "Adv.",
          "CC",
          "Después",
          "postea"
        ],
        [
          "nuntius",
          "Nom. s. m.",
          "Suj.",
          "un mensajero",
          "nuntius"
        ],
        [
          "regis",
          "Gen. s. m.",
          "CN",
          "del rey",
          "rex"
        ],
        [
          "ad ducem",
          "Prep. + ac. s.",
          "CC",
          "hacia el general",
          "ad dux"
        ],
        [
          "celeriter",
          "Adv.",
          "CC",
          "rápidamente",
          "celeriter"
        ],
        [
          "cucurrit",
          "3.ª s. perf. ind. act.",
          "V",
          "corrió",
          "curro"
        ],
        [
          "atque",
          "Nx.",
          "Nx.",
          "y",
          "atque"
        ],
        [
          "victoriam",
          "Ac. s. f.",
          "CD",
          "la victoria",
          "victoria"
        ],
        [
          "nuntiavit.",
          "3.ª s. perf. ind. act.",
          "V",
          "anunció",
          "nuntio"
        ]
      ],
      [
        [
          "In urbe",
          "Prep. + abl. s.",
          "CC",
          "En la ciudad",
          "in urbs"
        ],
        [
          "a civibus",
          "Prep. + abl. pl.",
          "CAg.",
          "por los ciudadanos",
          "ab civis"
        ],
        [
          "milites",
          "Nom. pl. m.",
          "Suj.",
          "los soldados",
          "miles"
        ],
        [
          "laudabantur.",
          "3.ª pl. impf. ind. pas.",
          "V",
          "eran alabados",
          "laudo"
        ]
      ],
      [
        [
          "Rex",
          "Nom. s. m.",
          "Suj.",
          "El rey",
          "rex"
        ],
        [
          "militibus",
          "Dat. pl. m.",
          "CI",
          "a los soldados",
          "miles"
        ],
        [
          "magnam pecuniam",
          "Ac. s. f.",
          "CD",
          "una gran suma de dinero",
          "magnus pecunia"
        ],
        [
          "dedit.",
          "3.ª s. perf. ind. act.",
          "V",
          "dio",
          "do"
        ]
      ]
    ],
    "lexicon": {
      "miles": [
        "miles, militis",
        "(m.)",
        true
      ],
      "romanus": [
        "Romanus, –a, –um",
        "",
        true
      ],
      "ad": [
        "ad",
        "(prep.)",
        true
      ],
      "oppidum": [
        "oppidum, –i",
        "",
        true
      ],
      "venio": [
        "venio, veni, ventum",
        "(4.ª)",
        true
      ],
      "dux": [
        "dux, ducis",
        "(m.)",
        true
      ],
      "marcus": [
        "Marcus, –i",
        "",
        true
      ],
      "cum": [
        "cum",
        "(prep.)",
        true
      ],
      "paucus": [
        "paucus, –a, –um",
        "",
        true
      ],
      "amicus": [
        "amicus, –i",
        "",
        true
      ],
      "in": [
        "in",
        "(prep.)",
        true
      ],
      "urbs": [
        "urbs, urbis",
        "(f.)",
        true
      ],
      "maneo": [
        "maneo, mansi, mansum",
        "(2.ª)",
        true
      ],
      "flumen": [
        "flumen, fluminis",
        "(n.)",
        true
      ],
      "proximus": [
        "proximus, –a, –um",
        "",
        true
      ],
      "sum": [
        "sum, fui",
        "(irr.)",
        true
      ],
      "hostis": [
        "hostis, –is",
        "(m.)",
        true
      ],
      "antea": [
        "antea",
        "(adv.)",
        false,
        "antes"
      ],
      "magnus": [
        "magnus, –a, –um",
        "",
        true
      ],
      "pars": [
        "pars, partis",
        "(f.)",
        true
      ],
      "ager": [
        "ager, –gri",
        "",
        true
      ],
      "capio": [
        "capio, cepi, captum",
        "(mx.)",
        true
      ],
      "sed": [
        "sed",
        "(conj.)",
        true
      ],
      "defendo": [
        "defendo, defendi, defensum",
        "(3.ª)",
        true
      ],
      "postea": [
        "postea",
        "(adv.)",
        true
      ],
      "nuntius": [
        "nuntius, –i",
        "",
        true
      ],
      "rex": [
        "rex, regis",
        "(m.)",
        true
      ],
      "celeriter": [
        "celeriter",
        "(adv.)",
        true
      ],
      "curro": [
        "curro, cucurri, cursum",
        "(3.ª)",
        true
      ],
      "atque": [
        "atque",
        "(conj.)",
        true
      ],
      "victoria": [
        "victoria, –æ",
        "",
        true
      ],
      "nuntio": [
        "nuntio, nuntiavi, nuntiatum",
        "(1.ª)",
        true
      ],
      "ab": [
        "a, ab",
        "(prep.)",
        true
      ],
      "civis": [
        "civis, –is",
        "(m. o f.)",
        true
      ],
      "laudo": [
        "laudo, laudavi, laudatum",
        "(1.ª)",
        true
      ],
      "pecunia": [
        "pecunia, –æ",
        "",
        true
      ],
      "do": [
        "do, dedi, datum",
        "(1.ª)",
        true
      ]
    },
    "sentenceTranslations": [
      "Los soldados romanos llegaron a la ciudad.",
      "El general de los soldados, Marco, había permanecido en la gran ciudad con unos pocos amigos.",
      "La ciudad estaba cerca del río.",
      "Los enemigos habían tomado antes gran parte de los campos, pero los soldados defendieron la ciudad.",
      "Después un mensajero del rey corrió rápidamente hacia el general y anunció la victoria.",
      "En la ciudad, los soldados eran alabados por los ciudadanos.",
      "El rey dio una gran suma de dinero a los soldados."
    ],
    "notes": {
      "2:1": "Dativo de aproximación: complemento de proximum."
    },
    "translation": "Los soldados romanos llegaron a la ciudad. El general de los soldados, Marco, había permanecido en la gran ciudad con unos pocos amigos. La ciudad estaba cerca del río. Los enemigos habían tomado antes gran parte de los campos, pero los soldados defendieron la ciudad. Después un mensajero del rey corrió rápidamente hacia el general y anunció la victoria. En la ciudad, los soldados eran alabados por los ciudadanos. El rey dio una gran suma de dinero a los soldados.",
    "wordCount": 50,
    "vocabularyChecked": true
  },
  {
    "id": "gr6",
    "lang": "grc",
    "unit": 6,
    "title": "En la escuela",
    "sentences": [
      [
        [
          "ὁ διδάσκαλος",
          "Nom. s. m.",
          "Suj.",
          "El maestro",
          "art διδάσκαλος"
        ],
        [
          "ἐν τῇ οἰκίᾳ",
          "Prep. + dat. s.",
          "CC",
          "en la casa",
          "ἐν art οἰκία"
        ],
        [
          "τοὺς μαθητὰς",
          "Ac. pl. m.",
          "CD",
          "a los alumnos",
          "art μαθητής"
        ],
        [
          "διδάσκει.",
          "3.ª s. pres. ind. act.",
          "V",
          "enseña",
          "διδάσκω"
        ]
      ],
      [
        [
          "οἱ μὲν",
          "Nom. pl. m.",
          "Suj.",
          "Unos",
          "art μέν"
        ],
        [
          "βούλονται",
          "3.ª pl. pres. ind. med.",
          "V",
          "quieren",
          "βούλομαι"
        ],
        [
          "γράφειν",
          "Inf. act.",
          "CD",
          "escribir",
          "γράφω"
        ],
        [
          "λόγους,",
          "Ac. pl. m.",
          "CD",
          "discursos",
          "λόγος"
        ],
        [
          "οἱ δὲ",
          "Nom. pl. m.",
          "Suj.",
          "otros",
          "art δέ"
        ],
        [
          "βούλονται",
          "3.ª pl. pres. ind. med.",
          "V",
          "quieren",
          "βούλομαι"
        ],
        [
          "ἀκούειν",
          "Inf. act.",
          "CD",
          "escuchar",
          "ἀκούω"
        ],
        [
          "τοῦ διδασκάλου.",
          "Gen. s. m.",
          "CRV",
          "al maestro",
          "art διδάσκαλος"
        ]
      ],
      [
        [
          "οἱ μαθηταὶ",
          "Nom. pl. m.",
          "Suj.",
          "Los alumnos",
          "art μαθητής"
        ],
        [
          "καλὰ βιβλία",
          "Ac. pl. n.",
          "CD",
          "hermosos libros",
          "καλός βιβλίον"
        ],
        [
          "λαμβάνουσιν.",
          "3.ª pl. pres. ind. act.",
          "V",
          "reciben",
          "λαμβάνω"
        ]
      ],
      [
        [
          "ὁ διδάσκαλος",
          "Nom. s. m.",
          "Suj.",
          "El maestro",
          "art διδάσκαλος"
        ],
        [
          "τοῖς μαθηταῖς",
          "Dat. pl. m.",
          "CI",
          "a los alumnos",
          "art μαθητής"
        ],
        [
          "τὴν ἀλήθειαν",
          "Ac. s. f.",
          "CD",
          "la verdad",
          "art ἀλήθεια"
        ],
        [
          "λέγει.",
          "3.ª s. pres. ind. act.",
          "V",
          "dice",
          "λέγω"
        ]
      ],
      [
        [
          "οἱ μαθηταὶ",
          "Nom. pl. m.",
          "Suj.",
          "Los alumnos",
          "art μαθητής"
        ],
        [
          "ἐθέλουσιν",
          "3.ª pl. pres. ind. act.",
          "V",
          "quieren",
          "ἐθέλω"
        ],
        [
          "ἀγαθοὶ",
          "Nom. pl. m.",
          "Atr.",
          "buenos",
          "ἀγαθός"
        ],
        [
          "γίγνεσθαι.",
          "Inf. med.",
          "CD",
          "llegar a ser",
          "γίγνομαι"
        ]
      ],
      [
        [
          "καλῶς",
          "Adv.",
          "CC",
          "bien",
          "καλῶς"
        ],
        [
          "γὰρ",
          "Part.",
          "Part.",
          "pues",
          "γάρ"
        ],
        [
          "παιδεύονται",
          "3.ª pl. pres. ind. pas.",
          "V",
          "son educados",
          "παιδεύω"
        ],
        [
          "ὑπὸ τοῦ διδασκάλου.",
          "Prep. + gen. s.",
          "CAg.",
          "por el maestro",
          "ὑπό art διδάσκαλος"
        ]
      ],
      [
        [
          "καὶ",
          "Nx.",
          "Nx.",
          "Y",
          "καί"
        ],
        [
          "οἱ φίλοι",
          "Nom. pl. m.",
          "Suj.",
          "los amigos",
          "art φίλος"
        ],
        [
          "τῶν μαθητῶν",
          "Gen. pl. m.",
          "CN",
          "de los alumnos",
          "art μαθητής"
        ],
        [
          "ἐν τῇ οἰκίᾳ",
          "Prep. + dat. s.",
          "CC",
          "en la casa",
          "ἐν art οἰκία"
        ],
        [
          "παιδεύονται.",
          "3.ª pl. pres. ind. pas.",
          "V",
          "son educados",
          "παιδεύω"
        ]
      ]
    ],
    "lexicon": {
      "art": [
        "ὁ, ἡ, τό",
        "(art.)",
        false,
        "el, la, lo; los, las"
      ],
      "διδάσκαλος": [
        "διδάσκαλος, –ου",
        "",
        true
      ],
      "ἐν": [
        "ἐν",
        "(prep.)",
        true
      ],
      "οἰκία": [
        "οἰκία, –ας",
        "",
        true
      ],
      "μαθητής": [
        "μαθητής, –οῦ",
        "",
        true
      ],
      "διδάσκω": [
        "διδάσκω",
        "",
        true
      ],
      "μέν": [
        "μέν… δέ",
        "(part.)",
        true
      ],
      "δέ": [
        "μέν… δέ",
        "(part.)",
        true
      ],
      "βούλομαι": [
        "βούλομαι",
        "",
        true
      ],
      "γράφω": [
        "γράφω",
        "",
        true
      ],
      "λόγος": [
        "λόγος, –ου",
        "",
        true
      ],
      "ἀκούω": [
        "ἀκούω",
        "",
        true
      ],
      "καλός": [
        "καλός, –ή, –όν",
        "",
        true
      ],
      "βιβλίον": [
        "βιβλίον, –ου",
        "",
        true
      ],
      "λαμβάνω": [
        "λαμβάνω",
        "",
        true
      ],
      "ἀλήθεια": [
        "ἀλήθεια, –ας",
        "",
        true
      ],
      "λέγω": [
        "λέγω",
        "",
        true
      ],
      "ἐθέλω": [
        "ἐθέλω",
        "",
        true
      ],
      "ἀγαθός": [
        "ἀγαθός, –ή, –όν",
        "",
        true
      ],
      "γίγνομαι": [
        "γίγνομαι",
        "",
        true
      ],
      "καλῶς": [
        "καλῶς",
        "(adv.)",
        false,
        "bien"
      ],
      "γάρ": [
        "γάρ",
        "(part.)",
        true
      ],
      "παιδεύω": [
        "παιδεύω",
        "",
        true
      ],
      "ὑπό": [
        "ὑπό",
        "(prep.)",
        true
      ],
      "καί": [
        "καί",
        "(conj.)",
        true
      ],
      "φίλος": [
        "φίλος, –ου",
        "",
        true
      ]
    },
    "sentenceTranslations": [
      "El maestro enseña a los alumnos en la casa.",
      "Unos quieren escribir discursos y otros quieren escuchar al maestro.",
      "Los alumnos reciben hermosos libros.",
      "El maestro dice la verdad a los alumnos.",
      "Los alumnos quieren llegar a ser buenos.",
      "Pues son bien educados por el maestro.",
      "Y los amigos de los alumnos son educados en la casa."
    ],
    "notes": {
      "1:0": "οἱ μέν y οἱ δέ se analizan como unidades.",
      "1:7": "ἀκούω rige genitivo de persona; CRV.",
      "4:2": "Atributo del infinitivo copulativo γίγνεσθαι; concuerda con el sujeto de ἐθέλουσιν.",
      "5:2": "Pasiva contextual con agente expreso."
    },
    "translation": "El maestro enseña a los alumnos en la casa. Unos quieren escribir discursos y otros quieren escuchar al maestro. Los alumnos reciben hermosos libros. El maestro dice la verdad a los alumnos. Los alumnos quieren llegar a ser buenos. Pues son bien educados por el maestro. Y los amigos de los alumnos son educados en la casa.",
    "wordCount": 51,
    "vocabularyChecked": true
  }
];

// Latín I, ampliación UD1–4; el texto piloto lat4 conserva su identidad.
window.CORPUS.push(...[
  {
    "id": "lat1a",
    "lang": "la",
    "unit": 1,
    "title": "La familia de Lucio",
    "sentences": [
      [
        [
          "Iulia",
          "Nom. s. f.",
          "Suj.",
          "Julia",
          "iulia"
        ],
        [
          "Lucii",
          "Gen. s. m.",
          "CN",
          "de Lucio",
          "lucius"
        ],
        [
          "filia",
          "Nom. s. f.",
          "Atr.",
          "hija",
          "filia"
        ],
        [
          "est;",
          "3.ª s. pres. ind. act.",
          "V",
          "es",
          "sum"
        ],
        [
          "Marcus",
          "Nom. s. m.",
          "Suj.",
          "Marco",
          "marcus"
        ],
        [
          "Lucii",
          "Gen. s. m.",
          "CN",
          "de Lucio",
          "lucius"
        ],
        [
          "filius",
          "Nom. s. m.",
          "Atr.",
          "hijo",
          "filius"
        ],
        [
          "est.",
          "3.ª s. pres. ind. act.",
          "V",
          "es",
          "sum"
        ]
      ],
      [
        [
          "Lucius",
          "Nom. s. m.",
          "Suj.",
          "Lucio",
          "lucius"
        ],
        [
          "agros",
          "Ac. pl. m.",
          "CD",
          "campos",
          "ager"
        ],
        [
          "habet",
          "3.ª s. pres. ind. act.",
          "V",
          "tiene",
          "habeo"
        ],
        [
          "et",
          "Nx.",
          "Nx.",
          "y",
          "et"
        ],
        [
          "agricola",
          "Nom. s. m.",
          "Atr.",
          "agricultor",
          "agricola"
        ],
        [
          "est.",
          "3.ª s. pres. ind. act.",
          "V",
          "es",
          "sum"
        ]
      ],
      [
        [
          "Marcus",
          "Nom. s. m.",
          "Suj.",
          "Marco",
          "marcus"
        ],
        [
          "agricolam",
          "Ac. s. m.",
          "CD",
          "al agricultor",
          "agricola"
        ],
        [
          "adiuvat;",
          "3.ª s. pres. ind. act.",
          "V",
          "ayuda",
          "adiuvo"
        ],
        [
          "Iulia",
          "Nom. s. f.",
          "Suj.",
          "Julia",
          "iulia"
        ],
        [
          "ancillam",
          "Ac. s. f.",
          "CD",
          "a la sirvienta",
          "ancilla"
        ],
        [
          "adiuvat.",
          "3.ª s. pres. ind. act.",
          "V",
          "ayuda",
          "adiuvo"
        ]
      ],
      [
        [
          "Ancilla",
          "Nom. s. f.",
          "Suj.",
          "La sirvienta",
          "ancilla"
        ],
        [
          "aquam",
          "Ac. s. f.",
          "CD",
          "agua",
          "aqua"
        ],
        [
          "portat",
          "3.ª s. pres. ind. act.",
          "V",
          "lleva",
          "porto"
        ],
        [
          "et",
          "Nx.",
          "Nx.",
          "y",
          "et"
        ],
        [
          "puellæ",
          "Dat. s. f.",
          "CI",
          "a la niña",
          "puella"
        ],
        [
          "rosam",
          "Ac. s. f.",
          "CD",
          "una rosa",
          "rosa"
        ],
        [
          "dat.",
          "3.ª s. pres. ind. act.",
          "V",
          "da",
          "do"
        ]
      ],
      [
        [
          "Marcus",
          "Nom. s. m.",
          "Suj.",
          "Marco",
          "marcus"
        ],
        [
          "librum",
          "Ac. s. m.",
          "CD",
          "un libro",
          "liber"
        ],
        [
          "habet,",
          "3.ª s. pres. ind. act.",
          "V",
          "tiene",
          "habeo"
        ],
        [
          "sed",
          "Nx.",
          "Nx.",
          "pero",
          "sed"
        ],
        [
          "legere",
          "Inf.",
          "CD",
          "leer",
          "lego"
        ],
        [
          "non",
          "Adv.",
          "CC",
          "no",
          "non"
        ],
        [
          "potest.",
          "3.ª s. pres. ind. act.",
          "V",
          "puede",
          "possum"
        ]
      ],
      [
        [
          "Iulia",
          "Nom. s. f.",
          "Suj.",
          "Julia",
          "iulia"
        ],
        [
          "librum",
          "Ac. s. m.",
          "CD",
          "el libro",
          "liber"
        ],
        [
          "Marci",
          "Gen. s. m.",
          "CN",
          "de Marco",
          "marcus"
        ],
        [
          "capit",
          "3.ª s. pres. ind. act.",
          "V",
          "coge",
          "capio"
        ],
        [
          "et",
          "Nx.",
          "Nx.",
          "y",
          "et"
        ],
        [
          "Marco",
          "Dat. s. m.",
          "CI",
          "a Marco",
          "marcus"
        ],
        [
          "fabulam",
          "Ac. s. f.",
          "CD",
          "una fábula",
          "fabula"
        ],
        [
          "recitat.",
          "3.ª s. pres. ind. act.",
          "V",
          "recita",
          "recito"
        ]
      ],
      [
        [
          "Postea",
          "Adv.",
          "CC",
          "Después",
          "postea"
        ],
        [
          "Marcus",
          "Nom. s. m.",
          "Suj.",
          "Marco",
          "marcus"
        ],
        [
          "et",
          "Nx.",
          "Nx.",
          "y",
          "et"
        ],
        [
          "Iulia",
          "Nom. s. f.",
          "Suj.",
          "Julia",
          "iulia"
        ],
        [
          "ludunt.",
          "3.ª pl. pres. ind. act.",
          "V",
          "juegan",
          "ludo"
        ]
      ]
    ],
    "lexicon": {
      "iulia": [
        "Iulia, –æ",
        "",
        true
      ],
      "lucius": [
        "Lucius, –i",
        "",
        true
      ],
      "filia": [
        "filia, –æ",
        "",
        true
      ],
      "sum": [
        "sum, fui",
        "(irr.)",
        true
      ],
      "marcus": [
        "Marcus, –i",
        "",
        true
      ],
      "filius": [
        "filius, –i",
        "",
        true
      ],
      "ager": [
        "ager, –gri",
        "",
        true
      ],
      "habeo": [
        "habeo, habui, habitum",
        "(2.ª)",
        true
      ],
      "et": [
        "et",
        "(conj.)",
        false,
        "y"
      ],
      "agricola": [
        "agricola, –æ",
        "(m.)",
        true
      ],
      "adiuvo": [
        "adiuvo, adiuvi, adiutum",
        "(1.ª)",
        true
      ],
      "ancilla": [
        "ancilla, –æ",
        "",
        true
      ],
      "aqua": [
        "aqua, –æ",
        "",
        true
      ],
      "porto": [
        "porto, portavi, portatum",
        "(1.ª)",
        true
      ],
      "puella": [
        "puella, –æ",
        "",
        true
      ],
      "rosa": [
        "rosa, –æ",
        "",
        true
      ],
      "do": [
        "do, dedi, datum",
        "(1.ª)",
        true
      ],
      "liber": [
        "liber, –bri",
        "",
        true
      ],
      "sed": [
        "sed",
        "(conj.)",
        true
      ],
      "lego": [
        "lego, legi, lectum",
        "(3.ª)",
        true
      ],
      "non": [
        "non",
        "(adv.)",
        true
      ],
      "possum": [
        "possum, potui",
        "(irr.)",
        true
      ],
      "capio": [
        "capio, cepi, captum",
        "(mx.)",
        true
      ],
      "fabula": [
        "fabula, –æ",
        "",
        true
      ],
      "recito": [
        "recito, recitavi, recitatum",
        "(1.ª)",
        true
      ],
      "postea": [
        "postea",
        "(adv.)",
        true
      ],
      "ludo": [
        "ludo, lusi, lusum",
        "(3.ª)",
        true
      ]
    },
    "sentenceTranslations": [
      "Julia es hija de Lucio; Marco es hijo de Lucio.",
      "Lucio tiene campos y es agricultor.",
      "Marco ayuda al agricultor; Julia ayuda a la sirvienta.",
      "La sirvienta lleva agua y da una rosa a la niña.",
      "Marco tiene un libro, pero no puede leer.",
      "Julia coge el libro de Marco y le recita una fábula.",
      "Después Marco y Julia juegan."
    ],
    "notes": {
      "4:4": "Infinitivo concertado dependiente de potest; se analiza como CD según la convención didáctica del corpus."
    },
    "translation": "Julia es hija de Lucio; Marco es hijo de Lucio. Lucio tiene campos y es agricultor. Marco ayuda al agricultor; Julia ayuda a la sirvienta. La sirvienta lleva agua y da una rosa a la niña. Marco tiene un libro, pero no puede leer. Julia coge el libro de Marco y le recita una fábula. Después Marco y Julia juegan.",
    "wordCount": 47,
    "vocabularyChecked": true
  },
  {
    "id": "lat1b",
    "lang": "la",
    "unit": 1,
    "title": "Los marineros y los habitantes de una isla",
    "sentences": [
      [
        [
          "Nautæ",
          "Nom. pl. m.",
          "Suj.",
          "Los marineros",
          "nauta"
        ],
        [
          "insulam",
          "Ac. s. f.",
          "CD",
          "una isla",
          "insula"
        ],
        [
          "vident",
          "3.ª pl. pres. ind. act.",
          "V",
          "ven",
          "video"
        ],
        [
          "et",
          "Nx.",
          "Nx.",
          "y",
          "et"
        ],
        [
          "incolas",
          "Ac. pl. m.",
          "CD",
          "a sus habitantes",
          "incola"
        ],
        [
          "salutant.",
          "3.ª pl. pres. ind. act.",
          "V",
          "saludan",
          "saluto"
        ]
      ],
      [
        [
          "Nautæ",
          "Nom. pl. m.",
          "Suj.",
          "Los marineros",
          "nauta"
        ],
        [
          "aquam",
          "Ac. s. f.",
          "CD",
          "agua",
          "aqua"
        ],
        [
          "desiderant",
          "3.ª pl. pres. ind. act.",
          "V",
          "desean",
          "desidero"
        ],
        [
          "et",
          "Nx.",
          "Nx.",
          "y",
          "et"
        ],
        [
          "incolis",
          "Dat. pl. m.",
          "CI",
          "a los habitantes",
          "incola"
        ],
        [
          "pecuniam",
          "Ac. s. f.",
          "CD",
          "dinero",
          "pecunia"
        ],
        [
          "dant.",
          "3.ª pl. pres. ind. act.",
          "V",
          "dan",
          "do"
        ]
      ],
      [
        [
          "Incolæ",
          "Nom. pl. m.",
          "Suj.",
          "Los habitantes",
          "incola"
        ],
        [
          "nautis",
          "Dat. pl. m.",
          "CI",
          "a los marineros",
          "nauta"
        ],
        [
          "aquam",
          "Ac. s. f.",
          "CD",
          "agua",
          "aqua"
        ],
        [
          "præbent.",
          "3.ª pl. pres. ind. act.",
          "V",
          "proporcionan",
          "præbeo"
        ]
      ],
      [
        [
          "Poeta",
          "Nom. s. m.",
          "Suj.",
          "Un poeta",
          "poeta"
        ],
        [
          "fabulam",
          "Ac. s. f.",
          "CD",
          "una fábula",
          "fabula"
        ],
        [
          "narrat",
          "3.ª s. pres. ind. act.",
          "V",
          "narra",
          "narro"
        ],
        [
          "et",
          "Nx.",
          "Nx.",
          "y",
          "et"
        ],
        [
          "nautæ",
          "Nom. pl. m.",
          "Suj.",
          "los marineros",
          "nauta"
        ],
        [
          "poetam",
          "Ac. s. m.",
          "CD",
          "al poeta",
          "poeta"
        ],
        [
          "audiunt.",
          "3.ª pl. pres. ind. act.",
          "V",
          "escuchan",
          "audio"
        ]
      ],
      [
        [
          "Poeta",
          "Nom. s. m.",
          "Suj.",
          "El poeta",
          "poeta"
        ],
        [
          "deorum",
          "Gen. pl. m.",
          "CN",
          "de los dioses",
          "deus"
        ],
        [
          "bella",
          "Ac. pl. n.",
          "CD",
          "las guerras",
          "bellum"
        ],
        [
          "narrat.",
          "3.ª s. pres. ind. act.",
          "V",
          "narra",
          "narro"
        ]
      ],
      [
        [
          "Nautæ",
          "Nom. pl. m.",
          "Suj.",
          "Los marineros",
          "nauta"
        ],
        [
          "insulam",
          "Ac. s. f.",
          "CD",
          "la isla",
          "insula"
        ],
        [
          "relinquere",
          "Inf.",
          "CD",
          "abandonar",
          "relinquo"
        ],
        [
          "debent,",
          "3.ª pl. pres. ind. act.",
          "V",
          "deben",
          "debeo"
        ],
        [
          "sed",
          "Nx.",
          "Nx.",
          "pero",
          "sed"
        ],
        [
          "incolas",
          "Ac. pl. m.",
          "CD",
          "a los habitantes",
          "incola"
        ],
        [
          "laudant.",
          "3.ª pl. pres. ind. act.",
          "V",
          "alaban",
          "laudo"
        ]
      ],
      [
        [
          "Incolæ",
          "Nom. pl. m.",
          "Suj.",
          "Los habitantes",
          "incola"
        ],
        [
          "amicitiam",
          "Ac. s. f.",
          "CD",
          "amistad",
          "amicitia"
        ],
        [
          "nautis",
          "Dat. pl. m.",
          "CI",
          "a los marineros",
          "nauta"
        ],
        [
          "promittunt.",
          "3.ª pl. pres. ind. act.",
          "V",
          "prometen",
          "promitto"
        ]
      ]
    ],
    "lexicon": {
      "nauta": [
        "nauta, –æ",
        "(m.)",
        true
      ],
      "insula": [
        "insula, –æ",
        "",
        true
      ],
      "video": [
        "video, vidi, visum",
        "(2.ª)",
        true
      ],
      "et": [
        "et",
        "(conj.)",
        false,
        "y"
      ],
      "incola": [
        "incola, –æ",
        "(m. o f.)",
        true
      ],
      "saluto": [
        "saluto, salutavi, salutatum",
        "(1.ª)",
        true
      ],
      "aqua": [
        "aqua, –æ",
        "",
        true
      ],
      "desidero": [
        "desidero, desideravi, desideratum",
        "(1.ª)",
        true
      ],
      "pecunia": [
        "pecunia, –æ",
        "",
        true
      ],
      "do": [
        "do, dedi, datum",
        "(1.ª)",
        true
      ],
      "præbeo": [
        "præbeo, præbui, præbitum",
        "(2.ª)",
        true
      ],
      "poeta": [
        "poeta, –æ",
        "(m.)",
        true
      ],
      "fabula": [
        "fabula, –æ",
        "",
        true
      ],
      "narro": [
        "narro, narravi, narratum",
        "(1.ª)",
        true
      ],
      "audio": [
        "audio, audivi, auditum",
        "(4.ª)",
        true
      ],
      "deus": [
        "deus, –i",
        "",
        true
      ],
      "bellum": [
        "bellum, –i",
        "",
        true
      ],
      "relinquo": [
        "relinquo, reliqui, relictum",
        "(3.ª)",
        true
      ],
      "debeo": [
        "debeo, debui, debitum",
        "(2.ª)",
        true
      ],
      "sed": [
        "sed",
        "(conj.)",
        true
      ],
      "laudo": [
        "laudo, laudavi, laudatum",
        "(1.ª)",
        true
      ],
      "amicitia": [
        "amicitia, –æ",
        "",
        true
      ],
      "promitto": [
        "promitto, promisi, promissum",
        "(3.ª)",
        true
      ]
    },
    "sentenceTranslations": [
      "Los marineros ven una isla y saludan a sus habitantes.",
      "Los marineros desean agua y dan dinero a los habitantes.",
      "Los habitantes proporcionan agua a los marineros.",
      "Un poeta narra una fábula y los marineros escuchan al poeta.",
      "El poeta narra las guerras de los dioses.",
      "Los marineros deben abandonar la isla, pero alaban a sus habitantes.",
      "Los habitantes prometen amistad a los marineros."
    ],
    "notes": {},
    "translation": "Los marineros ven una isla y saludan a sus habitantes. Los marineros desean agua y dan dinero a los habitantes. Los habitantes proporcionan agua a los marineros. Un poeta narra una fábula y los marineros escuchan al poeta. El poeta narra las guerras de los dioses. Los marineros deben abandonar la isla, pero alaban a sus habitantes. Los habitantes prometen amistad a los marineros.",
    "wordCount": 39,
    "vocabularyChecked": true
  },
  {
    "id": "lat2a",
    "lang": "la",
    "unit": 2,
    "title": "La vida en el campo",
    "sentences": [
      [
        [
          "Olim",
          "Adv.",
          "CC",
          "Antaño",
          "olim"
        ],
        [
          "agricola Romanus",
          "Nom. s. m.",
          "Suj.",
          "un agricultor romano",
          "agricola romanus"
        ],
        [
          "in parva villa",
          "Prep. + abl. s.",
          "CC",
          "en una pequeña granja",
          "in parvus villa"
        ],
        [
          "habitabat.",
          "3.ª s. impf. ind. act.",
          "V",
          "habitaba",
          "habito"
        ]
      ],
      [
        [
          "Filii",
          "Nom. pl. m.",
          "Suj.",
          "Los hijos",
          "filius"
        ],
        [
          "agricolæ",
          "Gen. s. m.",
          "CN",
          "del agricultor",
          "agricola"
        ],
        [
          "in latis agris",
          "Prep. + abl. pl.",
          "CC",
          "en los extensos campos",
          "in latus ager"
        ],
        [
          "cum servis",
          "Prep. + abl. pl.",
          "CC",
          "con los esclavos",
          "cum servus"
        ],
        [
          "laborabant.",
          "3.ª pl. impf. ind. act.",
          "V",
          "trabajaban",
          "laboro"
        ]
      ],
      [
        [
          "Puellæ",
          "Nom. pl. f.",
          "Suj.",
          "Las niñas",
          "puella"
        ],
        [
          "in horto",
          "Prep. + abl. s.",
          "CC",
          "en el jardín",
          "in hortus"
        ],
        [
          "rosas",
          "Ac. pl. f.",
          "CD",
          "rosas",
          "rosa"
        ],
        [
          "carpebant",
          "3.ª pl. impf. ind. act.",
          "V",
          "recogían",
          "carpo"
        ],
        [
          "et",
          "Nx.",
          "Nx.",
          "y",
          "et"
        ],
        [
          "aquam",
          "Ac. s. f.",
          "CD",
          "agua",
          "aqua"
        ],
        [
          "ad villam",
          "Prep. + ac. s.",
          "CC",
          "a la granja",
          "ad villa"
        ],
        [
          "portabant.",
          "3.ª pl. impf. ind. act.",
          "V",
          "llevaban",
          "porto"
        ]
      ],
      [
        [
          "Sub alto muro",
          "Prep. + abl. s.",
          "CC",
          "Al pie de un alto muro",
          "sub altus murus"
        ],
        [
          "dominus",
          "Nom. s. m.",
          "Suj.",
          "el dueño",
          "dominus"
        ],
        [
          "sedebat",
          "3.ª s. impf. ind. act.",
          "V",
          "estaba sentado",
          "sedeo"
        ],
        [
          "et",
          "Nx.",
          "Nx.",
          "y",
          "et"
        ],
        [
          "pueros",
          "Ac. pl. m.",
          "CD",
          "a los niños",
          "puer"
        ],
        [
          "videbat.",
          "3.ª s. impf. ind. act.",
          "V",
          "veía",
          "video"
        ]
      ],
      [
        [
          "Servi",
          "Nom. pl. m.",
          "Suj.",
          "Los esclavos",
          "servus"
        ],
        [
          "impigre",
          "Adv.",
          "CC",
          "laboriosamente",
          "impigre"
        ],
        [
          "laborabant.",
          "3.ª pl. impf. ind. act.",
          "V",
          "trabajaban",
          "laboro"
        ]
      ],
      [
        [
          "Postea",
          "Adv.",
          "CC",
          "Después",
          "postea"
        ],
        [
          "pueri",
          "Nom. pl. m.",
          "Suj.",
          "los niños",
          "puer"
        ],
        [
          "et",
          "Nx.",
          "Nx.",
          "y",
          "et"
        ],
        [
          "puellæ",
          "Nom. pl. f.",
          "Suj.",
          "las niñas",
          "puella"
        ],
        [
          "ad villam",
          "Prep. + ac. s.",
          "CC",
          "a la granja",
          "ad villa"
        ],
        [
          "veniebant.",
          "3.ª pl. impf. ind. act.",
          "V",
          "venían",
          "venio"
        ]
      ]
    ],
    "lexicon": {
      "olim": [
        "olim",
        "(adv.)",
        true
      ],
      "agricola": [
        "agricola, –æ",
        "(m.)",
        true
      ],
      "romanus": [
        "Romanus, –a, –um",
        "",
        true
      ],
      "in": [
        "in",
        "(prep.)",
        true
      ],
      "parvus": [
        "parvus, –a, –um",
        "",
        true
      ],
      "villa": [
        "villa, –æ",
        "",
        true
      ],
      "habito": [
        "habito, habitavi, habitatum",
        "(1.ª)",
        true
      ],
      "filius": [
        "filius, –i",
        "",
        true
      ],
      "latus": [
        "latus, –a, –um",
        "",
        true
      ],
      "ager": [
        "ager, –gri",
        "",
        true
      ],
      "cum": [
        "cum",
        "(prep.)",
        true
      ],
      "servus": [
        "servus, –i",
        "",
        true
      ],
      "laboro": [
        "laboro, laboravi, laboratum",
        "(1.ª)",
        true
      ],
      "puella": [
        "puella, –æ",
        "",
        true
      ],
      "hortus": [
        "hortus, –i",
        "",
        true
      ],
      "rosa": [
        "rosa, –æ",
        "",
        true
      ],
      "carpo": [
        "carpo, carpsi, carptum",
        "(3.ª)",
        true
      ],
      "et": [
        "et",
        "(conj.)",
        false,
        "y"
      ],
      "aqua": [
        "aqua, –æ",
        "",
        true
      ],
      "ad": [
        "ad",
        "(prep.)",
        true
      ],
      "porto": [
        "porto, portavi, portatum",
        "(1.ª)",
        true
      ],
      "sub": [
        "sub",
        "(prep.)",
        true
      ],
      "altus": [
        "altus, –a, –um",
        "",
        true
      ],
      "murus": [
        "murus, –i",
        "",
        true
      ],
      "dominus": [
        "dominus, –i",
        "",
        true
      ],
      "sedeo": [
        "sedeo, sedi, sessum",
        "(2.ª)",
        true
      ],
      "puer": [
        "puer, –i",
        "",
        true
      ],
      "video": [
        "video, vidi, visum",
        "(2.ª)",
        true
      ],
      "impigre": [
        "impigre",
        "(adv.)",
        true
      ],
      "postea": [
        "postea",
        "(adv.)",
        true
      ],
      "venio": [
        "venio, veni, ventum",
        "(4.ª)",
        true
      ]
    },
    "sentenceTranslations": [
      "Antaño un agricultor romano habitaba en una pequeña granja.",
      "Los hijos del agricultor trabajaban en los extensos campos con los esclavos.",
      "Las niñas recogían rosas en el jardín y llevaban agua a la granja.",
      "El dueño estaba sentado al pie de un alto muro y veía a los niños.",
      "Los esclavos trabajaban laboriosamente.",
      "Después los niños y las niñas venían a la granja."
    ],
    "notes": {},
    "translation": "Antaño un agricultor romano habitaba en una pequeña granja. Los hijos del agricultor trabajaban en los extensos campos con los esclavos. Las niñas recogían rosas en el jardín y llevaban agua a la granja. El dueño estaba sentado al pie de un alto muro y veía a los niños. Los esclavos trabajaban laboriosamente. Después los niños y las niñas venían a la granja.",
    "wordCount": 43,
    "vocabularyChecked": true
  },
  {
    "id": "lat2b",
    "lang": "la",
    "unit": 2,
    "title": "El templo de Diana",
    "sentences": [
      [
        [
          "Incolæ",
          "Nom. pl. m.",
          "Suj.",
          "Los habitantes",
          "incola"
        ],
        [
          "in pulchra insula",
          "Prep. + abl. s.",
          "CC",
          "en una hermosa isla",
          "in pulcher insula"
        ],
        [
          "habitabant.",
          "3.ª pl. impf. ind. act.",
          "V",
          "habitaban",
          "habito"
        ]
      ],
      [
        [
          "Ibi",
          "Adv.",
          "CC",
          "Allí",
          "ibi"
        ],
        [
          "parvum templum",
          "Nom. s. n.",
          "Suj.",
          "un pequeño templo",
          "parvus templum"
        ],
        [
          "Dianæ",
          "Gen. s. f.",
          "CN",
          "de Diana",
          "diana"
        ],
        [
          "erat.",
          "3.ª s. impf. ind. act.",
          "V",
          "había",
          "sum"
        ]
      ],
      [
        [
          "Ante templum",
          "Prep. + ac. s.",
          "CC",
          "Ante el templo",
          "ante templum"
        ],
        [
          "multæ rosæ",
          "Nom. pl. f.",
          "Suj.",
          "muchas rosas",
          "multus rosa"
        ],
        [
          "florebant.",
          "3.ª pl. impf. ind. act.",
          "V",
          "florecían",
          "floreo"
        ]
      ],
      [
        [
          "In templo",
          "Prep. + abl. s.",
          "CC",
          "En el templo",
          "in templum"
        ],
        [
          "signum",
          "Nom. s. n.",
          "Suj.",
          "una estatua",
          "signum"
        ],
        [
          "deæ",
          "Gen. s. f.",
          "CN",
          "de la diosa",
          "dea"
        ],
        [
          "erat",
          "3.ª s. impf. ind. act.",
          "V",
          "había",
          "sum"
        ],
        [
          "et",
          "Nx.",
          "Nx.",
          "y",
          "et"
        ],
        [
          "incolæ",
          "Nom. pl. m.",
          "Suj.",
          "los habitantes",
          "incola"
        ],
        [
          "Dianam",
          "Ac. s. f.",
          "CD",
          "a Diana",
          "diana"
        ],
        [
          "colebant.",
          "3.ª pl. impf. ind. act.",
          "V",
          "veneraban",
          "colo"
        ]
      ],
      [
        [
          "Nautæ",
          "Nom. pl. m.",
          "Suj.",
          "Los marineros",
          "nauta"
        ],
        [
          "in insula",
          "Prep. + abl. s.",
          "CC",
          "en la isla",
          "in insula"
        ],
        [
          "manebant",
          "3.ª pl. impf. ind. act.",
          "V",
          "permanecían",
          "maneo"
        ],
        [
          "et",
          "Nx.",
          "Nx.",
          "y",
          "et"
        ],
        [
          "auxilium",
          "Ac. s. n.",
          "CD",
          "la ayuda",
          "auxilium"
        ],
        [
          "deæ",
          "Gen. s. f.",
          "CN",
          "de la diosa",
          "dea"
        ],
        [
          "implorabant.",
          "3.ª pl. impf. ind. act.",
          "V",
          "imploraban",
          "imploro"
        ]
      ],
      [
        [
          "Nam",
          "Nx.",
          "Nx.",
          "Pues",
          "nam"
        ],
        [
          "ventos adversos",
          "Ac. pl. m.",
          "CD",
          "vientos desfavorables",
          "ventus adversus"
        ],
        [
          "timebant.",
          "3.ª pl. impf. ind. act.",
          "V",
          "temían",
          "timeo"
        ]
      ],
      [
        [
          "Dea",
          "Nom. s. f.",
          "Suj.",
          "La diosa",
          "dea"
        ],
        [
          "nautis",
          "Dat. pl. m.",
          "CI",
          "a los marineros",
          "nauta"
        ],
        [
          "secundos ventos",
          "Ac. pl. m.",
          "CD",
          "vientos favorables",
          "secundus ventus"
        ],
        [
          "præbebat.",
          "3.ª s. impf. ind. act.",
          "V",
          "proporcionaba",
          "præbeo"
        ]
      ]
    ],
    "lexicon": {
      "incola": [
        "incola, –æ",
        "(m. o f.)",
        true
      ],
      "in": [
        "in",
        "(prep.)",
        true
      ],
      "pulcher": [
        "pulcher, –chra, –chrum",
        "",
        true
      ],
      "insula": [
        "insula, –æ",
        "",
        true
      ],
      "habito": [
        "habito, habitavi, habitatum",
        "(1.ª)",
        true
      ],
      "ibi": [
        "ibi",
        "(adv.)",
        true
      ],
      "parvus": [
        "parvus, –a, –um",
        "",
        true
      ],
      "templum": [
        "templum, –i",
        "",
        true
      ],
      "diana": [
        "Diana, –æ",
        "",
        true
      ],
      "sum": [
        "sum, fui",
        "(irr.)",
        true
      ],
      "ante": [
        "ante",
        "(prep.)",
        true
      ],
      "multus": [
        "multus, –a, –um",
        "",
        true
      ],
      "rosa": [
        "rosa, –æ",
        "",
        true
      ],
      "floreo": [
        "floreo, florui, floritum",
        "(2.ª)",
        true
      ],
      "signum": [
        "signum, –i",
        "",
        true
      ],
      "dea": [
        "dea, –æ",
        "",
        true
      ],
      "et": [
        "et",
        "(conj.)",
        false,
        "y"
      ],
      "colo": [
        "colo, colui, cultum",
        "(3.ª)",
        true
      ],
      "nauta": [
        "nauta, –æ",
        "(m.)",
        true
      ],
      "maneo": [
        "maneo, mansi, mansum",
        "(2.ª)",
        true
      ],
      "auxilium": [
        "auxilium, –i",
        "",
        true
      ],
      "imploro": [
        "imploro, imploravi, imploratum",
        "(1.ª)",
        true
      ],
      "nam": [
        "nam",
        "(conj.)",
        true
      ],
      "ventus": [
        "ventus, –i",
        "",
        true
      ],
      "adversus": [
        "adversus, –a, –um",
        "",
        true
      ],
      "timeo": [
        "timeo, timui",
        "(2.ª)",
        true
      ],
      "secundus": [
        "secundus, –a, –um",
        "",
        true
      ],
      "præbeo": [
        "præbeo, præbui, præbitum",
        "(2.ª)",
        true
      ]
    },
    "sentenceTranslations": [
      "Los habitantes vivían en una hermosa isla.",
      "Allí había un pequeño templo de Diana.",
      "Ante el templo florecían muchas rosas.",
      "En el templo había una estatua de la diosa y los habitantes veneraban a Diana.",
      "Los marineros permanecían en la isla e imploraban la ayuda de la diosa.",
      "Pues temían los vientos desfavorables.",
      "La diosa proporcionaba vientos favorables a los marineros."
    ],
    "notes": {
      "1:3": "Uso existencial de sum: templum es sujeto, no atributo.",
      "3:3": "Uso existencial de sum."
    },
    "translation": "Los habitantes vivían en una hermosa isla. Allí había un pequeño templo de Diana. Ante el templo florecían muchas rosas. En el templo había una estatua de la diosa y los habitantes veneraban a Diana. Los marineros permanecían en la isla e imploraban la ayuda de la diosa. Pues temían los vientos desfavorables. La diosa proporcionaba vientos favorables a los marineros.",
    "wordCount": 41,
    "vocabularyChecked": true
  },
  {
    "id": "lat3a",
    "lang": "la",
    "unit": 3,
    "title": "Un alumno perezoso",
    "sentences": [
      [
        [
          "In schola",
          "Prep. + abl. s.",
          "CC",
          "En la escuela",
          "in schola"
        ],
        [
          "magister",
          "Nom. s. m.",
          "Suj.",
          "el maestro",
          "magister"
        ],
        [
          "discipulos",
          "Ac. pl. m.",
          "CD",
          "a los alumnos",
          "discipulus"
        ],
        [
          "docebat.",
          "3.ª s. impf. ind. act.",
          "V",
          "enseñaba",
          "doceo"
        ]
      ],
      [
        [
          "Pueris",
          "Dat. pl. m.",
          "CI",
          "A los niños",
          "puer"
        ],
        [
          "dicebat:",
          "3.ª s. impf. ind. act.",
          "V",
          "decía",
          "dico"
        ],
        [
          "«Libros",
          "Ac. pl. m.",
          "CD",
          "libros",
          "liber"
        ],
        [
          "legite",
          "2.ª pl. pres. imper. act.",
          "V",
          "leed",
          "lego"
        ],
        [
          "et",
          "Nx.",
          "Nx.",
          "y",
          "et"
        ],
        [
          "verba mea",
          "Ac. pl. n.",
          "CD",
          "mis palabras",
          "verbum meus"
        ],
        [
          "audite.",
          "2.ª pl. pres. imper. act.",
          "V",
          "escuchad",
          "audio"
        ]
      ],
      [
        [
          "Ego",
          "Nom. s. m.",
          "Suj.",
          "Yo",
          "ego"
        ],
        [
          "vos",
          "Ac. pl. m.",
          "CD",
          "a vosotros",
          "vos"
        ],
        [
          "doceo;",
          "1.ª s. pres. ind. act.",
          "V",
          "enseño",
          "doceo"
        ],
        [
          "vos",
          "Nom. pl. m.",
          "Suj.",
          "vosotros",
          "vos"
        ],
        [
          "mihi",
          "Dat. s. m.",
          "CI",
          "a mí",
          "ego"
        ],
        [
          "respondete».",
          "2.ª pl. pres. imper. act.",
          "V",
          "responded",
          "respondeo"
        ]
      ],
      [
        [
          "Sed",
          "Nx.",
          "Nx.",
          "Pero",
          "sed"
        ],
        [
          "piger",
          "Nom. s. m.",
          "Suj.",
          "el perezoso",
          "piger"
        ],
        [
          "librum",
          "Ac. s. m.",
          "CD",
          "el libro",
          "liber"
        ],
        [
          "non",
          "Adv.",
          "CC",
          "no",
          "non"
        ],
        [
          "legebat.",
          "3.ª s. impf. ind. act.",
          "V",
          "leía",
          "lego"
        ]
      ],
      [
        [
          "A magistro",
          "Prep. + abl. s.",
          "CAg.",
          "Por el maestro",
          "ab magister"
        ],
        [
          "monebatur,",
          "3.ª s. impf. ind. pas.",
          "V",
          "era amonestado",
          "moneo"
        ],
        [
          "sed",
          "Nx.",
          "Nx.",
          "pero",
          "sed"
        ],
        [
          "boni",
          "Nom. pl. m.",
          "Suj.",
          "los buenos",
          "bonus"
        ],
        [
          "laudabantur.",
          "3.ª pl. impf. ind. pas.",
          "V",
          "eran alabados",
          "laudo"
        ]
      ],
      [
        [
          "Postea",
          "Adv.",
          "CC",
          "Después",
          "postea"
        ],
        [
          "magister",
          "Nom. s. m.",
          "Suj.",
          "el maestro",
          "magister"
        ],
        [
          "pigro",
          "Dat. s. m.",
          "CI",
          "al perezoso",
          "piger"
        ],
        [
          "dicebat:",
          "3.ª s. impf. ind. act.",
          "V",
          "decía",
          "dico"
        ],
        [
          "«Disce",
          "2.ª s. pres. imper. act.",
          "V",
          "aprende",
          "disco"
        ],
        [
          "et",
          "Nx.",
          "Nx.",
          "y",
          "et"
        ],
        [
          "amicos tuos",
          "Ac. pl. m.",
          "CD",
          "a tus amigos",
          "amicus tuus"
        ],
        [
          "audi».",
          "2.ª s. pres. imper. act.",
          "V",
          "escucha",
          "audio"
        ]
      ],
      [
        [
          "Boni",
          "Nom. pl. m.",
          "Suj.",
          "Los buenos",
          "bonus"
        ],
        [
          "libros",
          "Ac. pl. m.",
          "CD",
          "libros",
          "liber"
        ],
        [
          "pigro",
          "Dat. s. m.",
          "CI",
          "al perezoso",
          "piger"
        ],
        [
          "dabant.",
          "3.ª pl. impf. ind. act.",
          "V",
          "daban",
          "do"
        ]
      ]
    ],
    "lexicon": {
      "in": [
        "in",
        "(prep.)",
        true
      ],
      "schola": [
        "schola, –æ",
        "",
        true
      ],
      "magister": [
        "magister, –tri",
        "",
        true
      ],
      "discipulus": [
        "discipulus, –i",
        "",
        true
      ],
      "doceo": [
        "doceo, docui, doctum",
        "(2.ª)",
        true
      ],
      "puer": [
        "puer, –i",
        "",
        true
      ],
      "dico": [
        "dico, dixi, dictum",
        "(3.ª)",
        true
      ],
      "liber": [
        "liber, –bri",
        "",
        true
      ],
      "lego": [
        "lego, legi, lectum",
        "(3.ª)",
        true
      ],
      "et": [
        "et",
        "(conj.)",
        false,
        "y"
      ],
      "verbum": [
        "verbum, –i",
        "",
        true
      ],
      "meus": [
        "meus, –a, –um",
        "",
        true
      ],
      "audio": [
        "audio, audivi, auditum",
        "(4.ª)",
        true
      ],
      "ego": [
        "ego",
        "(pron. pers.)",
        false,
        "yo; me, a mí"
      ],
      "vos": [
        "vos",
        "(pron. pers.)",
        false,
        "vosotros; os"
      ],
      "respondeo": [
        "respondeo, respondi, responsum",
        "(2.ª)",
        true
      ],
      "sed": [
        "sed",
        "(conj.)",
        true
      ],
      "piger": [
        "piger, –gra, –grum",
        "",
        true
      ],
      "non": [
        "non",
        "(adv.)",
        true
      ],
      "ab": [
        "a, ab",
        "(prep.)",
        true
      ],
      "moneo": [
        "moneo, monui, monitum",
        "(2.ª)",
        true
      ],
      "bonus": [
        "bonus, –a, –um",
        "",
        true
      ],
      "laudo": [
        "laudo, laudavi, laudatum",
        "(1.ª)",
        true
      ],
      "postea": [
        "postea",
        "(adv.)",
        true
      ],
      "disco": [
        "disco, didici, discitum",
        "(3.ª)",
        true
      ],
      "amicus": [
        "amicus, –i",
        "",
        true
      ],
      "tuus": [
        "tuus, –a, –um",
        "",
        true
      ],
      "do": [
        "do, dedi, datum",
        "(1.ª)",
        true
      ]
    },
    "sentenceTranslations": [
      "En la escuela el maestro enseñaba a los alumnos.",
      "Decía a los niños: «Leed libros y escuchad mis palabras.",
      "Yo os enseño; vosotros respondedme».",
      "Pero el perezoso no leía el libro.",
      "El maestro lo amonestaba, pero los buenos eran alabados.",
      "Después el maestro decía al perezoso: «Aprende y escucha a tus amigos».",
      "Los buenos daban libros al perezoso."
    ],
    "notes": {
      "2:0": "El pronombre personal no distingue género formalmente; masculino por el referente (magister).",
      "2:1": "Masculino contextual por pueri, no por una desinencia de género."
    },
    "translation": "En la escuela el maestro enseñaba a los alumnos. Decía a los niños: «Leed libros y escuchad mis palabras. Yo os enseño; vosotros respondedme». Pero el perezoso no leía el libro. El maestro lo amonestaba, pero los buenos eran alabados. Después el maestro decía al perezoso: «Aprende y escucha a tus amigos». Los buenos daban libros al perezoso.",
    "wordCount": 43,
    "vocabularyChecked": true
  },
  {
    "id": "lat3b",
    "lang": "la",
    "unit": 3,
    "title": "El ataque de los piratas",
    "sentences": [
      [
        [
          "Oppidum",
          "Nom. s. n.",
          "Suj.",
          "La ciudad",
          "oppidum"
        ],
        [
          "a piratis",
          "Prep. + abl. pl.",
          "CAg.",
          "por los piratas",
          "ab pirata"
        ],
        [
          "oppugnabatur.",
          "3.ª s. impf. ind. pas.",
          "V",
          "era asediada",
          "oppugno"
        ]
      ],
      [
        [
          "Incolæ",
          "Nom. pl. m.",
          "Suj.",
          "Los habitantes",
          "incola"
        ],
        [
          "portam",
          "Ac. s. f.",
          "CD",
          "la puerta",
          "porta"
        ],
        [
          "muniebant",
          "3.ª pl. impf. ind. act.",
          "V",
          "reforzaban",
          "munio"
        ],
        [
          "et",
          "Nx.",
          "Nx.",
          "y",
          "et"
        ],
        [
          "arma",
          "Ac. pl. n.",
          "CD",
          "las armas",
          "arma"
        ],
        [
          "parabant.",
          "3.ª pl. impf. ind. act.",
          "V",
          "preparaban",
          "paro"
        ]
      ],
      [
        [
          "Legatus Romanus",
          "Nom. s. m.",
          "Suj.",
          "El legado romano",
          "legatus romanus"
        ],
        [
          "nautis",
          "Dat. pl. m.",
          "CI",
          "a los marineros",
          "nauta"
        ],
        [
          "dicebat:",
          "3.ª s. impf. ind. act.",
          "V",
          "decía",
          "dico"
        ],
        [
          "«Defendite",
          "2.ª pl. pres. imper. act.",
          "V",
          "defended",
          "defendo"
        ],
        [
          "oppidum;",
          "Ac. s. n.",
          "CD",
          "la ciudad",
          "oppidum"
        ],
        [
          "ego",
          "Nom. s. m.",
          "Suj.",
          "yo",
          "ego"
        ],
        [
          "vobis",
          "Dat. pl. m.",
          "CI",
          "a vosotros",
          "vos"
        ],
        [
          "auxilium",
          "Ac. s. n.",
          "CD",
          "ayuda",
          "auxilium"
        ],
        [
          "do».",
          "1.ª s. pres. ind. act.",
          "V",
          "doy",
          "do"
        ]
      ],
      [
        [
          "Nuntius",
          "Nom. s. m.",
          "Suj.",
          "Un mensajero",
          "nuntius"
        ],
        [
          "servos",
          "Ac. pl. m.",
          "CD",
          "a los esclavos",
          "servus"
        ],
        [
          "vocabat:",
          "3.ª s. impf. ind. act.",
          "V",
          "llamaba",
          "voco"
        ],
        [
          "«Aquam",
          "Ac. s. f.",
          "CD",
          "agua",
          "aqua"
        ],
        [
          "portate».",
          "2.ª pl. pres. imper. act.",
          "V",
          "traed",
          "porto"
        ]
      ],
      [
        [
          "Boni",
          "Nom. pl. m.",
          "Suj.",
          "Los buenos",
          "bonus"
        ],
        [
          "a legato",
          "Prep. + abl. s.",
          "CAg.",
          "por el legado",
          "ab legatus"
        ],
        [
          "laudabantur;",
          "3.ª pl. impf. ind. pas.",
          "V",
          "eran alabados",
          "laudo"
        ],
        [
          "pigri",
          "Nom. pl. m.",
          "Suj.",
          "los perezosos",
          "piger"
        ],
        [
          "a domino",
          "Prep. + abl. s.",
          "CAg.",
          "por el dueño",
          "ab dominus"
        ],
        [
          "monebantur.",
          "3.ª pl. impf. ind. pas.",
          "V",
          "eran amonestados",
          "moneo"
        ]
      ],
      [
        [
          "Postea",
          "Adv.",
          "CC",
          "Después",
          "postea"
        ],
        [
          "piratæ",
          "Nom. pl. m.",
          "Suj.",
          "los piratas",
          "pirata"
        ],
        [
          "fugiebant",
          "3.ª pl. impf. ind. act.",
          "V",
          "huían",
          "fugio"
        ],
        [
          "et",
          "Nx.",
          "Nx.",
          "y",
          "et"
        ],
        [
          "incolæ",
          "Nom. pl. m.",
          "Suj.",
          "los habitantes",
          "incola"
        ],
        [
          "Romanos",
          "Ac. pl. m.",
          "CD",
          "a los romanos",
          "romanus"
        ],
        [
          "salutabant.",
          "3.ª pl. impf. ind. act.",
          "V",
          "saludaban",
          "saluto"
        ]
      ]
    ],
    "lexicon": {
      "oppidum": [
        "oppidum, –i",
        "",
        true
      ],
      "ab": [
        "a, ab",
        "(prep.)",
        true
      ],
      "pirata": [
        "pirata, –æ",
        "(m.)",
        true
      ],
      "oppugno": [
        "oppugno, oppugnavi, oppugnatum",
        "(1.ª)",
        true
      ],
      "incola": [
        "incola, –æ",
        "(m. o f.)",
        true
      ],
      "porta": [
        "porta, –æ",
        "",
        true
      ],
      "munio": [
        "munio, munivi, munitum",
        "(4.ª)",
        true
      ],
      "et": [
        "et",
        "(conj.)",
        false,
        "y"
      ],
      "arma": [
        "arma, –orum",
        "(n. pl.)",
        true
      ],
      "paro": [
        "paro, paravi, paratum",
        "(1.ª)",
        true
      ],
      "legatus": [
        "legatus, –i",
        "",
        true
      ],
      "romanus": [
        "Romanus, –a, –um",
        "",
        true
      ],
      "nauta": [
        "nauta, –æ",
        "(m.)",
        true
      ],
      "dico": [
        "dico, dixi, dictum",
        "(3.ª)",
        true
      ],
      "defendo": [
        "defendo, defendi, defensum",
        "(3.ª)",
        true
      ],
      "ego": [
        "ego",
        "(pron. pers.)",
        false,
        "yo; me, a mí"
      ],
      "vos": [
        "vos",
        "(pron. pers.)",
        false,
        "vosotros; os"
      ],
      "auxilium": [
        "auxilium, –i",
        "",
        true
      ],
      "do": [
        "do, dedi, datum",
        "(1.ª)",
        true
      ],
      "nuntius": [
        "nuntius, –i",
        "",
        true
      ],
      "servus": [
        "servus, –i",
        "",
        true
      ],
      "voco": [
        "voco, vocavi, vocatum",
        "(1.ª)",
        true
      ],
      "aqua": [
        "aqua, –æ",
        "",
        true
      ],
      "porto": [
        "porto, portavi, portatum",
        "(1.ª)",
        true
      ],
      "bonus": [
        "bonus, –a, –um",
        "",
        true
      ],
      "laudo": [
        "laudo, laudavi, laudatum",
        "(1.ª)",
        true
      ],
      "piger": [
        "piger, –gra, –grum",
        "",
        true
      ],
      "dominus": [
        "dominus, –i",
        "",
        true
      ],
      "moneo": [
        "moneo, monui, monitum",
        "(2.ª)",
        true
      ],
      "postea": [
        "postea",
        "(adv.)",
        true
      ],
      "fugio": [
        "fugio, fugi",
        "(mx.)",
        true
      ],
      "saluto": [
        "saluto, salutavi, salutatum",
        "(1.ª)",
        true
      ]
    },
    "sentenceTranslations": [
      "La ciudad era asediada por los piratas.",
      "Los habitantes reforzaban la puerta y preparaban las armas.",
      "El legado romano decía a los marineros: «Defended la ciudad; yo os doy ayuda».",
      "Un mensajero llamaba a los esclavos: «Traed agua».",
      "Los buenos eran alabados por el legado; los perezosos eran amonestados por el dueño.",
      "Después los piratas huían y los habitantes saludaban a los romanos."
    ],
    "notes": {},
    "translation": "La ciudad era asediada por los piratas. Los habitantes reforzaban la puerta y preparaban las armas. El legado romano decía a los marineros: «Defended la ciudad; yo os doy ayuda». Un mensajero llamaba a los esclavos: «Traed agua». Los buenos eran alabados por el legado; los perezosos eran amonestados por el dueño. Después los piratas huían y los habitantes saludaban a los romanos.",
    "wordCount": 40,
    "vocabularyChecked": true
  },
  {
    "id": "lat4b",
    "lang": "la",
    "unit": 4,
    "title": "Un incendio en la ciudad",
    "sentences": [
      [
        [
          "Nocte",
          "Adv.",
          "CC",
          "De noche",
          "nocte"
        ],
        [
          "incendium",
          "Nom. s. n.",
          "Suj.",
          "un incendio",
          "incendium"
        ],
        [
          "in urbe",
          "Prep. + abl. s.",
          "CC",
          "en la ciudad",
          "in urbs"
        ],
        [
          "apparuit.",
          "3.ª s. perf. ind. act.",
          "V",
          "apareció",
          "appareo"
        ]
      ],
      [
        [
          "Ignis",
          "Nom. s. m.",
          "Suj.",
          "El fuego",
          "ignis"
        ],
        [
          "magnam partem",
          "Ac. s. f.",
          "CD",
          "gran parte",
          "magnus pars"
        ],
        [
          "ædificiorum",
          "Gen. pl. n.",
          "CN",
          "de los edificios",
          "ædificium"
        ],
        [
          "deleverat.",
          "3.ª s. plusc. ind. act.",
          "V",
          "había destruido",
          "deleo"
        ]
      ],
      [
        [
          "Custodes",
          "Nom. pl. m.",
          "Suj.",
          "Los guardianes",
          "custos"
        ],
        [
          "clamaverunt",
          "3.ª pl. perf. ind. act.",
          "V",
          "gritaron",
          "clamo"
        ],
        [
          "et",
          "Nx.",
          "Nx.",
          "y",
          "et"
        ],
        [
          "cives",
          "Nom. pl. m.",
          "Suj.",
          "los ciudadanos",
          "civis"
        ],
        [
          "ad portam",
          "Prep. + ac. s.",
          "CC",
          "hacia la puerta",
          "ad porta"
        ],
        [
          "cucurrerunt.",
          "3.ª pl. perf. ind. act.",
          "V",
          "corrieron",
          "curro"
        ]
      ],
      [
        [
          "Pater",
          "Nom. s. m.",
          "Suj.",
          "El padre",
          "pater"
        ],
        [
          "pueri",
          "Gen. s. m.",
          "CN",
          "del niño",
          "puer"
        ],
        [
          "in ædificio",
          "Prep. + abl. s.",
          "CC",
          "en el edificio",
          "in ædificium"
        ],
        [
          "manserat,",
          "3.ª s. plusc. ind. act.",
          "V",
          "había permanecido",
          "maneo"
        ],
        [
          "sed",
          "Nx.",
          "Nx.",
          "pero",
          "sed"
        ],
        [
          "mater",
          "Nom. s. f.",
          "Suj.",
          "la madre",
          "mater"
        ],
        [
          "pueri",
          "Gen. s. m.",
          "CN",
          "del niño",
          "puer"
        ],
        [
          "patrem",
          "Ac. s. m.",
          "CD",
          "al padre",
          "pater"
        ],
        [
          "vocavit.",
          "3.ª s. perf. ind. act.",
          "V",
          "llamó",
          "voco"
        ]
      ],
      [
        [
          "Marcus,",
          "Nom. s. m.",
          "Suj.",
          "Marco",
          "marcus"
        ],
        [
          "amicus",
          "Nom. s. m.",
          "Apos.",
          "amigo",
          "amicus"
        ],
        [
          "patris,",
          "Gen. s. m.",
          "CN",
          "del padre",
          "pater"
        ],
        [
          "virum",
          "Ac. s. m.",
          "CD",
          "al hombre",
          "vir"
        ],
        [
          "liberavit.",
          "3.ª s. perf. ind. act.",
          "V",
          "salvó",
          "libero"
        ]
      ],
      [
        [
          "Postea",
          "Adv.",
          "CC",
          "Después",
          "postea"
        ],
        [
          "familia",
          "Nom. s. f.",
          "Suj.",
          "la familia",
          "familia"
        ],
        [
          "in loco proximo",
          "Prep. + abl. s.",
          "CC",
          "en un lugar cercano",
          "in locus proximus"
        ],
        [
          "urbi",
          "Dat. s. f.",
          "CAdj.",
          "a la ciudad",
          "urbs"
        ],
        [
          "mansit.",
          "3.ª s. perf. ind. act.",
          "V",
          "permaneció",
          "maneo"
        ]
      ]
    ],
    "lexicon": {
      "nocte": [
        "nocte",
        "(adv.)",
        true
      ],
      "incendium": [
        "incendium, –i",
        "",
        true
      ],
      "in": [
        "in",
        "(prep.)",
        true
      ],
      "urbs": [
        "urbs, urbis",
        "(f.)",
        true
      ],
      "appareo": [
        "appareo, apparui, apparitum",
        "(2.ª)",
        true
      ],
      "ignis": [
        "ignis, –is",
        "(m.)",
        true
      ],
      "magnus": [
        "magnus, –a, –um",
        "",
        true
      ],
      "pars": [
        "pars, partis",
        "(f.)",
        true
      ],
      "ædificium": [
        "ædificium, –i",
        "",
        true
      ],
      "deleo": [
        "deleo, delevi, deletum",
        "(2.ª)",
        true
      ],
      "custos": [
        "custos, custodis",
        "(m. o f.)",
        true
      ],
      "clamo": [
        "clamo, clamavi, clamatum",
        "(1.ª)",
        true
      ],
      "et": [
        "et",
        "(conj.)",
        false,
        "y"
      ],
      "civis": [
        "civis, –is",
        "(m. o f.)",
        true
      ],
      "ad": [
        "ad",
        "(prep.)",
        true
      ],
      "porta": [
        "porta, –æ",
        "",
        true
      ],
      "curro": [
        "curro, cucurri, cursum",
        "(3.ª)",
        true
      ],
      "pater": [
        "pater, patris",
        "(m.)",
        true
      ],
      "puer": [
        "puer, –i",
        "",
        true
      ],
      "maneo": [
        "maneo, mansi, mansum",
        "(2.ª)",
        true
      ],
      "sed": [
        "sed",
        "(conj.)",
        true
      ],
      "mater": [
        "mater, matris",
        "(f.)",
        true
      ],
      "voco": [
        "voco, vocavi, vocatum",
        "(1.ª)",
        true
      ],
      "marcus": [
        "Marcus, –i",
        "",
        true
      ],
      "amicus": [
        "amicus, –i",
        "",
        true
      ],
      "vir": [
        "vir, –i",
        "",
        true
      ],
      "libero": [
        "libero, liberavi, liberatum",
        "(1.ª)",
        true
      ],
      "postea": [
        "postea",
        "(adv.)",
        true
      ],
      "familia": [
        "familia, –æ",
        "",
        true
      ],
      "locus": [
        "locus, –i",
        "",
        true
      ],
      "proximus": [
        "proximus, –a, –um",
        "",
        true
      ]
    },
    "sentenceTranslations": [
      "De noche se declaró un incendio en la ciudad.",
      "El fuego había destruido gran parte de los edificios.",
      "Los guardianes gritaron y los ciudadanos corrieron hacia la puerta.",
      "El padre del niño había permanecido en el edificio, pero la madre del niño llamó al padre.",
      "Marco, amigo del padre, salvó al hombre.",
      "Después la familia permaneció en un lugar cercano a la ciudad."
    ],
    "notes": {
      "0:0": "Nocte figura como adverbio en el vocabulario del curso; históricamente es un ablativo adverbial.",
      "5:3": "Dativo de aproximación, complemento de proximo."
    },
    "translation": "De noche se declaró un incendio en la ciudad. El fuego había destruido gran parte de los edificios. Los guardianes gritaron y los ciudadanos corrieron hacia la puerta. El padre del niño había permanecido en el edificio, pero la madre del niño llamó al padre. Marco, amigo del padre, salvó al hombre. Después la familia permaneció en un lugar cercano a la ciudad.",
    "wordCount": 39,
    "vocabularyChecked": true
  }
]);
window.CORPUS_RESERVE = [
  {
    "id": "lat4a",
    "lang": "la",
    "unit": 4,
    "title": "La victoria del cónsul",
    "sentences": [
      [
        [
          "Marcus,",
          "Nom. s. m.",
          "Suj.",
          "Marco",
          "marcus"
        ],
        [
          "consul Romanus,",
          "Nom. s. m.",
          "Apos.",
          "cónsul romano",
          "consul romanus"
        ],
        [
          "milites",
          "Ac. pl. m.",
          "CD",
          "a los soldados",
          "miles"
        ],
        [
          "ad flumen",
          "Prep. + ac. s.",
          "CC",
          "al río",
          "ad flumen"
        ],
        [
          "duxit.",
          "3.ª s. perf. ind. act.",
          "V",
          "condujo",
          "duco"
        ]
      ],
      [
        [
          "Hostes",
          "Nom. pl. m.",
          "Suj.",
          "Los enemigos",
          "hostis"
        ],
        [
          "ripam",
          "Ac. s. f.",
          "CD",
          "la orilla",
          "ripa"
        ],
        [
          "fluminis",
          "Gen. s. n.",
          "CN",
          "del río",
          "flumen"
        ],
        [
          "obtinuerant",
          "3.ª pl. plusc. ind. act.",
          "V",
          "habían ocupado",
          "obtineo"
        ],
        [
          "et",
          "Nx.",
          "Nx.",
          "y",
          "et"
        ],
        [
          "ad urbem",
          "Prep. + ac. s.",
          "CC",
          "hacia la ciudad",
          "ad urbs"
        ],
        [
          "contenderant.",
          "3.ª pl. plusc. ind. act.",
          "V",
          "se habían dirigido",
          "contendo"
        ]
      ],
      [
        [
          "Silva",
          "Nom. s. f.",
          "Suj.",
          "Un bosque",
          "silva"
        ],
        [
          "flumini",
          "Dat. s. n.",
          "CAdj.",
          "al río",
          "flumen"
        ],
        [
          "proxima",
          "Nom. s. f.",
          "Atr.",
          "cercano",
          "proximus"
        ],
        [
          "erat.",
          "3.ª s. impf. ind. act.",
          "V",
          "estaba",
          "sum"
        ]
      ],
      [
        [
          "Consul",
          "Nom. s. m.",
          "Suj.",
          "El cónsul",
          "consul"
        ],
        [
          "partem",
          "Ac. s. f.",
          "CD",
          "a una parte",
          "pars"
        ],
        [
          "militum",
          "Gen. pl. m.",
          "CN",
          "de los soldados",
          "miles"
        ],
        [
          "in silva",
          "Prep. + abl. s.",
          "CC",
          "en el bosque",
          "in silva"
        ],
        [
          "collocavit.",
          "3.ª s. perf. ind. act.",
          "V",
          "situó",
          "colloco"
        ]
      ],
      [
        [
          "Ceteri",
          "Nom. pl. m.",
          "Suj.",
          "Los demás",
          "ceterus"
        ],
        [
          "in agris",
          "Prep. + abl. pl.",
          "CC",
          "en los campos",
          "in ager"
        ],
        [
          "pugnaverunt.",
          "3.ª pl. perf. ind. act.",
          "V",
          "lucharon",
          "pugno"
        ]
      ],
      [
        [
          "Postea",
          "Adv.",
          "CC",
          "Después",
          "postea"
        ],
        [
          "milites",
          "Nom. pl. m.",
          "Suj.",
          "los soldados",
          "miles"
        ],
        [
          "hostes",
          "Ac. pl. m.",
          "CD",
          "a los enemigos",
          "hostis"
        ],
        [
          "vicerunt",
          "3.ª pl. perf. ind. act.",
          "V",
          "vencieron",
          "vinco"
        ],
        [
          "et",
          "Nx.",
          "Nx.",
          "y",
          "et"
        ],
        [
          "captivos",
          "Ac. pl. m.",
          "CD",
          "a los cautivos",
          "captivus"
        ],
        [
          "ad consulem",
          "Prep. + ac. s.",
          "CC",
          "ante el cónsul",
          "ad consul"
        ],
        [
          "duxerunt.",
          "3.ª pl. perf. ind. act.",
          "V",
          "condujeron",
          "duco"
        ]
      ],
      [
        [
          "Cives",
          "Nom. pl. m.",
          "Suj.",
          "Los ciudadanos",
          "civis"
        ],
        [
          "duci",
          "Dat. s. m.",
          "CI",
          "al general",
          "dux"
        ],
        [
          "præmia",
          "Ac. pl. n.",
          "CD",
          "recompensas",
          "præmium"
        ],
        [
          "dederunt.",
          "3.ª pl. perf. ind. act.",
          "V",
          "dieron",
          "do"
        ]
      ]
    ],
    "lexicon": {
      "marcus": [
        "Marcus, –i",
        "",
        true
      ],
      "consul": [
        "consul, consulis",
        "(m.)",
        true
      ],
      "romanus": [
        "Romanus, –a, –um",
        "",
        true
      ],
      "miles": [
        "miles, militis",
        "(m.)",
        true
      ],
      "ad": [
        "ad",
        "(prep.)",
        true
      ],
      "flumen": [
        "flumen, fluminis",
        "(n.)",
        true
      ],
      "duco": [
        "duco, duxi, ductum",
        "(3.ª)",
        true
      ],
      "hostis": [
        "hostis, –is",
        "(m.)",
        true
      ],
      "ripa": [
        "ripa, –æ",
        "",
        true
      ],
      "obtineo": [
        "obtineo, obtinui, obtentum",
        "(2.ª)",
        true
      ],
      "et": [
        "et",
        "(conj.)",
        false,
        "y"
      ],
      "urbs": [
        "urbs, urbis",
        "(f.)",
        true
      ],
      "contendo": [
        "contendo, contendi, contentum",
        "(3.ª)",
        true
      ],
      "silva": [
        "silva, –æ",
        "",
        true
      ],
      "proximus": [
        "proximus, –a, –um",
        "",
        true
      ],
      "sum": [
        "sum, fui",
        "(irr.)",
        true
      ],
      "pars": [
        "pars, partis",
        "(f.)",
        true
      ],
      "in": [
        "in",
        "(prep.)",
        true
      ],
      "colloco": [
        "colloco, collocavi, collocatum",
        "(1.ª)",
        true
      ],
      "ceterus": [
        "ceterus, –a, –um",
        "",
        true
      ],
      "ager": [
        "ager, –gri",
        "",
        true
      ],
      "pugno": [
        "pugno, pugnavi, pugnatum",
        "(1.ª)",
        true
      ],
      "postea": [
        "postea",
        "(adv.)",
        true
      ],
      "vinco": [
        "vinco, vici, victum",
        "(3.ª)",
        true
      ],
      "captivus": [
        "captivus, –a, –um",
        "",
        true
      ],
      "civis": [
        "civis, –is",
        "(m. o f.)",
        true
      ],
      "dux": [
        "dux, ducis",
        "(m.)",
        true
      ],
      "præmium": [
        "præmium, –i",
        "",
        true
      ],
      "do": [
        "do, dedi, datum",
        "(1.ª)",
        true
      ]
    },
    "sentenceTranslations": [
      "Marco, cónsul romano, condujo a los soldados al río.",
      "Los enemigos habían ocupado la orilla del río y se habían dirigido hacia la ciudad.",
      "Un bosque estaba cerca del río.",
      "El cónsul situó a una parte de los soldados en el bosque.",
      "Los demás lucharon en los campos.",
      "Después los soldados vencieron a los enemigos y condujeron a los cautivos ante el cónsul.",
      "Los ciudadanos dieron recompensas al general."
    ],
    "notes": {
      "2:1": "Dativo de aproximación, complemento de proxima."
    },
    "translation": "Marco, cónsul romano, condujo a los soldados al río. Los enemigos habían ocupado la orilla del río y se habían dirigido hacia la ciudad. Un bosque estaba cerca del río. El cónsul situó a una parte de los soldados en el bosque. Los demás lucharon en los campos. Después los soldados vencieron a los enemigos y condujeron a los cautivos ante el cónsul. Los ciudadanos dieron recompensas al general.",
    "wordCount": 42,
    "vocabularyChecked": true
  }
];
