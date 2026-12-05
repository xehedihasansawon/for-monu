/* =========================================================
   For Monu — a surprise birthday website, from Honu
   ========================================================= */

// While building: true = tapping the countdown gift skips ahead, and ?step=museum etc. work.
// BEFORE GOING LIVE: set this to false.
const DEV = false;

// Her birthday: 7 December 2026, 00:00 Bangladesh time
const TARGET = Date.parse('2026-12-07T00:00:00+06:00');

// ---- The final letter (edit freely) ----
const LETTER = {
  title: 'To My Love',
  lines: [
    "I'm sorry for every time my words made you cry.",
    'For the moments I was busy, quiet, or far away.',
    'Please forgive me, Monu.',
    "Every day I'm trying to be the man you deserve,",
    'gentler and more patient with your heart.',
    'I love you, forever.',
    '— Honu',
  ],
};

const LYRICS = [[2.24,"(Mmm...) Monu, listen..."],[7.97,"Tonight is all yours"],[11.19,"The clock just turned to midnight, I can't fall asleep"],[16.02,"Your name keeps playing in my heart, a song I wanna keep"],[21.43,"February twentieth, my hands were shaking too"],[26.46,"I finally said \"I love you\", and you said \"I love you too\""],[31.76,"Every day since then has had your name on every page"],[37.11,"In a crowd of a thousand faces, you're still my favorite place"],[41.52,"Happy birthday, Monu, you're the light of my life"],[46.83,"When you smile, the whole world feels alright"],[52.05,"Happy birthday, Monu, never change who you are"],[57.59,"Every wish I make tonight is yours, my shining star"],[63.4,"Standing in the mustard fields, yellow flowers in your hair"],[68.31,"Even when you're mad at me, you're the cutest thing out there"],[73.49,"Walking hand in hand with you, red roses in the rain"],[78.66,"Every single song I write keeps coming back to your name"],[84.31,"Almost seven years have passed, but it feels like yesterday"],[89.55,"Every day I've got left, I wanna spend them all your way"],[93.97,"Happy birthday, Monu, you're the light of my life"],[98.92,"When you smile, the whole world feels alright"],[104.07,"Happy birthday, Monu, never change who you are"],[109.48,"Every wish I make tonight is yours, my shining star"],[114.62,"Happy birthday, Monu, you're the light of my life"],[117.86,"When you smile, the whole world feels alright"],[124.92,"Happy birthday, Monu, never change who you are"],[130.48,"Every wish I make tonight is yours, my shining star"],[135.14,"I'm right here, always."]];

const PHOTOS = [
  { en: 'Where it all began', bn: 'যেদিন শুরু', note: '20.02.2020' },
  { en: 'Under the bougainvillea', bn: 'বাগানবিলাসের নিচে' },
  { en: 'Among the marigolds', bn: 'গাঁদা ফুলের মাঝে' },
  { en: 'A day of colours', bn: 'রঙের দিনে' },
  { en: 'Lost in thought', bn: 'ভাবনায় ডুবে' },
  { en: 'Blue and red', bn: 'নীল আর লাল' },
  { en: 'A yellow bird in green fields', bn: 'সবুজ মাঠে হলুদ পাখি' },
  { en: 'A flower among flowers', bn: 'ফুলের সাথে ফুল' },
  { en: 'A calm afternoon', bn: 'শান্ত বিকেল' },
  { en: 'Hair in the wind', bn: 'বাতাসে চুল' },
  { en: 'The magic of a saree', bn: 'শাড়ির মায়া' },
  { en: 'Shy face', bn: 'লাজুক মুখ' },
  { en: 'You in red and white', bn: 'লাল-সাদায় তুমি' },
  { en: 'You in black and white', bn: 'সাদা-কালোয় তুমি' },
  { en: 'A hidden smile', bn: 'লুকিয়ে হাসি' },
  { en: 'Spring on a swing', bn: 'দোলনায় বসন্ত' },
  { en: 'A sideways glance', bn: 'আড়চোখে' },
  { en: 'Sparkling jhumkas', bn: 'ঝুমকার ঝিলিক' },
  { en: 'Waiting', bn: 'অপেক্ষা' },
  { en: 'At the kite fair', bn: 'ঘুড়ির মেলায়' },
  { en: 'She is ❤️', bn: 'She is ❤️' },
].map((p, i) => ({ ...p, file: `assets/photos/museum/${String(i + 1).padStart(2, '0')}.jpg`, thumb: `assets/photos/museum/thumbs/${String(i + 1).padStart(2, '0')}.jpg` }));

const QUIZ = [
  { q: { en: 'Where did we first meet?', bn: 'আমাদের প্রথম কোথায় দেখা হয়েছিল?' },
    o: [{ en: 'On the first floor of Sattar Shopping Mall', bn: 'Sattar Shopping Mall-এর দোতলায়' }, { en: 'On the ground floor of Sattar Shopping Mall', bn: 'Sattar Shopping Mall-এর নিচতলায়' }, { en: 'At a restaurant', bn: 'একটা রেস্টুরেন্টে' }, { en: 'On the street, by chance', bn: 'রাস্তায়, হঠাৎ করে' }],
    a: 0, oops: { en: "You went to Sattar but don't remember which floor? 😤", bn: 'Sattar-এ গেছো, কিন্তু কোন তলায় মনে নাই? 😤' } },
  { q: { en: 'On which date did I propose to you?', bn: 'আমি তোমাকে কোন তারিখে প্রপোজ করেছিলাম?' },
    o: [{ en: 'The 14th', bn: '১৪ তারিখে' }, { en: 'The 21st', bn: '২১ তারিখে' }, { en: 'The 20th', bn: '২০ তারিখে' }, { en: 'The 19th', bn: '১৯ তারিখে' }],
    a: 2, oops: { en: "You can't forget this date, Monu! 🙈", bn: 'এই তারিখ ভুললে চলবে Monu? 🙈' } },
  { q: { en: 'How did I wish you on your first birthday?', bn: 'তোমার প্রথম জন্মদিনে আমি কীভাবে উইশ করেছিলাম?' },
    o: [{ en: 'A big cake and balloons', bn: 'বড় একটা কেক আর বেলুন দিয়ে' }, { en: 'Called at midnight and sang', bn: 'রাত ১২টায় ফোন করে গান গেয়ে' }, { en: 'Flowers and a letter', bn: 'ফুল আর একটা চিঠি দিয়ে' }, { en: 'Cupcakes and sparklers', bn: 'কাপকেক আর ঝাড়বাতি জ্বালিয়ে' }],
    a: 3, oops: { en: 'You forgot such a sweet birthday! 😢', bn: 'এত সুন্দর জন্মদিন ভুলে গেলা! 😢' } },
  { q: { en: "What's my favourite colour?", bn: 'আমার প্রিয় রং কোনটা?' },
    o: [{ en: 'Black', bn: 'কালো' }, { en: 'Maroon', bn: 'মেরুন' }, { en: 'White', bn: 'সাদা' }, { en: 'Blue', bn: 'নীল' }],
    a: 0, oops: { en: "You don't even know my favourite colour? 😒", bn: 'আমার প্রিয় রংটাও জানো না? 😒' } },
  { q: { en: 'Which flowers did I propose with?', bn: 'আমি তোমাকে কী ফুল দিয়ে প্রপোজ করেছিলাম?' },
    o: [{ en: '12 roses', bn: '১২টা গোলাপ' }, { en: '1 rose', bn: '১টা গোলাপ' }, { en: '10 roses', bn: '১০টা গোলাপ' }, { en: '10 tuberoses', bn: '১০টা রজনীগন্ধা' }],
    a: 2, oops: { en: 'I counted them one by one! 🌹', bn: 'গুনে গুনে দিয়েছিলাম কিন্তু! 🌹' } },
];

/* ---------------------------------------------------------
   All UI text (EN / বাংলা)
   --------------------------------------------------------- */
