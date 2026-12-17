export const HEBREW_LETTERS = [
    {
        id: 'alef',
        name: 'Alef',
        char: 'א',
        transliteration: 'Silent / Glottal stop',
        soundDescription: 'Silent carrier of vowels (like "a" in father or "e" in bed)',
        gematria: 1,
        ancientMeaning: 'Ox / Strength / Leader',
        sampleWords: [
            {
                hebrew: 'אַבָּא',
                translit: 'Abba',
                english: 'Father / Dad'
            },
            {
                hebrew: 'אֶרֶץ',
                translit: 'Eretz',
                english: 'Land / Earth'
            },
            {
                hebrew: 'אוֹר',
                translit: 'Ohr',
                english: 'Light'
            }
        ],
        audioFreq: 220
    },
    {
        id: 'bet',
        name: 'Bet / Vet',
        char: 'ב',
        transliteration: 'B / V',
        soundDescription: 'With dot (ּ) = "B" as in boy; without dot = "V" as in vine',
        gematria: 2,
        ancientMeaning: 'House / Tent / Family',
        dageshVariation: {
            withDagesh: 'בּ = "B"',
            withoutDagesh: 'ב = "V"',
            note: 'Dagesh inside Bet makes it a hard B sound.'
        },
        sampleWords: [
            {
                hebrew: 'בַּיִת',
                translit: 'Bayit',
                english: 'House / Home'
            },
            {
                hebrew: 'בֹּקֶר',
                translit: 'Boker',
                english: 'Morning'
            },
            {
                hebrew: 'בְּרָכָה',
                translit: 'Bracha',
                english: 'Blessing'
            }
        ],
        audioFreq: 246
    },
    {
        id: 'gimel',
        name: 'Gimel',
        char: 'ג',
        transliteration: 'G',
        soundDescription: 'Hard "G" as in garden (never like gem)',
        gematria: 3,
        ancientMeaning: 'Camel / Giving / Journey',
        sampleWords: [
            {
                hebrew: 'גָּמָל',
                translit: 'Gamal',
                english: 'Camel'
            },
            {
                hebrew: 'גָּדוֹל',
                translit: 'Gadol',
                english: 'Big / Great'
            },
            {
                hebrew: 'גַּן',
                translit: 'Gan',
                english: 'Garden / Park'
            }
        ],
        audioFreq: 261
    },
    {
        id: 'dalet',
        name: 'Dalet',
        char: 'ד',
        transliteration: 'D',
        soundDescription: '"D" as in door',
        gematria: 4,
        ancientMeaning: 'Door / Path / Humility',
        sampleWords: [
            {
                hebrew: 'דֶּלֶת',
                translit: 'Delet',
                english: 'Door'
            },
            {
                hebrew: 'דָּג',
                translit: 'Dag',
                english: 'Fish'
            },
            {
                hebrew: 'דֶּרֶךְ',
                translit: 'Derech',
                english: 'Way / Path'
            }
        ],
        audioFreq: 293
    },
    {
        id: 'he',
        name: 'He',
        char: 'ה',
        transliteration: 'H',
        soundDescription: 'Breath sound "H" as in hope; also serves as "The" (הַ־)',
        gematria: 5,
        ancientMeaning: 'Window / Behold / Breath of life',
        sampleWords: [
            {
                hebrew: 'הַר',
                translit: 'Har',
                english: 'Mountain'
            },
            {
                hebrew: 'הֲלִיכָה',
                translit: 'Halicha',
                english: 'Walking'
            },
            {
                hebrew: 'הַיּוֹם',
                translit: 'Hayom',
                english: 'Today'
            }
        ],
        audioFreq: 329
    },
    {
        id: 'vav',
        name: 'Vav',
        char: 'ו',
        transliteration: 'V / O / U',
        soundDescription: 'Consonant "V", or vowel "O" (וֹ) or "U" (וּ); also means "and"',
        gematria: 6,
        ancientMeaning: 'Nail / Peg / Connecting hook',
        sampleWords: [
            {
                hebrew: 'וָרֹד',
                translit: 'Varod',
                english: 'Pink'
            },
            {
                hebrew: 'וְשָׁלוֹם',
                translit: 'Ve-shalom',
                english: 'And peace'
            }
        ],
        audioFreq: 349
    },
    {
        id: 'zayin',
        name: 'Zayin',
        char: 'ז',
        transliteration: 'Z',
        soundDescription: '"Z" as in zebra',
        gematria: 7,
        ancientMeaning: 'Sword / Crown / Nourishment',
        sampleWords: [
            {
                hebrew: 'זָהָב',
                translit: 'Zahav',
                english: 'Gold'
            },
            {
                hebrew: 'זְמַן',
                translit: 'Zman',
                english: 'Time'
            },
            {
                hebrew: 'זַיִת',
                translit: 'Zayit',
                english: 'Olive'
            }
        ],
        audioFreq: 392
    },
    {
        id: 'chet',
        name: 'Chet',
        char: 'ח',
        transliteration: 'Ch / Kh',
        soundDescription: 'Throaty guttural sound like "ch" in Scottish loch or German Bach',
        gematria: 8,
        ancientMeaning: 'Fence / Private enclosure / Life (Chai)',
        sampleWords: [
            {
                hebrew: 'חַיִּים',
                translit: 'Chayim',
                english: 'Life'
            },
            {
                hebrew: 'חֲבֵר',
                translit: 'Chaver',
                english: 'Friend'
            },
            {
                hebrew: 'חָמוּץ',
                translit: 'Chamutz',
                english: 'Sour'
            }
        ],
        audioFreq: 440
    },
    {
        id: 'tet',
        name: 'Tet',
        char: 'ט',
        transliteration: 'T',
        soundDescription: 'Firm "T" as in table',
        gematria: 9,
        ancientMeaning: 'Basket / Goodness coiled inside',
        sampleWords: [
            {
                hebrew: 'טוֹב',
                translit: 'Tov',
                english: 'Good'
            },
            {
                hebrew: 'טֶבַע',
                translit: 'Teva',
                english: 'Nature'
            },
            {
                hebrew: 'טַעַם',
                translit: 'Taam',
                english: 'Taste / Flavor'
            }
        ],
        audioFreq: 493
    },
    {
        id: 'yod',
        name: 'Yod',
        char: 'י',
        transliteration: 'Y',
        soundDescription: '"Y" as in yes or yellow; smallest letter with immense power',
        gematria: 10,
        ancientMeaning: 'Hand / Deed / Spark',
        sampleWords: [
            {
                hebrew: 'יָד',
                translit: 'Yad',
                english: 'Hand'
            },
            {
                hebrew: 'יֶלֶד',
                translit: 'Yeled',
                english: 'Boy / Child'
            },
            {
                hebrew: 'יָם',
                translit: 'Yam',
                english: 'Sea'
            }
        ],
        audioFreq: 523
    },
    {
        id: 'kaf',
        name: 'Kaf / Chaf',
        char: 'כ',
        sofit: 'ך',
        sofitName: 'Chaf Sofit (Final)',
        transliteration: 'K / Ch',
        soundDescription: 'With dot (ּ) = "K" as in kite; without dot = guttural "Ch"',
        gematria: 20,
        ancientMeaning: 'Palm of hand / Giving shape',
        dageshVariation: {
            withDagesh: 'כּ = "K"',
            withoutDagesh: 'כ = "Ch"',
            note: 'At word end, appears as ך (Chaf Sofit) extending below line.'
        },
        sampleWords: [
            {
                hebrew: 'כֶּסֶף',
                translit: 'Kesef',
                english: 'Money / Silver'
            },
            {
                hebrew: 'כּוֹס',
                translit: 'Kos',
                english: 'Cup / Glass'
            },
            {
                hebrew: 'מֶלֶךְ',
                translit: 'Melech',
                english: 'King (ends in ך)'
            }
        ],
        audioFreq: 587
    },
    {
        id: 'lamed',
        name: 'Lamed',
        char: 'ל',
        transliteration: 'L',
        soundDescription: '"L" as in lion; tallest letter reaching toward heaven',
        gematria: 30,
        ancientMeaning: 'Shepherd goad / Teaching & Learning',
        sampleWords: [
            {
                hebrew: 'לֶחֶם',
                translit: 'Lechem',
                english: 'Bread'
            },
            {
                hebrew: 'לֵב',
                translit: 'Lev',
                english: 'Heart'
            },
            {
                hebrew: 'לִמּוּד',
                translit: 'Limud',
                english: 'Study / Learning'
            }
        ],
        audioFreq: 659
    },
    {
        id: 'mem',
        name: 'Mem',
        char: 'מ',
        sofit: 'ם',
        sofitName: 'Mem Sofit (Closed Final)',
        transliteration: 'M',
        soundDescription: '"M" as in mother. Final form ם is completely closed square',
        gematria: 40,
        ancientMeaning: 'Water / Flow / Wisdom',
        sampleWords: [
            {
                hebrew: 'מַיִם',
                translit: 'Mayim',
                english: 'Water'
            },
            {
                hebrew: 'מָקוֹם',
                translit: 'Makom',
                english: 'Place'
            },
            {
                hebrew: 'שָׁלוֹם',
                translit: 'Shalom',
                english: 'Peace / Hello / Goodbye'
            }
        ],
        audioFreq: 698
    },
    {
        id: 'nun',
        name: 'Nun',
        char: 'נ',
        sofit: 'ן',
        sofitName: 'Nun Sofit (Long Final)',
        transliteration: 'N',
        soundDescription: '"N" as in night. Final form ן drops straight down',
        gematria: 50,
        ancientMeaning: 'Fish / Kingdom / Perpetuity',
        sampleWords: [
            {
                hebrew: 'נֵר',
                translit: 'Ner',
                english: 'Candle'
            },
            {
                hebrew: 'נָהָר',
                translit: 'Nahar',
                english: 'River'
            },
            {
                hebrew: 'עַיִן',
                translit: 'Ayin',
                english: 'Eye (ends in ן)'
            }
        ],
        audioFreq: 784
    },
    {
        id: 'samech',
        name: 'Samech',
        char: 'ס',
        transliteration: 'S',
        soundDescription: '"S" as in sun; round unbroken shield',
        gematria: 60,
        ancientMeaning: 'Support / Prop / Pillar',
        sampleWords: [
            {
                hebrew: 'סֵפֶר',
                translit: 'Sefer',
                english: 'Book'
            },
            {
                hebrew: 'סַבָּא',
                translit: 'Sabba',
                english: 'Grandfather'
            },
            {
                hebrew: 'סַבָּבָה',
                translit: 'Sababa',
                english: 'Awesome / Cool'
            }
        ],
        audioFreq: 880
    },
    {
        id: 'ayin',
        name: 'Ayin',
        char: 'ע',
        transliteration: 'Silent / Deep guttural',
        soundDescription: 'Deep glottal/throat articulation; carries vowels like Alef',
        gematria: 70,
        ancientMeaning: 'Eye / Vision / Insight',
        sampleWords: [
            {
                hebrew: 'עוֹלָם',
                translit: 'Olam',
                english: 'World / Universe'
            },
            {
                hebrew: 'עִבְרִית',
                translit: 'Ivrit',
                english: 'Hebrew'
            },
            {
                hebrew: 'עִיר',
                translit: 'Ir',
                english: 'City'
            }
        ],
        audioFreq: 932
    },
    {
        id: 'pe',
        name: 'Pe / Fe',
        char: 'פ',
        sofit: 'ף',
        sofitName: 'Fe Sofit (Final)',
        transliteration: 'P / F',
        soundDescription: 'With dot (ּ) = "P" as in park; without dot = "F" as in fish',
        gematria: 80,
        ancientMeaning: 'Mouth / Speech / Expression',
        dageshVariation: {
            withDagesh: 'פּ = "P"',
            withoutDagesh: 'פ = "F"',
            note: 'At the end of a word, it becomes ף (Fe Sofit).'
        },
        sampleWords: [
            {
                hebrew: 'פֹּה',
                translit: 'Poh',
                english: 'Here'
            },
            {
                hebrew: 'פְּרִי',
                translit: 'Pri',
                english: 'Fruit'
            },
            {
                hebrew: 'כֶּסֶף',
                translit: 'Kesef',
                english: 'Money'
            }
        ],
        audioFreq: 987
    },
    {
        id: 'tsadi',
        name: 'Tsadi',
        char: 'צ',
        sofit: 'ץ',
        sofitName: 'Tsadi Sofit (Final)',
        transliteration: 'Ts',
        soundDescription: '"Ts" blend as in tsunami or cats',
        gematria: 90,
        ancientMeaning: 'Righteous person / Fishing hook',
        sampleWords: [
            {
                hebrew: 'צֶדֶק',
                translit: 'Tzedek',
                english: 'Justice / Righteousness'
            },
            {
                hebrew: 'צַהֲרַיִם',
                translit: 'Tzohorayim',
                english: 'Afternoon / Noon'
            },
            {
                hebrew: 'אֶרֶץ',
                translit: 'Eretz',
                english: 'Land (ends in ץ)'
            }
        ],
        audioFreq: 1046
    },
    {
        id: 'kuf',
        name: 'Kuf',
        char: 'ק',
        transliteration: 'K / Q',
        soundDescription: 'Sharp "K" sound as in kettle',
        gematria: 100,
        ancientMeaning: 'Back of head / Holiness / Call',
        sampleWords: [
            {
                hebrew: 'קוֹל',
                translit: 'Kol',
                english: 'Voice / Sound'
            },
            {
                hebrew: 'קָפֶה',
                translit: 'Kafe',
                english: 'Coffee'
            },
            {
                hebrew: 'קָדוֹשׁ',
                translit: 'Kadosh',
                english: 'Holy'
            }
        ],
        audioFreq: 1108
    },
    {
        id: 'resh',
        name: 'Resh',
        char: 'ר',
        transliteration: 'R',
        soundDescription: 'Throaty uvular "R" as in French or modern Israeli Hebrew',
        gematria: 200,
        ancientMeaning: 'Head / Beginning / Leader',
        sampleWords: [
            {
                hebrew: 'רֹאשׁ',
                translit: 'Rosh',
                english: 'Head'
            },
            {
                hebrew: 'רְחוֹב',
                translit: 'Rechov',
                english: 'Street'
            },
            {
                hebrew: 'רוּחַ',
                translit: 'Ruach',
                english: 'Wind / Spirit'
            }
        ],
        audioFreq: 1174
    },
    {
        id: 'shin',
        name: 'Shin / Sin',
        char: 'ש',
        transliteration: 'Sh / S',
        soundDescription: 'Dot on right (שׁ) = "Sh" as in shoe; dot on left (שׂ) = "S" as in sun',
        gematria: 300,
        ancientMeaning: 'Teeth / Flame / Divine presence',
        dageshVariation: {
            withDagesh: 'שׁ = "Sh"',
            withoutDagesh: 'שׂ = "S"',
            note: 'The dot placement distinguishes Shin (right) from Sin (left).'
        },
        sampleWords: [
            {
                hebrew: 'שָׁלוֹם',
                translit: 'Shalom',
                english: 'Peace / Hello'
            },
            {
                hebrew: 'שֶׁמֶשׁ',
                translit: 'Shemesh',
                english: 'Sun'
            },
            {
                hebrew: 'שָׂפָה',
                translit: 'Safa',
                english: 'Language / Lip'
            }
        ],
        audioFreq: 1318
    },
    {
        id: 'tav',
        name: 'Tav',
        char: 'ת',
        transliteration: 'T',
        soundDescription: '"T" as in table; the 22nd and final consonant of the Alef-Bet',
        gematria: 400,
        ancientMeaning: 'Sign / Seal / Monument',
        sampleWords: [
            {
                hebrew: 'תּוֹדָה',
                translit: 'Toda',
                english: 'Thank you'
            },
            {
                hebrew: 'תַּפּוּחַ',
                translit: 'Tapuach',
                english: 'Apple'
            },
            {
                hebrew: 'תִּקְוָה',
                translit: 'Tikva',
                english: 'Hope'
            }
        ],
        audioFreq: 1479
    }
];
export const NIQQUD_VOWELS = [
    {
        id: 'kamatz',
        name: 'Kamatz',
        hebrewName: 'קָמַץ',
        symbol: 'ָ',
        sound: 'ah (as in father)',
        duration: 'long',
        description: 'Looks like a small "T" beneath the letter. Pronounced "ah" in Modern Hebrew.',
        sampleLetter: 'אָ',
        examples: [
            {
                hebrew: 'בָּא',
                translit: 'Ba',
                english: 'Comes / Coming'
            },
            {
                hebrew: 'שָׁלוֹם',
                translit: 'Shalom',
                english: 'Peace'
            },
            {
                hebrew: 'גָּדוֹל',
                translit: 'Gadol',
                english: 'Great'
            }
        ]
    },
    {
        id: 'patach',
        name: 'Patach',
        hebrewName: 'פַּתַח',
        symbol: 'ַ',
        sound: 'ah (as in palm / cup)',
        duration: 'short',
        description: 'A single horizontal line beneath the letter. Sounds like "ah".',
        sampleLetter: 'אַ',
        examples: [
            {
                hebrew: 'אַבָּא',
                translit: 'Abba',
                english: 'Father'
            },
            {
                hebrew: 'מַיִם',
                translit: 'Mayim',
                english: 'Water'
            },
            {
                hebrew: 'יַד',
                translit: 'Yad',
                english: 'Hand'
            }
        ]
    },
    {
        id: 'tsere',
        name: 'Tsere',
        hebrewName: 'צֵירֵי',
        symbol: 'ֵ',
        sound: 'eh / ey (as in cafe / wait)',
        duration: 'long',
        description: 'Two horizontal dots side-by-side beneath the letter. Sounds like "eh".',
        sampleLetter: 'אֵ',
        examples: [
            {
                hebrew: 'כֵּן',
                translit: 'Ken',
                english: 'Yes'
            },
            {
                hebrew: 'סֵפֶר',
                translit: 'Sefer',
                english: 'Book'
            },
            {
                hebrew: 'נֵר',
                translit: 'Ner',
                english: 'Candle'
            }
        ]
    },
    {
        id: 'segol',
        name: 'Segol',
        hebrewName: 'סֶגוֹל',
        symbol: 'ֶ',
        sound: 'eh (as in red / bed)',
        duration: 'short',
        description: 'Three dots forming an inverted triangle beneath the letter.',
        sampleLetter: 'אֶ',
        examples: [
            {
                hebrew: 'יֶלֶד',
                translit: 'Yeled',
                english: 'Child / Boy'
            },
            {
                hebrew: 'לֶחֶם',
                translit: 'Lechem',
                english: 'Bread'
            },
            {
                hebrew: 'דֶּלֶת',
                translit: 'Delet',
                english: 'Door'
            }
        ]
    },
    {
        id: 'chirik',
        name: 'Chirik',
        hebrewName: 'חִירִיק',
        symbol: 'ִ',
        sound: 'ee (as in ski / meet)',
        duration: 'short',
        description: 'A single dot beneath the letter. Often followed by Yod (י) for long "ee".',
        sampleLetter: 'אִ',
        examples: [
            {
                hebrew: 'אִמָּא',
                translit: 'Ima',
                english: 'Mother'
            },
            {
                hebrew: 'עִבְרִית',
                translit: 'Ivrit',
                english: 'Hebrew'
            },
            {
                hebrew: 'עִיר',
                translit: 'Ir',
                english: 'City'
            }
        ]
    },
    {
        id: 'cholam',
        name: 'Cholam',
        hebrewName: 'חוֹלָם',
        symbol: 'ֹ',
        sound: 'oh (as in boat / hope)',
        duration: 'long',
        description: 'A dot placed atop the upper left of the letter, or on top of Vav (וֹ).',
        sampleLetter: 'אֹ / אוֹ',
        examples: [
            {
                hebrew: 'טוֹב',
                translit: 'Tov',
                english: 'Good'
            },
            {
                hebrew: 'בֹּקֶר',
                translit: 'Boker',
                english: 'Morning'
            },
            {
                hebrew: 'אוֹר',
                translit: 'Ohr',
                english: 'Light'
            }
        ]
    },
    {
        id: 'kubutz',
        name: 'Kubutz & Shuruk',
        hebrewName: 'קֻבּוּץ וְשׁוּרוּק',
        symbol: 'ֻ / וּ',
        sound: 'oo (as in blue / moon)',
        duration: 'short',
        description: 'Three diagonal dots beneath (Kubutz) or Vav with middle dot (Shuruk וּ).',
        sampleLetter: 'אֻ / אוּ',
        examples: [
            {
                hebrew: 'שׁוּק',
                translit: 'Shuk',
                english: 'Market'
            },
            {
                hebrew: 'כֻּלָּם',
                translit: 'Kulam',
                english: 'Everyone'
            },
            {
                hebrew: 'רוּחַ',
                translit: 'Ruach',
                english: 'Wind'
            }
        ]
    },
    {
        id: 'sheva',
        name: 'Sheva',
        hebrewName: 'שְׁוָא',
        symbol: 'ְ',
        sound: 'very short "eh" or silent stop',
        duration: 'half',
        description: 'Two vertical dots beneath the letter. Indicates consonant blend or quick stop.',
        sampleLetter: 'אְ',
        examples: [
            {
                hebrew: 'בְּרָכָה',
                translit: 'Bracha',
                english: 'Blessing'
            },
            {
                hebrew: 'סְלִיחָה',
                translit: 'Slicha',
                english: 'Excuse me / Sorry'
            },
            {
                hebrew: 'מִכְתָּב',
                translit: 'Michtav',
                english: 'Letter'
            }
        ]
    },
    {
        id: 'dagesh',
        name: 'Dagesh',
        hebrewName: 'דָּגֵשׁ',
        symbol: 'ּ',
        sound: 'Hardens letter sound',
        duration: 'punctuation',
        description: 'A dot placed in the center of letters (Bet בּ, Kaf כּ, Pe פּ).',
        sampleLetter: 'בּ',
        examples: [
            {
                hebrew: 'בַּיִת',
                translit: 'Bayit',
                english: 'House (hard B)'
            },
            {
                hebrew: 'כֵּן',
                translit: 'Ken',
                english: 'Yes (hard K)'
            },
            {
                hebrew: 'פֹּה',
                translit: 'Poh',
                english: 'Here (hard P)'
            }
        ]
    }
];
export const HEBREW_VOCABULARY = [
    {
        id: 'v1',
        hebrew: 'שָׁלוֹם',
        transliteration: 'Shalom',
        english: 'Peace / Hello / Goodbye',
        category: 'greetings',
        funFact: 'Shares root ש-ל-ם meaning wholeness and completion.'
    },
    {
        id: 'v2',
        hebrew: 'תּוֹדָה',
        transliteration: 'Toda',
        english: 'Thank you',
        category: 'greetings'
    },
    {
        id: 'v3',
        hebrew: 'בְּבַקָּשָׁה',
        transliteration: 'Bevakasha',
        english: 'Please / You are welcome',
        category: 'greetings'
    },
    {
        id: 'v4',
        hebrew: 'בֹּקֶר טוֹב',
        transliteration: 'Boker Tov',
        english: 'Good morning',
        category: 'greetings'
    },
    {
        id: 'v5',
        hebrew: 'עֶרֶב טוֹב',
        transliteration: 'Erev Tov',
        english: 'Good evening',
        category: 'greetings'
    },
    {
        id: 'v6',
        hebrew: 'לְהִתְרָאוֹת',
        transliteration: 'Lehitraot',
        english: 'See you later / Goodbye',
        category: 'greetings'
    },
    {
        id: 'v7',
        hebrew: 'סְלִיחָה',
        transliteration: 'Slicha',
        english: 'Excuse me / Sorry',
        category: 'greetings'
    },
    {
        id: 'v8',
        hebrew: 'מַה נִּשְׁמָע?',
        transliteration: 'Mah nishma?',
        english: 'How are you? (Lit: What is heard?)',
        category: 'greetings'
    },
    {
        id: 'v9',
        hebrew: 'סַבָּבָה',
        transliteration: 'Sababa',
        english: 'Awesome / Great',
        category: 'greetings'
    },
    {
        id: 'v10',
        hebrew: 'כֵּן / לֹא',
        transliteration: 'Ken / Lo',
        english: 'Yes / No',
        category: 'greetings'
    },
    {
        id: 'v11',
        hebrew: 'שׁוּק',
        transliteration: 'Shuk',
        english: 'Market',
        category: 'shuk'
    },
    {
        id: 'v12',
        hebrew: 'מַיִם',
        transliteration: 'Mayim',
        english: 'Water',
        category: 'shuk'
    },
    {
        id: 'v13',
        hebrew: 'לֶחֶם',
        transliteration: 'Lechem',
        english: 'Bread',
        category: 'shuk'
    },
    {
        id: 'v14',
        hebrew: 'תַּפּוּחַ',
        transliteration: 'Tapuach',
        english: 'Apple',
        category: 'shuk'
    },
    {
        id: 'v15',
        hebrew: 'עַגְבָנִיָּה',
        transliteration: 'Agvaniya',
        english: 'Tomato',
        category: 'shuk',
        gender: 'f'
    },
    {
        id: 'v16',
        hebrew: 'פָלָאפֶל',
        transliteration: 'Falafel',
        english: 'Falafel',
        category: 'shuk'
    },
    {
        id: 'v17',
        hebrew: 'חֻמּוּס',
        transliteration: 'Hummus',
        english: 'Hummus',
        category: 'shuk'
    },
    {
        id: 'v18',
        hebrew: 'קָפֶה',
        transliteration: 'Kafe',
        english: 'Coffee',
        category: 'shuk'
    },
    {
        id: 'v19',
        hebrew: 'תֵּה',
        transliteration: 'Teh',
        english: 'Tea',
        category: 'shuk'
    },
    {
        id: 'v20',
        hebrew: 'כַּמָּה זֶה עוֹלֶה?',
        transliteration: 'Kama ze oleh?',
        english: 'How much does this cost?',
        category: 'shuk'
    },
    {
        id: 'v21',
        hebrew: 'אֶחָד',
        transliteration: 'Echad',
        english: 'One (1)',
        category: 'numbers'
    },
    {
        id: 'v22',
        hebrew: 'שְׁתַּיִם',
        transliteration: 'Shtayim',
        english: 'Two (2)',
        category: 'numbers'
    },
    {
        id: 'v23',
        hebrew: 'שָׁלֹשׁ',
        transliteration: 'Shalosh',
        english: 'Three (3)',
        category: 'numbers'
    },
    {
        id: 'v24',
        hebrew: 'אַרְבַּע',
        transliteration: 'Arba',
        english: 'Four (4)',
        category: 'numbers'
    },
    {
        id: 'v25',
        hebrew: 'חָמֵשׁ',
        transliteration: 'Chamesh',
        english: 'Five (5)',
        category: 'numbers'
    },
    {
        id: 'v26',
        hebrew: 'שֵׁשׁ',
        transliteration: 'Shesh',
        english: 'Six (6)',
        category: 'numbers'
    },
    {
        id: 'v27',
        hebrew: 'שֶׁבַע',
        transliteration: 'Sheva',
        english: 'Seven (7)',
        category: 'numbers'
    },
    {
        id: 'v28',
        hebrew: 'שְׁמוֹנֶה',
        transliteration: 'Shmoneh',
        english: 'Eight (8)',
        category: 'numbers'
    },
    {
        id: 'v29',
        hebrew: 'תֵּשַׁע',
        transliteration: 'Tesha',
        english: 'Nine (9)',
        category: 'numbers'
    },
    {
        id: 'v30',
        hebrew: 'עֶשֶׂר',
        transliteration: 'Eser',
        english: 'Ten (10)',
        category: 'numbers'
    },
    {
        id: 'v31',
        hebrew: 'אַבָּא',
        transliteration: 'Abba',
        english: 'Dad / Father',
        category: 'family',
        gender: 'm'
    },
    {
        id: 'v32',
        hebrew: 'אִמָּא',
        transliteration: 'Ima',
        english: 'Mom / Mother',
        category: 'family',
        gender: 'f'
    },
    {
        id: 'v33',
        hebrew: 'אָח',
        transliteration: 'Ach',
        english: 'Brother',
        category: 'family',
        gender: 'm'
    },
    {
        id: 'v34',
        hebrew: 'אָחוֹת',
        transliteration: 'Achot',
        english: 'Sister',
        category: 'family',
        gender: 'f'
    },
    {
        id: 'v35',
        hebrew: 'מִשְׁפָּחָה',
        transliteration: 'Mishpacha',
        english: 'Family',
        category: 'family',
        gender: 'f'
    },
    {
        id: 'v36',
        hebrew: 'יָמִין',
        transliteration: 'Yamin',
        english: 'Right',
        category: 'directions'
    },
    {
        id: 'v37',
        hebrew: 'שְׂמֹאל',
        transliteration: 'Smol',
        english: 'Left',
        category: 'directions'
    },
    {
        id: 'v38',
        hebrew: 'יָשָׁר',
        transliteration: 'Yashar',
        english: 'Straight',
        category: 'directions'
    },
    {
        id: 'v39',
        hebrew: 'פֹּה',
        transliteration: 'Poh',
        english: 'Here',
        category: 'directions'
    },
    {
        id: 'v40',
        hebrew: 'שָׁם',
        transliteration: 'Sham',
        english: 'There',
        category: 'directions'
    },
    {
        id: 'v41',
        hebrew: 'אוֹכֵל',
        transliteration: 'Ochel',
        english: 'Eating / Eats (m)',
        category: 'verbs',
        shoresh: 'א-כ-ל'
    },
    {
        id: 'v42',
        hebrew: 'שׁוֹתֶה',
        transliteration: 'Shoteh',
        english: 'Drinking / Drinks (m)',
        category: 'verbs',
        shoresh: 'ש-ת-ה'
    },
    {
        id: 'v43',
        hebrew: 'הוֹלֵךְ',
        transliteration: 'Holech',
        english: 'Walking / Goes (m)',
        category: 'verbs',
        shoresh: 'ה-ל-ך'
    },
    {
        id: 'v44',
        hebrew: 'מְדַבֵּר',
        transliteration: 'Medaber',
        english: 'Speaking / Speaks (m)',
        category: 'verbs',
        shoresh: 'ד-ב-ר'
    },
    {
        id: 'v45',
        hebrew: 'לוֹמֵד',
        transliteration: 'Lomed',
        english: 'Learning / Studies (m)',
        category: 'verbs',
        shoresh: 'ל-מ-ד'
    },
    {
        id: 'v46',
        hebrew: 'כּוֹתֵב',
        transliteration: 'Kotev',
        english: 'Writing / Writes (m)',
        category: 'verbs',
        shoresh: 'כ-ת-ב'
    },
    {
        id: 'v47',
        hebrew: 'אוֹהֵב',
        transliteration: 'Ohev',
        english: 'Loves / Likes (m)',
        category: 'verbs',
        shoresh: 'א-ה-ב'
    }
];
export const GRAMMAR_LESSONS = [
    {
        id: 'shoresh',
        title: 'The Magical 3-Letter Root (Shoresh)',
        hebrewTitle: 'הַשֹּׁרֶשׁ',
        level: 1,
        summary: 'Almost every Hebrew word branches out from a 3-letter consonantal root like leaves from a tree trunk.',
        rules: [
            'The root (שֹׁרֶשׁ) usually contains 3 letters expressing a core concept.',
            'By placing the root into different word templates (Mishkal / Binyan), we create verbs, nouns, and adjectives.',
            'Recognizing the 3 root letters lets you decipher unfamiliar words instantly!'
        ],
        examples: [
            {
                hebrew: 'כ-ת-ב',
                translit: 'K-T-V (Root of Writing)',
                english: 'Core meaning: to write',
                explanation: 'כּוֹתֵב (Kotev - writes), מִכְתָּב (Michtav - a letter), כְּתֹבֶת (Ktovet - an address), סֵפֶר וְסִפְרִיָּה (from root s-p-r).'
            },
            {
                hebrew: 'ל-מ-ד',
                translit: 'L-M-D (Root of Learning)',
                english: 'Core meaning: to learn / teach',
                explanation: 'לוֹמֵד (Lomed - learns), תַּלְמִיד (Talmid - student), תַּלְמוּד (Talmud - study).'
            },
            {
                hebrew: 'א-כ-ל',
                translit: 'A-KH-L (Root of Eating)',
                english: 'Core meaning: to eat',
                explanation: 'אוֹכֵל (Ochel - eats), מַאֲכָל (Maachal - food dish), אֲכִילָה (Achila - eating).'
            }
        ],
        interactiveChallenge: {
            prompt: 'If the root ש-מ-ר means "to guard / watch", what does שׁוֹמֵר (shomer) mean?',
            options: [
                'A guard / guarding',
                'A lock',
                'A sword',
                'A gate'
            ],
            correctIndex: 0,
            explanation: 'שׁוֹמֵר (Shomer) is the present tense masculine singular form: "one who guards / a guard".'
        }
    },
    {
        id: 'gender',
        title: 'Gender: Masculine & Feminine (Zachar & Nekeva)',
        hebrewTitle: 'זָכָר וּנְקֵבָה',
        level: 2,
        summary: 'Every noun, adjective, and verb in Hebrew has grammatical gender: masculine (Zachar) or feminine (Nekeva).',
        rules: [
            'Feminine nouns and adjectives usually end in ־ָה (ah) or ־ֶת (et).',
            'Masculine forms are usually the base word without those endings.',
            'Adjectives must agree with the noun in gender, number, and definiteness!'
        ],
        examples: [
            {
                hebrew: 'יֶלֶד טוֹב',
                translit: 'Yeled tov',
                english: 'A good boy (Masculine)'
            },
            {
                hebrew: 'יַלְדָּה טוֹבָה',
                translit: 'Yalda tova',
                english: 'A good girl (Feminine ends in -ah)'
            },
            {
                hebrew: 'תַּפּוּחַ גָּדוֹל',
                translit: 'Tapuach gadol',
                english: 'A big apple (Masculine)'
            },
            {
                hebrew: 'עִיר גְּדוֹלָה',
                translit: 'Ir gdola',
                english: 'A big city (Ir is feminine)'
            }
        ],
        interactiveChallenge: {
            prompt: 'How do you say "A good friend (female)" if "chaver" is a male friend?',
            options: [
                'חֲבֵרָה טוֹבָה (Chavera tova)',
                'חֲבֵר טוֹב (Chaver tov)',
                'חֲבֵר טוֹבָה (Chaver tova)',
                'חֲבֵרוֹת טוֹבִים (Chaverot tovim)'
            ],
            correctIndex: 0,
            explanation: 'Both the noun (חֲבֵרָה) and the adjective (טוֹבָה) take the feminine suffix ־ָה!'
        }
    },
    {
        id: 'present-tense',
        title: 'Present Tense Verbs (Hoveh)',
        hebrewTitle: 'הֹוֶה',
        level: 3,
        summary: 'The Hebrew present tense has only 4 endings for all 10 pronouns: singular male, singular female, plural male, plural female.',
        rules: [
            'Singular Masculine (אֲנִי / אַתָּה / הוּא): כּוֹתֵב (Kotev), לוֹמֵד (Lomed)',
            'Singular Feminine (אֲנִי / אַתְּ / הִיא): כּוֹתֶבֶת (Kotevet), לוֹמֶדֶת (Lomedet)',
            'Plural Masculine (אֲנַחְנוּ / אַתֶּם / הֵם): כּוֹתְבִים (Kotvim), לוֹמְדִים (Lomdim)',
            'Plural Feminine (אֲנַחְנוּ / אַתֶּן / הֵן): כּוֹתְבוֹת (Kotvot), לוֹמְדוֹת (Lomdot)'
        ],
        examples: [
            {
                hebrew: 'אֲנִי לוֹמֵד עִבְרִית',
                translit: 'Ani lomed Ivrit',
                english: 'I learn Hebrew (spoken by a male)'
            },
            {
                hebrew: 'אֲנִי לוֹמֶדֶת עִבְרִית',
                translit: 'Ani lomedet Ivrit',
                english: 'I learn Hebrew (spoken by a female)'
            },
            {
                hebrew: 'אֲנַחְנוּ אוֹכְלִים פָלָאפֶל',
                translit: 'Anachnu ochlim falafel',
                english: 'We eat falafel'
            }
        ],
        interactiveChallenge: {
            prompt: 'If Sarah says "I am writing a letter", which verb does she use?',
            options: [
                'כּוֹתֶבֶת (Kotevet)',
                'כּוֹתֵב (Kotev)',
                'כּוֹתְבִים (Kotvim)',
                'כְּתֹב (Ktov)'
            ],
            correctIndex: 0,
            explanation: 'Sarah is female singular, so she uses the feminine present tense ending ־ֶת (Kotevet).'
        }
    },
    {
        id: 'definite-article',
        title: 'The Definite Article "Ha-" (The)',
        hebrewTitle: 'הֵא הַיְּדִיעָה',
        level: 4,
        summary: 'Hebrew doesn\'t have an indefinite article ("a/an"). To say "the", attach הַ־ directly to the word.',
        rules: [
            'No separate word for "a" or "an": סֵפֶר = "a book" or simply "book".',
            'The prefix הַ־ (Ha-) directly attaches to make it "the": הַסֵּפֶר = "the book".',
            'When an adjective modifies a definite noun, both get הַ־: הַסֵּפֶר הַטּוֹב = "the good book"!'
        ],
        examples: [
            {
                hebrew: 'יֶלֶד -> הַיֶּלֶד',
                translit: 'Yeled -> Ha-yeled',
                english: 'A boy -> The boy'
            },
            {
                hebrew: 'מַיִם -> הַמַּיִם',
                translit: 'Mayim -> Ha-mayim',
                english: 'Water -> The water'
            },
            {
                hebrew: 'הַבַּיִת הַגָּדוֹל',
                translit: 'Ha-bayit ha-gadol',
                english: 'The big house (Both take הַ־!)'
            }
        ],
        interactiveChallenge: {
            prompt: 'How do you say "The sweet apple" (tapuach = apple, matok = sweet)?',
            options: [
                'הַתַּפּוּחַ הַמָּתוֹק (Ha-tapuach ha-matok)',
                'הַתַּפּוּחַ מָתוֹק (Ha-tapuach matok)',
                'תַּפּוּחַ הַמָּתוֹק (Tapuach ha-matok)',
                'הַמָּתוֹק תַּפּוּחַ (Ha-matok tapuach)'
            ],
            correctIndex: 0,
            explanation: 'In Hebrew, if the noun has the definite article הַ־, the modifying adjective must also have הַ־!'
        }
    }
];
export const INITIAL_QUESTS = [
    {
        id: 'q1',
        zone: 'letters',
        title: 'Awakening in the Alef Grove',
        description: 'Walk through the 3D world and inspect 3 Hebrew letter monuments (e.g. Alef, Bet, Gimel).',
        targetCount: 3,
        shekelReward: 50,
        xpReward: 100,
        badge: '📜 Scribe Initiate'
    },
    {
        id: 'q2',
        zone: 'vowels',
        title: 'Whispers of the Niqqud Oasis',
        description: 'Visit the Niqqud fountain and master Kamatz (ָ) and Patach (ַ) vowel sounds.',
        targetCount: 2,
        shekelReward: 75,
        xpReward: 150,
        badge: '💧 Vowel Navigator'
    },
    {
        id: 'q3',
        zone: 'shuk',
        title: 'The Bustling Shuk Market',
        description: 'Learn 3 essential marketplace words (Water, Bread, Apple) from the market stalls.',
        targetCount: 3,
        shekelReward: 100,
        xpReward: 200,
        badge: '🍎 Shuk Trader'
    },
    {
        id: 'q4',
        zone: 'grammar',
        title: 'Temple of the 3 Roots (Shoresh)',
        description: 'Explore the Grammar Citadel and solve the Shoresh root challenge.',
        targetCount: 1,
        shekelReward: 150,
        xpReward: 300,
        badge: '🏛️ Shoresh Architect'
    }
];
