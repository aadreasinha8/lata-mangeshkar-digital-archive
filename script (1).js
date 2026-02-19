// ================================================
// CHITRALEKHA — Script.js
// Lata Mangeshkar Digital Archive
// ================================================

// -------- SONG DATABASE --------
const SONGS = {
  "1945-1950": [
    { title: "Aayega Aayega Aanewala Aayega", film: "Mahal", year: 1949, composer: "Khemchand Prakash", lyricist: "Nakshab", cosingers: "Solo", theme: "Love and Longing", note: "One of Lata's earliest landmark recordings — a haunting melody of waiting and longing that became an overnight sensation and helped establish her voice as an iconic presence in Hindi cinema." },
    { title: "Mushkil Hai Bohot Mushkil", film: "Mahal", year: 1949, composer: "Khemchand Prakash", lyricist: "Nakshab", cosingers: "Solo", theme: "Love and Longing", note: "A companion piece to 'Aayega Aayega', this song captures the pain of unfulfilled desire with delicate melismatic passages that showcase Lata's early command of emotional nuance." },
    { title: "Janani Janambhooh Mi Tum Maa Ho Badi Maa", film: "Badi Maa", year: 1945, composer: "K. Dutta", lyricist: "Unknown", cosingers: "Meenakshi", theme: "Devotion and Faith", note: "Among Lata's very first recordings, this devotional song demonstrates the spiritual depth she brought to her work even at the outset of her career." },
    { title: "Jiya Beqarar Hai Chhayi Bahaar Hai", film: "Barsaat", year: 1949, composer: "Shankar Jaikishan", lyricist: "Unknown", cosingers: "Solo", theme: "Love and Longing", note: "An early collaboration with the legendary duo Shankar-Jaikishan, this song from Raj Kapoor's Barsaat demonstrates the characteristic lilt and brightness of Lata's youthful voice." },
    { title: "Hawa Men Udta Jae Mera Lal Dupatta", film: "Barsaat", year: 1949, composer: "Shankar Jaikishan", lyricist: "Unknown", cosingers: "Solo", theme: "Celebration and Joy", note: "A vivacious folk-inflected number that showcases Lata's ability to convey youthful exuberance; its imagery of the flowing dupatta became emblematic of a certain feminine freedom in Hindi cinema." },
    { title: "Koi Mere Dil Men", film: "Andaz", year: 1949, composer: "Naushad", lyricist: "Majrooh Sultanpuri", cosingers: "Solo", theme: "Love and Longing", note: "Naushad's compositional elegance finds its perfect vehicle in Lata's voice in this song from Mehboob Khan's landmark film — an early instance of the composer-singer collaboration that would define classic Hindi film music." },
    { title: "Uthaye Ja Unke Sitam", film: "Andaz", year: 1949, composer: "Naushad", lyricist: "Majrooh Sultanpuri", cosingers: "Solo", theme: "Separation and Grief", note: "A song of patient endurance in the face of indifference, rendered with remarkable emotional restraint for so young a singer. Majrooh Sultanpuri's verse gains additional poignancy through Lata's subtle interpretation." },
    { title: "Patli Kamar Hai", film: "Barsaat", year: 1949, composer: "Shankar Jaikishan", lyricist: "Unknown", cosingers: "Mukesh", theme: "Love and Longing", note: "An early duet with Mukesh, one of Lata's most celebrated male vocal counterparts. Their combined timbre — his of rustic warmth, hers of crystalline precision — creates a compelling romantic dialogue." },
    { title: "Jawani Ki Rel Chali", film: "Shehnai", year: 1947, composer: "C. Ramchandra", lyricist: "Unknown", cosingers: "Geeta Dutt, C. Ramchandra", theme: "Celebration and Joy", note: "A lively ensemble piece featuring Lata alongside Geeta Dutt, this song documents the emerging landscape of Hindi film music in the late 1940s, with its distinctive instrumental colour and cheerful energy." },
    { title: "Pyare Bapu Ki", film: "Sona Chandni", year: 1946, composer: "Tufail Farooqi", lyricist: "Unknown", cosingers: "Solo", theme: "Devotion and Faith", note: "An early solo recording from Lata's foundational years, reflecting the patriotic and devotional themes that characterised much of her initial output in the transitional period of post-independence India." },
    { title: "Aye Dil Meri Wafa Men", film: "Anokha Pyar", year: 1948, composer: "Anil Biswas", lyricist: "Unknown", cosingers: "Ira Nagrath", theme: "Love and Longing", note: "Composer Anil Biswas was among the first established musicians to recognise and champion Lata's talent; this collaboration demonstrates his ear for her unique qualities even in her earliest years." },
    { title: "Bedard Tere Dard Ko Seene Se Laga Ke", film: "Padmini", year: 1948, composer: "Ghulam Haider", lyricist: "Unknown", cosingers: "Solo", theme: "Separation and Grief", note: "Ghulam Haider, who first brought Lata to Bombay's film industry, is credited as one of her earliest champions. This recording offers evidence of the trust he placed in her expressive range." },
    { title: "Baharen Phir Bhie Aayengi", film: "Lahore", year: 1949, composer: "Shyam Sunder", lyricist: "Unknown", cosingers: "Solo", theme: "Separation and Grief", note: "Released in 1949 as partition wounds remained raw, this meditation on the return of spring carries particular poignancy as a song of hope and renewal amid collective loss." },
    { title: "Dil Ne Phir Yaad Kiya Bewafa", film: "Mahal", year: 1949, composer: "Khemchand Prakash", lyricist: "Nakshab", cosingers: "Solo", theme: "Separation and Grief", note: "The third major number from Mahal that established Lata's ability to voice female interiority — the memory of love, its texture of regret — with a maturity far beyond her years." },
    { title: "Chidiya Bole Choon Choon Maina Bole Hoon", film: "Jeven Yatra", year: 1946, composer: "Vasant Desai", lyricist: "Unknown", cosingers: "Solo", theme: "Nature and Seasons", note: "An early recording with Vasant Desai that places Lata within the folk-influenced register of nature imagery — birds, seasons, village life — that would form a rich thread throughout her career." },
    { title: "Zara Sunlo Hum Apne Pyar", film: "Bazaar", year: 1949, composer: "Shyam Sunder", lyricist: "Unknown", cosingers: "Rajkumari", theme: "Love and Longing", note: "A duet with the legendary singer Rajkumari, offering a fascinating early instance of generational dialogue — the older established voice and the younger voice soon to eclipse all contemporaries." }
  ],
  "1951-1960": [
    { title: "Ghar Aaya Mera Pardesi", film: "Awaara", year: 1951, composer: "Shankar Jaikishan", lyricist: "Shailendra", cosingers: "Solo", theme: "Love and Longing", note: "From Raj Kapoor's landmark film, Shailendra's verse and Shankar-Jaikishan's melody find their emotional peak in Lata's voice — a song of homecoming that became a symbol of longing across the subcontinent." },
    { title: "Pyar Hua Iqrar Hua", film: "Shree 420", year: 1955, composer: "Shankar Jaikishan", lyricist: "Shailendra", cosingers: "Solo", theme: "Love and Longing", note: "Perhaps the most beloved romantic song of Hindi cinema's golden era — sung under an umbrella in the rain, this became a defining image of filmi romance and Lata's voice its eternal vehicle." },
    { title: "Pyar Kiya To Darna Kya", film: "Mughal-e-Azam", year: 1960, composer: "Naushad", lyricist: "Shakeel Badayuni", cosingers: "Solo", theme: "Love and Longing", note: "Lata's most iconic recording for Naushad — an act of vocal defiance set in the mirror-hall of Mughal-e-Azam. The song's declaration of love without fear has transcended the film to become a cultural touchstone." },
    { title: "Mohe Panghat Pe", film: "Mughal-e-Azam", year: 1960, composer: "Naushad", lyricist: "Shakeel Badayuni", cosingers: "Solo", theme: "Love and Longing", note: "A classical-influenced composition in the tradition of the thumri, this song situates the romantic fantasy of Mughal India within the pastoral imagery of the village well — folk and classical in exquisite synthesis." },
    { title: "Aajaa Re Pardesi", film: "Madhumati", year: 1958, composer: "Salil Chowdhury", lyricist: "Shailendra", cosingers: "Solo", theme: "Separation and Grief", note: "Salil Chowdhury's folk-classical composition and Shailendra's image of the distant beloved create one of the most haunting songs in the Lata canon — the high notes executed with breathtaking precision." },
    { title: "Dil Tadap Tadap Ke Kah Raha", film: "Madhumati", year: 1958, composer: "Salil Chowdhury", lyricist: "Shailendra", cosingers: "Mukesh", theme: "Separation and Grief", note: "A duet with Mukesh that captures the anguish of supernatural separation — Lata's clarity against Mukesh's resonance creates a vocal interplay of uncommon emotional depth." },
    { title: "Rasik Balma", film: "Chori Chori", year: 1956, composer: "Shankar Jaikishan", lyricist: "Hasrat Jaipuri", cosingers: "Solo", theme: "Love and Longing", note: "A playful yet yearning love song that exemplifies Lata's mastery of the light romantic register — the voice both teasing and tender, capturing a complexity of feeling that few singers could sustain." },
    { title: "Yeh Raat Bheegi Bheegi", film: "Chori Chori", year: 1956, composer: "Shankar Jaikishan", lyricist: "Shailendra", cosingers: "Manna Dey", theme: "Nature and Seasons", note: "The monsoon night as romantic backdrop — Shankar-Jaikishan's waltz-inflected melody and the voices of Lata and Manna Dey create an atmosphere of intimate nocturnal romance." },
    { title: "Ajeeb Dastaan Hai Yeh", film: "Dil Apna Aur Preet Parai", year: 1960, composer: "Shankar-Jaikishan", lyricist: "Shailendra", cosingers: "Solo", theme: "Separation and Grief", note: "Among the most celebrated songs of the entire Lata canon — a meditation on self-sacrificial love set to a melody of restrained, chamber-music-like delicacy. A masterpiece of understatement." },
    { title: "Aurat Ne Janam Diya Mardon Ko", film: "Sadhna", year: 1958, composer: "Datta Naik", lyricist: "Sahir Ludhianvi", cosingers: "Solo", theme: "Social Commentary", note: "Sahir Ludhianvi's progressive feminism finds a powerful voice in Lata's clear delivery — a song celebrating women's foundational role in civilisation that retains its social relevance today." },
    { title: "Jise Tu Kabool Karle", film: "Devdas", year: 1955, composer: "S. D. Burman", lyricist: "Sahir Ludhianvi", cosingers: "Solo", theme: "Love and Longing", note: "S.D. Burman's composition for Bimal Roy's Devdas draws on folk and classical registers to give voice to Paro's unconditional love — Lata's rendering captures its singular combination of devotion and heartbreak." },
    { title: "O Aane Wale Ruk Ja", film: "Devdas", year: 1955, composer: "S. D. Burman", lyricist: "Sahir Ludhianvi", cosingers: "Solo", theme: "Separation and Grief", note: "A song of desperate entreaty — Paro calling to the departing Devdas — rendered with a trembling urgency that tests the outer ranges of Lata's technique without ever sacrificing musical beauty for mere expressivity." },
    { title: "Ichak Dana Beechak Dana", film: "Shree 420", year: 1955, composer: "Shankar Jaikishan", lyricist: "Hasrat Jaipuri", cosingers: "Mukesh", theme: "Celebration and Joy", note: "A beloved duet with Mukesh presenting a riddle-song in folk tradition — its simple playfulness belying the sophistication of Shankar-Jaikishan's arrangement and the precision of its performers." },
    { title: "O Sajan, Barkha Bahar Aayi", film: "Parakh", year: 1960, composer: "Salil Chowdhury", lyricist: "Shailendra", cosingers: "Solo", theme: "Nature and Seasons", note: "Salil Chowdhury's characteristic use of Western harmonic progressions beneath a deeply Indian melodic sensibility creates a song whose lushness mirrors the monsoon landscape it invokes." },
    { title: "Unko Yeh Shikayat Hai", film: "Adalat", year: 1958, composer: "Madan Mohan", lyricist: "Rajendra Krishan", cosingers: "Solo", theme: "Separation and Grief", note: "One of Lata's earliest collaborations with Madan Mohan, whose sensitivity to the tonal qualities of her voice would produce some of the finest recordings in the archive. A song of quiet, dignified heartbreak." },
    { title: "Jhanak Jhanak Payal Baaje", film: "Jhanak Jhanak Payal Baaje", year: 1955, composer: "Vasant Desai", lyricist: "Hasrat Jaipuri", cosingers: "Hemant Kumar", theme: "Celebration and Joy", note: "A classical-dance inspired composition celebrating the art of Kathak — the sound of anklets and the joy of movement given musical form in this vibrant duet." },
    { title: "Mela Gaya Kabila Gaya", film: "Parakh", year: 1960, composer: "Salil Chowdhury", lyricist: "Shailendra", cosingers: "Solo", theme: "Separation and Grief", note: "From Bimal Roy's socially conscious Parakh, this song of loss and displacement reflects the progressive humanist concerns that distinguished the finest Hindi cinema of the 1950s." }
  ],
  "1961-1970": [
    { title: "Lag Ja Gale Se Phir Ye Haseen Raat Ho Na Ho", film: "Woh Kaun Thi?", year: 1964, composer: "Madan Mohan", lyricist: "Raja Mehdi Ali Khan", cosingers: "Solo", theme: "Love and Longing", note: "Arguably the summit of the Lata-Madan Mohan collaboration — this song of love in the face of impermanence is rendered with a quality of inevitability that has made it one of the most celebrated recordings in all of Hindi film music." },
    { title: "Naina Barase Rimjhim Rimjhim", film: "Woh Kaun Thi?", year: 1964, composer: "Madan Mohan", lyricist: "Raja Mehdi Ali Khan", cosingers: "Solo", theme: "Separation and Grief", note: "The monsoon as metaphor for uncontrollable emotion — Madan Mohan's melody and Raja Mehdi Ali Khan's imagery of weeping eyes merge in Lata's voice into something of rare atmospheric intensity." },
    { title: "Tu Jahaan Jahaan Chalegaa Mera Saaya Saath Hoga", film: "Mera Saaya", year: 1966, composer: "Madan Mohan", lyricist: "Raja Mehdi Ali Khan", cosingers: "Solo", theme: "Love and Longing", note: "A declaration of eternal love — the beloved's shadow as perpetual companion — rendered with a quiet certainty that transforms devotion into something close to the metaphysical." },
    { title: "Aap Ki Nazron Ne Samjha", film: "Anpadh", year: 1962, composer: "Madan Mohan Kohli", lyricist: "Raja Mehdi Ali Khan", cosingers: "Solo", theme: "Love and Longing", note: "A ghazal-influenced number in which the language of the eyes becomes the medium of love's recognition — Raja Mehdi Ali Khan's Urdu verse at its most lapidary, and Lata's voice its most faithful interpreter." },
    { title: "Aaj Phir Jeene Ki Tamanna", film: "Guide", year: 1965, composer: "Sachin Dev Burman", lyricist: "Shailendra", cosingers: "Solo", theme: "Celebration and Joy", note: "From Vijay Anand's psychedelic breakthrough Guide, this dance-celebration of renewed life opens with one of Hindi cinema's most electrifying vocal entries — Lata at her most physically present and joyful." },
    { title: "Piya Tose Naina Laage Re", film: "Guide", year: 1965, composer: "Sachin Dev Burman", lyricist: "Shailendra", cosingers: "Solo", theme: "Love and Longing", note: "A semi-classical composition rooted in bhairavi that demonstrates Lata's training in classical music — the subtle ornaments and microtonal inflections give the love depicted an ancient, universal quality." },
    { title: "Allah Tero Nam", film: "Hum Dono", year: 1961, composer: "Jaidev", lyricist: "Sahir Ludhianvi", cosingers: "Solo", theme: "Devotion and Faith", note: "Jaidev's minimalist composition gives Sahir's pluralistic devotional verse — addressing the divine by all its names — a quality of quiet, luminous sincerity that stands apart in the archive for its spiritual depth." },
    { title: "Bindiya Chamkegi", film: "Do Raaste", year: 1969, composer: "Laxmikant-Pyarelal", lyricist: "Anand Bakshi", cosingers: "Solo", theme: "Celebration and Joy", note: "A bridal song of anticipatory joy — the jewel on the forehead as marker of conjugal belonging — rendered with the warmth and tenderness that distinguished Lata's interpretation of feminine celebration." },
    { title: "Phool Tumhei Bheja Hai Khat Mein", film: "Saraswatichandra", year: 1968, composer: "Kalyanji-Anandji", lyricist: "Indeevar", cosingers: "Mukesh", theme: "Love and Longing", note: "A love letter transmitted through a flower — this duet with Mukesh achieves a delicacy of sentiment perfectly matched to its epistolary conceit. Among the finest examples of the era's romantic idiom." },
    { title: "Gumnaam Hai Koyi", film: "Gumnaam", year: 1965, composer: "Shankar Singh Raghuwansi", lyricist: "Hasrat Jaipuri, Majrooh Sultanpuri", cosingers: "Solo", theme: "Love and Longing", note: "A song of mysterious, faceless love that suited Gumnaam's thriller atmosphere — Lata's voice itself seeming to embody the anonymity and suspense of the unknown beloved." },
    { title: "Sawan Ka Mahina", film: "Milan", year: 1967, composer: "Laxmikant-Pyarelal", lyricist: "Anand Bakshi", cosingers: "Mukesh", theme: "Nature and Seasons", note: "The monsoon month as the season of love — a duet with Mukesh that exemplifies the folk-romantic register at which both singers excelled, and which made Milan's soundtrack an enduring favourite." },
    { title: "Dhoondo Dhoondo Re Saajna", film: "Gunga Jumna", year: 1961, composer: "Naushad", lyricist: "Shakeel Badayuni", cosingers: "Solo", theme: "Love and Longing", note: "Naushad and Shakeel Badayuni's collaboration for this dacoit drama called on Lata to voice a regional folk dialect with complete authenticity — a feat of both vocal and characterological mimicry." },
    { title: "Jo Vada Kiya Wo Nibhana Padega", film: "Taj Mahal", year: 1963, composer: "Roshan", lyricist: "Unknown", cosingers: "Mohammad Rafi", theme: "Love and Longing", note: "A duet with Mohammad Rafi from the Mughal romance Taj Mahal — the mutual pledge of lovers rendered in parallel melodic lines that wind around each other with musical elegance." },
    { title: "Raat Aur Din Diya Jale", film: "Raat Aur Din", year: 1967, composer: "Shankar Jaikishan", lyricist: "Hasrat Jaipuri", cosingers: "Solo", theme: "Love and Longing", note: "The image of the lamp burning through night and day as a figure for unextinguishable devotion — a song that won Lata her first Filmfare Award for Best Female Playback Singer in 1967." },
    { title: "Tujhe Jeevan Ki Dor Se", film: "Asli-Naqli", year: 1962, composer: "Shankar Jaikishan", lyricist: "Hasrat Jaipuri", cosingers: "Mohammad Rafi", theme: "Love and Longing", note: "A melodically inventive duet with Rafi that plays on the metaphor of the thread binding two lives — the interlocking vocal phrases enacting the song's central image with structural elegance." },
    { title: "Dil Jo Na Kah Saka", film: "Bheegi Raat", year: 1965, composer: "Roshan", lyricist: "Majrooh Sultanpuri", cosingers: "Solo", theme: "Separation and Grief", note: "A masterpiece of restraint — the things the heart cannot say given voice through implication and musical suggestion rather than direct statement. Lata's control of dynamics here is extraordinary." },
    { title: "Nainon Mein Badra Chhaye", film: "Mera Saaya", year: 1966, composer: "Madan Mohan", lyricist: "Raja Mehdi Ali Khan", cosingers: "Solo", theme: "Separation and Grief", note: "The cloud gathering in the eyes as presage of weeping — an image of imminent grief that Lata's voice renders with a tremulousness just this side of breaking, technically precise and emotionally devastating." }
  ],
  "1971-1980": [
    { title: "Chalte Chalte", film: "Pakeezah", year: 1972, composer: "Ghulam Mohammed", lyricist: "Kaifi Azmi", cosingers: "Solo", theme: "Love and Longing", note: "Kaifi Azmi's searing verse and Ghulam Mohammed's thumri-inflected melody find in Lata's voice an instrument of concentrated longing — this song from Pakeezah represents one of the pinnacles of Hindi film music." },
    { title: "Mausam Hai Aashiqana", film: "Pakeezah", year: 1972, composer: "Ghulam Mohammed", lyricist: "Kamal Amrohi", cosingers: "Solo", theme: "Nature and Seasons", note: "The lover's season — spring as a state of emotional awakening — rendered with a sensuous warmth that evokes the ornate visual world of Kamal Amrohi's Pakeezah. Among the most beautiful recordings in the archive." },
    { title: "Inhi Logon Ne", film: "Pakeezah", year: 1972, composer: "Ghulam Mohammed", lyricist: "Majrooh Sultanpuri", cosingers: "Solo", theme: "Social Commentary", note: "A mujra in the classic tradition — the tawaif's bitter indictment of the society that both desires and condemns her. Lata invests the song with a controlled fury that speaks to the film's feminist undertow." },
    { title: "Beeti Na Bitai Raina", film: "Parichay", year: 1972, composer: "Rahul Dev Burman", lyricist: "Unknown", cosingers: "Solo", theme: "Nature and Seasons", note: "R.D. Burman's folk-inspired composition for Gulzar's film — the night that will not end as metaphor for a life in suspension — rendered with a restraint and quietude entirely suited to its pastoral setting." },
    { title: "Tere Bina Jiya Jaye Naa", film: "Aandhi", year: 1975, composer: "R.D. Burman", lyricist: "Gulzar", cosingers: "Solo", theme: "Separation and Grief", note: "From Gulzar's political drama Aandhi — inspired by Indira Gandhi — R.D. Burman's melody and Lata's voice create an achingly simple statement of dependency that resonates beyond its filmic context." },
    { title: "Bole Re Papihara", film: "Gharaonda", year: 1977, composer: "S.D. Burman", lyricist: "Majrooh Sultanpuri", cosingers: "Solo", theme: "Nature and Seasons", note: "The papeeha bird — traditional harbinger of the monsoon and separation — gives this song its structural conceit. S.D. Burman's final years produced some of his most refined work, and Lata's singing here is correspondingly luminous." },
    { title: "Aajkal Paon Zamin Par Nahin Padte", film: "Ghar", year: 1978, composer: "Rajesh Roshan", lyricist: "Majrooh Sultanpuri", cosingers: "Solo", theme: "Love and Longing", note: "The lover's feet not touching the ground — a figure of ecstatic levitation — rendered by Lata with a lightness of tone that perfectly embodies the metaphor. A superb late-decade recording." },
    { title: "Megha Chhaye Aadhi Raat", film: "Sharmeelee", year: 1971, composer: "S. D. Burman", lyricist: "Unknown", cosingers: "Solo", theme: "Nature and Seasons", note: "S.D. Burman's evocation of clouds gathering at midnight — the monsoon as emotional amplifier — creates an atmosphere of nocturnal intensity perfectly suited to Lata's ability to suggest psychological depth through vocal colour." },
    { title: "Chalo Dildaar Chalo", film: "Pakeezah", year: 1972, composer: "Ghulam Mohammed", lyricist: "Kaif Bhopali", cosingers: "Mohammed Rafi", theme: "Love and Longing", note: "A duet with Mohammed Rafi from Pakeezah's celebrated soundtrack — the mutual invitation to journey toward the moon as figure of romantic yearning, the two voices in perfect complementary balance." },
    { title: "Jia Jale", film: "Dil Se...", year: 1998, composer: "A.R. Rahman", lyricist: "Gulzar", cosingers: "Solo", theme: "Love and Longing", note: "Late-career evidence of Lata's ability to adapt to new sonic environments — A.R. Rahman's synthesised textures and Gulzar's burning imagery create a song that belongs to both tradition and modernity." },
    { title: "Ek Pyar Ka Naghma Hai", film: "Brahmachari", year: 1968, composer: "Laxmikant-Pyarelal", lyricist: "Santosh Anand", cosingers: "Mukesh", theme: "Celebration and Joy", note: "A beloved duet with Mukesh celebrating love's simple, universal melody — a song that became something of an anthem for romantic optimism in Hindi cinema. Santosh Anand's verse at its most accessible and affecting." },
    { title: "Bahon Mein Chale Aao", film: "Aaj Ka Bandhan", year: 1972, composer: "R.D. Burman", lyricist: "Majrooh Sultanpuri", cosingers: "Solo", theme: "Love and Longing", note: "Pancham's characteristic blend of Western pop idioms and Indian melodic sensibility is given its warmest treatment here — an invitation to love's embrace that Lata renders with unusual directness and warmth." },
    { title: "Raat Guzri Sahar Aayi", film: "Dooriyan", year: 1974, composer: "Laxmikant-Pyarelal", lyricist: "Anand Bakshi", cosingers: "Solo", theme: "Separation and Grief", note: "The passing of night into dawn as figure for emotional endurance — a song of surviving to face another day, rendered with Lata's characteristic balance of vulnerability and inner strength." },
    { title: "Qayamat", film: "Aandhi", year: 1975, composer: "R.D. Burman", lyricist: "Anand Bakshi", cosingers: "Solo", theme: "Love and Longing", note: "A song of overwhelming love that threatens to unmake the self — the doomsday of the title understood as surrender rather than catastrophe. Lata's voice conveys both the terror and the welcome of that dissolution." },
    { title: "Rang Birangi", film: "Hare Rama Hare Krishna", year: 1971, composer: "S.D. Burman", lyricist: "Indeevar", cosingers: "Solo", theme: "Celebration and Joy", note: "A colourful paean to life's variety from Dev Anand's counterculture film — Lata's voice here moves into a brighter, more pop-inflected register while retaining its characteristic precision." }
  ],
  "1981-2000s": [
    { title: "Tere Bina Jiya Jaye Na", film: "Ek Duuje Ke Liye", year: 1981, composer: "Laxmikant-Pyarelal", lyricist: "Anand Bakshi", cosingers: "Solo", theme: "Love and Longing", note: "From K. Balachander's landmark cross-cultural romance, this song of absolute dependence became one of the defining romantic statements of early 1980s Hindi cinema — Lata's mature voice lending the lyric a tragic certainty." },
    { title: "Chandni O Meri Chandni", film: "Chandni", year: 1989, composer: "Shiv-Hari", lyricist: "Anand Bakshi", cosingers: "Solo", theme: "Love and Longing", note: "Yash Chopra's romantic aesthetic found its musical expression in Lata's voice for much of his career — this title song from Chandni exemplifies the breezy, luminous quality of their collaboration." },
    { title: "Mere Khwabon Mein", film: "Dil To Pagal Hai", year: 1997, composer: "Jatin-Lalit", lyricist: "Anand Bakshi", cosingers: "Solo", theme: "Love and Longing", note: "A late-career recording demonstrating Lata's continued relevance into the 1990s — the dreaming lover's vision set to Jatin-Lalit's accessible melodic idiom, rendered with effortless warmth." },
    { title: "Dilwale Dulhania Le Jayenge Theme", film: "Dilwale Dulhania Le Jayenge", year: 1995, composer: "Jatin-Lalit", lyricist: "Anand Bakshi", cosingers: "Solo", theme: "Love and Longing", note: "The DDLJ era marked a renewed engagement between Lata and the popular imagination — her voice lending the diasporic love story an emotional authenticity that connected with audiences across generations and geographies." },
    { title: "Veer-Zaara Theme", film: "Veer-Zaara", year: 2004, composer: "Madan Mohan", lyricist: "Javed Akhtar", cosingers: "Solo", theme: "Separation and Grief", note: "Among Lata's final significant recordings — a reprise of Madan Mohan's compositions, decades after their original collaboration. The recorded voice becoming a ghost of its earlier self, hauntingly beautiful." },
    { title: "Dil To Pagal Hai Title Track", film: "Dil To Pagal Hai", year: 1997, composer: "Jatin-Lalit", lyricist: "Anand Bakshi", cosingers: "Solo", theme: "Celebration and Joy", note: "A joyful celebration of the heart's unpredictable nature — the mad, dancing heart as protagonist — rendered with the lightness and technical assurance that characterised Lata's late-career recordings." },
    { title: "Lamhe Ke Pehlu", film: "Lamhe", year: 1991, composer: "Shiv-Hari", lyricist: "Anand Bakshi", cosingers: "Solo", theme: "Love and Longing", note: "Shiv-Hari's characteristic lushness finds its emotional centre in Lata's voice in this song from Yash Chopra's Lamhe — the fleeting moment of love held and examined before it passes." },
    { title: "Darr Se Door", film: "Darr", year: 1993, composer: "Shiv-Hari", lyricist: "Anand Bakshi", cosingers: "Solo", theme: "Separation and Grief", note: "A song of protective love from Yash Chopra's psychological thriller — the desire to lead the beloved away from fear into safety given musical form in Lata's warm, assured late-career delivery." },
    { title: "Sagar Kinare", film: "Sagar", year: 1985, composer: "S.D. Burman", lyricist: "Javed Akhtar", cosingers: "Solo", theme: "Nature and Seasons", note: "The ocean's edge as the meeting place of the elemental and the intimate — Javed Akhtar's verse and S.D. Burman's melody (among his last film compositions) create a song of valedictory beauty." },
    { title: "Mohabbatein Title Track", film: "Mohabbatein", year: 2000, composer: "Adit-Narendra", lyricist: "Anand Bakshi", cosingers: "Solo", theme: "Love and Longing", note: "At over seventy, Lata's contribution to Aditya Chopra's blockbuster demonstrates the extraordinary longevity of her career — the title theme of this generational love story carrying the emotional weight of decades of recorded romance." },
    { title: "O Ramji Tere Lakhan Ne", film: "Ram Lakhan", year: 1989, composer: "Laxmikant-Pyarelal", lyricist: "Anand Bakshi", cosingers: "Solo", theme: "Devotion and Faith", note: "A devotional number from Subhash Ghai's masala blockbuster — Lata's ability to locate sincere devotional feeling within the commercial mainstream context demonstrates the range and adaptability of her artistry." },
    { title: "Kahin Na Ja", film: "Bade Dil Wala", year: 1983, composer: "Laxmikant-Pyarelal", lyricist: "Anand Bakshi", cosingers: "Solo", theme: "Love and Longing", note: "A plea against departure — don't go anywhere — that distils the essence of separation anxiety into a melodic statement of simple, universal longing. Lata's delivery is warm and conversational." }
  ]
};