const I18N = {
  en: {
    gift_aria: 'Open the gift', play: 'Play or pause the song', mute: 'Music on or off (the sound effects stay on)', prev: 'Previous page', next: 'Next page',
    cd_title: '<em>Monu</em>, a surprise is waiting for you',
    cd_sub: 'Opens at midnight on 7 December, not a second before',
    cd_date: '07 · 12 · 2026', cd_days: 'Days', cd_hours: 'Hours', cd_minutes: 'Minutes', cd_seconds: 'Seconds',
    cd_toast: 'Not yet! Just a little longer',
    lyrics: 'Lyrics',
    wish_hint: 'Tap the gift', continue: 'Continue',
    pw_ph: 'dd - mm - yyyy', pw_btn: 'Unlock', pw_ok: 'You got it! 💛', pw_empty: 'Type a date first 🙂',
    pw_wrong1: 'Hmm, not that one 🤭 Try again',
    pw_wrong2: 'Nope. A very special date, think 🙂',
    pw_wrong3: 'Hint: the day I proposed to you 💍',
    pw_wrong4: 'Last hint: February 2020 💛',
    quiz_howto: "Pick the right answer. If it's wrong, no problem, just try again 💛",
    quiz_qnum: 'Question {n} of {total}', quiz_all: 'All {n} correct 🎉', quiz_best: 'You really know me best 💛',
    quiz_yes: ['Exactly right! ✨', 'You remember! 💛', 'You got it! 🥰', 'Perfect! 🎯', 'Spot on! 💐'],
    next_surprise: 'See the next surprise',
    m_from: 'From Honu, to Monu',
    m_howto: "Tap any photo and Monu will walk over to see it. Tap the floor to walk, drag to look around. On a laptop you can use W A S D or the arrow keys. There's a bench at the very end, sit there 💛",
    m_enter: 'Enter the museum', m_loading: 'Opening the museum…', m_error: "The museum couldn't open on this device.", m_skip: 'Skip',
    m_hint: 'Tap a photo or the floor · drag to look around', m_seen: '{n} of {total} seen',
    m_prev: 'Previous', m_big: 'View big', m_next: 'Next photo', m_bench: 'Go to the bench', m_sit: 'Sit on the bench', m_stand: 'Stand up', m_close: 'Close',
    sign_sub: 'Your most beautiful moments, all in one place', sign_only: 'Only you, no one else',
    mag_hint: 'Drag the corner or swipe to turn the page',
    mc_s1a: '10 photos', mc_s1b: 'that make me fall in love again and again', mc_s2a: 'Since 2020', mc_s2b: 'one story, one person',
    mc_special: "Maisha Munni's birthday special issue",
    ml_dear: 'Dear Monu,', ml_p1: 'This magazine has only one subject: you.',
    ml_p2: "Since 20 February 2020, you've made my life a little more beautiful every single day. So today, on your birthday, no one else gets the cover.",
    ml_p3: 'Turn the page and see how I see you.',
    m3: 'You in a red saree, and suddenly the whole room got brighter.',
    m4_q: 'Everyone looks at the sun. I look at you.', m4_by: "Behind the sunflower, through Honu's eyes",
    m5_h: 'Queen of the water lilies', m5_p: 'A wooden boat on the lake, a bunch of water lilies in hand. Photos like this make it feel like the whole village dressed up just for you.',
    m6_h: 'At the flower market', m6_p: 'Marigolds and roses all around, but the camera found the prettiest flower of all.',
    m7_1: 'Your smile, which makes all my tiredness disappear', m7_2: 'You know me better than I know myself', m7_3: 'The way your eyes light up when you see flowers',
    m7_4: "Even when you're angry, you're the one who checks on me first", m7_5: "Time stops when I'm next to you", m7_6: "And the biggest reason: because you're you",
    m8: 'Even the flowers in your hair feel a little shy today.',
    m9: 'The flower crown was always yours',
    m10: 'A winter night, fairy lights, and that sweet smile.',
    m11_q: 'With you beside me, every day is a celebration.', m11_by: 'With water lilies, the last photo page',
    m12: "Many more birthdays, many more photos, together. This issue ends here, but the story doesn't.",
    g_r1: 'Drag with your finger or mouse to move the basket (arrow keys on a laptop)', g_r2: 'Gold heart = +1', g_r3: "Rose = +3, but it's rare", g_r4: 'Broken heart = −1, avoid it', g_r5: 'Reach 20 points to win',
    g_start: 'Start the game',
    g_lines: ['Great!', 'A little more!', "That's it 😌", 'You can do it, Monu', 'You caught my heart long ago 😏', 'Wow!', 'Keep going 💛'],
    g_bad: ['Oops, that one was broken 😅', 'Not a broken heart, take mine 🙈', 'Eek! 😬'],
    g_win: 'All 20 hearts are in your basket now. Mine has been yours for a long time, Monu 💛', g_win_btn: "Let's cut the cake 🎂",
    c_wish1: 'Close your eyes and make a wish 🤍', c_wish2: 'Then blow out the candles',
    c_chip_tap: 'Tap a candle', c_chip_enter: 'Press Enter', c_chip_mic: 'Blow into the mic',
    c_mic_btn: '🎤 Blow them out', c_mic_on: 'Listening… blow hard now! 🌬️', c_mic_fail: "Mic didn't start, tap a candle or press Enter",
    c_left3: '3 candles are lit', c_left2: '2 left!', c_left1: '1 left!', c_allout: 'All out 🎉',
    c_cut1: 'Now cut the cake 🔪', c_cut2: 'Drag your finger down across the cake (or click / press Enter)',
    again: 'Watch again from the start',
    l_next: 'One last thing 💌',
    ty_kicker: 'One last thing…', ty_title: 'Thank You',
    ty_msg: 'Thank you for being born, Monu. Thank you for every smile, for holding my hand through every storm, and for choosing me again and again. You are my favourite place in the whole world.',
    ty_days: 'days together', ty_photos: 'photos of you here', ty_love: 'my love for you', ty_sig: 'With all my love, Honu 💛',
  },
  bn: {
    gift_aria: 'গিফট খোলো', play: 'গান চালাও বা থামাও', mute: 'গান বন্ধ বা চালু করো (অন্য সাউন্ড চলবে)', prev: 'আগের পাতা', next: 'পরের পাতা',
    cd_title: '<em>Monu</em>, তোমার জন্য একটা সারপ্রাইজ অপেক্ষা করছে',
    cd_sub: '৭ ডিসেম্বর রাত ১২টায় খুলবে, তার আগে না',
    cd_date: '০৭ · ১২ · ২০২৬', cd_days: 'দিন', cd_hours: 'ঘণ্টা', cd_minutes: 'মিনিট', cd_seconds: 'সেকেন্ড',
    cd_toast: 'এখনো না! আর একটু অপেক্ষা করো',
    lyrics: 'লিরিক্স',
    wish_hint: 'গিফট বক্সে ট্যাপ করো', continue: 'সামনে চলো',
    pw_ph: 'দিন - মাস - বছর', pw_btn: 'খুলে দেখি', pw_ok: 'ঠিক ধরেছো! 💛', pw_empty: 'আগে একটা তারিখ লেখো 🙂',
    pw_wrong1: 'উহু, এটা না 🤭 আবার দাও',
    pw_wrong2: 'হয়নি। খুব স্পেশাল একটা তারিখ, ভাবো 🙂',
    pw_wrong3: 'হিন্ট: যেদিন তোমাকে প্রপোজ করেছিলাম 💍',
    pw_wrong4: 'শেষ হিন্ট: ফেব্রুয়ারি ২০২০ 💛',
    quiz_howto: 'সঠিক উত্তরটা বেছে নাও। ভুল হলে সমস্যা নেই, আবার চেষ্টা করো 💛',
    quiz_qnum: 'প্রশ্ন {n} / {total}', quiz_all: '{n}টা প্রশ্নই ঠিক 🎉', quiz_best: 'তুমি সত্যিই আমাকে সবচেয়ে ভালো চেনো 💛',
    quiz_yes: ['একদম ঠিক! ✨', 'বাহ, মনে আছে! 💛', 'ঠিক ধরেছো! 🥰', 'পারফেক্ট! 🎯', 'একদম ঠিক! 💐'],
    next_surprise: 'পরের সারপ্রাইজ দেখো',
    m_from: 'Honu-র পক্ষ থেকে, Monu-র জন্য',
    m_howto: 'যেকোনো ছবিতে ট্যাপ করো, Monu হেঁটে গিয়ে দেখবে। মেঝেতে ট্যাপ করলে সেখানে হাঁটবে, আঙুল টেনে চারপাশ দেখো। ল্যাপটপে W A S D বা অ্যারো কী দিয়েও হাঁটা যায়। একদম শেষে একটা বেঞ্চ আছে, ওখানে বসো 💛',
    m_enter: 'মিউজিয়ামে ঢুকি', m_loading: 'মিউজিয়াম খুলছে…', m_error: 'এই ডিভাইসে মিউজিয়ামটা খুলল না।', m_skip: 'বাদ দাও',
    m_hint: 'ছবি বা মেঝেতে ট্যাপ করো · আঙুল টেনে চারপাশ দেখো', m_seen: '{total}টার মধ্যে {n}টা দেখা',
    m_prev: 'আগেরটা', m_big: 'বড় করে দেখো', m_next: 'পরের ছবি', m_bench: 'বেঞ্চের কাছে চলো', m_sit: 'বেঞ্চে বসো', m_stand: 'উঠে দাঁড়াও', m_close: 'বন্ধ করো',
    sign_sub: 'তোমার সবচেয়ে সুন্দর মুহূর্তগুলো, এক জায়গায়', sign_only: 'শুধু তুমি, আর কেউ না',
    mag_hint: 'পাতা উল্টাতে কোণা ধরে টানো বা সোয়াইপ করো',
    mc_s1a: '১০টা ছবি', mc_s1b: 'যেগুলো দেখে আমি বারবার প্রেমে পড়ি', mc_s2a: '২০২০ থেকে', mc_s2b: 'একটা গল্প, একজন মানুষ',
    mc_special: 'মাইশা মুনির জন্মদিনের বিশেষ সংখ্যা',
    ml_dear: 'প্রিয় Monu,', ml_p1: 'এই ম্যাগাজিনের বিষয় একটাই: তুমি।',
    ml_p2: '২০২০ সালের ২০ ফেব্রুয়ারি থেকে প্রতিটা দিন তুমি আমার জীবনটাকে একটু একটু করে সুন্দর করেছো। তাই আজ তোমার জন্মদিনে কভারে আর কাউকে রাখিনি।',
    ml_p3: 'পাতা উল্টাও, আর দেখো আমি তোমাকে কীভাবে দেখি।',
    m3: 'লাল শাড়িতে তুমি, আর পুরো ঘরটা যেন হঠাৎ উজ্জ্বল হয়ে গেল।',
    m4_q: 'সবাই সূর্যের দিকে তাকায়। আমি তাকাই তোমার দিকে।', m4_by: 'সূর্যমুখীর আড়ালে, Honu-র চোখে',
    m5_h: 'শাপলার রানি', m5_p: 'বিলের জলে কাঠের নৌকা, হাতে একগোছা শাপলা। এমন ছবি দেখলে মনে হয় পুরো গ্রামটা তোমার জন্য সেজেছিল।',
    m6_h: 'ফুলের বাজারে', m6_p: 'চারপাশে গাঁদা আর গোলাপ, কিন্তু ক্যামেরা খুঁজে নিল সবচেয়ে সুন্দর ফুলটাকেই।',
    m7_1: 'তোমার হাসি, যেটা দেখলে সব ক্লান্তি চলে যায়', m7_2: 'তুমি আমাকে আমার চেয়েও ভালো চেনো', m7_3: 'ফুল দেখলে তোমার চোখ যেভাবে চকচক করে',
    m7_4: 'রাগ করলেও শেষে তুমিই খোঁজ নাও', m7_5: 'তোমার পাশে থাকলে সময় থেমে যায়', m7_6: 'আর সবচেয়ে বড় কারণ: তুমি তুমি বলে',
    m8: 'চুলে ছড়ানো ফুলগুলোও আজ একটু লজ্জা পেয়েছে।',
    m9: 'ফুলের মুকুটটা আসলে তোমারই প্রাপ্য',
    m10: 'শীতের রাত, মরিচবাতির আলো, আর সেই মিষ্টি হাসি।',
    m11_q: 'তুমি পাশে থাকলে প্রতিটা দিনই উৎসব।', m11_by: 'শাপলা হাতে, ছবির শেষ পাতা',
    m12: 'আরও অনেক জন্মদিন, আরও অনেক ছবি, একসাথে। এই সংখ্যাটা শেষ, কিন্তু গল্পটা না।',
    g_r1: 'আঙুল বা মাউস টেনে ঝুড়িটা ডানে-বামে নাও (ল্যাপটপে অ্যারো কী)', g_r2: 'সোনালি হার্ট ধরলে +১', g_r3: 'গোলাপ ধরলে +৩, কিন্তু খুব কম আসে', g_r4: 'ভাঙা হার্ট ধরলে −১, ওটা এড়িয়ে চলো', g_r5: '২০ পয়েন্ট হলেই জিত',
    g_start: 'খেলা শুরু',
    g_lines: ['দারুণ!', 'আরেকটু!', 'এই তো 😌', 'তুমি পারবে Monu', 'আমার মন তো আগেই ধরে ফেলেছো 😏', 'ওয়াও!', 'চালিয়ে যাও 💛'],
    g_bad: ['উহু, ওটা ভাঙা ছিল 😅', 'ভাঙা হার্ট না, আমারটা নাও 🙈', 'ইশ! 😬'],
    g_win: '২০টা হার্টই এখন তোমার ঝুড়িতে। আমারটা তো অনেক আগেই তোমার কাছে, Monu 💛', g_win_btn: 'কেক কাটতে চলো 🎂',
    c_wish1: 'চোখ বন্ধ করে একটা উইশ করো 🤍', c_wish2: 'তারপর মোমবাতিগুলো নেভাও',
    c_chip_tap: 'মোমবাতিতে ট্যাপ করো', c_chip_enter: 'Enter চাপো', c_chip_mic: 'মাইকে ফুঁ দাও',
    c_mic_btn: '🎤 ফুঁ দিয়ে নেভাও', c_mic_on: 'শুনছি… এবার জোরে ফুঁ দাও! 🌬️', c_mic_fail: 'মাইক চালু হলো না, মোমবাতিতে ট্যাপ করো বা Enter চাপো',
    c_left3: '৩টা মোমবাতি জ্বলছে', c_left2: 'আর ২টা বাকি!', c_left1: 'আর ১টা বাকি!', c_allout: 'সবগুলো নিভে গেছে 🎉',
    c_cut1: 'এবার কেকটা কাটো 🔪', c_cut2: 'কেকের ওপর দিয়ে আঙুল ওপর থেকে নিচে টানো (বা ক্লিক করো / Enter)',
    again: 'আবার প্রথম থেকে দেখো',
    l_next: 'শেষ একটা কথা 💌',
    ty_kicker: 'শেষ একটা কথা…', ty_title: 'ধন্যবাদ',
    ty_msg: 'পৃথিবীতে আসার জন্য ধন্যবাদ, Monu। প্রতিটা হাসির জন্য, সব ঝড়ে আমার হাত ধরে রাখার জন্য, আর বারবার আমাকেই বেছে নেওয়ার জন্য ধন্যবাদ। পুরো পৃথিবীতে তুমিই আমার সবচেয়ে প্রিয় জায়গা।',
    ty_days: 'দিন একসাথে', ty_photos: 'তোমার ছবি এখানে', ty_love: 'তোমার জন্য ভালোবাসা', ty_sig: 'সব ভালোবাসা দিয়ে, Honu 💛',
  },
};

/* ---------------------------------------------------------
   Helpers
   --------------------------------------------------------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const wait = ms => new Promise(r => setTimeout(r, ms));
const rand = (a, b) => a + Math.random() * (b - a);
const pick = arr => arr[Math.floor(Math.random() * arr.length)];
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const pad2 = n => String(n).padStart(2, '0');
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const BN_DIGITS = '০১২৩৪৫৬৭৮৯';

const state = { lang: 'en', muted: false, userPaused: false };
const langListeners = [];

function t(key, vars) {
  let s = I18N[state.lang][key] ?? I18N.en[key] ?? key;
  if (vars && typeof s === 'string') s = s.replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? '');
  return s;
}
function num(x) {
  const s = String(x);
  return state.lang === 'bn' ? s.replace(/\d/g, d => BN_DIGITS[d]) : s;
}
function setKey(el, key) { el.dataset.i18n = key; el.textContent = t(key); }
function applyI18n(root = document) {
  $$('[data-i18n]', root).forEach(el => { el.textContent = t(el.dataset.i18n); });
  $$('[data-i18n-html]', root).forEach(el => { el.innerHTML = t(el.dataset.i18nHtml); });
  $$('[data-i18n-ph]', root).forEach(el => { el.placeholder = t(el.dataset.i18nPh); });
  $$('[data-i18n-aria]', root).forEach(el => { el.setAttribute('aria-label', t(el.dataset.i18nAria)); });
}
function setLang(l) {
  state.lang = l === 'bn' ? 'bn' : 'en';
  try { localStorage.setItem('monu-lang', state.lang); } catch (e) {}
  document.documentElement.lang = state.lang;
  document.body.classList.toggle('bn', state.lang === 'bn');
  $$('.lang button').forEach(b => b.classList.toggle('on', b.dataset.lang === state.lang));
  $('.lang').dataset.on = state.lang; // slides the knob
  applyI18n();
  langListeners.forEach(fn => { try { fn(state.lang); } catch (e) { console.error(e); } });
}
const onLang = fn => langListeners.push(fn);

function toast(msg, ms = 2600) {
  const el = $('#toast');
  el.textContent = msg; el.classList.add('on');
  clearTimeout(toast.tm); toast.tm = setTimeout(() => el.classList.remove('on'), ms);
}
// a tiny vibration on Android phones (iPhones ignore it)
const buzz = p => { try { if (navigator.userActivation && !navigator.userActivation.hasBeenActive) return; navigator.vibrate?.(p); } catch (e) {} };

// Keep the phone screen on while she goes through it (works on the https Netlify link).
let wakeLock = null, hadGesture = false;
async function keepAwake() {
  if (wakeLock || !hadGesture || document.hidden || !('wakeLock' in navigator)) return;
  try { wakeLock = await navigator.wakeLock.request('screen'); wakeLock.addEventListener('release', () => { wakeLock = null; }); } catch (e) {}
}
document.addEventListener('visibilitychange', () => { if (!document.hidden) keepAwake(); });

// Warm the browser cache for the next screens so they open without waiting.
const warmed = new Set();
function warm(urls, asImage = true) {
  for (const u of urls) {
    if (warmed.has(u)) continue; warmed.add(u);
    if (asImage) { const i = new Image(); i.decoding = 'async'; i.src = u; }
    else fetch(u, { mode: 'cors' }).catch(() => warmed.delete(u)); // same request mode as a module import
  }
}

/* ---------------------------------------------------------
   Sound effects engine (Web Audio, no files)
   --------------------------------------------------------- */
