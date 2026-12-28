/* Source-verified Hasidic readings, 2026-12-28. Short quotations and original reading notes. */
(()=>{
const additions=[
  {
    "id": "sw-20261228-rebbe-art-truer-light",
    "group": "Hasidic Judaism",
    "author": "Rabbi Menachem Mendel Schneerson",
    "title": "Art reveals what we overlook",
    "source": "Letter to a Depressed Artist · March 8, 1951 · Igrot Kodesh IV, pp. 222–224",
    "url": "https://www.chabad.org/therebbe/article_cdo/aid/375092/jewish/Letter-to-a-Depressed-Artist.htm",
    "text": "The artist exposes the essence of the thing he portrays, causing the one who looks at the painting to perceive it in another, truer light.",
    "kind": "Quotation",
    "credit": "Short quotation from the published English translation of the Rebbe’s letter.",
    "theme": "moss",
    "historical": false
  },
  {
    "id": "sw-20261228-rebbe-creativity-as-gift",
    "group": "Hasidic Judaism",
    "author": "Rabbi Menachem Mendel Schneerson",
    "title": "A gift for others",
    "source": "Letter to Jacques Lipchitz · April 8, 1960",
    "url": "https://www.chabad.org/therebbe/letters/default_cdo/aid/6489119/jewish/Art-That-Is-Good-For-the-Artistand-Humanity.htm",
    "text": "The Rebbe encouraged sculptor Jacques Lipchitz to regard his creative talent as a divine gift. How we use our abilities matters: the work can nourish the artist and serve the wider world.",
    "kind": "Reading note",
    "credit": "Original reading note based on the Rebbe’s letter; Chabad.org publishes the source.",
    "theme": "clay",
    "historical": false
  },
  {
    "id": "sw-20261228-rebbe-kindle-another-light",
    "group": "Hasidic Judaism",
    "author": "Rabbi Menachem Mendel Schneerson",
    "title": "Help another flame catch",
    "source": "Kindling the Lights of Our Souls · 1962 letter · Likkutei Sichot XIII, p. 191",
    "url": "https://www.chabad.org/library/article_cdo/aid/475/jewish/Kindling-The-Lights-Of-Our-Souls.htm",
    "text": "Aaron was to hold the flame to each wick until it could burn steadily by itself. The Rebbe takes this as a model for spiritual education: sustain another person's growth until their own inner light can shine.",
    "kind": "Reading note",
    "credit": "Original reading note based on the Rebbe’s 1962 letter, with its citation to Numbers 8:2 and Rashi.",
    "theme": "blue",
    "historical": false
  },
  {
    "id": "sw-20261228-rebbe-inner-lamp",
    "group": "Hasidic Judaism",
    "author": "Rabbi Menachem Mendel Schneerson",
    "title": "Illuminate the hidden places",
    "source": "What Is a Lamp? · 25 Adar II, 5711 · Igrot Kodesh IV, letter 959",
    "url": "https://www.chabad.org/therebbe/article_cdo/aid/2334949/jewish/A-Letter.htm",
    "text": "A lamp can reveal what is hidden in a small crevice. Spiritual practice can likewise illuminate the inner life and the ordinary corner of the world entrusted to our care.",
    "kind": "Reading note",
    "credit": "Original reading note based on the Rebbe’s 1951 letter, translated by Rabbi Uri Kaploun.",
    "theme": "plum",
    "historical": false
  },
  {
    "id": "sw-20261228-rebbe-purpose-of-life",
    "group": "Hasidic Judaism",
    "author": "Rabbi Menachem Mendel Schneerson",
    "title": "The purpose of life",
    "source": "Notes from conversations with the Rebbe · 1951 · Purpose in Life",
    "url": "https://www.chabad.org/therebbe/article_cdo/aid/664336/jewish/What-is-the-Purpose-of-Life.htm",
    "text": "Q: What is the purpose of life?\nA: To bring light into the world.",
    "kind": "Quotation",
    "credit": "Brief excerpt from published conversation notes; Hebrew and Yiddish parenthetical terms omitted.",
    "theme": "dusk",
    "historical": false
  },
  {
    "id": "sw-20261228-rebbe-leadership-care",
    "group": "Hasidic Judaism",
    "author": "Rabbi Menachem Mendel Schneerson",
    "title": "The reach of care",
    "source": "Essence of Leadership · December 29, 1961",
    "url": "https://www.chabad.org/therebbe/article_cdo/aid/4423132/jewish/Essence-of-Leadership.htm",
    "text": "In remembering his predecessor, the Rebbe praised a leader who cared deeply for a child just beginning to learn, an accomplished scholar, and someone far away with little access to Jewish education. Each person's learning mattered.",
    "kind": "Reading note",
    "credit": "Original reading note based on the Rebbe’s 1961 letter about Rabbi Yosef Yitzchak Schneersohn.",
    "theme": "moss",
    "historical": false
  },
  {
    "id": "sw-20261228-rebbe-challenge-opportunity",
    "group": "Hasidic Judaism",
    "author": "Rabbi Menachem Mendel Schneerson",
    "title": "The work before us",
    "source": "Turning a Challenge Into a Source of Satisfaction · October 17, 1974",
    "url": "https://www.chabad.org/therebbe/letters/default_cdo/aid/2083510/jewish/Turning-a-Challenge-Into-a-Source-of-Satisfaction.htm",
    "text": "In a letter to an educator, the Rebbe recognizes the challenges of teaching students from different backgrounds. He encourages the educator to bring their full abilities to the work and discover its possibilities.",
    "kind": "Reading note",
    "credit": "Original reading note based on the Rebbe’s 1974 letter on Jewish education.",
    "theme": "blue",
    "historical": false
  },
  {
    "id": "sw-20261228-rebbe-joy-in-returning",
    "group": "Hasidic Judaism",
    "author": "Rabbi Menachem Mendel Schneerson",
    "title": "Return with joy",
    "source": "Turning a Challenge Into a Source of Satisfaction · October 17, 1974 · Teshuvah",
    "url": "https://www.chabad.org/therebbe/letters/default_cdo/aid/2083510/jewish/Turning-a-Challenge-Into-a-Source-of-Satisfaction.htm",
    "text": "Teshuvah (returning to God and to a better way of life) can be undertaken with joy. The Rebbe encourages trust in forgiveness, so the person returning can direct their energy toward doing good.",
    "kind": "Reading note",
    "credit": "Original reading note based on the Rebbe’s 1974 letter and its reference to Iggeret HaTeshuvah, chapter 11.",
    "theme": "clay",
    "historical": false
  }
];
if(!Array.isArray(window.STILL_CARDS))return;
const existing=new Set(window.STILL_CARDS.map(c=>c.id));
for(const card of additions)if(!existing.has(card.id)){window.STILL_CARDS.push(card);existing.add(card.id)}
})();