// -------- THEME NOTES --------
const THEMATIC_COLLECTIONS = [
  {
    theme: "Love and Longing",
    tag: "Premgeet",
    title: "Love and Longing",
    desc: "The dominant emotional register of Hindi film music — songs of desire, devotion, yearning, and romantic rapture. From Mahal's ghostly anticipation to Pakeezah's thumri of longing, this collection traces love's infinite gradations across six decades.",
    songs: ["Aayega Aayega Aanewala Aayega|Mahal|1949", "Pyar Kiya To Darna Kya|Mughal-e-Azam|1960", "Lag Ja Gale Se Phir Ye Haseen Raat Ho Na Ho|Woh Kaun Thi?|1964", "Ajeeb Dastaan Hai Yeh|Dil Apna Aur Preet Parai|1960", "Tu Jahaan Jahaan Chalegaa Mera Saaya Saath Hoga|Mera Saaya|1966", "Pyar Hua Iqrar Hua|Shree 420|1955"]
  },
  {
    theme: "Separation and Grief",
    tag: "Viraha",
    title: "Separation and Grief",
    desc: "The viraha tradition — poetry of the absent beloved — forms one of the richest threads in Hindi film music. These songs of parting, loss, and inconsolable longing represent Lata at her most emotionally exposed and technically daring.",
    songs: ["Aajaa Re Pardesi|Madhumati|1958", "Dil Tadap Tadap Ke Kah Raha|Madhumati|1958", "Naina Barase Rimjhim Rimjhim|Woh Kaun Thi?|1964", "Dil Jo Na Kah Saka|Bheegi Raat|1965", "Tere Bina Jiya Jaye Naa|Aandhi|1975", "Veer-Zaara Theme|Veer-Zaara|2004"]
  },
  {
    theme: "Devotion and Faith",
    tag: "Bhakti",
    title: "Devotion and Faith",
    desc: "Drawing on the ancient bhakti tradition, Lata's devotional recordings span pure classical compositions and popular film songs alike. Her voice, trained in classical forms, brings an authenticity to devotional material that elevates it beyond mere cinematic convention.",
    songs: ["Allah Tero Nam|Hum Dono|1961", "Prabhu Tero Naam|Hum Dono|1961", "Janani Janambhooh Mi Tum Maa Ho Badi Maa|Badi Maa|1945", "O Ramji Tere Lakhan Ne|Ram Lakhan|1989"]
  },
  {
    theme: "Nature and Seasons",
    tag: "Prakriti",
    title: "Nature and Seasons",
    desc: "Hindi film music maps emotional life onto the natural world — monsoon clouds, spring blossoms, the papeeha bird's cry. These songs use seasonal and elemental imagery as a language for states of mind that resist more direct expression.",
    songs: ["Sawan Ka Mahina|Milan|1967", "Yeh Raat Bheegi Bheegi|Chori Chori|1956", "O Sajan, Barkha Bahar Aayi|Parakh|1960", "Mausam Hai Aashiqana|Pakeezah|1972", "Bole Re Papihara|Gharaonda|1977", "Beeti Na Bitai Raina|Parichay|1972"]
  },
  {
    theme: "Celebration and Joy",
    tag: "Utsav",
    title: "Celebration and Joy",
    desc: "Bridal songs, dance numbers, folk celebrations, and declarations of happiness — these songs capture the exuberant, life-affirming dimension of Lata's artistry and demonstrate her equally sure command of the light register.",
    songs: ["Aaj Phir Jeene Ki Tamanna|Guide|1965", "Bindiya Chamkegi|Do Raaste|1969", "Hawa Men Udta Jae Mera Lal Dupatta|Barsaat|1949", "Ek Pyar Ka Naghma Hai|Brahmachari|1968", "Rang Birangi|Hare Rama Hare Krishna|1971"]
  },
  {
    theme: "Social Commentary",
    tag: "Samajik",
    title: "Social Commentary",
    desc: "Progressive lyricists like Sahir Ludhianvi and Kaifi Azmi used the platform of film song to raise questions of gender, class, and justice. These songs demonstrate Hindi film music's capacity for social critique beneath its romantic surface.",
    songs: ["Aurat Ne Janam Diya Mardon Ko|Sadhna|1958", "Inhi Logon Ne|Pakeezah|1972"]
  }
];