// The mute button only stops the music; these effects always play.
const FX = (() => {
  let ctx = null, master, bus, noiseBuf, brownBuf, bed = null, timer = null;
  let nextFw = 0, partyUntil = 0, level = 1, mode = 'calm';
  const launchCbs = [];
  const api = { running: false };

  api.ensure = () => {
    if (ctx) { if (ctx.state === 'suspended' && !document.hidden) ctx.resume().catch(() => {}); return ctx; }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) {}
    ctx = new AC();
    // a gentle compressor lets the bangs be loud without clipping
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -16; comp.knee.value = 12; comp.ratio.value = 4; comp.attack.value = 0.002; comp.release.value = 0.2;
    master = ctx.createGain(); master.gain.value = 1; master.connect(comp); comp.connect(ctx.destination);
    bus = ctx.createGain(); bus.gain.value = 0.6 * level; bus.connect(master);
    const len = ctx.sampleRate * 2;
    noiseBuf = ctx.createBuffer(1, len, ctx.sampleRate);
    brownBuf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = noiseBuf.getChannelData(0), b = brownBuf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i++) { const w = Math.random() * 2 - 1; d[i] = w; last = (last + 0.02 * w) / 1.02; b[i] = last * 3.5; }
    return ctx;
  };
  api.ctx = () => ctx;

  function out(node, pan, dest) {
    if (pan && ctx.createStereoPanner) { const p = ctx.createStereoPanner(); p.pan.value = clamp(pan, -1, 1); node.connect(p); p.connect(dest); }
    else node.connect(dest);
  }
  function noise(t, dur, o = {}) {
    const src = ctx.createBufferSource(); src.buffer = noiseBuf; src.loop = true;
    const f = ctx.createBiquadFilter(); f.type = o.type || 'bandpass'; f.Q.value = o.q ?? 1;
    f.frequency.setValueAtTime(o.f || 1000, t);
    if (o.f2) f.frequency.exponentialRampToValueAtTime(o.f2, t + dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(o.gain ?? 0.2, t + (o.attack ?? 0.005));
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(f); f.connect(g); out(g, o.pan, o.dest || bus);
    src.start(t, Math.random() * 1.5); src.stop(t + dur + 0.05);
  }
  function tone(t, dur, o = {}) {
    const osc = ctx.createOscillator(); osc.type = o.type || 'sine';
    osc.frequency.setValueAtTime(o.f || 440, t);
    if (o.f2) osc.frequency.exponentialRampToValueAtTime(o.f2, t + dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(o.gain ?? 0.15, t + (o.attack ?? 0.005));
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(g); out(g, o.pan, o.dest || master);
    osc.start(t); osc.stop(t + dur + 0.05);
  }

  // One rocket: launch (whistle or mortar thump), then the bang, the boom and the crackle.
  // The bang sits in the mid range so phone speakers can play it, not only deep bass.
  function firework(t, party, force) {
    const pan = rand(-0.8, 0.8), size = rand(0.7, 1);
    const whistle = Math.random() < (party ? 0.5 : 0.8);
    const fl = whistle ? rand(0.7, 1.15) : rand(0.5, 0.8);
    if (whistle) {
      tone(t, fl, { f: rand(480, 760), f2: rand(1500, 2300), gain: 0.05, attack: 0.06, dest: bus, pan });
      noise(t, fl, { type: 'bandpass', f: 2600, f2: 5200, q: 5, gain: 0.03, attack: 0.1, pan });
    } else {
      noise(t, 0.09, { type: 'lowpass', f: 900, gain: 0.35, attack: 0.002, pan });                 // mortar "thoomp"
      noise(t, fl * 0.8, { type: 'bandpass', f: 900, f2: 2400, q: 1.5, gain: 0.04, attack: 0.05, pan }); // rising whoosh
    }
    const tb = t + fl;
    noise(tb, 0.14, { type: 'bandpass', f: 1700, q: 0.6, gain: 1.1 * size, attack: 0.002, pan });     // the bang
    tone(tb, 0.28, { type: 'triangle', f: 340, f2: 85, gain: 0.32 * size, attack: 0.002, dest: bus, pan });
    noise(tb, 1.8, { type: 'lowpass', f: 3600, f2: 160, q: 0.7, gain: 0.6 * size, attack: 0.003, pan }); // the boom tail
    tone(tb, 0.7, { f: 120, f2: 38, gain: 0.45 * size, attack: 0.003, dest: bus, pan });               // sub thump (headphones)
    const n = 16 + Math.floor(Math.random() * 18);
    for (let i = 0; i < n; i++) {
      noise(tb + 0.18 + Math.random() * 1.3, 0.02 + Math.random() * 0.035,
        { type: 'highpass', f: rand(2200, 5600), q: 0.8, gain: rand(0.06, 0.17) * size, attack: 0.001, pan: pan + rand(-0.3, 0.3) });
    }
    const delay = Math.max(0, (t - ctx.currentTime) * 1000);
    setTimeout(() => launchCbs.forEach(cb => cb(fl, pan, force)), delay);
  }
  function bedStart() {
    if (bed) return;
    const src = ctx.createBufferSource(); src.buffer = brownBuf; src.loop = true;
    const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 150;
    const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, ctx.currentTime); g.gain.exponentialRampToValueAtTime(0.16, ctx.currentTime + 2.5);
    src.connect(f); f.connect(g); g.connect(bus); src.start();
    bed = { src, g };
  }
  function bedStop() {
    if (!bed) return;
    const b = bed; bed = null;
    b.g.gain.cancelScheduledValues(ctx.currentTime);
    b.g.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.25);
    setTimeout(() => { try { b.src.stop(); } catch (e) {} }, 1500);
  }
  // Look-ahead scheduler. `mode` follows the screen's fireworks setting (off / calm / party).
  function schedule() {
    if (!api.running || !ctx) return;
    const now = ctx.currentTime, ahead = now + 0.6, party = performance.now() < partyUntil;
    const on = party || mode !== 'off';
    if (on) bedStart(); else bedStop();
    if (!on || document.hidden) { nextFw = Math.max(nextFw, now + rand(1.2, 2.5)); return; }
    const busy = party || mode === 'party';
    if (nextFw < now) nextFw = now + 0.1;
    while (nextFw < ahead) { firework(nextFw, busy); nextFw += busy ? rand(0.45, 1.2) : rand(3.2, 7.5); }
  }
  // Starts on the first tap and keeps going, music or no music.
  api.start = () => {
    if (api.running || !api.ensure()) return;
    api.running = true;
    nextFw = ctx.currentTime + 1;
    timer = setInterval(schedule, 250); schedule();
  };
  api.mode = m => { mode = m; };
  // true when the engine is really making sound (iOS can keep it suspended until a proper tap)
  api.live = () => !!ctx && api.running && ctx.state === 'running';
  api.party = sec => {
    partyUntil = performance.now() + sec * 1000;
    if (ctx && api.running) nextFw = Math.min(nextFw, ctx.currentTime + 0.15);
  };
  // A quick volley of n rockets (sound + picture). Returns false if sound isn't running yet.
  api.salvo = n => {
    if (!api.live()) return false;
    let t = ctx.currentTime + 0.05;
    for (let i = 0; i < n; i++) { firework(t, true, true); t += rand(0.14, 0.32); }
    nextFw = Math.max(nextFw, t + 0.6);
    return true;
  };
  api.level = v => { level = v; if (bus) bus.gain.setTargetAtTime(0.6 * v, ctx.currentTime, 0.3); };
  api.onLaunch = cb => launchCbs.push(cb);
  // pause all effects while the page is in the background
  document.addEventListener('visibilitychange', () => {
    if (!ctx) return;
    if (document.hidden) ctx.suspend().catch(() => {}); else ctx.resume().catch(() => {});
  });

  const ui = fn => (...a) => { if (!ctx) return; try { fn(ctx.currentTime, ...a); } catch (e) {} };
  // balloon pop: a sharp snap plus a little rubbery thud
  api.pop = ui((n, pan = 0) => {
    noise(n, 0.06, { type: 'highpass', f: 1100, q: 0.5, gain: 0.75, attack: 0.001, pan, dest: master });
    noise(n, 0.13, { type: 'bandpass', f: 2400, f2: 700, q: 1.2, gain: 0.3, attack: 0.001, pan, dest: master });
    tone(n, 0.1, { type: 'triangle', f: 280, f2: 90, gain: 0.32, attack: 0.001, pan });
  });
  // party popper: the pop, then paper fluttering down
  api.popper = ui(n => {
    noise(n, 0.07, { type: 'highpass', f: 1300, q: 0.5, gain: 0.85, attack: 0.001, dest: master });
    tone(n, 0.14, { type: 'triangle', f: 440, f2: 120, gain: 0.3, attack: 0.001 });
    for (let i = 0; i < 12; i++) noise(n + 0.06 + Math.random() * 0.6, rand(0.03, 0.08), { type: 'bandpass', f: rand(2800, 6000), q: 1, gain: rand(0.03, 0.08), dest: master, pan: rand(-0.6, 0.6) });
  });
  api.tick = ui(n => tone(n, 0.09, { f: 900, f2: 1400, gain: 0.1, attack: 0.003 }));
  api.ting = ui(n => { tone(n, 0.7, { f: 1318.5, gain: 0.13 }); tone(n, 0.5, { f: 1975.5, gain: 0.05 }); tone(n + 0.07, 0.8, { f: 2637, gain: 0.035 }); });
  api.tingHi = ui(n => { [1318.5, 1661.2, 1975.5, 2637].forEach((f, i) => tone(n + i * 0.07, 0.6, { f, gain: 0.09 })); });
  api.boop = ui(n => { tone(n, 0.3, { type: 'triangle', f: 330, f2: 150, gain: 0.2 }); });
  api.puff = ui(n => { noise(n, 0.5, { type: 'bandpass', f: 1000, f2: 280, q: 0.7, gain: 0.4, attack: 0.012, dest: master }); noise(n, 0.3, { type: 'lowpass', f: 500, gain: 0.25, dest: master }); });
  api.rustle = ui(n => {
    for (let i = 0; i < 7; i++) noise(n + i * 0.055 + Math.random() * 0.03, rand(0.07, 0.16), { type: 'bandpass', f: rand(2200, 5200), q: 0.9, gain: rand(0.06, 0.14), dest: master });
    noise(n, 0.55, { type: 'lowpass', f: 1100, f2: 400, gain: 0.07, attack: 0.08, dest: master });
  });
  api.slice = ui(n => { noise(n, 0.38, { type: 'highpass', f: 2600, f2: 9000, q: 0.6, gain: 0.25, attack: 0.02, dest: master }); tone(n + 0.05, 0.6, { f: 2650, gain: 0.04 }); });
  api.step = ui(n => noise(n, 0.08, { type: 'lowpass', f: 420, q: 0.7, gain: 0.09, attack: 0.004, dest: master }));
  api.fanfare = ui(n => {
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => tone(n + i * 0.12, 0.32, { type: 'triangle', f, gain: 0.13 }));
    [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach(f => tone(n + 0.55, 1.6, { type: 'triangle', f, gain: 0.06, attack: 0.03 }));
    [2093, 2637, 3136].forEach((f, i) => tone(n + 0.6 + i * 0.09, 0.5, { f, gain: 0.03 }));
  });
  return api;
})();

/* ---------------------------------------------------------
   Music (one shared Audio object, never restarts)
   --------------------------------------------------------- */
const music = new Audio('assets/music/song.mp3');
music.loop = true; music.preload = 'auto';

// Smooth volume: the song fades in when it starts, fades out before pausing,
// dips softly at the loop point, and sits a little lower while she reads the letter.
const Vol = (() => {
  let cur = 0, want = 1, speed = 0.5, lvl = 1, lvlWant = 1, after = null, timer = 0, gain = null;
  let canVol = true;
  try { music.volume = 0.5; canVol = Math.abs(music.volume - 0.5) < 0.01; music.volume = 1; } catch (e) { canVol = false; }
  // iPhones ignore audio.volume, so there the song goes through Web Audio instead
  // (only on iOS 17+, where the silent switch doesn't mute Web Audio).
  function hook() {
    if (canVol || gain || !navigator.audioSession) return;
    const ctx = FX.ensure(); if (!ctx) return;
    try { const src = ctx.createMediaElementSource(music); gain = ctx.createGain(); gain.gain.value = 0; src.connect(gain); gain.connect(ctx.destination); } catch (e) { gain = null; }
  }
  function apply() {
    const d = music.duration || 0, ct = music.currentTime || 0;
    const edge = d > 10 ? clamp(Math.min(ct / 1.2, (d - ct) / 2.5), 0, 1) : 1;
    const v = clamp(cur * lvl * (0.25 + 0.75 * edge), 0, 1);
    if (gain) gain.gain.value = v; else if (canVol) music.volume = v;
  }
  function tick() {
    const dt = 0.05;
    cur = want > cur ? Math.min(want, cur + speed * dt) : Math.max(want, cur - speed * dt);
    lvl += (lvlWant - lvl) * Math.min(1, dt * 1.5);
    apply();
    if (cur <= 0.001 && want === 0 && after) { const f = after; after = null; f(); }
  }
  const run = () => { if (!timer) timer = setInterval(tick, 50); };
  music.addEventListener('play', run);
  music.addEventListener('pause', () => { clearInterval(timer); timer = 0; cur = 0; apply(); });
  return {
    hook,
    in(sec = 2.2) { after = null; want = 1; speed = 1 / sec; run(); },
    out(sec = 0.9, then) { want = 0; speed = 1 / sec; after = then || null; run(); },
    level(v) { lvlWant = v; },
  };
})();

function playMusic() {
  if (state.muted) return;
  FX.ensure(); Vol.hook();
  Vol.in();
  const p = music.play();
  if (p && p.catch) p.catch(() => {});
}
// fade out, then pause
function pauseMusic(sec = 0.9) { Vol.out(sec, () => music.pause()); }
music.addEventListener('play', () => FX.start());

// Music only: the fireworks, pops and taps keep playing.
function setMuted(m) {
  state.muted = m;
  FX.ensure(); FX.start();
  $('#mute').classList.toggle('off', m);
  if (m) pauseMusic(); else { state.userPaused = false; playMusic(); }
}
// pause the song while the page is in the background, fade back in on return
let wasPlaying = false;
document.addEventListener('visibilitychange', () => {
  if (document.hidden) { wasPlaying = !music.paused; music.pause(); }
  else if (wasPlaying && !state.muted && !state.userPaused) playMusic();
});

/* ---------------------------------------------------------
   Sky: stars, shooting stars, rain, fireworks
   --------------------------------------------------------- */
