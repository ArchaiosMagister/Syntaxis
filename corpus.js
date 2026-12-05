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