// -------- STATE --------
let currentDecade = "1945-1950";
let allSongsForDecade = [];

// -------- PAGE ROUTING --------
function showPage(pageId) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
  const page = document.getElementById('page-' + pageId);
  if (page) page.classList.add('active');
  const link = document.querySelector(`[data-page="${pageId}"]`);
  if (link) link.classList.add('active');
  document.getElementById('main-nav').classList.remove('open');
  window.scrollTo({ top: 0, behavior: 'smooth' });

  if (pageId === 'archive') renderDecade(currentDecade);
  if (pageId === 'thematic') renderThematic();
  if (pageId === 'analysis') renderAnalysis();
}

function showDecade(decade) {
  currentDecade = decade;
  showPage('archive');
  // highlight correct tab
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.classList.toggle('active', btn.textContent.replace('–', '-').replace('–','–') === decade.replace('-', '–') || btn.onclick.toString().includes(decade));
  });
  const tabs = document.querySelectorAll('.tab-btn');
  const decadeMap = { "1945-1950": 0, "1951-1960": 1, "1961-1970": 2, "1971-1980": 3, "1981-2000s": 4 };
  tabs.forEach((t, i) => t.classList.toggle('active', i === decadeMap[decade]));
}

// -------- DECADE TABS --------
function switchDecade(decade, btn) {
  currentDecade = decade;
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  document.getElementById('search-input').value = '';
  renderDecade(decade);
}