const PALETTE = ['#FFE08A', '#FFB3C7', '#8CC9C2', '#A9AADB', '#FFD1A6', '#D7E6EE', '#ffffff', '#FF8FB1'];
const Sky = (() => {
  const cv = $('#sky'), c = cv.getContext('2d');
  let W = 0, H = 0, dpr = 1, stars = [], drops = [], rockets = [], parts = [], shooters = [];
  let last = performance.now(), nextSelf = 0, nextShoot = performance.now() + 2500, rainA = 0;
  const opts = { stars: true, shooting: true, rain: false, fireworks: 'calm' };

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    W = innerWidth; H = innerHeight;
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.round(W * H / 5200);
    stars = Array.from({ length: n }, () => ({ x: Math.random() * W, y: Math.pow(Math.random(), 1.6) * H * 0.72, r: Math.random() * 1.4 + 0.4, p: Math.random() * 6.28, s: 0.5 + Math.random() * 1.8 }));
    drops = Array.from({ length: Math.round(W / (W < 600 ? 7 : 10)) }, () => newDrop(true));
  }
  function newDrop(any) { return { x: Math.random() * (W + 200) - 50, y: any ? Math.random() * H : -30 - Math.random() * 80, l: 12 + Math.random() * 18, v: 700 + Math.random() * 380, a: 0.15 + Math.random() * 0.25 }; }

  function launch(flight = 1, pan = null, force = false) {
    if (document.body.dataset.screen === 'museum') return; // the museum draws its own through the skylight
    if (!force && (opts.fireworks === 'off' || document.hidden)) return;
    if (reduced && !force) return;
    const x = pan != null ? W * (0.5 + pan * 0.42) : W * rand(0.12, 0.88);
    rockets.push({ sx: x, sy: H + 10, tx: x + rand(-50, 50), ty: H * rand(0.08, 0.36), t: 0, dur: Math.max(0.45, flight), trail: [] });
  }
  function burst(x, y) {
    const n = rockets.length > 6 ? 55 : 80, c1 = pick(PALETTE), c2 = pick(PALETTE), spd = rand(150, 240) * (W < 600 ? 0.8 : 1);
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2, s = spd * (0.3 + Math.random() * 0.7);
      parts.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, life: 0, max: rand(1.1, 2), c: Math.random() < 0.75 ? c1 : c2, r: rand(1.1, 2.4) });
    }
    if (parts.length > 1400) parts.splice(0, parts.length - 1400);
  }
  function frame(now) {
    requestAnimationFrame(frame);
    const dt = Math.max(0, Math.min(0.05, (now - last) / 1000)); last = now;
    if (document.body.dataset.screen === 'museum') return;
    c.clearRect(0, 0, W, H);
    // stars
    if (opts.stars) {
      c.fillStyle = '#fff';
      for (const s of stars) {
        c.globalAlpha = 0.25 + 0.75 * Math.abs(Math.sin(now * 0.001 * s.s + s.p));
        if (s.r > 1.3) { c.beginPath(); c.arc(s.x, s.y, s.r * 0.8, 0, 6.283); c.fill(); }
        else c.fillRect(s.x, s.y, s.r, s.r);
      }
      c.globalAlpha = 1;
    }
    // shooting stars
    if (opts.shooting && !reduced && now > nextShoot) {
      shooters.push({ x: W * rand(0.3, 1.05), y: H * rand(0, 0.3), vx: -rand(520, 820), vy: rand(200, 330), life: 0, max: rand(0.7, 1.1) });
      nextShoot = now + rand(3000, 8000);
    }
    for (let i = shooters.length - 1; i >= 0; i--) {
      const s = shooters[i]; s.life += dt; s.x += s.vx * dt; s.y += s.vy * dt;
      const a = Math.sin(Math.PI * Math.min(1, s.life / s.max));
      const g = c.createLinearGradient(s.x, s.y, s.x - s.vx * 0.16, s.y - s.vy * 0.16);
      g.addColorStop(0, `rgba(255,255,255,${a})`); g.addColorStop(1, 'rgba(255,255,255,0)');
      c.strokeStyle = g; c.lineWidth = 2; c.beginPath(); c.moveTo(s.x, s.y); c.lineTo(s.x - s.vx * 0.16, s.y - s.vy * 0.16); c.stroke();
      if (s.life > s.max) shooters.splice(i, 1);
    }
    // rain
    rainA += ((opts.rain && !reduced ? 1 : 0) - rainA) * Math.min(1, dt * 1.5);
    if (rainA > 0.02) {
      c.strokeStyle = '#D7E6EE'; c.lineWidth = 1.2; c.lineCap = 'round';
      for (const d of drops) {
        d.y += d.v * dt; d.x -= d.v * 0.12 * dt;
        if (d.y > H + 20) Object.assign(d, newDrop(false));
        c.globalAlpha = d.a * rainA;
        c.beginPath(); c.moveTo(d.x, d.y); c.lineTo(d.x - d.l * 0.12, d.y + d.l); c.stroke();
      }
      c.globalAlpha = 1;
    }
    // fireworks — self-driven only while the SFX engine is silent
    if (opts.fireworks !== 'off' && !FX.live() && now > nextSelf) {
      launch(rand(0.8, 1.2));
      nextSelf = now + (opts.fireworks === 'party' ? rand(450, 1100) : rand(2600, 6000));
    }
    c.globalCompositeOperation = 'lighter';
    for (let i = rockets.length - 1; i >= 0; i--) {
      const r = rockets[i]; r.t += dt;
      const k = Math.min(1, r.t / r.dur), e = 1 - (1 - k) * (1 - k);
      const x = r.sx + (r.tx - r.sx) * e, y = r.sy + (r.ty - r.sy) * e;
      r.trail.push([x, y]); if (r.trail.length > 10) r.trail.shift();
      for (let j = 0; j < r.trail.length; j++) { c.globalAlpha = j / r.trail.length * 0.8; c.fillStyle = '#FFE08A'; c.fillRect(r.trail[j][0] - 1, r.trail[j][1] - 1, 2.2, 2.2); }
      if (k >= 1) { burst(x, y); rockets.splice(i, 1); }
    }
    const drag = Math.pow(0.985, dt * 60);
    for (let i = parts.length - 1; i >= 0; i--) {
      const p = parts[i]; p.life += dt;
      if (p.life >= p.max) { parts.splice(i, 1); continue; }
      p.vx *= drag; p.vy = p.vy * drag + 70 * dt; p.x += p.vx * dt; p.y += p.vy * dt;
      const a = 1 - p.life / p.max;
      c.globalAlpha = a * (0.75 + 0.25 * Math.sin(p.life * 40 + i));
      c.fillStyle = p.c; c.beginPath(); c.arc(p.x, p.y, p.r * (0.6 + a * 0.6), 0, 6.283); c.fill();
    }
    c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
  }
  resize();
  addEventListener('resize', resize);
  requestAnimationFrame(frame);
  FX.onLaunch((fl, pan, force) => launch(fl, pan, force));
  return {
    set(o) { Object.assign(opts, o); if ('fireworks' in o) FX.mode(o.fireworks); },
    // a volley for big moments: with sound when the effects engine is running, picture-only otherwise
    show(n = 5) {
      if (FX.salvo(n)) return;
      for (let i = 0; i < n; i++) setTimeout(() => launch(rand(0.6, 1), null, true), i * rand(140, 260));
    },
  };
})();

/* ---------------------------------------------------------
   Floating balloons & hearts
   --------------------------------------------------------- */
const Floaters = (() => {
  const root = $('#floaters');
  const BCOL = ['#FFB3C7', '#FFE08A', '#8CC9C2', '#A9AADB', '#FFD1A6', '#FF8FB1', '#E2546B'];
  let timer = null, cfg = {}, lastAutoPop = 0;
  // Pop a balloon: snap sound, a puff of confetti in its colour, gone.
  function pop(el, auto) {
    if (el.classList.contains('pop')) return;
    const r = el.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height * 0.45;
    FX.pop(clamp(x / innerWidth * 2 - 1, -0.9, 0.9));
    Confetti.burst(x, y, auto ? 16 : 26, 0.45, [el.dataset.col, el.dataset.col, '#ffffff']);
    if (!auto) buzz(12);
    el.style.animationPlayState = 'paused';
    el.classList.add('pop');
    setTimeout(() => el.remove(), 180);
  }
  function balloon(big) {
    const el = document.createElement('div'); el.className = 'balloon';
    const col = pick(BCOL), s = big ? rand(1, 1.4) : rand(0.6, 1.1), dur = big ? rand(6, 9) : rand(11, 17);
    el.dataset.col = col;
    el.style.cssText = `left:${rand(2, 92)}vw;width:${46 * s}px;height:${56 * s}px;--dur:${dur}s;--sw:${rand(10, 34)}px;` +
      `background:radial-gradient(circle at 35% 30%,rgba(255,255,255,.55),${col} 38%,${col});opacity:${big ? 1 : 0.85}`;
    el.innerHTML = `<i style="background:${col}"></i>`;
    root.appendChild(el);
    el.addEventListener('animationend', () => el.remove());
    // some balloons burst on their own somewhere in the middle of the screen (never two at once)
    if (Math.random() < (big ? 0.5 : 0.3)) {
      setTimeout(() => {
        const now = performance.now();
        if (!el.isConnected || document.hidden || now - lastAutoPop < (big ? 900 : 2200)) return;
        lastAutoPop = now; pop(el, true);
      }, dur * rand(0.3, 0.65) * 1000);
    }
  }
  function heart() {
    const el = document.createElement('div'); el.className = 'fheart';
    const s = rand(14, 28);
    el.style.cssText = `left:${rand(2, 95)}vw;width:${s}px;height:${s}px;--dur:${rand(9, 15)}s;--sw:${rand(8, 26)}px;opacity:${rand(0.55, 0.95)}`;
    el.innerHTML = `<svg viewBox="0 0 24 24"><path d="M12 21s-7.5-4.6-9.6-9.2C.8 8.3 3 4.5 6.6 4.5c2.2 0 3.6 1.3 5.4 3.3 1.8-2 3.2-3.3 5.4-3.3 3.6 0 5.8 3.8 4.2 7.3C19.5 16.4 12 21 12 21z" fill="${pick(['#FFB3C7', '#FFE08A', '#FF8FB1', '#ffffff'])}"/></svg>`;
    root.appendChild(el);
    el.addEventListener('animationend', () => el.remove());
  }
  return {
    set(c = {}) {
      cfg = c; clearInterval(timer);
      if (reduced || (!c.balloons && !c.hearts)) return;
      timer = setInterval(() => {
        if (document.hidden || root.childElementCount > 28) return;
        if (c.balloons && c.hearts) (Math.random() < 0.45 ? balloon : heart)(); else if (c.balloons) balloon(); else heart();
      }, c.rate || 1500);
    },
    release(n) { for (let i = 0; i < n; i++) setTimeout(() => balloon(true), i * 140); },
    // tap-to-pop: called for taps that didn't land on a button
    hit(x, y) {
      const bs = $$('.balloon:not(.pop)', root);
      for (let i = bs.length - 1; i >= 0; i--) {
        const r = bs[i].getBoundingClientRect();
        if (x > r.left - 10 && x < r.right + 10 && y > r.top - 10 && y < r.bottom + 6) { pop(bs[i], false); return true; }
      }
      return false;
    },
  };
})();

/* ---------------------------------------------------------
   Confetti
   --------------------------------------------------------- */
const Confetti = (() => {
  const cv = $('#confetti'), c = cv.getContext('2d');
  let W, H, dpr, ps = [], running = false, last = 0;
  const COLS = ['#FFE08A', '#FFB3C7', '#8CC9C2', '#A9AADB', '#FFD1A6', '#ffffff', '#FF8FB1', '#E2546B'];
  function resize() { dpr = Math.min(devicePixelRatio || 1, 2); W = innerWidth; H = innerHeight; cv.width = W * dpr; cv.height = H * dpr; c.setTransform(dpr, 0, 0, dpr, 0, 0); }
  resize(); addEventListener('resize', resize);
  function piece(x, y, vx, vy, cols = COLS) {
    return { x, y, vx, vy, w: rand(6, 11), h: rand(8, 15), rot: Math.random() * 6.28, vr: rand(-10, 10), c: pick(cols), life: 0, max: rand(3, 5), circle: Math.random() < 0.25, flip: Math.random() * 6.28 };
  }
  function run() { if (!running) { running = true; last = performance.now(); requestAnimationFrame(step); } }
  function step(now) {
    const dt = Math.max(0, Math.min(0.04, (now - last) / 1000)); last = now;
    c.clearRect(0, 0, W, H);
    for (let i = ps.length - 1; i >= 0; i--) {
      const p = ps[i]; p.life += dt;
      p.vx *= Math.pow(0.985, dt * 60); p.vy = Math.min(p.vy + 520 * dt, 230);
      p.x += p.vx * dt + Math.sin(p.life * 3 + p.flip) * 20 * dt; p.y += p.vy * dt; p.rot += p.vr * dt;
      if (p.y > H + 30 || p.life > p.max) { ps.splice(i, 1); continue; }
      c.save(); c.translate(p.x, p.y); c.rotate(p.rot); c.scale(1, Math.cos(p.life * 6 + p.flip));
      c.globalAlpha = Math.min(1, (p.max - p.life) * 2); c.fillStyle = p.c;
      if (p.circle) { c.beginPath(); c.arc(0, 0, p.w / 2, 0, 6.283); c.fill(); } else c.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      c.restore();
    }
    if (ps.length) requestAnimationFrame(step); else { running = false; c.clearRect(0, 0, W, H); }
  }
  return {
    burst(x = W / 2, y = H / 2, n = 90, power = 1, cols) {
      n = reduced ? Math.round(n / 4) : n;
      for (let i = 0; i < n; i++) { const a = rand(-Math.PI, 0), s = rand(250, 720) * power; ps.push(piece(x, y, Math.cos(a) * s * 0.8, Math.sin(a) * s, cols)); }
      run();
    },
    rain(sec = 3, perTick = 6) {
      const t0 = performance.now();
      const iv = setInterval(() => {
        if (performance.now() - t0 > sec * 1000) return clearInterval(iv);
        for (let i = 0; i < (reduced ? 1 : perTick); i++) ps.push(piece(Math.random() * W, -20, rand(-40, 40), rand(60, 160)));
        run();
      }, 90);
    },
  };
})();

/* ---------------------------------------------------------
   Screen router
   --------------------------------------------------------- */
/* ---------------------------------------------------------
   One-page fit: if a screen's content is taller than the window,
   shrink it to fit so nothing ever needs scrolling.
   --------------------------------------------------------- */
let fitScale = 1;
function fitScreen(name = current) {
  const el = name && document.querySelector("#s-" + name + " .fit");
  if (!el) { fitScale = 1; return; }
  const avail = el.parentElement.clientHeight, h = el.offsetHeight;
  const k = h > avail + 1 ? Math.max(0.5, avail / h) : 1;
  if (Math.abs(k - (el._k || 1)) > 0.003) { el._k = k; el.style.transform = k < 1 ? "scale(" + k.toFixed(4) + ")" : ""; }
  if (name === current) fitScale = k;
}
const fitRO = new ResizeObserver(() => fitScreen());
document.querySelectorAll(".fit").forEach(el => fitRO.observe(el));
addEventListener("resize", () => fitScreen());

const SCREENS = ['countdown', 'wish', 'password', 'quiz', 'museum', 'magazine', 'game', 'cake', 'letter', 'thanks'];
const Screens = {};
let current = null, chain = Promise.resolve();
function go(name) { chain = chain.then(() => doGo(name)).catch(e => console.error(e)); return chain; }
async function doGo(name) {
  if (name === current) return;
  const prev = current;
  if (prev) {
    const pel = $('#s-' + prev);
    pel.classList.remove('show');
    try { Screens[prev]?.leave?.(); } catch (e) { console.error(e); }
    await wait(600);
    pel.hidden = true;
  }
  current = name;
  document.body.dataset.screen = name;
  const el = $('#s-' + name);
  el.hidden = false; el.scrollTop = 0;
  fitScreen(name);
  FX.level(name === 'letter' ? 0.35 : 1);
  Vol.level(name === 'letter' ? 0.6 : 1); // softer song while she reads
  try { Screens[name]?.enter?.(); } catch (e) { console.error(e); }
  requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('show')));
}

