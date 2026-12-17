/* Short original readings, indexed to the primary text. Do not present these as verbatim quotations. */
(()=>{
 const A='https://www.sefaria.org/', S='https://suttacentral.net/', G='https://www.gutenberg.org/ebooks/2388', Q='https://quran.com/', E='https://classics.mit.edu/Epictetus/epicench.html';
 const sources=[
 ['Mishnah','Pirkei Avot','Pirkei Avot',A,'Pirkei_Avot.',[
 ['1.2','Justice needs more than an idea. Study it, practice what you owe, and make kindness part of the work.','Shimon the Just'],
 ['1.3','Imagine doing one generous thing without keeping a receipt in your mind.','Antigonus of Sokho'],
 ['1.6','Choose someone to learn from, make a friend, and leave room for a generous reading of others.','Yehoshua ben Peraḥya'],
 ['1.12','Move toward peace. You may have to go out of your way to find it.','Hillel'],
 ['1.14','Ask three questions: Who will stand up for me? For whom will I stand up? When will I begin?','Hillel'],
 ['1.15','Promise less than you plan to give. Greet people with a welcoming face.','Shammai'],
 ['1.17','Listening leaves room for something to happen. The point of study is what it leads you to do.','Shimon ben Gamliel'],
 ['2.4','Put yourself in the other person’s place before you judge how they got there.','Hillel'],
 ['2.5','An embarrassed question can teach you more than another hour of pretending you understand.','Hillel'],
 ['2.9','A good heart makes room for the rest: an open eye, a friend, a neighbor, and a sense of consequence.','Rabban Yoḥanan ben Zakkai and students'],
 ['3.2','Even two people at a table can make space for the Presence by learning together.','Rabbi Ḥananya ben Teradyon'],
 ['3.17','A tree with roots deeper than its branches can stay standing in a hard wind. What roots your learning?','Rabbi Elazar ben Azariah'],
 ['4.3','Everyone has a moment in which they matter. Even the thing you overlook has a place.','Ben Azzai'],
 ['4.15','Give others time: before you soothe anger, before you try to comfort grief, and before you demand an answer.','Rabbi Shimon ben Elazar'],
 ['5.20','Know when you need a leopard’s boldness and when you need an eagle’s lightness.','Yehuda ben Teima']]],
 ['Early Buddhism','Dhammapada','Dhammapada',S,'',[
 ['dhp21-32|21','Careful attention is a way to live fully; sleepwalking through the day narrows what you can do.'],
 ['dhp21-32|25','Make a small island of steadiness where the flood can’t carry you away.'],
 ['dhp33-43|33','A skilled maker straightens an arrow. Give the wandering mind that same patient care.'],
 ['dhp33-43|35','The mind moves quickly and lands where it likes. Training it can bring ease.'],
 ['dhp44-59|49','A bee takes nectar without spoiling the flower. Imagine passing through a place that lightly.'],
 ['dhp44-59|50','Look at what you did and left undone. That’s a better place to start than tallying everyone else’s mistakes.'],
 ['dhp44-59|51–52','A brightly colored flower can have no scent. Listen for whether the words you admire are carried into action.'],
 ['dhp60-75|64–65','A spoon can sit in soup for years and never taste it. A tongue learns the flavor in an instant.'],
 ['dhp76-89|76','Someone who shows you a habit you overlooked may be pointing out buried treasure.'],
 ['dhp76-89|81','Praise and blame pass like wind around a solid rock. Try letting them pass.'],
 ['dhp76-89|82','With good teaching, the mind can settle like a deep, clear lake.'],
 ['dhp100-115|103','Consider the quiet victory of keeping your own temper when you could easily win the fight.'],
 ['dhp129-145|129–130','Others fear pain too. Use your own vulnerability to recognize theirs.'],
 ['dhp153-166|160','The person who can help train this mind is already here. Begin with yourself.'],
 ['dhp183-196|183','Leave harm aside, cultivate what helps, and give the mind a little room to clear.'],
 ['dhp221-234|222','Catch rising anger as a driver catches a chariot that’s beginning to veer.'],
 ['dhp235-255|239','Clean a little at a time, as a silversmith works impurities out of metal.'],
 ['dhp256-272|260–261','Gray hair doesn’t teach wisdom by itself. Truthfulness, care, and restraint make an elder.'],
 ['dhp273-289|277','Look closely at something changing. That honest seeing can loosen the hold it has on you.'],
 ['dhp290-305|290','A small pleasure can be worth giving up if it opens the way to a greater one.']]],
 ['Talmud','Babylonian Talmud','Babylonian Talmud',A,'',[
 ['Berakhot.5b','Rabbi Yoḥanan could help another person up. When he fell ill, he needed someone else to take his hand.'],
 ['Shabbat.31a','A person brings Shammai and Hillel the same impossible-sounding request. Notice what patience makes possible.'],
 ['Shabbat.127a','Visiting a sick person and accompanying someone in grief are among the acts whose worth can’t be counted.'],
 ['Bava_Metzia.59b','Even a voice from heaven cannot take the work of interpreting Torah away from the people arguing about it.'],
 ['Taanit.23a','Someone planted trees for you. A carob tree asks what you’ll plant for people you may never meet.'],
 ['Eruvin.13b','The students of Hillel taught the other school’s position before their own. Try doing that the next time you disagree.'],
 ['Berakhot.10a','Beruriah asks for an end to harmful deeds rather than the deaths of the people committing them.'],
 ['Berakhot.58a','Make room for a crowd of different faces and different minds. There’s a blessing for that.'],
 ['Sotah.14a','Clothe someone who needs clothes. Visit someone who is ill. This is one way to walk in the ways of the Divine.'],
 ['Bava_Metzia.58b','Words can wound without leaving a mark. Notice what happens to a person when they’re shamed in public.']]],
 ['Vedanta','Bhagavad Gītā','Bhagavad Gītā',G,'',[
 ['2.14','Heat and cold, pleasure and pain: they arrive and they go. Practice staying present while they pass.'],
 ['2.48','Give yourself to the work with the same steadiness whether it goes your way or not.'],
 ['2.70','Rivers pour into the ocean and it remains the ocean. How might wanting move through you without carrying you away?'],
 ['3.19','Do what needs doing. See how much of the grip on the results you can release.'],
 ['4.38','Clarity can ripen over time. Keep practicing long enough for what you know to become what you see.'],
 ['5.18','Look with an equal eye at the learned person, the cow, the elephant, and the dog.'],
 ['6.16–17','Eat enough. Rest enough. Make room for practice in the life your body actually lives.'],
 ['6.26','Every time the mind wanders, bring it back. Returning is part of the practice.'],
 ['6.29','Practice looking for the self in every being and every being in the self.'],
 ['12.13–14','The way of devotion looks like friendliness, compassion, and steadiness in the middle of a life.'],
 ['17.15','Before speaking, ask whether the words are true, kind, and useful.']]],
 ['Sufism','Qur’an','Qur’an',Q,'',[
 ['13:28','Hearts find a place to rest in remembrance of God.'],
 ['49:13','We were made into peoples and tribes so that we might come to know one another.'],
 ['50:16','The Divine is nearer than the vein at your throat.'],
 ['94:5–6','Ease can be present alongside difficulty. The passage says it twice.'],
 ['2:286','A soul is not burdened beyond what it can bear. The verse ends with a prayer for pardon, mercy, and help.'],
 ['93:3–5','In a difficult season, remember that silence need not mean abandonment.'],
 ['24:35','Imagine a niche, a lamp, and glass clear as a star. Let the image of light upon light sit with you.'],
 ['55:7–9','The world has a balance. Give things their proper weight without taking more than your share.'],
 ['59:18','Take a moment to look at what you’re sending ahead of you into tomorrow.'],
 ['28:77','Do good as you have received good. Remember your share of this life as you look toward the next.']]],
 ['Kabbalah','Tanya','Tanya · Likkutei Amarim',A,'Tanya%2C_Likutei_Amarim.',[
 ['26','A heavy heart can make it hard to move. Let a little joy become part of what helps you begin.','Shneur Zalman of Liadi'],
 ['27','When a distracting thought returns, you have another chance to decide where your attention goes.','Shneur Zalman of Liadi'],
 ['28','During prayer another thought may appear. You can return to the prayer without holding a conversation with the intrusion.','Shneur Zalman of Liadi'],
 ['31','A broken heart can open a door; numbness can close one. Notice which kind of heaviness you’re carrying.','Shneur Zalman of Liadi'],
 ['32','Take the soul seriously enough to see how much you share with someone whose outward life is unlike yours.','Shneur Zalman of Liadi'],
 ['33','Make a little room for the thought that the Divine is present here, in ordinary life. See what joy that makes possible.','Shneur Zalman of Liadi'],
 ['34','A little time set aside for learning can make a dwelling place for the Divine in an otherwise ordinary day.','Shneur Zalman of Liadi']]],
 ['Stoicism','Epictetus','Enchiridion',E,'',[
 ['1','You can tend your judgments and your choices. The weather, other people, and the outcome are a different matter.'],
 ['4','Before you go to a busy public place, remember that people will act like people. Decide what you intend to bring to it.'],
 ['5','An event happens. Then the mind tells a story about it. Learn to notice that second step.'],
 ['8','Try meeting the day that arrives, rather than spending the day arguing for the one you wanted.'],
 ['10','When something difficult turns up, ask which part of your character the moment gives you a chance to practice.'],
 ['20','If a remark gets under your skin, give yourself a little time before you follow the first impression.'],
 ['33','Make room for silence. Let the words you do speak have a reason to be there.'],
 ['46','Someone who has digested a meal looks nourished. Let your philosophy show up in how you live, not how often you repeat it.']]],
 ['Zen','Dōgen','Shōbōgenzō · Jinzū','https://www.bdk.or.jp/document/dgtl-dl/dBET_T2582_Shobogenzo2_2008.pdf','',[
 ['§§186–187','A teacher asks a student to explain a dream. The student brings a basin and a towel. Another student brings tea. Dōgen asks us to see the remarkable power in these ordinary acts.']]],
 ['Vedanta','Kaṭha Upaniṣad','Kaṭha Upaniṣad','https://www.gutenberg.org/ebooks/3283','',[
 ['1.3.3–9','Imagine the body as a chariot, the senses as horses, and the mind as reins. Who is holding the reins, and where is the chariot going?']]],
 ];
 const colors=['clay','blue','plum','moss'];
 const rows=sources.map(([group,author,work,base,prefix,entries],g)=>entries.map(([ref,text,who],i)=>{
  let tail=ref,url=base, display=ref;
  if(work==='Dhammapada'){[tail,display]=ref.split('|');url+=tail;}
  else if(work==='Qur’an')url+=ref.split('–')[0].replace(':','/');
  else if(group==='Mishnah'||group==='Talmud'||group==='Kabbalah')url+=prefix+tail;
  if(group==='Talmud')display=ref.replaceAll('_',' ').replace('.', ' ');
  const id='lib-'+g+'-'+ref.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
  return {id,group,theme:colors[(g+i)%colors.length],text,author:who||author,source:work+' · '+display,url,kind:'Reading note'};
 }));
 const interleaved=[];
 for(let i=0;i<Math.max(...rows.map(x=>x.length));i++) for(const row of rows) if(row[i])interleaved.push(row[i]);
 // Add a few discoveries close to the top while keeping the original opening cards and stable IDs.
 window.STILL_CARDS.splice(3,0,...interleaved.slice(0,6));
 window.STILL_CARDS.push(...interleaved.slice(6));
 // December 13: independently written reading notes; each has a primary-text link.
 window.STILL_CARDS.push(...[
  {
    "id": "ws-20261213-sedaka-acrobats",
    "group": "Early Buddhism",
    "theme": "blue",
    "title": "Two acrobats",
    "text": "Two acrobats share a bamboo pole. The apprentice sees that each has to keep their own balance for the pair to be safe. The Buddha adds a second kind of care: patience and kindness help protect the people balancing alongside us.",
    "author": "The Buddha",
    "source": "Saṃyutta Nikāya 47.19 · At Sedaka",
    "url": "https://suttacentral.net/sn47.19/en/sujato",
    "kind": "Reading note"
  },
  {
    "id": "ws-20261213-taanit-reed",
    "group": "Talmud",
    "theme": "moss",
    "title": "Bend like a reed",
    "text": "After insulting a stranger, Rabbi Elazar has to ask for forgiveness. He comes away praising the reed that bends. The Talmud gives the reed one more distinction: a reed can become the pen that writes a Torah scroll.",
    "author": "Babylonian Talmud",
    "source": "Taanit 20b · Rabbi Elazar and the reed",
    "url": "https://www.sefaria.org/Taanit.20b",
    "kind": "Reading note"
  },
  {
    "id": "ws-20261213-cook-ding",
    "group": "Daoism",
    "theme": "clay",
    "title": "Cook Ding finds a way through",
    "text": "Cook Ding keeps his blade sharp by feeling for the natural openings between the joints. At a tricky place he slows down and pays closer attention. Where could you ease up and look for an opening today?",
    "author": "Zhuangzi",
    "source": "Zhuangzi · Chapter 3 · Nourishing the Lord of Life",
    "url": "https://www.columbia.edu/itc/eacp/japanworks/main_pop/ps/ps_china-zhuangzi-caring-for-life.htm",
    "kind": "Reading note"
  },
  {
    "id": "ws-20261213-seneca-friendship",
    "group": "Stoicism",
    "theme": "plum",
    "title": "Once you call someone a friend",
    "text": "Seneca asks us to take our time choosing friends. Once you trust someone, let them hear what you actually think about and worry over. Friendship needs that kind of conversation to deepen.",
    "author": "Seneca",
    "source": "Moral Letters to Lucilius · Letter 3, §§1–3",
    "url": "https://en.wikisource.org/wiki/Moral_letters_to_Lucilius/Letter_3",
    "kind": "Reading note"
  },
  {
    "id": "ws-20261213-bukhari-planting",
    "group": "Islam",
    "theme": "moss",
    "title": "A tree keeps giving",
    "text": "In a teaching passed down by Anas ibn Mālik, planting a tree or sowing a seed counts as charity whenever a person, bird, or animal eats from it. Some gifts keep reaching others long after you’ve walked away.",
    "author": "Prophet Muhammad, as narrated by Anas ibn Mālik",
    "source": "Ṣaḥīḥ al-Bukhārī 2320 · Agriculture",
    "url": "https://sunnah.com/bukhari/41/1",
    "kind": "Reading note"
  },
  {
    "id": "ws-20261213-mundaka-birds",
    "group": "Vedanta",
    "theme": "blue",
    "title": "Two birds in one tree",
    "text": "In the Upanishad’s image, two birds perch in the same tree. One tastes its fruit; its companion watches. Take a moment to notice the difference between being caught up in an experience and being aware of it.",
    "author": "Muṇḍaka Upaniṣad",
    "source": "Muṇḍaka Upaniṣad 3.1.1 · The two birds",
    "url": "https://heritage.iitk.ac.in/MNU/3.1.1",
    "kind": "Reading note"
  }
]);
  // Short attributed excerpts for the noncommercial feed. License: https://creativecommons.org/licenses/by-nc/4.0/
  window.STILL_CARDS.push(...[
  {
    "id": "ws-ajahn-chah-still-water",
    "group": "Thai Forest Buddhism",
    "theme": "blue",
    "title": "Still, flowing water",
    "text": "If your mind is peaceful, it's like still, flowing water.",
    "author": "Ajahn Chah",
    "source": "In Simple Terms · Still, Flowing Water · translated by Thanissaro Bhikkhu · © 2007 Metta Forest Monastery · CC BY-NC 4.0",
    "url": "https://accesstoinsight.org/lib/thai/chah/insimpleterms",
    "kind": "Quotation"
  },
  {
    "id": "ws-ajahn-chah-what-you-can-lift",
    "group": "Thai Forest Buddhism",
    "theme": "moss",
    "title": "What you can lift",
    "text": "Focus for the time being just on the things you can lift.",
    "author": "Ajahn Chah",
    "source": "In the Shape of a Circle · translated by Thanissaro Bhikkhu · © 2011 Metta Forest Monastery · CC BY-NC 4.0",
    "url": "https://accesstoinsight.org/lib/thai/chah/shapeofacircle",
    "kind": "Quotation"
  },
  {
    "id": "ws-ajahn-chah-real-home",
    "group": "Thai Forest Buddhism",
    "theme": "clay",
    "title": "Our real home",
    "text": "Our real home is peace.",
    "author": "Ajahn Chah",
    "source": "Our Real Home · translated by Thanissaro Bhikkhu · © 2011 Metta Forest Monastery · CC BY-NC 4.0",
    "url": "https://accesstoinsight.org/lib/thai/chah/our_real_home",
    "kind": "Quotation"
  }
]);
  window.STILL_CARDS.push({
  "id": "ws-ajahn-chah-let-go-a-little",
  "group": "Thai Forest Buddhism",
  "theme": "moss",
  "title": "Let go a little",
  "text": "If you let go a little, you will have a little peace. If you let go a lot, you will have a lot of peace.",
  "author": "Ajahn Chah",
  "source": "A Still Forest Pool · “Just Let Go,” p. 73 · edited by Jack Kornfield and Paul Breiter",
  "url": "https://www.abhayagiri.org/media/books/The-Island-Web-2020%20ed..pdf#page=264",
  "kind": "Quotation"
});
})();