// -------- RENDER SONGS --------
function renderDecade(decade) {
  allSongsForDecade = SONGS[decade] || [];
  renderSongs(allSongsForDecade);
}

function renderSongs(songs) {
  const grid = document.getElementById('songs-grid');
  const count = document.getElementById('result-count');
  if (!songs.length) {
    grid.innerHTML = '<div class="no-results">No songs found matching your search.</div>';
    count.textContent = '';
    return;
  }
  count.textContent = `${songs.length} song${songs.length !== 1 ? 's' : ''}`;
  grid.innerHTML = songs.map((s, i) => `
    <div class="song-card" onclick="openModal(${JSON.stringify(currentDecade)}, ${i})">
      <div class="song-year">${s.year}</div>
      <div class="song-title">${s.title}</div>
      <div class="song-film">${s.film}</div>
      <div class="song-meta">
        <span class="meta-item"><span class="meta-label">Composer</span>${s.composer}</span>
        <span class="meta-item"><span class="meta-label">Lyricist</span>${s.lyricist}</span>
        <span class="meta-item"><span class="meta-label">Vocals</span>${s.cosingers}</span>
      </div>
      <span class="song-tag">${s.theme}</span>
    </div>
  `).join('');
}

// -------- SEARCH --------
function filterSongs() {
  const q = document.getElementById('search-input').value.toLowerCase();
  if (!q) {
    renderSongs(allSongsForDecade);
    return;
  }
  const filtered = allSongsForDecade.filter(s =>
    s.title.toLowerCase().includes(q) ||
    s.film.toLowerCase().includes(q) ||
    s.composer.toLowerCase().includes(q) ||
    s.lyricist.toLowerCase().includes(q) ||
    s.theme.toLowerCase().includes(q)
  );
  renderSongs(filtered);
}