/* =========================================================
   1. COUNTDOWN + music player
   ========================================================= */
const fmtTime = s => { s = Math.max(0, Math.floor(s || 0)); return num(`${Math.floor(s / 60)}:${pad2(s % 60)}`); };
const Player = (() => {
  const box = $('#player'), lyr = $('#pl-lyric'), fill = $('#pl-fill'), bar = $('#pl-bar');
  let li = -2;
  function lyricAt(time) { let k = -1; for (let i = 0; i < LYRICS.length; i++) { if (LYRICS[i][0] <= time + 0.05) k = i; else break; } return k; }
  function update() {
    if (current !== 'countdown') return;
    const d = music.duration || 138.8, ct = music.currentTime || 0;
    fill.style.width = (ct / d * 100) + '%';
    $('#pl-cur').textContent = fmtTime(ct);
    $('#pl-dur').textContent = fmtTime(Math.round(d));
    const k = lyricAt(ct);
    if (k !== li) {
      li = k;
      lyr.classList.add('swap');
      setTimeout(() => { lyr.textContent = k < 0 ? '♪ ♪ ♪' : LYRICS[k][1]; lyr.classList.remove('swap'); }, 200);
    }
  }
  function sync() { box.classList.toggle('playing', !music.paused); update(); }
  music.addEventListener('timeupdate', update);
  music.addEventListener('play', sync); music.addEventListener('pause', sync);
  music.addEventListener('loadedmetadata', update);
  $('#pl-play').addEventListener('click', () => {
    if (music.paused) { state.userPaused = false; if (state.muted) setMuted(false); else playMusic(); }
    else { state.userPaused = true; pauseMusic(0.6); }
  });
  let seeking = false;
  const seek = e => { const r = bar.getBoundingClientRect(); const k = clamp((e.clientX - r.left) / r.width, 0, 1); if (music.duration) music.currentTime = k * music.duration; update(); };
  bar.addEventListener('pointerdown', e => { seeking = true; bar.setPointerCapture(e.pointerId); seek(e); });
  bar.addEventListener('pointermove', e => { if (seeking) seek(e); });
  bar.addEventListener('pointerup', () => { seeking = false; });
  onLang(update);
  return { update, sync };
})();

Screens.countdown = {
  timer: null,
  enter() {
    Sky.set({ stars: true, shooting: true, rain: true, fireworks: 'calm' });
    Floaters.set({ balloons: true, hearts: true, rate: 1500 });
    this.tick(); this.timer = setInterval(() => this.tick(), 1000);
    Player.sync();
  },
  leave() { clearInterval(this.timer); },
  tick() {
    const ms = TARGET - Date.now();
    if (ms <= 0) { clearInterval(this.timer); this.show(0); if (current === 'countdown') go('wish'); return; }
    this.show(ms);
  },
  show(ms) {
    const s = Math.floor(ms / 1000);
    const set = (id, v) => { const el = $(id); if (el.textContent === v) return; el.textContent = v; el.classList.remove('tick'); void el.offsetWidth; el.classList.add('tick'); };
    set('#cd-d', num(pad2(Math.floor(s / 86400))));
    set('#cd-h', num(pad2(Math.floor(s / 3600) % 24)));
    set('#cd-m', num(pad2(Math.floor(s / 60) % 60)));
    set('#cd-s', num(pad2(s % 60)));
  },
};
onLang(() => { if (current === 'countdown') Screens.countdown.tick(); });
$('#cd-gift').addEventListener('click', () => {
  if (Date.now() < TARGET) {
    toast(t('cd_toast'));
    // test mode only: carry on to the gift screen so the rest can be tried
    if (DEV) setTimeout(() => { if (current === 'countdown') go('wish'); }, 1700);
    const g = $('#cd-gift'); g.classList.remove('wiggle'); g.classList.add('shake');
    setTimeout(() => { g.classList.remove('shake'); g.classList.add('wiggle'); }, 520);
  } else go('wish');
});

/* =========================================================
   2. WISH — gift opening
   ========================================================= */
Screens.wish = {
  timers: [], opened: false,
  root: $('#s-wish .wish'),
  later(ms, fn) { this.timers.push(setTimeout(fn, ms)); },
  enter() {
    this.reset();
    Sky.set({ stars: true, shooting: false, rain: true, fireworks: 'off' });
    Floaters.set({});
  },
  leave() { this.timers.forEach(clearTimeout); this.timers = []; },
  reset() {
    this.leave(); this.opened = false;
    this.root.classList.remove('opened', 'card-in', 'done');
    $$('.wl', this.root).forEach(l => l.classList.remove('in', 'written'));
    $('.w-continue', this.root).classList.remove('in');
  },
  open() {
    if (this.opened) return;
    this.opened = true;
    state.userPaused = false; playMusic();
    FX.party(14); FX.popper(); buzz([30, 40, 30]);
    this.root.classList.add('opened');
    this.later(450, () => {
      Sky.set({ rain: false, fireworks: 'party', shooting: true });
      Sky.show(5);
      Confetti.burst(innerWidth / 2, innerHeight * 0.55, 150, 1.15);
    });
    this.later(1200, () => this.root.classList.add('card-in'));
    this.later(2100, () => this.root.classList.add('done'));
    $$('.wl', this.root).forEach(l => this.later(parseFloat(l.dataset.at) * 1000, () => l.classList.add('in')));
    this.later(6500, () => Confetti.rain(2.5, 4));
    this.later(8000, () => Floaters.set({ balloons: true, hearts: true, rate: 1000 }));
    this.later(15000, () => Sky.set({ fireworks: 'calm' }));
    this.later(20000, () => $('.w-continue', this.root).classList.add('in'));
  },
};
$('#wish-gift').addEventListener('click', () => Screens.wish.open());
// split the big words into single letters so they can bounce in one by one
$$('#s-wish .split').forEach(el => {
  const txt = el.textContent;
  el.setAttribute('aria-label', txt);
  el.innerHTML = [...txt].map((ch, k) => `<span class="ch" aria-hidden="true" style="--k:${k}">${ch}</span>`).join('');
});
$$('#s-wish .wl.script').forEach(l => l.addEventListener('animationend', () => l.classList.add('written')));
$('#s-wish .w-continue').addEventListener('click', () => go('password'));

/* =========================================================
   3. PASSWORD — the proposal date
   ========================================================= */
// Reads almost any way of writing a date (EN / BN digits, month names).
// Returns every plausible {d, m, y} reading, best guess first.
function parseDate(raw) {
  let s = String(raw || '').normalize('NFC').toLowerCase().trim();
  s = s.replace(/[০-৯]/g, ch => String(BN_DIGITS.indexOf(ch)));
  const fullYear = y => (String(y).length <= 2 ? (+y < 50 ? 2000 + +y : 1900 + +y) : +y);
  const valid = o => o.m >= 1 && o.m <= 12 && o.d >= 1 && o.d <= 31 && o.y >= 1900 && o.y <= 2100;

  let month = null;
  const EN = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];
  for (const w of s.match(/[a-z]+/g) || []) { const i = EN.indexOf(w.slice(0, 3)); if (i >= 0) { month = i + 1; break; } }
  if (!month) {
    const BN = [['জানু'], ['ফেব', 'ফেরু', 'ফেবরু'], ['মার্চ', 'মার্'], ['এপ্রি', 'এপ্রিল'], ['মে'], ['জুন'], ['জুলা'], ['আগ', 'অগা', 'আগস্ট'], ['সেপ্ট', 'সেপ'], ['অক্টো', 'অক্ট'], ['নভে'], ['ডিসে']]
      .map(a => a.map(p => p.normalize('NFC')));
    outer: for (const w of s.split(/[\s,.\-/]+/)) for (let i = 0; i < 12; i++) if (BN[i].some(p => w.startsWith(p))) { month = i + 1; break outer; }
  }
  const nums = s.match(/\d+/g) || [];
  const out = [];
  const add = (d, m, y) => { const o = { d: +d, m: +m, y: fullYear(y) }; if (valid(o)) out.push(o); };

  if (month) {
    const yi = nums.findIndex(n => n.length === 4);
    if (yi >= 0) { const rest = nums.filter((_, i) => i !== yi); if (rest.length) add(rest[0], month, nums[yi]); }
    else if (nums.length >= 2) { add(nums[0], month, nums[nums.length - 1]); add(nums[nums.length - 1], month, nums[0]); }
  } else if (nums.length >= 3) {
    const [a, b, c] = nums;
    if (a.length === 4) { add(c, b, a); add(b, c, a); }      // yyyy-mm-dd (or yyyy-dd-mm)
    else { add(a, b, c); add(b, a, c); }                       // dd-mm-yyyy (or US mm-dd-yyyy)
  } else if (nums.length === 1 && nums[0].length >= 5 && nums[0].length <= 8) {
    const n = nums[0], L = n.length;
    for (const yl of [4, 2]) {                                 // ddmmyyyy / dmyy … and yyyymmdd
      const body = L - yl;
      for (let dl = 1; dl <= 2; dl++) {
        const ml = body - dl;
        if (ml < 1 || ml > 2) continue;
        add(n.slice(0, dl), n.slice(dl, dl + ml), n.slice(body));
        add(n.slice(yl + ml, yl + ml + dl), n.slice(yl, yl + ml), n.slice(0, yl));
      }
    }
  }
  return out;
}
const isProposalDate = v => parseDate(v).some(o => o.d === 20 && o.m === 2 && o.y === 2020);

Screens.password = {
  tries: 0, msgKey: null, done: false,
  enter() {
    this.tries = 0; this.msgKey = null; this.done = false;
    $('#pw-input').value = ''; this.msg();
    $('.lock-card').classList.remove('open', 'shake');
    Sky.set({ stars: true, shooting: true, rain: false, fireworks: 'calm' });
    Floaters.set({ hearts: true, rate: 2400 });
    if (matchMedia('(pointer: fine)').matches) setTimeout(() => $('#pw-input').focus({ preventScroll: true }), 700);
  },
  msg(key, cls) {
    if (key !== undefined) { this.msgKey = key; this.cls = cls; }
    const el = $('#pw-msg');
    el.textContent = this.msgKey ? t(this.msgKey) : '';
    el.className = 'pw-msg ' + (this.msgKey ? this.cls : '');
  },
  submit() {
    if (this.done) return;
    const inp = $('#pw-input'), v = inp.value.trim();
    const shake = el => { el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake'); };
    if (!v) { shake(inp); this.msg('pw_empty', 'bad'); return; }
    if (isProposalDate(v)) {
      this.done = true;
      this.msg('pw_ok', 'ok');
      $('.lock-card').classList.add('open');
      FX.ting(); inp.blur(); buzz([20, 40, 20]);
      const r = inp.getBoundingClientRect();
      Confetti.burst(r.left + r.width / 2, r.top, 70, 0.8);
      setTimeout(() => { if (current === 'password') go('quiz'); }, 1500);
    } else {
      this.tries++;
      // tries 1-2: tease, 3-4: proposal hint, 5+: month and year
      this.msg('pw_wrong' + (this.tries >= 5 ? 4 : this.tries >= 3 ? 3 : this.tries), 'bad');
      FX.boop(); shake(inp); shake($('.lock-card'));
    }
  },
};
$('#pw-form').addEventListener('submit', e => { e.preventDefault(); Screens.password.submit(); });
onLang(() => Screens.password.msg());

/* =========================================================
   4. QUIZ
   ========================================================= */
Screens.quiz = {
  i: 0, yes: 0, wrong: new Set(), fb: null, locked: false,
  enter() {
    this.i = 0; this.yes = 0; this.wrong = new Set(); this.fb = null; this.locked = false;
    $('#q-card').hidden = false; $('#quiz-done').hidden = true; $('#s-quiz .howto').hidden = false;
    Sky.set({ stars: true, shooting: true, rain: false, fireworks: 'calm' });
    Floaters.set({ hearts: true, balloons: true, rate: 2200 });
    this.render(true);
    // the museum is next: fetch its code and photos while she answers
    setTimeout(() => {
      warm(['museum.js?v=20261206b', 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js',
        'https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/environments/RoomEnvironment.js'], false);
      warm(PHOTOS.map(p => p.thumb));
    }, 1500);
  },
  render(anim) {
    const q = QUIZ[this.i], L = state.lang;
    $('#q-dots').innerHTML = QUIZ.map((_, k) => `<i class="${k < this.i ? 'done' : k === this.i ? 'cur' : ''}"></i>`).join('');
    $('#q-num').textContent = t('quiz_qnum', { n: num(this.i + 1), total: num(QUIZ.length) });
    $('#q-text').textContent = q.q[L];
    const badges = L === 'bn' ? ['ক', 'খ', 'গ', 'ঘ'] : ['A', 'B', 'C', 'D'];
    const opts = $('#q-opts'); opts.innerHTML = '';
    q.o.forEach((o, k) => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'opt' + (this.wrong.has(k) ? ' wrong' : '') + (this.locked && k === q.a ? ' right' : '');
      if (anim) { b.classList.add('pop-in'); b.style.animationDelay = (180 + k * 80) + 'ms'; b.addEventListener('animationend', () => { b.classList.remove('pop-in'); b.style.animationDelay = ''; }, { once: true }); }
      b.innerHTML = `<span class="badge">${badges[k]}</span><span></span>`;
      b.lastChild.textContent = o[L];
      b.addEventListener('click', () => this.pick(k, b));
      opts.appendChild(b);
    });
    const fb = $('#q-feedback');
    if (!this.fb) { fb.textContent = ''; fb.className = 'q-feedback'; }
    else if (this.fb.type === 'yes') { fb.textContent = t('quiz_yes')[this.fb.k % 5]; fb.className = 'q-feedback yes'; }
    else { fb.textContent = q.oops[L]; fb.className = 'q-feedback no'; }
    if (anim) { const c = $('#q-card'); c.classList.remove('flip'); void c.offsetWidth; c.classList.add('flip'); }
  },
  pick(k, btn) {
    if (this.locked) return;
    const q = QUIZ[this.i];
    if (k === q.a) {
      this.locked = true;
      btn.classList.add('right');
      this.fb = { type: 'yes', k: this.yes++ };
      this.render();
      FX.ting(); buzz(15);
      const r = btn.getBoundingClientRect();
      Confetti.burst(r.left + r.width / 2, r.top + r.height / 2, 60, 0.75);
      setTimeout(() => this.next(), 1500);
    } else {
      this.wrong.add(k);
      this.fb = { type: 'no' };
      FX.boop();
      btn.classList.add('wrong'); btn.classList.remove('shake'); void btn.offsetWidth; btn.classList.add('shake');
      const fb = $('#q-feedback'); fb.textContent = q.oops[state.lang]; fb.className = 'q-feedback no';
    }
  },
  next() {
    if (current !== 'quiz') return;
    this.i++; this.wrong = new Set(); this.fb = null; this.locked = false;
    if (this.i >= QUIZ.length) return this.finish();
    this.render(true);
  },
  finish() {
    $('#q-card').hidden = true; $('#s-quiz .howto').hidden = true; $('#q-dots').innerHTML = QUIZ.map(() => '<i class="done"></i>').join('');
    $('#quiz-done').hidden = false;
    $('#qd-all').textContent = t('quiz_all', { n: num(QUIZ.length) });
    FX.fanfare(); FX.popper(); FX.party(5);
    Confetti.burst(innerWidth / 2, innerHeight * 0.45, 140, 1.1);
    Sky.show(4);
  },
};
onLang(() => {
  if (current !== 'quiz') return;
  if ($('#quiz-done').hidden) Screens.quiz.render(); else $('#qd-all').textContent = t('quiz_all', { n: num(QUIZ.length) });
});
$('#quiz-next').addEventListener('click', () => go('museum'));