/* Reviewed original reading notes on the ancient Yoga Sūtras, Books I and II.
   Source references: Charles Johnston (1912), checked against the aphorisms; no edition wording copied. */
window.STILL_CARDS.push(...[
 {
  "id": "ws-r-yogasutra-1-02",
  "group": "Classical Yoga",
  "theme": "plum",
  "text": "Yoga begins where the movements of the mind grow quiet. The opening definition concerns attention itself, before the text says anything about posture.",
  "author": "Patañjali",
  "source": "Yoga Sūtras 1.2",
  "credit": "Original Wisdom Stream reading note on the ancient Sanskrit sūtra · Charles Johnston’s 1912 edition for reference",
  "kind": "Reading note",
  "url": "https://en.wikisource.org/wiki/Yoga_Sutras/Book_I"
 },
 {
  "id": "ws-r-yogasutra-1-03",
  "group": "Classical Yoga",
  "theme": "plum",
  "text": "When thought no longer crowds the field, the one who sees can rest in its own character. Patañjali makes room here for a distinction between awareness and its contents.",
  "author": "Patañjali",
  "source": "Yoga Sūtras 1.3",
  "credit": "Original Wisdom Stream reading note on the ancient Sanskrit sūtra · Charles Johnston’s 1912 edition for reference",
  "kind": "Reading note",
  "url": "https://en.wikisource.org/wiki/Yoga_Sutras/Book_I"
 },
 {
  "id": "ws-r-yogasutra-1-04",
  "group": "Classical Yoga",
  "theme": "plum",
  "text": "When the mind is busy, the seer takes on the shape of what it notices. A passing thought can then feel like a description of who is thinking it.",
  "author": "Patañjali",
  "source": "Yoga Sūtras 1.4",
  "credit": "Original Wisdom Stream reading note on the ancient Sanskrit sūtra · Charles Johnston’s 1912 edition for reference",
  "kind": "Reading note",
  "url": "https://en.wikisource.org/wiki/Yoga_Sutras/Book_I"
 },
 {
  "id": "ws-r-yogasutra-1-05",
  "group": "Classical Yoga",
  "theme": "plum",
  "text": "The text distinguishes five kinds of mental movement, any of which can cause affliction or occur without it. What matters is how a movement functions, alongside what kind it is.",
  "author": "Patañjali",
  "source": "Yoga Sūtras 1.5",
  "credit": "Original Wisdom Stream reading note on the ancient Sanskrit sūtra · Charles Johnston’s 1912 edition for reference",
  "kind": "Reading note",
  "url": "https://en.wikisource.org/wiki/Yoga_Sutras/Book_I"
 },
 {
  "id": "ws-r-yogasutra-1-06",
  "group": "Classical Yoga",
  "theme": "plum",
  "text": "The inventory of mental activity includes mistaken ideas and imagined things, but also knowledge, memory, and sleep. Quieting the mind calls for noticing ordinary processes as well as the ones that trouble us.",
  "author": "Patañjali",
  "source": "Yoga Sūtras 1.6",
  "credit": "Original Wisdom Stream reading note on the ancient Sanskrit sūtra · Charles Johnston’s 1912 edition for reference",
  "kind": "Reading note",
  "url": "https://en.wikisource.org/wiki/Yoga_Sutras/Book_I"
 },
 {
  "id": "ws-r-yogasutra-1-07",
  "group": "Classical Yoga",
  "theme": "plum",
  "text": "Patañjali names three ways of arriving at reliable knowledge: experience, inference, and trustworthy testimony. A useful question is which of these supports what you think you know.",
  "author": "Patañjali",
  "source": "Yoga Sūtras 1.7",
  "credit": "Original Wisdom Stream reading note on the ancient Sanskrit sūtra · Charles Johnston’s 1912 edition for reference",
  "kind": "Reading note",
  "url": "https://en.wikisource.org/wiki/Yoga_Sutras/Book_I"
 },
 {
  "id": "ws-r-yogasutra-1-08",
  "group": "Classical Yoga",
  "theme": "plum",
  "text": "An error can feel like knowledge while leaving out what is actually there. Patañjali places the mistake in the fit between the thing and the mind’s picture of it.",
  "author": "Patañjali",
  "source": "Yoga Sūtras 1.8",
  "credit": "Original Wisdom Stream reading note on the ancient Sanskrit sūtra · Charles Johnston’s 1912 edition for reference",
  "kind": "Reading note",
  "url": "https://en.wikisource.org/wiki/Yoga_Sutras/Book_I"
 },
 {
  "id": "ws-r-yogasutra-1-09",
  "group": "Classical Yoga",
  "theme": "plum",
  "text": "Words can set a train of thought in motion even when they refer to nothing present. Patañjali treats that ability as its own kind of mental activity.",
  "author": "Patañjali",
  "source": "Yoga Sūtras 1.9",
  "credit": "Original Wisdom Stream reading note on the ancient Sanskrit sūtra · Charles Johnston’s 1912 edition for reference",
  "kind": "Reading note",
  "url": "https://en.wikisource.org/wiki/Yoga_Sutras/Book_I"
 },
 {
  "id": "ws-r-yogasutra-1-10",
  "group": "Classical Yoga",
  "theme": "plum",
  "text": "Sleep belongs on the list of mental states because it has an unusual support: the absence of the objects that ordinarily occupy the mind.",
  "author": "Patañjali",
  "source": "Yoga Sūtras 1.10",
  "credit": "Original Wisdom Stream reading note on the ancient Sanskrit sūtra · Charles Johnston’s 1912 edition for reference",
  "kind": "Reading note",
  "url": "https://en.wikisource.org/wiki/Yoga_Sutras/Book_I"
 },
 {
  "id": "ws-r-yogasutra-1-11",
  "group": "Classical Yoga",
  "theme": "plum",
  "text": "Memory carries something of an earlier experience into the present. The experience has ended, and yet the mind can retain its object.",
  "author": "Patañjali",
  "source": "Yoga Sūtras 1.11",
  "credit": "Original Wisdom Stream reading note on the ancient Sanskrit sūtra · Charles Johnston’s 1912 edition for reference",
  "kind": "Reading note",
  "url": "https://en.wikisource.org/wiki/Yoga_Sutras/Book_I"
 },
 {
  "id": "ws-r-yogasutra-1-12",
  "group": "Classical Yoga",
  "theme": "plum",
  "text": "Two disciplines work together: return steadily to practice and loosen the appetite that keeps pulling attention away. Each addresses a different part of the mind’s restlessness.",
  "author": "Patañjali",
  "source": "Yoga Sūtras 1.12",
  "credit": "Original Wisdom Stream reading note on the ancient Sanskrit sūtra · Charles Johnston’s 1912 edition for reference",
  "kind": "Reading note",
  "url": "https://en.wikisource.org/wiki/Yoga_Sutras/Book_I"
 },
 {
  "id": "ws-r-yogasutra-1-13",
  "group": "Classical Yoga",
  "theme": "plum",
  "text": "Practice is the effort to stay where the mind has become steady. It includes the ordinary work of returning whenever that steadiness slips.",
  "author": "Patañjali",
  "source": "Yoga Sūtras 1.13",
  "credit": "Original Wisdom Stream reading note on the ancient Sanskrit sūtra · Charles Johnston’s 1912 edition for reference",
  "kind": "Reading note",
  "url": "https://en.wikisource.org/wiki/Yoga_Sutras/Book_I"
 },
 {
  "id": "ws-r-yogasutra-1-14",
  "group": "Classical Yoga",
  "theme": "plum",
  "text": "A steady ground develops through practice sustained over time, without long gaps, and with care. The text gives persistence more weight than occasional intensity.",
  "author": "Patañjali",
  "source": "Yoga Sūtras 1.14",
  "credit": "Original Wisdom Stream reading note on the ancient Sanskrit sūtra · Charles Johnston’s 1912 edition for reference",
  "kind": "Reading note",
  "url": "https://en.wikisource.org/wiki/Yoga_Sutras/Book_I"
 },
 {
  "id": "ws-r-yogasutra-1-15",
  "group": "Classical Yoga",
  "theme": "plum",
  "text": "Dispassion means the desires prompted by things seen or promised no longer have the last word. Patañjali describes a capacity to meet an attraction without being carried along.",
  "author": "Patañjali",
  "source": "Yoga Sūtras 1.15",
  "credit": "Original Wisdom Stream reading note on the ancient Sanskrit sūtra · Charles Johnston’s 1912 edition for reference",
  "kind": "Reading note",
  "url": "https://en.wikisource.org/wiki/Yoga_Sutras/Book_I"
 },
 {
  "id": "ws-r-yogasutra-1-16",
  "group": "Classical Yoga",
  "theme": "plum",
  "text": "The deeper form of dispassion extends even to the qualities that make experience possible. It follows a clearer recognition of awareness itself.",
  "author": "Patañjali",
  "source": "Yoga Sūtras 1.16",
  "credit": "Original Wisdom Stream reading note on the ancient Sanskrit sūtra · Charles Johnston’s 1912 edition for reference",
  "kind": "Reading note",
  "url": "https://en.wikisource.org/wiki/Yoga_Sutras/Book_I"
 },
 {
  "id": "ws-r-yogasutra-1-17",
  "group": "Classical Yoga",
  "theme": "plum",
  "text": "Concentration with an object can begin with examination and grow subtler through reflection, joy, and a bare sense of being. A practice that starts with thinking can change in character while it continues.",
  "author": "Patañjali",
  "source": "Yoga Sūtras 1.17",
  "credit": "Original Wisdom Stream reading note on the ancient Sanskrit sūtra · Charles Johnston’s 1912 edition for reference",
  "kind": "Reading note",
  "url": "https://en.wikisource.org/wiki/Yoga_Sutras/Book_I"
 },
 {
  "id": "ws-r-yogasutra-1-18",
  "group": "Classical Yoga",
  "theme": "plum",
  "text": "At a subtler stage, the active movements quiet even though their traces remain. The text distinguishes present stillness from the complete disappearance of conditioning.",
  "author": "Patañjali",
  "source": "Yoga Sūtras 1.18",
  "credit": "Original Wisdom Stream reading note on the ancient Sanskrit sūtra · Charles Johnston’s 1912 edition for reference",
  "kind": "Reading note",
  "url": "https://en.wikisource.org/wiki/Yoga_Sutras/Book_I"
 },
 {
  "id": "ws-r-yogasutra-1-20",
  "group": "Classical Yoga",
  "theme": "plum",
  "text": "Patañjali describes a path to concentration that draws on confidence, energy, mindfulness, collected attention, and insight. It calls on several capacities, not one effort repeated harder.",
  "author": "Patañjali",
  "source": "Yoga Sūtras 1.20",
  "credit": "Original Wisdom Stream reading note on the ancient Sanskrit sūtra · Charles Johnston’s 1912 edition for reference",
  "kind": "Reading note",
  "url": "https://en.wikisource.org/wiki/Yoga_Sutras/Book_I"
 },
 {
  "id": "ws-r-yogasutra-1-23",
  "group": "Classical Yoga",
  "theme": "plum",
  "text": "The book also offers devotion to Īśvara as a way toward concentration. Deliberate attention can take the form of dedication rather than being directed solely through effort.",
  "author": "Patañjali",
  "source": "Yoga Sūtras 1.23",
  "credit": "Original Wisdom Stream reading note on the ancient Sanskrit sūtra · Charles Johnston’s 1912 edition for reference",
  "kind": "Reading note",
  "url": "https://en.wikisource.org/wiki/Yoga_Sutras/Book_I"
 },
 {
  "id": "ws-r-yogasutra-1-24",
  "group": "Classical Yoga",
  "theme": "plum",
  "text": "Patañjali distinguishes Īśvara from other centers of consciousness by freedom from affliction, action’s bondage, and its accumulated consequences.",
  "author": "Patañjali",
  "source": "Yoga Sūtras 1.24",
  "credit": "Original Wisdom Stream reading note on the ancient Sanskrit sūtra · Charles Johnston’s 1912 edition for reference",
  "kind": "Reading note",
  "url": "https://en.wikisource.org/wiki/Yoga_Sutras/Book_I"
 },
 {
  "id": "ws-r-yogasutra-1-26",
  "group": "Classical Yoga",
  "theme": "plum",
  "text": "Īśvara is described as a teacher even of earlier teachers because time does not confine this source of teaching.",
  "author": "Patañjali",
  "source": "Yoga Sūtras 1.26",
  "credit": "Original Wisdom Stream reading note on the ancient Sanskrit sūtra · Charles Johnston’s 1912 edition for reference",
  "kind": "Reading note",
  "url": "https://en.wikisource.org/wiki/Yoga_Sutras/Book_I"
 },
 {
  "id": "ws-r-yogasutra-1-28",
  "group": "Classical Yoga",
  "theme": "plum",
  "text": "The practice with Om has two parts: repeat the syllable and attend to what it signifies. Sound and contemplation are meant to support one another.",
  "author": "Patañjali",
  "source": "Yoga Sūtras 1.28",
  "credit": "Original Wisdom Stream reading note on the ancient Sanskrit sūtra · Charles Johnston’s 1912 edition for reference",
  "kind": "Reading note",
  "url": "https://en.wikisource.org/wiki/Yoga_Sutras/Book_I"
 },
 {
  "id": "ws-r-yogasutra-1-30",
  "group": "Classical Yoga",
  "theme": "plum",
  "text": "The obstacles include doubt, inertia, distraction, and losing a steadiness one has already reached. Plateaus and reversals have a place in Patañjali’s account of practice.",
  "author": "Patañjali",
  "source": "Yoga Sūtras 1.30",
  "credit": "Original Wisdom Stream reading note on the ancient Sanskrit sūtra · Charles Johnston’s 1912 edition for reference",
  "kind": "Reading note",
  "url": "https://en.wikisource.org/wiki/Yoga_Sutras/Book_I"
 },
 {
  "id": "ws-r-yogasutra-1-31",
  "group": "Classical Yoga",
  "theme": "plum",
  "text": "The text notices how distraction can be accompanied by grief, agitation in the body, and disruptions in breathing. Mind and body register the difficulty together.",
  "author": "Patañjali",
  "source": "Yoga Sūtras 1.31",
  "credit": "Original Wisdom Stream reading note on the ancient Sanskrit sūtra · Charles Johnston’s 1912 edition for reference",
  "kind": "Reading note",
  "url": "https://en.wikisource.org/wiki/Yoga_Sutras/Book_I"
 },
 {
  "id": "ws-r-yogasutra-1-32",
  "group": "Classical Yoga",
  "theme": "plum",
  "text": "When attention keeps breaking into competing directions, Patañjali proposes returning to a single point. Steadiness comes from a practiced return rather than a search for more objects.",
  "author": "Patañjali",
  "source": "Yoga Sūtras 1.32",
  "credit": "Original Wisdom Stream reading note on the ancient Sanskrit sūtra · Charles Johnston’s 1912 edition for reference",
  "kind": "Reading note",
  "url": "https://en.wikisource.org/wiki/Yoga_Sutras/Book_I"
 },
 {
  "id": "ws-r-yogasutra-1-33",
  "group": "Classical Yoga",
  "theme": "plum",
  "text": "Meet happiness with friendliness, suffering with compassion, good action with gladness, and harmful action with equanimity. The text gives each situation a different response and connects all four to a clearer mind.",
  "author": "Patañjali",
  "source": "Yoga Sūtras 1.33",
  "credit": "Original Wisdom Stream reading note on the ancient Sanskrit sūtra · Charles Johnston’s 1912 edition for reference",
  "kind": "Reading note",
  "url": "https://en.wikisource.org/wiki/Yoga_Sutras/Book_I"
 },
 {
  "id": "ws-r-yogasutra-1-34",
  "group": "Classical Yoga",
  "theme": "plum",
  "text": "Patañjali places attention to the release and pause of breath beside other ways of settling. The point here is the steadiness of attention, not counting a certain number of breaths.",
  "author": "Patañjali",
  "source": "Yoga Sūtras 1.34",
  "credit": "Original Wisdom Stream reading note on the ancient Sanskrit sūtra · Charles Johnston’s 1912 edition for reference",
  "kind": "Reading note",
  "url": "https://en.wikisource.org/wiki/Yoga_Sutras/Book_I"
 },
 {
  "id": "ws-r-yogasutra-1-36",
  "group": "Classical Yoga",
  "theme": "plum",
  "text": "Quiet may also come through attention to a brightness experienced without grief. The text treats that possibility as one route among several.",
  "author": "Patañjali",
  "source": "Yoga Sūtras 1.36",
  "credit": "Original Wisdom Stream reading note on the ancient Sanskrit sūtra · Charles Johnston’s 1912 edition for reference",
  "kind": "Reading note",
  "url": "https://en.wikisource.org/wiki/Yoga_Sutras/Book_I"
 },
 {
  "id": "ws-r-yogasutra-1-37",
  "group": "Classical Yoga",
  "theme": "plum",
  "text": "A person who has loosened attachment can serve as an object of contemplation. Patañjali gives the mind a living example of a quality it seeks to cultivate.",
  "author": "Patañjali",
  "source": "Yoga Sūtras 1.37",
  "credit": "Original Wisdom Stream reading note on the ancient Sanskrit sūtra · Charles Johnston’s 1912 edition for reference",
  "kind": "Reading note",
  "url": "https://en.wikisource.org/wiki/Yoga_Sutras/Book_I"
 },
 {
  "id": "ws-r-yogasutra-1-38",
  "group": "Classical Yoga",
  "theme": "plum",
  "text": "The mind can dwell on what it knows from dreaming and deep sleep. Patañjali makes experiences at the edge of ordinary waking life available for reflection.",
  "author": "Patañjali",
  "source": "Yoga Sūtras 1.38",
  "credit": "Original Wisdom Stream reading note on the ancient Sanskrit sūtra · Charles Johnston’s 1912 edition for reference",
  "kind": "Reading note",
  "url": "https://en.wikisource.org/wiki/Yoga_Sutras/Book_I"
 },
 {
  "id": "ws-r-yogasutra-1-39",
  "group": "Classical Yoga",
  "theme": "plum",
  "text": "Among the objects available to meditation is one the practitioner chooses. The previous suggestions offer several routes; this verse leaves room for a fitting object of your own.",
  "author": "Patañjali",
  "source": "Yoga Sūtras 1.39",
  "credit": "Original Wisdom Stream reading note on the ancient Sanskrit sūtra · Charles Johnston’s 1912 edition for reference",
  "kind": "Reading note",
  "url": "https://en.wikisource.org/wiki/Yoga_Sutras/Book_I"
 },
 {
  "id": "ws-r-yogasutra-1-40",
  "group": "Classical Yoga",
  "theme": "plum",
  "text": "The trained mind is described as capable of holding attention on the smallest or the greatest of objects. The range of possible objects expands as steadiness develops.",
  "author": "Patañjali",
  "source": "Yoga Sūtras 1.40",
  "credit": "Original Wisdom Stream reading note on the ancient Sanskrit sūtra · Charles Johnston’s 1912 edition for reference",
  "kind": "Reading note",
  "url": "https://en.wikisource.org/wiki/Yoga_Sutras/Book_I"
 },
 {
  "id": "ws-r-yogasutra-1-41",
  "group": "Classical Yoga",
  "theme": "plum",
  "text": "A quiet mind is compared to a clear crystal taking the color of what lies beside it. The comparison suggests that attention can receive its object with less interference from its own activity.",
  "author": "Patañjali",
  "source": "Yoga Sūtras 1.41",
  "credit": "Original Wisdom Stream reading note on the ancient Sanskrit sūtra · Charles Johnston’s 1912 edition for reference",
  "kind": "Reading note",
  "url": "https://en.wikisource.org/wiki/Yoga_Sutras/Book_I"
 },
 {
  "id": "ws-r-yogasutra-1-42",
  "group": "Classical Yoga",
  "theme": "plum",
  "text": "Early in concentration, an object can arrive together with its name and our ideas about it. Patañjali draws attention to the difference between those layers and the object itself.",
  "author": "Patañjali",
  "source": "Yoga Sūtras 1.42",
  "credit": "Original Wisdom Stream reading note on the ancient Sanskrit sūtra · Charles Johnston’s 1912 edition for reference",
  "kind": "Reading note",
  "url": "https://en.wikisource.org/wiki/Yoga_Sutras/Book_I"
 },
 {
  "id": "ws-r-yogasutra-1-43",
  "group": "Classical Yoga",
  "theme": "plum",
  "text": "When the memories and labels associated with an object recede, the object can occupy attention on its own. The text draws a distinction between recognition and this simpler encounter.",
  "author": "Patañjali",
  "source": "Yoga Sūtras 1.43",
  "credit": "Original Wisdom Stream reading note on the ancient Sanskrit sūtra · Charles Johnston’s 1912 edition for reference",
  "kind": "Reading note",
  "url": "https://en.wikisource.org/wiki/Yoga_Sutras/Book_I"
 },
 {
  "id": "ws-r-yogasutra-1-46",
  "group": "Classical Yoga",
  "theme": "plum",
  "text": "Even the refined concentrations just described retain a seed, an object or condition on which they depend. Patañjali reserves a further kind of stillness beyond them.",
  "author": "Patañjali",
  "source": "Yoga Sūtras 1.46",
  "credit": "Original Wisdom Stream reading note on the ancient Sanskrit sūtra · Charles Johnston’s 1912 edition for reference",
  "kind": "Reading note",
  "url": "https://en.wikisource.org/wiki/Yoga_Sutras/Book_I"
 },
 {
  "id": "ws-r-yogasutra-1-47",
  "group": "Classical Yoga",
  "theme": "plum",
  "text": "When the subtler examination quiets, the text describes a clarity that is felt inwardly. A quieter form of attention can itself have a recognizable quality.",
  "author": "Patañjali",
  "source": "Yoga Sūtras 1.47",
  "credit": "Original Wisdom Stream reading note on the ancient Sanskrit sūtra · Charles Johnston’s 1912 edition for reference",
  "kind": "Reading note",
  "url": "https://en.wikisource.org/wiki/Yoga_Sutras/Book_I"
 },
 {
  "id": "ws-r-yogasutra-1-49",
  "group": "Classical Yoga",
  "theme": "plum",
  "text": "A conclusion inferred from evidence and something learned from books both have value. Patañjali sets direct insight apart because it concerns what is present in a particular encounter.",
  "author": "Patañjali",
  "source": "Yoga Sūtras 1.49",
  "credit": "Original Wisdom Stream reading note on the ancient Sanskrit sūtra · Charles Johnston’s 1912 edition for reference",
  "kind": "Reading note",
  "url": "https://en.wikisource.org/wiki/Yoga_Sutras/Book_I"
 },
 {
  "id": "ws-r-yogasutra-1-50",
  "group": "Classical Yoga",
  "theme": "plum",
  "text": "The impression left by direct insight can interrupt older impressions that have been shaping perception. An experience can matter after it ends by changing how the next experience is met.",
  "author": "Patañjali",
  "source": "Yoga Sūtras 1.50",
  "credit": "Original Wisdom Stream reading note on the ancient Sanskrit sūtra · Charles Johnston’s 1912 edition for reference",
  "kind": "Reading note",
  "url": "https://en.wikisource.org/wiki/Yoga_Sutras/Book_I"
 },
 {
  "id": "ws-r-yogasutra-1-51",
  "group": "Classical Yoga",
  "theme": "plum",
  "text": "The book’s final step lets even the impression from clear insight fall quiet. Patañjali calls the resulting concentration seedless because it no longer rests on that support.",
  "author": "Patañjali",
  "source": "Yoga Sūtras 1.51",
  "credit": "Original Wisdom Stream reading note on the ancient Sanskrit sūtra · Charles Johnston’s 1912 edition for reference",
  "kind": "Reading note",
  "url": "https://en.wikisource.org/wiki/Yoga_Sutras/Book_I"
 },
 {
  "id": "ws-r-yogasutra-2-01",
  "group": "Classical Yoga",
  "theme": "moss",
  "text": "Yoga in action joins disciplined effort, study, and dedication to Īśvara. The book opens by putting the path into the texture of what one does.",
  "author": "Patañjali",
  "source": "Yoga Sūtras 2.1",
  "credit": "Original Wisdom Stream reading note on the ancient Sanskrit sūtra · Charles Johnston’s 1912 edition for reference",
  "kind": "Reading note",
  "url": "https://en.wikisource.org/wiki/Yoga_Sutras/Book_II"
 },
 {
  "id": "ws-r-yogasutra-2-02",
  "group": "Classical Yoga",
  "theme": "moss",
  "text": "These practices have two intended effects: they prepare for concentration and wear down the sources of affliction. The quieter state and the work on habits belong to the same undertaking.",
  "author": "Patañjali",
  "source": "Yoga Sūtras 2.2",
  "credit": "Original Wisdom Stream reading note on the ancient Sanskrit sūtra · Charles Johnston’s 1912 edition for reference",
  "kind": "Reading note",
  "url": "https://en.wikisource.org/wiki/Yoga_Sutras/Book_II"
 },
 {
  "id": "ws-r-yogasutra-2-04",
  "group": "Classical Yoga",
  "theme": "moss",
  "text": "Afflictions can lie dormant, weaken, be interrupted, or grow strong. Their absence at a particular moment says less than knowing what conditions bring them back.",
  "author": "Patañjali",
  "source": "Yoga Sūtras 2.4",
  "credit": "Original Wisdom Stream reading note on the ancient Sanskrit sūtra · Charles Johnston’s 1912 edition for reference",
  "kind": "Reading note",
  "url": "https://en.wikisource.org/wiki/Yoga_Sutras/Book_II"
 },
 {
  "id": "ws-r-yogasutra-2-05",
  "group": "Classical Yoga",
  "theme": "moss",
  "text": "Patañjali describes ignorance as a family of mistaken identifications: treating what changes as permanent, what harms as pleasing, or what is observed as the self.",
  "author": "Patañjali",
  "source": "Yoga Sūtras 2.5",
  "credit": "Original Wisdom Stream reading note on the ancient Sanskrit sūtra · Charles Johnston’s 1912 edition for reference",
  "kind": "Reading note",
  "url": "https://en.wikisource.org/wiki/Yoga_Sutras/Book_II"
 },
 {
  "id": "ws-r-yogasutra-2-06",
  "group": "Classical Yoga",
  "theme": "moss",
  "text": "Ego arises when the witness and its instrument are mistaken for a single thing. The text asks the practitioner to distinguish seeing from the apparatus through which it happens.",
  "author": "Patañjali",
  "source": "Yoga Sūtras 2.6",
  "credit": "Original Wisdom Stream reading note on the ancient Sanskrit sūtra · Charles Johnston’s 1912 edition for reference",
  "kind": "Reading note",
  "url": "https://en.wikisource.org/wiki/Yoga_Sutras/Book_II"
 },
 {
  "id": "ws-r-yogasutra-2-07",
  "group": "Classical Yoga",
  "theme": "moss",
  "text": "Pleasure can leave behind an impulse to repeat it. In Patañjali’s account, attachment grows out of that aftereffect.",
  "author": "Patañjali",
  "source": "Yoga Sūtras 2.7",
  "credit": "Original Wisdom Stream reading note on the ancient Sanskrit sūtra · Charles Johnston’s 1912 edition for reference",
  "kind": "Reading note",
  "url": "https://en.wikisource.org/wiki/Yoga_Sutras/Book_II"
 },
 {
  "id": "ws-r-yogasutra-2-08",
  "group": "Classical Yoga",
  "theme": "moss",
  "text": "Pain can leave behind the opposite impulse: recoil from what recalls it. Aversion is thus a lasting relationship to an experience that has already happened.",
  "author": "Patañjali",
  "source": "Yoga Sūtras 2.8",
  "credit": "Original Wisdom Stream reading note on the ancient Sanskrit sūtra · Charles Johnston’s 1912 edition for reference",
  "kind": "Reading note",
  "url": "https://en.wikisource.org/wiki/Yoga_Sutras/Book_II"
 },
 {
  "id": "ws-r-yogasutra-2-09",
  "group": "Classical Yoga",
  "theme": "moss",
  "text": "The impulse to cling to life can persist in a wise person. Patañjali treats it as a deep tendency, rather than something understanding automatically removes.",
  "author": "Patañjali",
  "source": "Yoga Sūtras 2.9",
  "credit": "Original Wisdom Stream reading note on the ancient Sanskrit sūtra · Charles Johnston’s 1912 edition for reference",
  "kind": "Reading note",
  "url": "https://en.wikisource.org/wiki/Yoga_Sutras/Book_II"
 },
 {
  "id": "ws-r-yogasutra-2-11",
  "group": "Classical Yoga",
  "theme": "moss",
  "text": "When afflictive patterns are active, meditation can address the movements through which they express themselves. The focus is on what is happening in the mind now.",
  "author": "Patañjali",
  "source": "Yoga Sūtras 2.11",
  "credit": "Original Wisdom Stream reading note on the ancient Sanskrit sūtra · Charles Johnston’s 1912 edition for reference",
  "kind": "Reading note",
  "url": "https://en.wikisource.org/wiki/Yoga_Sutras/Book_II"
 },
 {
  "id": "ws-r-yogasutra-2-15",
  "group": "Classical Yoga",
  "theme": "moss",
  "text": "Discernment notices instability in experiences that feel pleasant: they change, leave impressions, and pull against competing impulses. The warning concerns their limits as a place to seek lasting ease.",
  "author": "Patañjali",
  "source": "Yoga Sūtras 2.15",
  "credit": "Original Wisdom Stream reading note on the ancient Sanskrit sūtra · Charles Johnston’s 1912 edition for reference",
  "kind": "Reading note",
  "url": "https://en.wikisource.org/wiki/Yoga_Sutras/Book_II"
 },
 {
  "id": "ws-r-yogasutra-2-16",
  "group": "Classical Yoga",
  "theme": "moss",
  "text": "The pain that has not happened yet is the pain practice can address. Patañjali turns attention from rearguing the past toward conditions that can still be changed.",
  "author": "Patañjali",
  "source": "Yoga Sūtras 2.16",
  "credit": "Original Wisdom Stream reading note on the ancient Sanskrit sūtra · Charles Johnston’s 1912 edition for reference",
  "kind": "Reading note",
  "url": "https://en.wikisource.org/wiki/Yoga_Sutras/Book_II"
 },
 {
  "id": "ws-r-yogasutra-2-17",
  "group": "Classical Yoga",
  "theme": "moss",
  "text": "Suffering follows when the seer becomes entangled with the things it sees. Recognizing the difference helps explain what can be prevented.",
  "author": "Patañjali",
  "source": "Yoga Sūtras 2.17",
  "credit": "Original Wisdom Stream reading note on the ancient Sanskrit sūtra · Charles Johnston’s 1912 edition for reference",
  "kind": "Reading note",
  "url": "https://en.wikisource.org/wiki/Yoga_Sutras/Book_II"
 },
 {
  "id": "ws-r-yogasutra-2-18",
  "group": "Classical Yoga",
  "theme": "moss",
  "text": "The seen world is described through illumination, movement, and inertia. It supplies the setting both for experience and for release from confusion about experience.",
  "author": "Patañjali",
  "source": "Yoga Sūtras 2.18",
  "credit": "Original Wisdom Stream reading note on the ancient Sanskrit sūtra · Charles Johnston’s 1912 edition for reference",
  "kind": "Reading note",
  "url": "https://en.wikisource.org/wiki/Yoga_Sutras/Book_II"
 },
 {
  "id": "ws-r-yogasutra-2-20",
  "group": "Classical Yoga",
  "theme": "moss",
  "text": "The seer is described as awareness itself, even though it looks through the contents of the mind. Patañjali leaves room for pure seeing and conditioned perception to coexist in this account.",
  "author": "Patañjali",
  "source": "Yoga Sūtras 2.20",
  "credit": "Original Wisdom Stream reading note on the ancient Sanskrit sūtra · Charles Johnston’s 1912 edition for reference",
  "kind": "Reading note",
  "url": "https://en.wikisource.org/wiki/Yoga_Sutras/Book_II"
 },
 {
  "id": "ws-r-yogasutra-2-22",
  "group": "Classical Yoga",
  "theme": "moss",
  "text": "The world remains for others even when a liberated person no longer needs it for that purpose. Liberation changes one relationship to experience; it does not erase the world.",
  "author": "Patañjali",
  "source": "Yoga Sūtras 2.22",
  "credit": "Original Wisdom Stream reading note on the ancient Sanskrit sūtra · Charles Johnston’s 1912 edition for reference",
  "kind": "Reading note",
  "url": "https://en.wikisource.org/wiki/Yoga_Sutras/Book_II"
 },
 {
  "id": "ws-r-yogasutra-2-23",
  "group": "Classical Yoga",
  "theme": "moss",
  "text": "The meeting of seer and seen makes it possible to learn something about each. Experience becomes an opportunity to distinguish the activity of perception from what it encounters.",
  "author": "Patañjali",
  "source": "Yoga Sūtras 2.23",
  "credit": "Original Wisdom Stream reading note on the ancient Sanskrit sūtra · Charles Johnston’s 1912 edition for reference",
  "kind": "Reading note",
  "url": "https://en.wikisource.org/wiki/Yoga_Sutras/Book_II"
 },
 {
  "id": "ws-r-yogasutra-2-26",
  "group": "Classical Yoga",
  "theme": "moss",
  "text": "The means of liberation is discernment that does not waver. The distinction between seer and seen must be sustained across changes in attention and experience.",
  "author": "Patañjali",
  "source": "Yoga Sūtras 2.26",
  "credit": "Original Wisdom Stream reading note on the ancient Sanskrit sūtra · Charles Johnston’s 1912 edition for reference",
  "kind": "Reading note",
  "url": "https://en.wikisource.org/wiki/Yoga_Sutras/Book_II"
 },
 {
  "id": "ws-r-yogasutra-2-28",
  "group": "Classical Yoga",
  "theme": "moss",
  "text": "The practices are presented as a gradual clearing of obstacles to understanding. Discernment grows as the habits that obscure it wear thin.",
  "author": "Patañjali",
  "source": "Yoga Sūtras 2.28",
  "credit": "Original Wisdom Stream reading note on the ancient Sanskrit sūtra · Charles Johnston’s 1912 edition for reference",
  "kind": "Reading note",
  "url": "https://en.wikisource.org/wiki/Yoga_Sutras/Book_II"
 },
 {
  "id": "ws-r-yogasutra-2-29",
  "group": "Classical Yoga",
  "theme": "moss",
  "text": "The eight limbs include moral restraints and observances together with posture, breathing, withdrawal, attention, meditation, and absorption. Ethics and concentration sit within one path.",
  "author": "Patañjali",
  "source": "Yoga Sūtras 2.29",
  "credit": "Original Wisdom Stream reading note on the ancient Sanskrit sūtra · Charles Johnston’s 1912 edition for reference",
  "kind": "Reading note",
  "url": "https://en.wikisource.org/wiki/Yoga_Sutras/Book_II"
 },
 {
  "id": "ws-r-yogasutra-2-30",
  "group": "Classical Yoga",
  "theme": "moss",
  "text": "The first limb gives attention to how one acts toward others: avoid harm, speak truthfully, refrain from stealing, practice restraint, and loosen possessiveness.",
  "author": "Patañjali",
  "source": "Yoga Sūtras 2.30",
  "credit": "Original Wisdom Stream reading note on the ancient Sanskrit sūtra · Charles Johnston’s 1912 edition for reference",
  "kind": "Reading note",
  "url": "https://en.wikisource.org/wiki/Yoga_Sutras/Book_II"
 },
 {
  "id": "ws-r-yogasutra-2-31",
  "group": "Classical Yoga",
  "theme": "moss",
  "text": "Patañjali describes the ethical restraints as a great vow not limited by place, social position, time, or circumstances. Changing the setting does not make the commitment disappear.",
  "author": "Patañjali",
  "source": "Yoga Sūtras 2.31",
  "credit": "Original Wisdom Stream reading note on the ancient Sanskrit sūtra · Charles Johnston’s 1912 edition for reference",
  "kind": "Reading note",
  "url": "https://en.wikisource.org/wiki/Yoga_Sutras/Book_II"
 },
 {
  "id": "ws-r-yogasutra-2-32",
  "group": "Classical Yoga",
  "theme": "moss",
  "text": "The observances direct practice toward one's own conduct: cleanliness, contentment, discipline, study, and dedication. They complement the restraints that govern how we treat others.",
  "author": "Patañjali",
  "source": "Yoga Sūtras 2.32",
  "credit": "Original Wisdom Stream reading note on the ancient Sanskrit sūtra · Charles Johnston’s 1912 edition for reference",
  "kind": "Reading note",
  "url": "https://en.wikisource.org/wiki/Yoga_Sutras/Book_II"
 },
 {
  "id": "ws-r-yogasutra-2-33",
  "group": "Classical Yoga",
  "theme": "moss",
  "text": "When a harmful thought intrudes, cultivate the disposition that points in the opposite direction. Patañjali gives attention a positive task instead of asking only that it suppress something.",
  "author": "Patañjali",
  "source": "Yoga Sūtras 2.33",
  "credit": "Original Wisdom Stream reading note on the ancient Sanskrit sūtra · Charles Johnston’s 1912 edition for reference",
  "kind": "Reading note",
  "url": "https://en.wikisource.org/wiki/Yoga_Sutras/Book_II"
 },
 {
  "id": "ws-r-yogasutra-2-34",
  "group": "Classical Yoga",
  "theme": "moss",
  "text": "Responsibility extends to harm we cause, encourage, or approve, whether its force is small or great. Patañjali traces such conduct to greed, anger, and confusion.",
  "author": "Patañjali",
  "source": "Yoga Sūtras 2.34",
  "credit": "Original Wisdom Stream reading note on the ancient Sanskrit sūtra · Charles Johnston’s 1912 edition for reference",
  "kind": "Reading note",
  "url": "https://en.wikisource.org/wiki/Yoga_Sutras/Book_II"
 },
 {
  "id": "ws-r-yogasutra-2-35",
  "group": "Classical Yoga",
  "theme": "moss",
  "text": "Patañjali describes established nonharming as something others can feel: hostility falls away in its presence. The claim gives a social dimension to an individual vow.",
  "author": "Patañjali",
  "source": "Yoga Sūtras 2.35",
  "credit": "Original Wisdom Stream reading note on the ancient Sanskrit sūtra · Charles Johnston’s 1912 edition for reference",
  "kind": "Reading note",
  "url": "https://en.wikisource.org/wiki/Yoga_Sutras/Book_II"
 },
 {
  "id": "ws-r-yogasutra-2-39",
  "group": "Classical Yoga",
  "theme": "moss",
  "text": "When grasping loosens, the text says the practitioner sees more clearly how life came to take its shape. Possessiveness and self-understanding are placed in unexpected relation.",
  "author": "Patañjali",
  "source": "Yoga Sūtras 2.39",
  "credit": "Original Wisdom Stream reading note on the ancient Sanskrit sūtra · Charles Johnston’s 1912 edition for reference",
  "kind": "Reading note",
  "url": "https://en.wikisource.org/wiki/Yoga_Sutras/Book_II"
 },
 {
  "id": "ws-r-yogasutra-2-42",
  "group": "Classical Yoga",
  "theme": "moss",
  "text": "Contentment has a form of joy that does not wait on acquisition. Patañjali names it as a fruit of practice in its own right.",
  "author": "Patañjali",
  "source": "Yoga Sūtras 2.42",
  "credit": "Original Wisdom Stream reading note on the ancient Sanskrit sūtra · Charles Johnston’s 1912 edition for reference",
  "kind": "Reading note",
  "url": "https://en.wikisource.org/wiki/Yoga_Sutras/Book_II"
 },
 {
  "id": "ws-r-yogasutra-2-44",
  "group": "Classical Yoga",
  "theme": "moss",
  "text": "Study draws the practitioner toward what they hold sacred. The text describes reading and recitation as ways of attending, in addition to ways of learning.",
  "author": "Patañjali",
  "source": "Yoga Sūtras 2.44",
  "credit": "Original Wisdom Stream reading note on the ancient Sanskrit sūtra · Charles Johnston’s 1912 edition for reference",
  "kind": "Reading note",
  "url": "https://en.wikisource.org/wiki/Yoga_Sutras/Book_II"
 },
 {
  "id": "ws-r-yogasutra-2-46",
  "group": "Classical Yoga",
  "theme": "moss",
  "text": "A posture should be steady and comfortable together. Patañjali’s criterion leaves room for ease within the work of remaining present.",
  "author": "Patañjali",
  "source": "Yoga Sūtras 2.46",
  "credit": "Original Wisdom Stream reading note on the ancient Sanskrit sūtra · Charles Johnston’s 1912 edition for reference",
  "kind": "Reading note",
  "url": "https://en.wikisource.org/wiki/Yoga_Sutras/Book_II"
 },
 {
  "id": "ws-r-yogasutra-2-47",
  "group": "Classical Yoga",
  "theme": "moss",
  "text": "Posture deepens as unnecessary effort eases and attention turns toward the unbounded. A pose can grow steadier without being held more tightly.",
  "author": "Patañjali",
  "source": "Yoga Sūtras 2.47",
  "credit": "Original Wisdom Stream reading note on the ancient Sanskrit sūtra · Charles Johnston’s 1912 edition for reference",
  "kind": "Reading note",
  "url": "https://en.wikisource.org/wiki/Yoga_Sutras/Book_II"
 },
 {
  "id": "ws-r-yogasutra-2-52",
  "group": "Classical Yoga",
  "theme": "moss",
  "text": "The section on breath describes the obscuring layer over clarity growing thinner. The image makes the practice preparatory: something is uncovered rather than manufactured.",
  "author": "Patañjali",
  "source": "Yoga Sūtras 2.52",
  "credit": "Original Wisdom Stream reading note on the ancient Sanskrit sūtra · Charles Johnston’s 1912 edition for reference",
  "kind": "Reading note",
  "url": "https://en.wikisource.org/wiki/Yoga_Sutras/Book_II"
 },
 {
  "id": "ws-r-yogasutra-2-53",
  "group": "Classical Yoga",
  "theme": "moss",
  "text": "One fruit of the practices with breath is a mind better able to stay with its object. The chapter turns from breathing toward the capacity for concentration.",
  "author": "Patañjali",
  "source": "Yoga Sūtras 2.53",
  "credit": "Original Wisdom Stream reading note on the ancient Sanskrit sūtra · Charles Johnston’s 1912 edition for reference",
  "kind": "Reading note",
  "url": "https://en.wikisource.org/wiki/Yoga_Sutras/Book_II"
 }
]);