// -------- MODAL --------
function openModal(decade, idx) {
  const s = SONGS[decade][idx];
  if (!s) return;
  const ytQuery = encodeURIComponent(`${s.title} ${s.film} Lata Mangeshkar`);
  const ytLink = `https://www.youtube.com/results?search_query=${ytQuery}`;
  document.getElementById('modal-content').innerHTML = `
    <div class="modal-year">${s.year} · ${s.film}</div>
    <div class="modal-title">${s.title}</div>
    <div class="modal-film">from <em>${s.film}</em></div>
    <div class="modal-divider"></div>
    <div class="modal-meta-grid">
      <div class="modal-meta-item">
        <span class="modal-meta-label">Composer</span>
        <span class="modal-meta-val">${s.composer}</span>
      </div>
      <div class="modal-meta-item">
        <span class="modal-meta-label">Lyricist</span>
        <span class="modal-meta-val">${s.lyricist}</span>
      </div>
      <div class="modal-meta-item">
        <span class="modal-meta-label">Vocals</span>
        <span class="modal-meta-val">${s.cosingers}</span>
      </div>
      <div class="modal-meta-item">
        <span class="modal-meta-label">Theme</span>
        <span class="modal-meta-val">${s.theme}</span>
      </div>
    </div>
    <div class="modal-note">${s.note}</div>
    <a class="modal-yt-link" href="${ytLink}" target="_blank" rel="noopener noreferrer">
      ▶ Search on YouTube
    </a>
  `;
  document.getElementById('song-modal').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal(e) {
  if (e && e.target !== document.getElementById('song-modal') && !e.target.classList.contains('modal-close')) return;
  document.getElementById('song-modal').classList.remove('open');
  document.body.style.overflow = '';
}

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    document.getElementById('song-modal').classList.remove('open');
    document.body.style.overflow = '';
  }
});