/* =========================================================
   5. MUSEUM (three.js, lazy-loaded)
   ========================================================= */
Screens.museum = {
  inst: null, loading: null, failed: false,
  enter() {
    // 'calm' keeps the rockets going: the museum shows them through its skylight
    Sky.set({ fireworks: 'calm', rain: false });
    Floaters.set({});
    // the magazine is next
    setTimeout(() => { loadPageFlip(); warm(Array.from({ length: 10 }, (_, i) => `assets/photos/magazine/${pad2(i + 1)}.jpg`)); }, 4000);
    const intro = $('#m-intro');
    intro.hidden = false; intro.classList.remove('out');
    ['#m-seen', '#m-hint', '#m-view', '#m-sit', '#m-bubble', '#m-end'].forEach(s => { $(s).hidden = true; });
    const btn = $('#m-enter');
    if (this.inst) { this.inst.reset(); this.inst.start(); setKey(btn, 'm_enter'); btn.disabled = false; return; }
    setKey(btn, 'm_loading'); btn.disabled = true; $('#m-error').hidden = true;
    this.load();
  },
  leave() { this.inst?.stop(); },
  load() {
    if (this.loading) return this.loading;
    this.loading = (async () => {
      try {
        const mod = await import('./museum.js?v=20261206b');
        this.inst = await mod.createMuseum({
          mount: $('#museum-mount'), photos: PHOTOS, t, num, lang: () => state.lang, onLang, FX, toast,
          onExit: () => go('magazine'),
        });
        if (current === 'museum') { this.inst.start(); setKey($('#m-enter'), 'm_enter'); $('#m-enter').disabled = false; }
      } catch (e) {
        console.error('Museum failed to load', e);
        this.loading = null;
        $('#m-enter').hidden = true; $('#m-error').hidden = false;
      }
    })();
    return this.loading;
  },
};
$('#m-enter').addEventListener('click', () => {
  const intro = $('#m-intro'); intro.classList.add('out');
  setTimeout(() => { intro.hidden = true; }, 700);
  Screens.museum.inst?.begin();
});
$('#m-skip').addEventListener('click', () => go('magazine'));

/* =========================================================
   6. MAGAZINE (StPageFlip)
   ========================================================= */
let pageFlipLib = null;
function loadPageFlip() {
  if (!pageFlipLib) pageFlipLib = new Promise(res => {
    if (window.St?.PageFlip) return res(true);
    const s = document.createElement('script');
    s.src = 'https://cdn.jsdelivr.net/npm/page-flip@2.0.7/dist/js/page-flip.browser.js';
    s.onload = () => res(!!window.St?.PageFlip); s.onerror = () => res(false);
    document.head.appendChild(s);
  });
  return pageFlipLib;
}
function magazinePages() {
  const P = 'assets/photos/magazine/';
  const folio = n => `<div class="folio"><span>Monu · 07.12.2026</span><span>${pad2(n)}</span></div>`;
  const img = (n, extra = '') => `<img src="${P}${pad2(n)}.jpg" alt="" draggable="false" ${extra}>`;
  return [
    `<div class="page" data-density="hard"><div class="pg p-cover">${img(1)}<div class="shade"></div>
      <div class="mast">MONU</div><div class="vert">BIRTHDAY EDITION · 07.12.2026</div>
      <div class="side s1"><b data-i18n="mc_s1a"></b><span data-i18n="mc_s1b"></span></div>
      <div class="side s2"><b data-i18n="mc_s2a"></b><span data-i18n="mc_s2b"></span></div>
      <div class="hb">Happy Birthday</div><div class="tag">The girl who makes every season golden</div>
      <div class="special" data-i18n="mc_special"></div><div class="issue">ISSUE NO. 1 · BY HONU</div><div class="barcode"><i></i></div></div></div>`,
    `<div class="page"><div class="pg p-letter"><p class="kicker">Editor's Letter</p><div class="thumb">${img(10)}</div>
      <p class="dear" data-i18n="ml_dear"></p><p class="body-t lead" data-i18n="ml_p1"></p><p class="body-t" data-i18n="ml_p2"></p><p class="body-t" data-i18n="ml_p3"></p>
      <p class="sig">Honu</p><p class="role">EDITOR-IN-CHIEF, FOREVER</p>${folio(2)}</div></div>`,
    `<div class="page"><div class="pg p-full">${img(2)}<div class="cap"><p class="kicker">Look 01</p><h3 class="serif-h">Lady in Red</h3><p class="body-t" data-i18n="m3"></p></div>${folio(3)}</div></div>`,
    `<div class="page"><div class="pg p-split"><div class="ph">${img(3)}</div><div class="qt"><div class="mark">“</div><p class="quote" data-i18n="m4_q"></p><p class="by" data-i18n="m4_by"></p></div>${folio(4)}</div></div>`,
    `<div class="page"><div class="pg p-land"><p class="kicker">Travel</p><div class="ph">${img(4)}</div><h3 class="serif-h" data-i18n="m5_h"></h3><p class="body-t" data-i18n="m5_p"></p><div class="rule"></div>${folio(5)}</div></div>`,
    `<div class="page"><div class="pg p-land dark"><p class="kicker">Street Style</p><div class="ph">${img(5)}</div><h3 class="serif-h" data-i18n="m6_h"></h3><p class="body-t" data-i18n="m6_p"></p><div class="rule"></div>${folio(6)}</div></div>`,
    `<div class="page"><div class="pg p-list"><p class="kicker">The List</p><h3 class="serif-h">Why I love you</h3><ol>${[1, 2, 3, 4, 5, 6].map(i => `<li><span data-i18n="m7_${i}"></span></li>`).join('')}</ol>${folio(7)}</div></div>`,
    `<div class="page"><div class="pg p-full">${img(6)}<div class="cap top"><p class="kicker">Look 02</p><h3 class="serif-h">Bloom</h3><p class="body-t" data-i18n="m8"></p></div>${folio(8)}</div></div>`,
    `<div class="page"><div class="pg p-frame"><div class="fr">${img(7)}</div><p class="ttl">My Queen</p><p class="body-t" data-i18n="m9"></p>${folio(9)}</div></div>`,
    `<div class="page"><div class="pg p-full">${img(8)}<div class="cap"><p class="kicker">Look 03</p><h3 class="serif-h">Winter Glow</h3><p class="body-t" data-i18n="m10"></p></div>${folio(10)}</div></div>`,
    `<div class="page"><div class="pg p-split"><div class="ph">${img(9)}</div><div class="qt"><div class="mark">“</div><p class="quote" data-i18n="m11_q"></p><p class="by" data-i18n="m11_by"></p></div>${folio(11)}</div></div>`,
    `<div class="page" data-density="hard"><div class="pg p-back"><p class="hb">Happy Birthday</p><p class="mast">MONU</p><p class="body-t" data-i18n="m12"></p><p class="heart">💛</p><p class="made">MADE WITH LOVE BY HONU · 07.12.2026</p></div></div>`,
  ].join('');
}
const PAGE_COUNT = 12;
Screens.magazine = {
  pf: null, idx: 0, portrait: true, simple: false, size: '',
  enter() {
    this.idx = 0; this.size = '';
    $('#mag-onward').hidden = true;
    Sky.set({ stars: true, shooting: true, rain: false, fireworks: 'calm' });
    Floaters.set({ hearts: true, rate: 3000 });
    this.build();
  },
  leave() { /* keep the book; rebuilt on next enter */ },
  async build() {
    const ok = await loadPageFlip();
    if (current !== 'magazine') return;
    const stage = $('#mag-stage');
    const sw = stage.clientWidth, sh = stage.clientHeight, R = 1.36;
    const portrait = innerWidth <= 820 || sw < sh * 1.15;
    const pw = Math.floor(portrait ? Math.min(sw * 0.94, sh / R) : Math.min(sw * 0.96 / 2, sh / R));
    const ph = Math.floor(pw * R);
    const sizeKey = `${pw}x${ph}x${portrait}`;
    if (sizeKey === this.size) return;
    this.size = sizeKey;
    if (this.pf) { try { this.idx = this.pf.getCurrentPageIndex(); this.pf.destroy(); } catch (e) {} this.pf = null; }
    this.portrait = portrait;
    stage.innerHTML = `<div class="book" id="book" style="width:${portrait ? pw : pw * 2}px;height:${ph}px;--u:${pw / 100}px">${magazinePages()}</div>`;
    applyI18n(stage);
    const book = $('#book');
    this.simple = !ok;
    if (ok) {
      this.pf = new window.St.PageFlip(book, {
        width: pw, height: ph, size: 'fixed', showCover: true, usePortrait: portrait, autoSize: false,
        maxShadowOpacity: 0.45, mobileScrollSupport: false, flippingTime: 850, startPage: this.idx, drawShadow: true,
      });
      this.pf.loadFromHTML(book.querySelectorAll('.page'));
      this.pf.on('flip', e => { this.idx = e.data; this.update(); });
      this.pf.on('changeState', e => { if (e.data === 'flipping') FX.rustle(); });
    } else {
      book.classList.add('simple');
      this.showSimple();
    }
    this.update();
  },
  showSimple() { $$('#book .page').forEach((p, i) => p.classList.toggle('cur', i === this.idx)); },
  go(dir) {
    if (this.pf) { dir > 0 ? this.pf.flipNext() : this.pf.flipPrev(); return; }
    const n = clamp(this.idx + dir, 0, PAGE_COUNT - 1);
    if (n !== this.idx) { this.idx = n; FX.rustle(); this.showSimple(); this.update(); }
  },
  update() {
    const i = this.idx;
    let label;
    if (this.portrait || this.simple || i === 0 || i >= PAGE_COUNT - 1) label = num(i + 1);
    else { const a = i % 2 ? i + 1 : i; label = num(a) + '–' + num(a + 1); }
    $('#mag-count').textContent = `${label} / ${num(PAGE_COUNT)}`;
    $('#mag-onward').hidden = i < PAGE_COUNT - 1;
  },
};
$('#mag-prev').addEventListener('click', () => Screens.magazine.go(-1));
$('#mag-next').addEventListener('click', () => Screens.magazine.go(1));
$('#mag-onward').addEventListener('click', () => go('game'));
onLang(() => { if (current === 'magazine') Screens.magazine.update(); });
let magResize = 0;
addEventListener('resize', () => { clearTimeout(magResize); magResize = setTimeout(() => { if (current === 'magazine') Screens.magazine.build(); }, 250); });

/* =========================================================
   7. GAME — Catch My Love
   ========================================================= */
const Game = (() => {
  const cv = $('#game-canvas'), c = cv.getContext('2d');
  const GOAL = 20;
  let W = 0, H = 0, dpr = 1, running = false, raf = 0, last = 0;
  let items = [], sparks = [], score = 0, bx = 0, tx = 0, bw = 120, bh = 66, by = 0, spawnT = 0.6, speedF = 1, shakeT = 0, won = false;
  const keys = { l: false, r: false };

  function resize() {
    if (!cv.offsetWidth) return;
    W = cv.offsetWidth; H = cv.offsetHeight; dpr = Math.min(devicePixelRatio || 1, 2);
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); c.setTransform(dpr, 0, 0, dpr, 0, 0);
    bw = clamp(W * 0.26, 100, 160); bh = bw * 0.56;
    const sab = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--sab')) || 0;
    by = H - bh - 26 - sab;
    bx = clamp(bx || W / 2, bw / 2, W - bw / 2); tx = clamp(tx || bx, bw / 2, W - bw / 2);
  }
  function setScoreUI(bump) {
    $('#g-score').textContent = `${num(score)} / ${num(GOAL)}`;
    $('#g-bar').style.width = (score / GOAL * 100) + '%';
    if (bump) { const b = $('#g-score-box'); b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump'); }
  }
  let lineTm = 0;
  function line(txt) {
    const el = $('#g-line'); el.textContent = txt; el.classList.add('on');
    clearTimeout(lineTm); lineTm = setTimeout(() => el.classList.remove('on'), 1400);
  }
  function spawn() {
    const r = Math.random(), type = r < 0.065 ? 'rose' : r < 0.28 ? 'bad' : 'heart';
    const R = clamp(W * 0.05, 19, 28);
    items.push({ type, r: R, x: R + Math.random() * (W - 2 * R), y: -R, rot: rand(-0.4, 0.4), vr: rand(-1.4, 1.4), vy: H * (0.25 + score * 0.0055) * speedF * rand(0.85, 1.15), wob: Math.random() * 6 });
  }
  function catchIt(it) {
    if (it.type === 'bad') {
      score = Math.max(0, score - 1); FX.boop(); shakeT = 0.35; line(pick(t('g_bad')));
      try { navigator.vibrate?.(50); } catch (e) {}
    } else {
      score = Math.min(GOAL, score + (it.type === 'rose' ? 3 : 1));
      it.type === 'rose' ? FX.tingHi() : FX.ting();
      for (let i = 0; i < (it.type === 'rose' ? 22 : 12); i++) sparks.push({ x: it.x, y: by, vx: rand(-160, 160), vy: rand(-280, -60), life: 0, max: rand(0.5, 0.9), c: pick(['#FFE08A', '#FFB3C7', '#ffffff', '#FF8FB1']) });
      if (it.type === 'rose' || Math.random() < 0.3) line(pick(t('g_lines')));
    }
    setScoreUI(true);
    if (score >= GOAL && !won) win();
  }
  function win() {
    won = true;
    FX.fanfare(); FX.popper(); FX.party(8); buzz([30, 40, 30]);
    Confetti.rain(3.5, 7); Sky.show(7);
    setTimeout(() => { if (current === 'game') $('#g-win').hidden = false; }, 1200);
  }
  function update(dt) {
    if (keys.l) tx -= 600 * dt;
    if (keys.r) tx += 600 * dt;
    tx = clamp(tx, bw / 2, W - bw / 2);
    bx += (tx - bx) * Math.min(1, dt * 18);
    if (!won) { spawnT -= dt; if (spawnT <= 0) { spawn(); spawnT = Math.max(0.72, 1.15 - score * 0.012) / Math.sqrt(speedF); } }
    for (let i = items.length - 1; i >= 0; i--) {
      const it = items[i];
      it.y += it.vy * dt; it.rot += it.vr * dt; it.wob += dt * 2; it.x += Math.sin(it.wob) * 14 * dt;
      if (!won && it.y + it.r * 0.3 >= by && it.y - it.r < by + bh * 0.45 && Math.abs(it.x - bx) < bw / 2 - it.r * 0.1) { items.splice(i, 1); catchIt(it); continue; }
      if (it.y - it.r > H) { items.splice(i, 1); if (it.type !== 'bad') speedF = Math.max(0.72, speedF - 0.05); }
    }
    speedF += (1 - speedF) * dt * 0.04;
    for (let i = sparks.length - 1; i >= 0; i--) { const s = sparks[i]; s.life += dt; s.vy += 500 * dt; s.x += s.vx * dt; s.y += s.vy * dt; if (s.life > s.max) sparks.splice(i, 1); }
    shakeT = Math.max(0, shakeT - dt);
  }
  function heartPath(s) {
    c.beginPath(); c.moveTo(0, s * 0.34);
    c.bezierCurveTo(-s * 0.62, -s * 0.08, -s * 0.36, -s * 0.66, 0, -s * 0.26);
    c.bezierCurveTo(s * 0.36, -s * 0.66, s * 0.62, -s * 0.08, 0, s * 0.34);
    c.closePath();
  }
  function drawHeart(s, a, b) {
    const g = c.createLinearGradient(-s / 2, -s / 2, s / 2, s / 2); g.addColorStop(0, a); g.addColorStop(1, b);
    heartPath(s); c.fillStyle = g; c.fill();
    c.lineWidth = 2; c.strokeStyle = 'rgba(255,255,255,.7)'; c.stroke();
    c.fillStyle = 'rgba(255,255,255,.55)'; c.beginPath(); c.ellipse(-s * 0.2, -s * 0.24, s * 0.09, s * 0.05, -0.6, 0, 6.283); c.fill();
  }
  function drawItem(it) {
    const s = it.r * 2;
    c.save(); c.translate(it.x, it.y); c.rotate(it.rot);
    if (it.type === 'heart') drawHeart(s, '#FFE08A', '#FF9FBD');
    else if (it.type === 'rose') {
      const g = c.createRadialGradient(0, 0, 0, 0, 0, s * 0.8); g.addColorStop(0, 'rgba(255,179,199,.6)'); g.addColorStop(1, 'rgba(255,179,199,0)');
      c.fillStyle = g; c.beginPath(); c.arc(0, 0, s * 0.8, 0, 6.283); c.fill();
      c.font = `${s * 0.95}px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillText('🌹', 0, s * 0.04);
    } else {
      const zig = [[0, -0.3], [-0.1, -0.12], [0.08, 0.02], [-0.06, 0.16], [0, 0.36]];
      for (const side of [-1, 1]) {
        c.save(); c.beginPath(); c.moveTo(side * s, -s); c.lineTo(0, -s);
        zig.forEach(([x, y]) => c.lineTo(x * s, y * s)); c.lineTo(0, s); c.lineTo(side * s, s); c.closePath(); c.clip();
        c.translate(side * 3, 0); c.rotate(side * 0.12);
        drawHeart(s, '#B39DDB', '#6B4BA8'); c.restore();
      }
    }
    c.restore();
  }
  function rr(x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
  function drawBasket() {
    const w = bw, h = bh, bot = w * 0.78;
    c.save(); c.translate(bx, by);
    c.fillStyle = 'rgba(10,18,36,.25)'; c.beginPath(); c.ellipse(0, h + 8, bot * 0.55, 7, 0, 0, 6.283); c.fill();
    c.beginPath(); c.moveTo(-w / 2, 0); c.lineTo(w / 2, 0); c.lineTo(bot / 2, h); c.quadraticCurveTo(0, h + 7, -bot / 2, h); c.closePath();
    const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#DDA56B'); g.addColorStop(1, '#A56C3A'); c.fillStyle = g; c.fill();
    c.save(); c.clip();
    for (let yy = 0, k = 0; yy < h + 8; yy += 9, k++) for (let xx = -w / 2, j = 0; xx < w / 2; xx += 11, j++) {
      c.fillStyle = (k + j) % 2 ? 'rgba(255,232,196,.22)' : 'rgba(96,54,22,.2)'; c.fillRect(xx, yy, 11, 9);
    }
    c.strokeStyle = 'rgba(110,64,30,.5)'; c.lineWidth = 1.5;
    for (let yy = 9; yy < h; yy += 9) { c.beginPath(); c.moveTo(-w / 2, yy); c.lineTo(w / 2, yy); c.stroke(); }
    c.restore();
    c.fillStyle = '#8B5A2B'; rr(-w / 2 - 6, -8, w + 12, 15, 7.5); c.fill();
    c.fillStyle = 'rgba(255,214,160,.7)'; rr(-w / 2, -6, w, 4, 2); c.fill();
    const lw = w * 0.5, lh = h * 0.38;
    c.fillStyle = '#FFB3C7'; rr(-lw / 2, h * 0.3, lw, lh, lh / 2); c.fill();
    c.lineWidth = 2; c.strokeStyle = '#fff'; c.stroke();
    c.fillStyle = '#9C1C45'; c.font = `700 ${Math.round(lh * 0.58)}px Poppins, sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText('Monu', 0, h * 0.3 + lh / 2 + 1);
    c.restore();
  }
  function draw() {
    c.clearRect(0, 0, W, H);
    c.save();
    if (shakeT > 0) c.translate(rand(-7, 7) * shakeT / 0.35, rand(-5, 5) * shakeT / 0.35);
    items.forEach(drawItem);
    drawBasket();
    for (const s of sparks) { c.globalAlpha = 1 - s.life / s.max; c.fillStyle = s.c; c.beginPath(); c.arc(s.x, s.y, 3, 0, 6.283); c.fill(); }
    c.globalAlpha = 1; c.restore();
  }
  function loop(now) {
    if (!running) return;
    raf = requestAnimationFrame(loop);
    const dt = Math.max(0, Math.min(0.04, (now - last) / 1000)); last = now;
    update(dt); draw();
  }
  const setX = e => { const r = cv.getBoundingClientRect(); tx = (e.clientX - r.left) * (W / (r.width || W)); };
  cv.addEventListener('pointerdown', e => { setX(e); try { cv.setPointerCapture(e.pointerId); } catch (_) {} });
  cv.addEventListener('pointermove', e => { if (e.pointerType === 'mouse' || e.buttons) setX(e); });
  addEventListener('keydown', e => {
    if (current !== 'game') return;
    if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') { keys.l = true; e.preventDefault(); }
    if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') { keys.r = true; e.preventDefault(); }
  });
  addEventListener('keyup', e => {
    if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') keys.l = false;
    if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') keys.r = false;
  });
  addEventListener('resize', () => { if (current === 'game') { resize(); if (!running) draw(); } });
  onLang(() => setScoreUI());
  return {
    reset() { items = []; sparks = []; score = 0; won = false; speedF = 1; spawnT = 0.6; bx = tx = 0; resize(); bx = tx = W / 2; setScoreUI(); draw(); },
    start() { if (running) return; running = true; last = performance.now(); raf = requestAnimationFrame(loop); },
    stop() { running = false; cancelAnimationFrame(raf); },
    debug: { state: () => ({ items: items.map(i => ({ type: i.type, x: i.x, y: i.y })), bx, by, bw, W, H, score, won }), setScore(n) { score = n; setScoreUI(); }, win() { score = GOAL; setScoreUI(); if (!won) win(); } },
  };
})();
Screens.game = {
  enter() {
    Sky.set({ stars: true, shooting: true, rain: false, fireworks: 'calm' });
    Floaters.set({});
    $('#g-intro').hidden = false; $('#g-win').hidden = true;
    requestAnimationFrame(() => Game.reset());
  },
  leave() { Game.stop(); },
};
$('#g-start').addEventListener('click', () => { $('#g-intro').hidden = true; Game.reset(); Game.start(); });
$('#g-onward').addEventListener('click', () => go('cake'));

/* =========================================================
   8. CAKE — candles, wish, cut
   ========================================================= */
function cakeSVG() {
  const drip = (x1, x2, top, base, drops, color) => {
    let d = `M${x1} ${base} L${x1} ${top + 12} Q${x1} ${top} ${x1 + 12} ${top} L${x2 - 12} ${top} Q${x2} ${top} ${x2} ${top + 12} L${x2} ${base}`;
    const n = drops.length, w = (x2 - x1) / n;
    for (let i = n - 1; i >= 0; i--) {
      const xa = x1 + (i + 1) * w, xb = x1 + i * w, xm = (xa + xb) / 2, L = drops[i];
      d += ` L${xa} ${base} C${xa - w * 0.2} ${base} ${xm + w * 0.3} ${base} ${xm + w * 0.24} ${base + L - 6} Q${xm} ${base + L + 7} ${xm - w * 0.24} ${base + L - 6} C${xm - w * 0.3} ${base} ${xb + w * 0.2} ${base} ${xb} ${base}`;
    }
    return `<path d="${d}Z" fill="${color}"/>`;
  };
  const berry = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 14C-11 6-12-4-6-8c3-2 9-2 12 0 6 4 5 14-6 22z" fill="#E2344F"/><path d="M-6-8c2-4 10-4 12 0-3-1-4 2-6 2s-3-3-6-2z" fill="#3E9B5B"/><circle cx="-3" cy="0" r="1" fill="#FFE08A"/><circle cx="3" cy="3" r="1" fill="#FFE08A"/><circle cx="0" cy="7" r="1" fill="#FFE08A"/></g>`;
  const candle = (x, i) => `<g class="candle" data-i="${i}" transform="translate(${x} 0)" role="button" aria-label="Candle ${i + 1}">
      <rect x="-20" y="8" width="40" height="112" fill="transparent"/>
      <circle class="fglow" cx="0" cy="40" r="30" fill="url(#cGlow)"/>
      <rect x="-6.5" y="58" width="13" height="60" rx="4" fill="url(#cStripe)"/>
      <line x1="0" y1="58" x2="0" y2="49" stroke="#3a2a20" stroke-width="2" stroke-linecap="round"/>
      <g class="flame"><path d="M0 18C9 31 10 40 0 52-10 40-9 31 0 18z" fill="url(#cFlame)"/><path d="M0 34c4 6 4 10 0 15-4-5-4-9 0-15z" fill="#fff8dc"/></g>
    </g>`;
  return `<svg viewBox="0 0 400 470" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient id="cGlow"><stop offset="0" stop-color="#FFE08A" stop-opacity=".8"/><stop offset="1" stop-color="#FFE08A" stop-opacity="0"/></radialGradient>
      <linearGradient id="cFlame" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFB547"/><stop offset=".55" stop-color="#FFD36B"/><stop offset="1" stop-color="#FF7A3D"/></linearGradient>
      <pattern id="cStripe" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><rect width="10" height="10" fill="#fff"/><rect width="4.5" height="10" fill="#FF8FB1"/></pattern>
      <linearGradient id="tierPink" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFC2D2"/><stop offset="1" stop-color="#F48FB1"/></linearGradient>
      <linearGradient id="tierCream" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF6E4"/><stop offset="1" stop-color="#F3DDB4"/></linearGradient>
      <linearGradient id="tierMint" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#A5DCD5"/><stop offset="1" stop-color="#6FB3AB"/></linearGradient>
    </defs>
    <ellipse cx="200" cy="455" rx="190" ry="14" fill="rgba(10,20,40,.3)"/>
    <ellipse cx="200" cy="440" rx="184" ry="22" fill="#E6ECF2"/><ellipse cx="200" cy="435" rx="172" ry="16" fill="#fff"/>
    <rect x="40" y="298" width="320" height="136" rx="20" fill="url(#tierPink)"/>
    ${drip(40, 360, 298, 322, [16, 28, 12, 32, 18, 26, 14, 30], '#FFF4E0')}
    <g fill="#fff" opacity=".7"><circle cx="78" cy="380" r="4"/><circle cx="130" cy="396" r="3"/><circle cx="190" cy="376" r="4"/><circle cx="250" cy="398" r="3"/><circle cx="310" cy="380" r="4"/><circle cx="100" cy="356" r="3"/><circle cx="290" cy="356" r="3"/></g>
    ${[70, 112, 155, 200, 245, 288, 330].map(x => berry(x, 418, 0.95)).join('')}
    ${berry(60, 288, 0.85)}${berry(340, 288, 0.85)}
    <rect x="80" y="196" width="240" height="108" rx="18" fill="url(#tierCream)"/>
    ${drip(80, 320, 196, 214, [14, 24, 10, 26, 16, 22], '#6B3E26')}
    <text x="200" y="276" text-anchor="middle" font-family="Great Vibes, cursive" font-size="38" fill="#C2185B">Happy Birthday</text>
    <rect x="125" y="116" width="150" height="86" rx="16" fill="url(#tierMint)"/>
    ${drip(125, 275, 116, 130, [10, 18, 8, 16, 12], '#ffffff')}
    <text x="200" y="182" text-anchor="middle" font-family="Poppins, sans-serif" font-weight="800" font-size="32" letter-spacing="3" fill="#ffffff">MONU</text>
    ${[165, 200, 235].map(candle).join('')}
  </svg>`;
}
Screens.cake = {
  phase: 'candles', out: new Set(), mic: null, timers: [], countKey: 'c_left3',
  later(ms, fn) { this.timers.push(setTimeout(fn, ms)); },
  enter() {
    this.phase = 'candles'; this.out = new Set(); this.timers = [];
    $('#cake-wrap').innerHTML = cakeSVG();
    $('#cake-wrap').classList.remove('cut');
    $$('#cake-wrap .candle').forEach(el => el.addEventListener('click', e => { e.stopPropagation(); this.blow(+el.dataset.i); }));
    $('#cake-howto').hidden = false; $('#cut-howto').hidden = true; $('#mic-btn').hidden = false;
    $('#mic-btn').classList.remove('listening');
    $('#hb-big').classList.remove('in');
    $('#knife').className = 'knife'; $('#cut-l').setAttribute('x2', 0); $('#cut-l').setAttribute('y2', 0); $('#cut-l').setAttribute('x1', 0); $('#cut-l').setAttribute('y1', 0);
    this.count('c_left3');
    Sky.set({ stars: true, shooting: true, rain: false, fireworks: 'calm' });
    Floaters.set({ hearts: true, rate: 2600 });
  },
  leave() { this.timers.forEach(clearTimeout); this.timers = []; this.micStop(); },
  count(key) { if (key) this.countKey = key; $('#c-count').textContent = t(this.countKey); },
  blow(i) {
    if (this.phase !== 'candles' || this.out.has(i)) return;
    this.out.add(i);
    const el = $(`#cake-wrap .candle[data-i="${i}"]`);
    el.classList.add('out');
    FX.puff(); buzz(20);
    for (let k = 0; k < 3; k++) {
      const sm = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      sm.setAttribute('cx', rand(-3, 3)); sm.setAttribute('cy', 46); sm.setAttribute('r', 5 + k * 1.5);
      sm.setAttribute('fill', '#d9dee6'); sm.setAttribute('class', 'smoke');
      sm.style.animationDelay = (k * 0.22) + 's'; sm.style.setProperty('--dx', rand(-14, 14) + 'px');
      el.appendChild(sm);
      setTimeout(() => sm.remove(), 3000);
    }
    const left = 3 - this.out.size;
    this.count(left === 2 ? 'c_left2' : left === 1 ? 'c_left1' : 'c_allout');
    if (!left) this.celebrate();
  },
  blowNext() { for (let i = 0; i < 3; i++) if (!this.out.has(i)) return this.blow(i); },
  celebrate() {
    this.phase = 'party';
    this.micStop(); $('#mic-btn').hidden = true;
    FX.fanfare(); FX.popper(); FX.party(16); buzz([30, 40, 30]);
    $('#hb-big').classList.add('in');
    Confetti.burst(innerWidth / 2, innerHeight * 0.5, 200, 1.3); Confetti.rain(4, 8);
    Floaters.release(14);
    Sky.set({ fireworks: 'party' }); Sky.show(9);
    this.later(3000, () => {
      this.phase = 'cut';
      $('#cake-howto').hidden = true; $('#cut-howto').hidden = false;
      $('#knife').className = 'knife on hover';
      Sky.set({ fireworks: 'calm' });
    });
  },
  cut() {
    if (this.phase !== 'cut') return;
    this.phase = 'done';
    $('#knife').className = 'knife'; $('#cut-l').setAttribute('y2', $('#cut-l').getAttribute('y1'));
    FX.slice(); FX.party(6); buzz(30);
    const wrap = $('#cake-wrap'), svg = wrap.innerHTML;
    wrap.innerHTML = `<div class="cake-half l">${svg}</div><div class="cake-half r">${svg}</div>`;
    requestAnimationFrame(() => requestAnimationFrame(() => wrap.classList.add('cut')));
    const r = wrap.getBoundingClientRect();
    Confetti.burst(r.left + r.width / 2, r.top + r.height * 0.4, 150, 1.1);
    Sky.show(6);
    this.later(2200, () => go('letter'));
  },
  async micStart() {
    if (this.mic || this.phase !== 'candles') return;
    const fail = () => { this.count('c_mic_fail'); toast(t('c_mic_fail'), 3600); };
    try {
      if (!navigator.mediaDevices?.getUserMedia) throw new Error('no mic');
      const stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: false, autoGainControl: false } });
      const ctx = FX.ensure(); if (!ctx) throw new Error('no audio');
      if (this.phase !== 'candles') { stream.getTracks().forEach(tr => tr.stop()); return; }
      const src = ctx.createMediaStreamSource(stream), an = ctx.createAnalyser();
      an.fftSize = 512; an.smoothingTimeConstant = 0.2; src.connect(an);
      this.mic = { stream, src, an, buf: new Uint8Array(an.frequencyBinCount), loud: 0, cool: 0, raf: 0 };
      $('#mic-btn').classList.add('listening'); this.count('c_mic_on');
      const loop = now => {
        if (!this.mic) return;
        this.mic.raf = requestAnimationFrame(loop);
        const m = this.mic; m.an.getByteFrequencyData(m.buf);
        let sum = 0; for (let i = 2; i <= 60; i++) sum += m.buf[i];
        const lvl = sum / 59;
        if (now < m.cool) return;
        if (lvl > 150) { if (++m.loud >= 6) { m.loud = 0; m.cool = now + 900; this.blowNext(); } } else m.loud = Math.max(0, m.loud - 1);
      };
      this.mic.raf = requestAnimationFrame(loop);
    } catch (e) { console.warn('mic', e); fail(); }
  },
  micStop() {
    if (!this.mic) return;
    cancelAnimationFrame(this.mic.raf);
    try { this.mic.src.disconnect(); } catch (e) {}
    this.mic.stream.getTracks().forEach(tr => tr.stop());
    this.mic = null; $('#mic-btn').classList.remove('listening');
  },
};
$('#mic-btn').addEventListener('click', () => Screens.cake.micStart());
onLang(() => { if (current === 'cake') Screens.cake.count(); });
(() => {
  const stage = $('#cake-stage'), knife = $('#knife'), ln = $('#cut-l');
  let start = null;
  const pos = e => { const r = stage.getBoundingClientRect(); return [(e.clientX - r.left) / fitScale, (e.clientY - r.top) / fitScale]; };
  stage.addEventListener('pointerdown', e => {
    if (Screens.cake.phase !== 'cut') return;
    start = pos(e); try { stage.setPointerCapture(e.pointerId); } catch (_) {}
    knife.className = 'knife on';
    ln.setAttribute('x1', start[0]); ln.setAttribute('y1', start[1]); ln.setAttribute('x2', start[0]); ln.setAttribute('y2', start[1]);
  });
  stage.addEventListener('pointermove', e => {
    if (!start || Screens.cake.phase !== 'cut') return;
    const [x, y] = pos(e);
    ln.setAttribute('x2', x); ln.setAttribute('y2', y);
    knife.style.left = x + 'px'; knife.style.top = (y - knife.offsetHeight) + 'px';
  });
  const end = () => { if (!start) return; start = null; knife.style.left = ''; knife.style.top = ''; Screens.cake.cut(); };
  stage.addEventListener('pointerup', end);
  stage.addEventListener('pointercancel', () => { start = null; knife.style.left = ''; knife.style.top = ''; if (Screens.cake.phase === 'cut') knife.className = 'knife on hover'; });
})();