// -------- THEMATIC --------
function renderThematic() {
  const grid = document.getElementById('thematic-grid');
  const allSongs = Object.values(SONGS).flat();
  grid.innerHTML = THEMATIC_COLLECTIONS.map(tc => {
    const matchedSongs = allSongs.filter(s => s.theme === tc.theme).slice(0, 8);
    const songItems = matchedSongs.map(s => `
      <div class="thematic-song-item" onclick="openThematicModal('${escHtml(s.title)}', '${escHtml(s.film)}', ${s.year})">
        <span class="thematic-song-name">${s.title}</span>
        <span class="thematic-song-film"> — ${s.film} (${s.year})</span>
      </div>
    `).join('');
    return `
      <div class="thematic-card">
        <div class="thematic-header">
          <span class="thematic-tag">${tc.tag}</span>
          <h3 class="thematic-title">${tc.title}</h3>
          <p class="thematic-desc">${tc.desc}</p>
        </div>
        <div class="thematic-songs">${songItems}</div>
      </div>
    `;
  }).join('');
}

function escHtml(s) { return s.replace(/'/g, "\\'"); }

function openThematicModal(title, film, year) {
  const allSongs = Object.values(SONGS).flat();
  const found = allSongs.find(s => s.title === title && s.film === film);
  if (found) {
    const decade = Object.keys(SONGS).find(d => SONGS[d].includes(found));
    const idx = SONGS[decade].indexOf(found);
    openModal(decade, idx);
  }
}

// -------- ANALYSIS CHARTS --------
function renderAnalysis() {
  renderComposerChart();
  renderDecadeChart();
  renderSoloDuetChart();
}

function renderComposerChart() {
  const allSongs = Object.values(SONGS).flat();
  const counts = {};
  allSongs.forEach(s => {
    const c = s.composer;
    counts[c] = (counts[c] || 0) + 1;
  });
  const sorted = Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 8);
  const max = sorted[0][1];
  const el = document.getElementById('composer-chart');
  if (!el) return;
  el.innerHTML = sorted.map(([name, count]) => `
    <div class="bar-row">
      <span class="bar-label">${name}</span>
      <div class="bar-track">
        <div class="bar-fill" style="width:${(count / max * 100).toFixed(1)}%"></div>
      </div>
      <span class="bar-num">${count}</span>
    </div>
  `).join('');
}

function renderDecadeChart() {
  const decadeLabels = {
    "1945-1950": "1945–50",
    "1951-1960": "1951–60",
    "1961-1970": "1961–70",
    "1971-1980": "1971–80",
    "1981-2000s": "1981–2000s"
  };
  const entries = Object.entries(SONGS).map(([k, v]) => [decadeLabels[k], v.length]);
  const max = Math.max(...entries.map(e => e[1]));
  const el = document.getElementById('decade-chart');
  if (!el) return;
  el.innerHTML = entries.map(([label, count]) => `
    <div class="bar-row">
      <span class="bar-label">${label}</span>
      <div class="bar-track">
        <div class="bar-fill" style="width:${(count / max * 100).toFixed(1)}%"></div>
      </div>
      <span class="bar-num">${count}</span>
    </div>
  `).join('');
}

function renderSoloDuetChart() {
  const allSongs = Object.values(SONGS).flat();
  let solo = 0, duet = 0;
  allSongs.forEach(s => {
    if (s.cosingers === 'Solo') solo++;
    else duet++;
  });
  const total = solo + duet;
  const el = document.getElementById('solo-chart');
  if (!el) return;
  el.innerHTML = `
    <div class="bar-row">
      <span class="bar-label">Solo Performances</span>
      <div class="bar-track">
        <div class="bar-fill" style="width:${(solo / total * 100).toFixed(1)}%"></div>
      </div>
      <span class="bar-num">${solo}</span>
    </div>
    <div class="bar-row">
      <span class="bar-label">Duets / Ensemble</span>
      <div class="bar-track">
        <div class="bar-fill" style="width:${(duet / total * 100).toFixed(1)}%"></div>
      </div>
      <span class="bar-num">${duet}</span>
    </div>
  `;
}

// -------- NAV TOGGLE (mobile) --------
document.getElementById('nav-toggle').addEventListener('click', () => {
  document.getElementById('main-nav').classList.toggle('open');
});

// -------- INIT --------
renderDecade("1945-1950");