/* =========================================================
   9. FINAL LETTER
   ========================================================= */
Screens.letter = {
  timers: [],
  later(ms, fn) { this.timers.push(setTimeout(fn, ms)); },
  enter() {
    Sky.set({ stars: true, shooting: true, rain: false, fireworks: 'off' });
    Floaters.set({});
    const title = $('#l-title'), box = $('#l-lines');
    title.textContent = LETTER.title; title.classList.remove('in');
    box.innerHTML = '';
    LETTER.lines.forEach(txt => { const p = document.createElement('p'); p.textContent = txt; if (/^[—-]/.test(txt.trim())) p.className = 'sig'; box.appendChild(p); });
    ['#l-draw', '#l-end', '#l-again'].forEach(s => $(s).classList.remove('in'));
    this.later(400, () => title.classList.add('in'));
    const ps = $$('p', box);
    ps.forEach((p, i) => this.later(1600 + i * 1250, () => p.classList.add('in')));
    const tDraw = 1600 + ps.length * 1250 + 300;
    this.later(tDraw, () => $('#l-draw').classList.add('in'));
    this.later(tDraw + 3700, () => $('#l-end').classList.add('in'));
    this.later(tDraw + 5000, () => $('#l-again').classList.add('in'));
  },
  leave() { this.timers.forEach(clearTimeout); this.timers = []; },
};
$('#l-again').addEventListener('click', () => go('thanks'));

/* =========================================================
   10. THANK YOU — the finale
   ========================================================= */
const TOGETHER_SINCE = Date.parse('2020-02-20T00:00:00+06:00');
Screens.thanks = {
  timers: [], raf: 0, days: 0, shown: 0,
  later(ms, fn) { this.timers.push(setTimeout(fn, ms)); },
  enter() {
    Sky.set({ stars: true, shooting: true, rain: false, fireworks: 'party' });
    Floaters.set({ balloons: true, hearts: true, rate: 900 });
    const days = Math.max(0, Math.floor((Date.now() - TOGETHER_SINCE) / 86400000));
    this.shown = 0; $('#ty-days').textContent = num(0);
    $('#ty-photos').textContent = num(PHOTOS.length + 10);
    // the big finish: fanfare, popper, a sky full of rockets, confetti and balloons
    this.later(500, () => { FX.fanfare(); FX.popper(); FX.party(12); buzz([30, 40, 30, 40, 60]); Sky.show(10); Confetti.burst(innerWidth / 2, innerHeight * 0.4, 180, 1.2); });
    this.later(1400, () => Floaters.release(16));
    this.later(2600, () => Confetti.rain(4, 6));
    this.later(14000, () => Sky.set({ fireworks: 'calm' }));
    // count the days up
    this.later(1300, () => {
      const t0 = performance.now(), dur = 2200;
      const step = now => {
        const k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 3);
        this.shown = Math.round(days * e);
        $('#ty-days').textContent = num(this.shown.toLocaleString('en-US'));
        if (k < 1 && current === 'thanks') this.raf = requestAnimationFrame(step);
      };
      this.raf = requestAnimationFrame(step);
    });
  },
  leave() { this.timers.forEach(clearTimeout); this.timers = []; cancelAnimationFrame(this.raf); },
};
$('#ty-again').addEventListener('click', () => go('wish'));
onLang(() => { if (current === 'thanks') { $('#ty-days').textContent = num(Screens.thanks.shown.toLocaleString('en-US')); $('#ty-photos').textContent = num(PHOTOS.length + 10); } });

/* =========================================================
   Global wiring & boot
   ========================================================= */
// First tap: start the sound effects (always) and the music (unless muted).
// Every tap: click sound on buttons; a tap on empty sky pops a balloon if one is there.
function firstGesture() {
  FX.ensure(); FX.start();
  if (!hadGesture) { hadGesture = true; keepAwake(); }
}
document.addEventListener('pointerdown', e => {
  firstGesture();
  const b = e.target.closest('button, .opt, .candle, [role=button]');
  if (b && !b.disabled) FX.tick();
  else if (!e.target.closest('input, a, #game-canvas, #cake-stage, #museum-mount, .lightbox, .book, .player')) Floaters.hit(e.clientX, e.clientY);
  if (!state.muted && !state.userPaused && music.paused && !e.target.closest('#mute, #pl-play, #pl-bar')) playMusic();
}, { capture: true });
// iOS only unlocks audio inside touchend/click, so try again there
['touchend', 'click'].forEach(ev => document.addEventListener(ev, () => FX.ensure(), { capture: true, passive: true }));
document.addEventListener('keydown', e => {
  firstGesture();
  if ((e.key === 'Enter' || e.key === ' ') && e.target.closest && e.target.closest('button')) FX.tick();
  if (current === 'magazine') {
    if (e.key === 'ArrowRight') Screens.magazine.go(1);
    if (e.key === 'ArrowLeft') Screens.magazine.go(-1);
  }
  if (current === 'cake' && e.key === 'Enter' && !(e.target.closest && e.target.closest('button'))) {
    e.preventDefault();
    if (Screens.cake.phase === 'candles') Screens.cake.blowNext();
    else if (Screens.cake.phase === 'cut') Screens.cake.cut();
  }
  if (e.key === 'Escape' && !$('#lightbox').hidden) $('#lightbox').hidden = true;
});
$$('.lang button').forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang)));
// Cards marked .tilt lean towards the mouse (laptop only).
if (matchMedia('(hover: hover) and (pointer: fine)').matches && !reduced) {
  let tiltEl = null;
  const untilt = () => { if (tiltEl) { tiltEl.style.removeProperty('--rx'); tiltEl.style.removeProperty('--ry'); tiltEl = null; } };
  document.addEventListener('pointermove', e => {
    const el = e.target.closest && e.target.closest('.tilt');
    if (el !== tiltEl) untilt();
    if (!el) return;
    tiltEl = el;
    const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty('--rx', (-y * 7).toFixed(2) + 'deg'); el.style.setProperty('--ry', (x * 9).toFixed(2) + 'deg');
  }, { passive: true });
  document.addEventListener('pointerleave', untilt);
}
$('#mute').addEventListener('click', () => setMuted(!state.muted));
$('#lightbox').addEventListener('click', () => { $('#lightbox').hidden = true; });

function boot() {
  let saved = 'en';
  try { saved = localStorage.getItem('monu-lang') || 'en'; } catch (e) {}
  setLang(saved);
  const params = new URLSearchParams(location.search);
  let start;
  // test mode skips the countdown (see it with ?step=countdown); live, it shows until midnight
  // Honu's private preview on the live link: ?preview=honu skips the countdown, and &step= jumps to a screen
  const preview = DEV || (params.get('preview') || '').trim().toLowerCase() === 'honu';
  const step = (params.get('step') || '').trim().toLowerCase();
  start = !preview && Date.now() < TARGET ? 'countdown' : 'wish';
  if (preview && SCREENS.includes(step)) start = step;
  go(start);
  // Try to start the song right away; browsers usually block this until the first tap.
  const p = music.play(); if (p && p.catch) p.catch(() => {});
}
boot();

// small hooks for testing in the console
if (DEV) window.__monu = { go, state, music, FX, parseDate, isProposalDate, setLang, Screens, Game };
