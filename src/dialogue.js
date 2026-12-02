// src/dialogue.js — naskah dialog (ID/EN) + pengendali UI
// Semua adegan: dialog dulu, lalu ledakan menjadi pertarungan di arena.

export const SCENES = {
  intro: {
    ID: [
      { who: 'ARYA WIRARAJA', role: 'Bupati Madura', text: 'Mereka menemukan kita. Pondok di tepi sungai itu sudah jadi abu — dan kepala Juru Taman mereka pancang di dahan.' },
      { who: 'RANGGA WIRA', role: 'Bhayangkara', text: 'Berapa banyak?' },
      { who: 'ARYA WIRARAJA', role: 'Bupati Madura', text: 'Cukup untuk membuat sisanya lari ke hutan. Kau tidak lari, kan?' },
      { who: 'RANGGA WIRA', role: 'Bhayangkara', text: 'Tidak.' },
      { who: 'ARYA WIRARAJA', role: 'Bupati Madura', text: 'Bagus. Kalau kau mati hari ini, jangan mati dengan punggung menghadap mereka.' },
    ],
    EN: [
      { who: 'ARYA WIRARAJA', role: 'Regent of Madura', text: 'They found us. The hut by the river is ash — and their groundskeeper\'s head is nailed to a branch.' },
      { who: 'RANGGA WIRA', role: 'Bhayangkara', text: 'How many?' },
      { who: 'ARYA WIRARAJA', role: 'Regent of Madura', text: 'Enough to send the rest running into the trees. You are not running, are you?' },
      { who: 'RANGGA WIRA', role: 'Bhayangkara', text: 'No.' },
      { who: 'ARYA WIRARAJA', role: 'Regent of Madura', text: 'Good. If you die today, do not die with your back to them.' },
    ],
  },

  wave2: {
    ID: [
      { who: 'RANGGA WIRA', role: 'Bhayangkara', text: 'Lebih banyak. Mereka menutup jalan ke sungai.' },
      { who: 'PRAJURIT KEDIRI', role: '', text: 'Menyerah, anak Singhasari. Rajamu sudah mati. Kau cuma menunda bau mayat.' },
      { who: 'RANGGA WIRA', role: 'Bhayangkara', text: 'Mendekat dan bilang sendiri.' },
    ],
    EN: [
      { who: 'RANGGA WIRA', role: 'Bhayangkara', text: 'More of them. They are closing the river road.' },
      { who: 'KEDIRI SOLDIER', role: '', text: 'Surrender, Singhasari boy. Your king is dead. You are only delaying the stink.' },
      { who: 'RANGGA WIRA', role: 'Bhayangkara', text: 'Come closer and say it to my face.' },
    ],
  },

  boss: {
    ID: [
      { who: 'RADEN ARDHARAJA', role: 'Putra Jayakatwang', text: 'Raden Wijaya bersembunyi di balik akar dan lumpur. Kau yang menjaganya?' },
      { who: 'RANGGA WIRA', role: 'Bhayangkara', text: 'Aku yang akan membuatmu berhenti mencarinya.' },
      { who: 'RADEN ARDHARAJA', role: 'Putra Jayakatwang', text: 'Bagus. Aku sudah lama tidak membunuh orang yang berani.' },
    ],
    EN: [
      { who: 'RADEN ARDHARAJA', role: 'Son of Jayakatwang', text: 'Raden Wijaya hides behind roots and mud. You are the one guarding him?' },
      { who: 'RANGGA WIRA', role: 'Bhayangkara', text: 'I am the one who will stop you looking.' },
      { who: 'RADEN ARDHARAJA', role: 'Son of Jayakatwang', text: 'Good. It has been a long time since I killed a man with courage.' },
    ],
  },


  hutanOutro: {
    ID: [
      { who: 'ARYA WIRARAJA', role: 'Bupati Madura', text: 'Satu patroli. Kediri akan mengirim sepuluh lagi besok pagi.' },
      { who: 'RANGGA WIRA', role: 'Bhayangkara', text: 'Maka kita habiskan sepuluh itu.' },
      { who: 'ARYA WIRARAJA', role: 'Bupati Madura', text: 'Kau akan mati sebagai orang yang berani dan tidak berguna. Dengarkan: di pesisir ada kapal asing. Pasukan berkuda dari negeri jauh, datang menuntut upeti.' },
      { who: 'RANGGA WIRA', role: 'Bhayangkara', text: 'Kau mau meminjam pedang mereka?' },
      { who: 'ARYA WIRARAJA', role: 'Bupati Madura', text: 'Aku mau mereka meminjam kemarahan kita. Jayakatwang duduk di Kediri karena membunuh raja kita. Biar orang asing itu yang merobohkan gerbangnya.' },
    ],
    EN: [
      { who: 'ARYA WIRARAJA', role: 'Regent of Madura', text: 'One patrol. Kediri will send ten more by morning.' },
      { who: 'RANGGA WIRA', role: 'Bhayangkara', text: 'Then we will finish those ten too.' },
      { who: 'ARYA WIRARAJA', role: 'Regent of Madura', text: 'You will die brave and useless. Listen: foreign ships wait offshore. Horsemen from a far country, demanding tribute.' },
      { who: 'RANGGA WIRA', role: 'Bhayangkara', text: 'You would borrow their swords?' },
      { who: 'ARYA WIRARAJA', role: 'Regent of Madura', text: 'I would let them borrow our anger. Jayakatwang sits in Kediri because he murdered our king. Let the strangers break his gate.' },
    ],
  },



  alunIntro: {
    ID: [
      { who: 'ARYA WIRARAJA', role: 'Bupati Madura', text: 'Kota ini baru setengah jadi, tapi sudah ada dua orang yang merasa berhak memerintahnya.' },
      { who: 'RADEN WIJAYA', role: 'Sri Kertarajasa', text: 'Aku butuh patih. Bukan yang paling kusayangi — yang paling bisa menjaga kota ini tetap berdiri.' },
      { who: 'ARYA WIRARAJA', role: 'Bupati Madura', text: 'Maka pilihlah dengan kepala, bukan dengan rasa bersalah. Aku akan menuliskan namanya di prasasti.' },
      { who: 'RANGGA WIRA', role: 'Bhayangkara', text: 'Dan kalau yang tidak kau pilih membawa pedang?' },
      { who: 'ARYA WIRARAJA', role: 'Bupati Madura', text: 'Maka kau yang akan menghadapinya. Kau sudah tahu itu sejak Tarik.' },
    ],
    EN: [
      { who: 'ARYA WIRARAJA', role: 'Regent of Madura', text: 'This city is barely half built, and already two men believe it belongs to them.' },
      { who: 'RADEN WIJAYA', role: 'Sri Kertarajasa', text: 'I need a patih. Not the one I love most — the one who can keep this city standing.' },
      { who: 'ARYA WIRARAJA', role: 'Regent of Madura', text: 'Then choose with your head, not with your guilt. I will carve the name myself.' },
      { who: 'RANGGA WIRA', role: 'Bhayangkara', text: 'And if the one you did not choose comes with a sword?' },
      { who: 'ARYA WIRARAJA', role: 'Regent of Madura', text: 'Then you will face him. You have known that since Tarik.' },
    ],
  },

  alunWave2: {
    ID: [
      { who: 'UTUSAN RANGGALAWE', role: '', text: 'Ranggalawe berpesan: ia tidak menuntut takhta. Ia hanya menuntut namanya disebut ketika kota ini jadi.' },
      { who: 'RANGGA WIRA', role: 'Bhayangkara', text: 'Lalu kenapa kalian membakar perancah?' },
      { who: 'UTUSAN RANGGALAWE', role: '', text: 'Karena nama tidak pernah didengar kalau tidak ada yang berteriak.' },
    ],
    EN: [
      { who: "RANGGALAWE'S ENVOY", role: '', text: 'Ranggalawe says: he does not want the throne. He wants his name spoken when this city is finished.' },
      { who: 'RANGGA WIRA', role: 'Bhayangkara', text: 'Then why burn the scaffolding?' },
      { who: "RANGGALAWE'S ENVOY", role: '', text: 'Because a name is never heard unless somebody screams.' },
    ],
  },

  alunBoss: {
    ID: [
      { who: 'RANGGALAWE', role: 'Bupati Tuban', text: 'Rangga. Kau masih hidup.' },
      { who: 'RANGGA WIRA', role: 'Bhayangkara', text: 'Kau mengirim orang untuk membakar kota yang kita bangun dari rawa.' },
      { who: 'RANGGALAWE', role: 'Bupati Tuban', text: 'Aku mengirim orang untuk mengingatkan raja bahwa bata ini dibayar dengan darahku. Dia lupa. Kau juga akan dilupakan.' },
      { who: 'RANGGA WIRA', role: 'Bhayangkara', text: 'Mungkin. Tapi hari ini kau yang salah.' },
      { who: 'RANGGALAWE', role: 'Bupati Tuban', text: 'Hari ini kau akan membunuh kawanmu sendiri. Itu yang akan kau ingat sampai mati.' },
    ],
    EN: [
      { who: 'RANGGALAWE', role: 'Regent of Tuban', text: 'Rangga. You are still alive.' },
      { who: 'RANGGA WIRA', role: 'Bhayangkara', text: 'You sent men to burn the city we raised out of a swamp.' },
      { who: 'RANGGALAWE', role: 'Regent of Tuban', text: 'I sent men to remind the king that these bricks were paid for with my blood. He forgot. You will be forgotten too.' },
      { who: 'RANGGA WIRA', role: 'Bhayangkara', text: 'Maybe. But today you are the one who is wrong.' },
      { who: 'RANGGALAWE', role: 'Regent of Tuban', text: 'Today you will kill your own friend. That is what you will remember until you die.' },
    ],
  },

  alunVictory: {
    ID: [
      { who: 'RANGGALAWE', role: '', text: 'Kau... masih memegang tombak yang kubuatkan untukmu di Tarik.' },
      { who: 'RANGGA WIRA', role: 'Bhayangkara', text: 'Masih.' },
      { who: 'RANGGALAWE', role: '', text: 'Bagus. Jangan... pernah menyerahkannya kepada raja.' },
      { who: 'ARYA WIRARAJA', role: 'Bupati Madura', text: 'Ambil kerisnya, Rangga. Suatu hari kau akan butuh benda yang bisa mengingat untukmu.' },
    ],
    EN: [
      { who: 'RANGGALAWE', role: '', text: 'You... still carry the spear I made you at Tarik.' },
      { who: 'RANGGA WIRA', role: 'Bhayangkara', text: 'I do.' },
      { who: 'RANGGALAWE', role: '', text: 'Good. Never... hand it to a king.' },
      { who: 'ARYA WIRARAJA', role: 'Regent of Madura', text: 'Take his keris, Rangga. One day you will need something that remembers for you.' },
    ],
  },

  palapaIntro: {
    ID: [
      { who: 'RANGGA WIRA', role: 'Bhayangkara (pensiun)', text: 'Dua belas tahun sejak malam itu. Ra Kuti sudah jadi abu, Ra Semi sudah jadi nama di prasasti pendek, dan aku sudah terlalu tua untuk memegang tombak ini dengan benar.' },
      { who: 'BAGUS WIRA', role: 'Bhayangkara', text: 'Kau masih bisa mengangkatnya, Bapak.' },
      { who: 'RANGGA WIRA', role: 'Bhayangkara (pensiun)', text: 'Bisa. Tapi bukan lagi untuk membunuh. Dengar: Sadeng dan Ketha di timur menutup pintu mereka. Pajak tidak naik, panji tidak diganti.' },
      { who: 'BAGUS WIRA', role: 'Bhayangkara', text: 'Dan raja?' },
      { who: 'RANGGA WIRA', role: 'Bhayangkara (pensiun)', text: 'Raja sekarang seorang perempuan. Tribhuwana. Orang-orang di pasar sudah mulai menghitung berapa lama ia akan bertahan.' },
      { who: 'GAJAH MADA', role: 'Bhayangkara', text: 'Mereka boleh menghitung. Aku akan mengirim mereka jawaban yang tidak bisa dihitung.' },
      { who: 'RANGGA WIRA', role: 'Bhayangkara (pensiun)', text: 'Gajah Mada, kau sudah menunggu kesempatan ini sejak Badander.' },
      { who: 'GAJAH MADA', role: 'Bhayangkara', text: 'Sejak sebelum itu. Bawa keris Ranggalawe, Bagus. Ayahmu bilang benda itu mengingat untuknya.' },
    ],
    EN: [
      { who: 'RANGGA WIRA', role: 'Bhayangkara (retired)', text: 'Twelve years since that night. Ra Kuti is ash, Ra Semi is a name on a short stone, and I am too old to hold this spear properly.' },
      { who: 'BAGUS WIRA', role: 'Bhayangkara', text: 'You can still lift it, Father.' },
      { who: 'RANGGA WIRA', role: 'Bhayangkara (retired)', text: 'I can. But no longer to kill. Listen: Sadeng and Ketha in the east have closed their gates. No tax, no new banners.' },
      { who: 'BAGUS WIRA', role: 'Bhayangkara', text: 'And the king?' },
      { who: 'RANGGA WIRA', role: 'Bhayangkara (retired)', text: 'The king is now a woman. Tribhuwana. The market has already started counting how long she will last.' },
      { who: 'GAJAH MADA', role: 'Bhayangkara', text: 'Let them count. I will send them an answer that cannot be counted.' },
      { who: 'RANGGA WIRA', role: 'Bhayangkara (retired)', text: 'Gajah Mada, you have waited for this since Badander.' },
      { who: 'GAJAH MADA', role: 'Bhayangkara', text: 'Since before that. Bring Ranggalawe\'s keris, Bagus. Your father says it remembers for him.' },
    ],
  },

  sadengWave2: {
    ID: [
      { who: 'PRAJURIT SADENG', role: '', text: 'Kota kalian mengambil hasil bumi kami untuk membangun tembok, lalu bilang itu pajak!' },
      { who: 'BAGUS WIRA', role: 'Bhayangkara', text: 'Jadi kalian menutup pintu.' },
      { who: 'PRAJURIT SADENG', role: '', text: 'Kami menutup pintu karena tidak ada yang mau mendengar kami ketika pintunya masih terbuka.' },
      { who: 'BAGUS WIRA', role: 'Bhayangkara', text: 'Aku akan mendengar. Sesudah ini.' },
    ],
    EN: [
      { who: 'SADENG SOLDIER', role: '', text: 'Your capital took our harvest to build a wall, then called it tax!' },
      { who: 'BAGUS WIRA', role: 'Bhayangkara', text: 'So you closed your gates.' },
      { who: 'SADENG SOLDIER', role: '', text: 'We closed them because nobody listened while they were still open.' },
      { who: 'BAGUS WIRA', role: 'Bhayangkara', text: 'I will listen. After this.' },
    ],
  },

  sadengBoss: {
    ID: [
      { who: 'KI SADENG', role: 'Bupati Sadeng', text: 'Kau masih muda. Aku sudah tiga puluh tahun mengirim beras ke Trowulan dan tidak pernah sekali pun diundang duduk di sana.' },
      { who: 'BAGUS WIRA', role: 'Bhayangkara', text: 'Kau bisa mengirim surat.' },
      { who: 'KI SADENG', role: 'Bupati Sadeng', text: 'Aku mengirim surat selama sepuluh tahun. Yang dibalas hanya pajaknya.' },
      { who: 'BAGUS WIRA', role: 'Bhayangkara', text: 'Kalau begitu hari ini bukan tentang surat.' },
      { who: 'KI SADENG', role: 'Bupati Sadeng', text: 'Hari ini tentang apakah orang seperti kita boleh marah. Angkat gada atau angkat tangan, anak muda.' },
    ],
    EN: [
      { who: 'KI SADENG', role: 'Regent of Sadeng', text: 'You are young. I have sent rice to Trowulan for thirty years and was never once invited to sit there.' },
      { who: 'BAGUS WIRA', role: 'Bhayangkara', text: 'You could have written.' },
      { who: 'KI SADENG', role: 'Regent of Sadeng', text: 'I wrote for ten years. Only the tax bill ever came back answered.' },
      { who: 'BAGUS WIRA', role: 'Bhayangkara', text: 'Then today is not about letters.' },
      { who: 'KI SADENG', role: 'Regent of Sadeng', text: 'Today is about whether men like us are allowed to be angry. Raise the club or raise your hands, boy.' },
    ],
  },

  bubatIntro: {
    ID: [
      { who: 'BAGUS WIRA', role: 'Bhayangkara · veteran', text: 'Dua puluh satu tahun sejak Sumpah Palapa. Rambutku sudah kelabu, dan keris Ranggalawe masih menggantung di pinggangku seperti hutang yang tidak pernah lunas.' },
      { who: 'UTUSAN SUNDA', role: 'Juru bicara rombongan', text: 'Kami membawa seorang putri untuk raja kalian. Bukan upeti. Kami datang sebagai keluarga yang sederajat — dengan kain putih dan panji kami sendiri.' },
      { who: 'BAGUS WIRA', role: 'Bhayangkara · veteran', text: 'Aku memeriksa pagar, menghitung tenda, dan memastikan tidak ada tombak yang beradu sebelum matahari tinggi. Pekerjaan seorang perwira: membuat pagi berjalan biasa.' },
      { who: 'GAJAH MADA', role: 'Patih Amangkubhumi', text: 'Mereka menunggu di lapangan. Kau yang menyambut, Wira. Ingat: putri itu akan menjadi ratu Majapahit — atau rombongan itu pulang membawa cerita bahwa kita bisa ditawar.' },
      { who: 'BAGUS WIRA', role: 'Bhayangkara · veteran', text: 'Itu bukan dua pilihan, Patih. Itu satu perintah dengan dua cara dibaca.' },
      { who: 'GAJAH MADA', role: 'Patih Amangkubhumi', text: 'Kau belajar cepat, untuk orang yang dulu hanya membawa tombak ayahnya.' },
      { who: 'BAGUS WIRA', role: 'Bhayangkara · veteran', text: 'Ayahku pernah bilang: yang paling berbahaya bukan pedang yang diangkat, tapi kalimat yang diucapkan sebelum pedang diangkat.' },
      { who: 'UTUSAN SUNDA', role: 'Juru bicara rombongan', text: 'Kami menunggu jawaban. Setiap jam yang lewat, harga kami naik. Perempuan itu bukan barang yang bisa ditawar.' },
    ],
    EN: [
      { who: 'BAGUS WIRA', role: 'Bhayangkara · veteran', text: "Twenty-one years since the Palapa Oath. My hair is grey, and Ranggalawe's keris still hangs at my hip like a debt that was never settled." },
      { who: 'SUNDA ENVOY', role: 'Spokesman of the procession', text: 'We bring a princess for your king. Not tribute. We come as a family of equal rank — with our own white cloth and our own banners.' },
      { who: 'BAGUS WIRA', role: 'Bhayangkara · veteran', text: 'I check the fence, count the tents, and make sure no two spears meet before the sun is high. The work of an officer: making the morning ordinary.' },
      { who: 'GAJAH MADA', role: 'Patih Amangkubhumi', text: 'They wait on the field. You will receive them, Wira. Remember: that princess becomes queen of Majapahit — or that procession goes home with a story that we can be bargained with.' },
      { who: 'BAGUS WIRA', role: 'Bhayangkara · veteran', text: 'Those are not two choices, Patih. That is one order with two ways of being read.' },
      { who: 'GAJAH MADA', role: 'Patih Amangkubhumi', text: 'You learn fast, for a man who once carried nothing but his father\u2019s spear.' },
      { who: 'BAGUS WIRA', role: 'Bhayangkara · veteran', text: "My father used to say: the most dangerous thing is not the blade that is raised, but the sentence spoken before it." },
      { who: 'SUNDA ENVOY', role: 'Spokesman of the procession', text: 'We wait for an answer. Every hour that passes, our price rises. That woman is not goods to be haggled over.' },
    ],
  },

  bubatWave2: {
    ID: [
      { who: 'UTUSAN SUNDA', role: 'Juru bicara rombongan', text: 'Kalian menjawab dengan cara yang salah. Kami datang untuk sebuah pernikahan, dan kalian menyiapkan sebuah upacara penyerahan.' },
      { who: 'BAGUS WIRA', role: 'Bhayangkara · veteran', text: 'Aku tidak memilih jawaban itu.' },
      { who: 'UTUSAN SUNDA', role: 'Juru bicara rombongan', text: 'Tidak penting. Tombak tidak pernah bertanya siapa yang memerintah. Ia hanya bertanya siapa yang berdiri lebih dulu.' },
    ],
    EN: [
      { who: 'SUNDA ENVOY', role: 'Spokesman of the procession', text: 'You answered in the wrong way. We came for a wedding, and you prepared a ceremony of submission.' },
      { who: 'BAGUS WIRA', role: 'Bhayangkara · veteran', text: 'I did not choose that answer.' },
      { who: 'SUNDA ENVOY', role: 'Spokesman of the procession', text: 'It does not matter. A spear never asks who gives the order. It only asks who is standing first.' },
    ],
  },

  bubatBoss: {
    ID: [
      { who: 'BAGUS WIRA', role: 'Bhayangkara · veteran', text: 'Turunkan tombakmu. Masih ada waktu untuk menghentikan ini sebelum jadi sesuatu yang harus ditulis.' },
      { who: 'JURU TANDANG', role: 'Panglima rombongan Sunda', text: 'Waktu sudah habis sejak rombongan kami melewati gerbangmu. Sekarang kau harus memilih: membunuhku, atau melihat semua orangku dibunuh.' },
      { who: 'BAGUS WIRA', role: 'Bhayangkara · veteran', text: 'Aku tidak mau keduanya.' },
      { who: 'JURU TANDANG', role: 'Panglima rombongan Sunda', text: 'Itu satu-satunya yang tidak boleh kau pilih hari ini.' },
    ],
    EN: [
      { who: 'BAGUS WIRA', role: 'Bhayangkara · veteran', text: 'Lower your spear. There is still time to stop this before it becomes something that has to be written down.' },
      { who: 'FIELD CHAMPION', role: 'War-leader of the Sunda party', text: 'Time ran out when our procession passed your gate. Now you must choose: kill me, or watch everyone of mine be killed.' },
      { who: 'BAGUS WIRA', role: 'Bhayangkara · veteran', text: 'I want neither.' },
      { who: 'FIELD CHAMPION', role: 'War-leader of the Sunda party', text: 'That is the one thing you are not allowed to choose today.' },
    ],
  },

  palapaVictory: {
    ID: [
      { who: 'GAJAH MADA', role: 'Bhayangkara', text: 'Sadeng runtuh. Ketha menyerah tanpa perang. Tiga ribu orang pulang membawa cerita yang sama.' },
      { who: 'TRIBHUWANA', role: 'Ratu Majapahit', text: 'Dan cerita apa yang mereka bawa, Gajah Mada?' },
      { who: 'GAJAH MADA', role: 'Bhayangkara', text: 'Bahwa kerajaan ini masih bisa mengurus rumahnya sendiri. Sekarang aku minta satu hal, Paduka.' },
      { who: 'TRIBHUWANA', role: 'Ratu Majapahit', text: 'Jabatan patih amangkubhumi sudah kau pegang. Apa lagi?' },
      { who: 'GAJAH MADA', role: 'Bhayangkara', text: 'Aku bersumpah: tidak akan merasakan buah palapa sebelum seluruh Nusantara tunduk di bawah Majapahit. Nusa Jawa, Sumatra, Semenanjung, Borneo, Sulawesi, Maluku, Sunda kecil, Maladewa.' },
      { who: 'TRIBHUWANA', role: 'Ratu Majapahit', text: 'Itu bukan janji. Itu utang.' },
      { who: 'GAJAH MADA', role: 'Bhayangkara', text: 'Ya, Paduka. Dan kerajaan yang tidak punya utang tidak pernah menjadi besar.' },
      { who: 'BAGUS WIRA', role: 'Bhayangkara', text: 'Dan aku? Apa tugasku sekarang?' },
      { who: 'GAJAH MADA', role: 'Bhayangkara', text: 'Kau mengikuti orang yang bersumpah. Kalau ia lupa, kau yang mengingatkan.' },
    ],
    EN: [
      { who: 'GAJAH MADA', role: 'Bhayangkara', text: 'Sadeng has fallen. Ketha surrendered without a battle. Three thousand men are going home with the same story.' },
      { who: 'TRIBHUWANA', role: 'Queen of Majapahit', text: 'And what story is that, Gajah Mada?' },
      { who: 'GAJAH MADA', role: 'Bhayangkara', text: 'That this kingdom can still mind its own house. Now I ask one thing, Your Majesty.' },
      { who: 'TRIBHUWANA', role: 'Queen of Majapahit', text: 'You already hold the office of patih amangkubhumi. What else?' },
      { who: 'GAJAH MADA', role: 'Bhayangkara', text: 'I swear: I will not taste the fruit of palapa before the whole archipelago bows to Majapahit. Java, Sumatra, the Peninsula, Borneo, Sulawesi, Maluku, the Lesser Sunda, the Maldives.' },
      { who: 'TRIBHUWANA', role: 'Queen of Majapahit', text: 'That is not a promise. That is a debt.' },
      { who: 'GAJAH MADA', role: 'Bhayangkara', text: 'Yes, Your Majesty. And a kingdom with no debts never becomes great.' },
      { who: 'BAGUS WIRA', role: 'Bhayangkara', text: 'And me? What is my task now?' },
      { who: 'GAJAH MADA', role: 'Bhayangkara', text: 'You follow the man who swore it. If he forgets, you are the one who reminds him.' },
    ],
  },

  istanaIntro: {
    ID: [
      { who: 'GAJAH MADA', role: 'Bhayangkara', text: 'Tujuh orang itu makan di istana ini. Kau menggaji mereka, Wira. Mereka bernama Dharmaputra.' },
      { who: 'RANGGA WIRA', role: 'Bhayangkara', text: 'Dan sekarang mereka masuk membawa obor.' },
      { who: 'GAJAH MADA', role: 'Bhayangkara', text: 'Ra Kuti sudah menguasai halaman depan. Ra Semi ada di sampingnya — orang yang lolos dari Lamajang tiga tahun lalu.' },
      { who: 'SRI JAYANAGARA', role: 'Raja Majapahit', text: 'Kau dua. Aku satu raja tanpa pasukan.' },
      { who: 'GAJAH MADA', role: 'Bhayangkara', text: 'Aku bawa Paduka keluar lewat jalan belakang. Kami tidak akan jauh — desa Badander, di luar kota.' },
      { who: 'RANGGA WIRA', role: 'Bhayangkara', text: 'Dan pintunya?' },
      { who: 'GAJAH MADA', role: 'Bhayangkara', text: 'Kita tidak punya cukup orang untuk semua pintu. Pilih yang kau jaga. Yang kau tinggalkan akan kau dengar sendiri.' },
    ],
    EN: [
      { who: 'GAJAH MADA', role: 'Bhayangkara', text: 'Those seven men eat in this palace. You pay them, Wira. They are called Dharmaputra.' },
      { who: 'RANGGA WIRA', role: 'Bhayangkara', text: 'And tonight they walk in carrying torches.' },
      { who: 'GAJAH MADA', role: 'Bhayangkara', text: 'Ra Kuti already holds the outer court. Ra Semi stands beside him — the man who escaped Lamajang three years ago.' },
      { who: 'SRI JAYANAGARA', role: 'King of Majapahit', text: 'You are two. I am one king without an army.' },
      { who: 'GAJAH MADA', role: 'Bhayangkara', text: 'I take Your Majesty out through the back. We will not go far — the village of Badander, outside the city.' },
      { who: 'RANGGA WIRA', role: 'Bhayangkara', text: 'And the gates?' },
      { who: 'GAJAH MADA', role: 'Bhayangkara', text: 'We do not have enough men for all of them. Choose the ones you hold. The ones you leave, you will hear for yourself.' },
    ],
  },

  istanaWave2: {
    ID: [
      { who: 'DHARMAPUTRA', role: '', text: 'Kami menjaga raja ini empat belas tahun. Kau pikir kami berkhianat karena senang?' },
      { who: 'RANGGA WIRA', role: 'Bhayangkara', text: 'Lalu kenapa?' },
      { who: 'DHARMAPUTRA', role: '', text: 'Karena raja membayar kami dengan tanah, lalu mengambilnya kembali untuk membangun istana. Kami tidak punya apa pun selain obor ini.' },
      { who: 'RANGGA WIRA', role: 'Bhayangkara', text: 'Aku tahu rasanya. Aku tetap tidak boleh membiarkan kalian lewat.' },
    ],
    EN: [
      { who: 'DHARMAPUTRA', role: '', text: 'We have guarded this king for fourteen years. You think we betray him for pleasure?' },
      { who: 'RANGGA WIRA', role: 'Bhayangkara', text: 'Then why?' },
      { who: 'DHARMAPUTRA', role: '', text: 'Because the king paid us in land, then took it back to build his palace. All we have left is this torch.' },
      { who: 'RANGGA WIRA', role: 'Bhayangkara', text: 'I know the feeling. I still cannot let you through.' },
    ],
  },

  istanaBoss: {
    ID: [
      { who: 'RA KUTI', role: 'Pemimpin Dharmaputra', text: 'Kau bukan bhayangkara lagi, Wira. Kau sudah jadi penjaga bangunan.' },
      { who: 'RANGGA WIRA', role: 'Bhayangkara', text: 'Kau membakar pendopo tempat kau sendiri diberi makan.' },
      { who: 'RA KUTI', role: 'Pemimpin Dharmaputra', text: 'Aku membakar meja tempat aku tidak pernah diberi kursi. Kau lihat singgasana itu? Kosong. Raja sudah lari. Yang tersisa cuma bangunan — dan bangunan bisa dibangun ulang.' },
      { who: 'RANGGA WIRA', role: 'Bhayangkara', text: 'Kalau begitu kau tidak akan pernah duduk di sana.' },
      { who: 'RA KUTI', role: 'Pemimpin Dharmaputra', text: 'Aku tidak ingin duduk. Aku ingin kalian semua ingat malam ini.' },
    ],
    EN: [
      { who: 'RA KUTI', role: 'Leader of the Dharmaputra', text: 'You are no bhayangkara any more, Wira. You have become a guard for a building.' },
      { who: 'RANGGA WIRA', role: 'Bhayangkara', text: 'You are burning the pavilion where you were once fed.' },
      { who: 'RA KUTI', role: 'Leader of the Dharmaputra', text: 'I am burning the table where I was never given a chair. Look at that throne. Empty. The king ran. What is left is only buildings — and buildings can be rebuilt.' },
      { who: 'RANGGA WIRA', role: 'Bhayangkara', text: 'Then you will never sit there.' },
      { who: 'RA KUTI', role: 'Leader of the Dharmaputra', text: 'I do not want to sit. I want all of you to remember this night.' },
    ],
  },

  istanaVictory: {
    ID: [
      { who: 'GAJAH MADA', role: 'Bhayangkara', text: 'Paduka selamat. Desa Badander menyembunyikan kami tiga hari, dan tidak satu pun dari mereka membuka mulut.' },
      { who: 'RANGGA WIRA', role: 'Bhayangkara', text: 'Ra Kuti mati. Ra Semi lari lagi.' },
      { who: 'GAJAH MADA', role: 'Bhayangkara', text: 'Ia akan lari sampai suatu hari ia berhenti di depan pintu yang salah.' },
      { who: 'SRI JAYANAGARA', role: 'Raja Majapahit', text: 'Gajah Mada. Kau mempertaruhkan nyawamu untuk raja yang tidak bisa membayarmu.' },
      { who: 'GAJAH MADA', role: 'Bhayangkara', text: 'Aku tidak menjaga Paduka. Aku menjaga kota ini tetap punya arah. Mulai besok, aku minta lebih banyak daripada tanah.' },
    ],
    EN: [
      { who: 'GAJAH MADA', role: 'Bhayangkara', text: 'Your Majesty is safe. The village of Badander hid us three days, and not one of them opened their mouth.' },
      { who: 'RANGGA WIRA', role: 'Bhayangkara', text: 'Ra Kuti is dead. Ra Semi ran again.' },
      { who: 'GAJAH MADA', role: 'Bhayangkara', text: 'He will keep running until one day he stops at the wrong gate.' },
      { who: 'SRI JAYANAGARA', role: 'King of Majapahit', text: 'Gajah Mada. You risked your life for a king who cannot pay you.' },
      { who: 'GAJAH MADA', role: 'Bhayangkara', text: 'I do not guard Your Majesty. I guard the direction of this city. Starting tomorrow, I will ask for more than land.' },
    ],
  },

  lamajangIntro: {
    ID: [
      { who: 'MAHAPATI', role: 'Dyah Halayuda', text: 'Paduka. Laporan dari Lamajang: Patih Nambi tidak kembali. Ia memperbaiki benteng, mengumpulkan orang, dan menyebut namanya sendiri di depan pasukan.' },
      { who: 'SRI JAYANAGARA', role: 'Raja Majapahit', text: 'Ayahnya mati. Ia sedang berkabung.' },
      { who: 'MAHAPATI', role: 'Dyah Halayuda', text: 'Ayahnya mati sebulan lalu. Bentengnya dibangun sesudah itu. Aku hanya membacakan apa yang ditulis orang.' },
      { who: 'SRI JAYANAGARA', role: 'Raja Majapahit', text: 'Nambi mengangkat ayahku jadi raja. Ia membunuh Kebo Rubuh supaya kita bisa berdiri di tanah ini.' },
      { who: 'MAHAPATI', role: 'Dyah Halayuda', text: 'Dan sekarang ia duduk di timur dengan pasukannya sendiri. Paduka boleh menunggu sampai namanya lebih besar dari nama Paduka.' },
      { who: 'SRI JAYANAGARA', role: 'Raja Majapahit', text: '...Kirim pasukan. Bawa dia kembali. Hidup, kalau bisa.' },
      { who: 'MAHAPATI', role: 'Dyah Halayuda', text: 'Tentu, Paduka. Hidup, kalau bisa.' },
      { who: 'RANGGA WIRA', role: 'Bhayangkara', text: 'Aku tidak mendengar satu pun bukti dalam laporan itu.' },
      { who: 'MAHAPATI', role: 'Dyah Halayuda', text: 'Kau tidak perlu mendengar bukti, Wira. Kau hanya perlu mendengar perintah.' },
    ],
    EN: [
      { who: 'MAHAPATI', role: 'Dyah Halayuda', text: 'Majesty. Word from Lamajang: Patih Nambi has not returned. He is repairing a fort, gathering men, and speaking his own name to troops.' },
      { who: 'SRI JAYANAGARA', role: 'King of Majapahit', text: 'His father is dead. He is grieving.' },
      { who: 'MAHAPATI', role: 'Dyah Halayuda', text: 'His father died a month ago. The fort was built after that. I only read what men write.' },
      { who: 'SRI JAYANAGARA', role: 'King of Majapahit', text: 'Nambi made my father king. He killed Kebo Rubuh so we could stand on this ground.' },
      { who: 'MAHAPATI', role: 'Dyah Halayuda', text: 'And now he sits in the east with his own army. Your Majesty may wait until his name is louder than yours.' },
      { who: 'SRI JAYANAGARA', role: 'King of Majapahit', text: '...Send the army. Bring him back. Alive, if you can.' },
      { who: 'MAHAPATI', role: 'Dyah Halayuda', text: 'Of course, Majesty. Alive, if we can.' },
      { who: 'RANGGA WIRA', role: 'Bhayangkara', text: 'I heard no evidence in that report.' },
      { who: 'MAHAPATI', role: 'Dyah Halayuda', text: 'You do not need evidence, Wira. You need orders.' },
    ],
  },

  lamajangWave2: {
    ID: [
      { who: 'PERWIRA LAMAJANG', role: '', text: 'Patih Nambi tidak memberontak! Ia mengurus makam ayahnya — dan kalian datang membawa tombak ke depan pintu!' },
      { who: 'RANGGA WIRA', role: 'Bhayangkara', text: 'Aku percaya.' },
      { who: 'PERWIRA LAMAJANG', role: '', text: 'Lalu kenapa kau tetap menyerang?' },
      { who: 'RANGGA WIRA', role: 'Bhayangkara', text: 'Karena aku juga hanya mendengar perintah.' },
    ],
    EN: [
      { who: 'LAMAJANG OFFICER', role: '', text: "Patih Nambi is no rebel! He is tending his father's grave — and you come with spears to his gate!" },
      { who: 'RANGGA WIRA', role: 'Bhayangkara', text: 'I believe you.' },
      { who: 'LAMAJANG OFFICER', role: '', text: 'Then why do you still attack?' },
      { who: 'RANGGA WIRA', role: 'Bhayangkara', text: 'Because I only hear orders too.' },
    ],
  },

  lamajangBoss: {
    ID: [
      { who: 'NAMBI', role: 'Rakryan Patih · Penguasa Lamajang', text: 'Kau Wira. Kau yang membersihkan Hutan Tarik bersama Ranggalawe.' },
      { who: 'RANGGA WIRA', role: 'Bhayangkara', text: 'Aku diperintahkan membawamu kembali. Hidup, kalau bisa.' },
      { who: 'NAMBI', role: 'Rakryan Patih · Penguasa Lamajang', text: 'Tahun 1293 aku membunuh Kebo Rubuh supaya Wijaya bisa jadi raja. Aku yang menulis nama pejabat pertama di prasasti itu. Namaku.' },
      { who: 'NAMBI', role: 'Rakryan Patih · Penguasa Lamajang', text: 'Sekarang anaknya mengirimmu untuk mencabutnya. Siapa yang memberontak, Wira: yang membangun, atau yang takut pada yang membangun?' },
      { who: 'RANGGA WIRA', role: 'Bhayangkara', text: 'Aku tidak diberi hak menjawab itu.' },
      { who: 'NAMBI', role: 'Rakryan Patih · Penguasa Lamajang', text: 'Benar. Kau hanya diberi tombak.' },
    ],
    EN: [
      { who: 'NAMBI', role: 'Rakryan Patih · Lord of Lamajang', text: 'You are Wira. The one who cleared Tarik Forest beside Ranggalawe.' },
      { who: 'RANGGA WIRA', role: 'Bhayangkara', text: 'I am ordered to bring you back. Alive, if I can.' },
      { who: 'NAMBI', role: 'Rakryan Patih · Lord of Lamajang', text: "In 1293 I killed Kebo Rubuh so Wijaya could be king. I wrote the first officer's name on that stone. Mine." },
      { who: 'NAMBI', role: 'Rakryan Patih · Lord of Lamajang', text: 'Now his son sends you to scratch it out. Who rebels, Wira: the man who builds, or the man afraid of what he built?' },
      { who: 'RANGGA WIRA', role: 'Bhayangkara', text: 'I was not given the right to answer that.' },
      { who: 'NAMBI', role: 'Rakryan Patih · Lord of Lamajang', text: 'No. You were given a spear.' },
    ],
  },

  lamajangVictory: {
    ID: [
      { who: 'NAMBI', role: '', text: 'Jangan... jangan biarkan Halayuda menulis laporan ini. Ia akan menulis bahwa aku melawan sampai akhir.' },
      { who: 'RANGGA WIRA', role: 'Bhayangkara', text: 'Kau memang melawan sampai akhir.' },
      { who: 'NAMBI', role: '', text: 'Ya. Dan itulah yang ia inginkan. Bentengku harus runtuh supaya ceritanya masuk akal.' },
      { who: 'MAHAPATI', role: 'Dyah Halayuda', text: 'Utusan dari Madura, Wira. Arya Wiraraja wafat di Lamajang. Tahun yang sama. Kau tahu apa artinya?' },
      { who: 'RANGGA WIRA', role: 'Bhayangkara', text: 'Artinya orang yang membuka jalan bagi kerajaan ini sudah habis.' },
      { who: 'MAHAPATI', role: 'Dyah Halayuda', text: 'Artinya sekarang tinggal kita. Kau akan menyukai masa itu.' },
    ],
    EN: [
      { who: 'NAMBI', role: '', text: 'Do not... do not let Halayuda write this report. He will write that I fought to the end.' },
      { who: 'RANGGA WIRA', role: 'Bhayangkara', text: 'You did fight to the end.' },
      { who: 'NAMBI', role: '', text: 'Yes. That is what he needs. My fort had to fall for his story to make sense.' },
      { who: 'MAHAPATI', role: 'Dyah Halayuda', text: 'Word from Madura, Wira. Arya Wiraraja is dead in Lamajang. The same year. Do you know what that means?' },
      { who: 'RANGGA WIRA', role: 'Bhayangkara', text: 'It means the men who built the road to this kingdom are finished.' },
      { who: 'MAHAPATI', role: 'Dyah Halayuda', text: 'It means only we are left. You will enjoy that.' },
    ],
  },

  pantaiIntro: {
    ID: [
      { who: 'ARYA WIRARAJA', role: 'Bupati Madura', text: 'Kediri sudah jadi abu. Sekarang tamu kita menghitung barang rampasan — dan menagih upeti atas kota yang mereka ikut bakar.' },
      { who: 'RADEN WIJAYA', role: 'Menantu Kertanegara', text: 'Aku sudah berjanji kepada mereka. Kalau aku menyerang, seluruh dunia akan menyebutku pengkhianat.' },
      { who: 'ARYA WIRARAJA', role: 'Bupati Madura', text: 'Dunia menyebut orang yang menang dengan nama yang dia pilih sendiri.' },
      { who: 'RANGGA WIRA', role: 'Bhayangkara', text: 'Berapa banyak?' },
      { who: 'ARYA WIRARAJA', role: 'Bupati Madura', text: 'Tiga ratus di pantai. Sisanya di kapal. Kau hanya perlu membuat mereka percaya bahwa kapal lebih baik daripada tanah ini.' },
    ],
    EN: [
      { who: 'ARYA WIRARAJA', role: 'Regent of Madura', text: 'Kediri is ash. Now our guests are counting the loot — and demanding tribute for a city they helped burn.' },
      { who: 'RADEN WIJAYA', role: 'Son-in-law of Kertanegara', text: 'I gave them my word. If I strike now, the world will call me a traitor.' },
      { who: 'ARYA WIRARAJA', role: 'Regent of Madura', text: 'The world calls a winner by whatever name he chooses.' },
      { who: 'RANGGA WIRA', role: 'Bhayangkara', text: 'How many?' },
      { who: 'ARYA WIRARAJA', role: 'Regent of Madura', text: 'Three hundred on the beach. The rest on the ships. You only have to convince them that the ships are better than this land.' },
    ],
  },

  pantaiWave2: {
    ID: [
      { who: 'PRAJURIT YUAN', role: '', text: 'Kota ini kami menangkan! Kenapa kau masih memegang pedang?' },
      { who: 'RANGGA WIRA', role: 'Bhayangkara', text: 'Karena ini rumah kami.' },
      { who: 'PRAJURIT YUAN', role: '', text: 'Rumah? Kau bahkan tidak punya raja yang masih hidup.' },
      { who: 'RANGGA WIRA', role: 'Bhayangkara', text: 'Belum. Itu sebabnya aku masih di sini.' },
    ],
    EN: [
      { who: 'YUAN SOLDIER', role: '', text: 'We won this city! Why are you still holding a sword?' },
      { who: 'RANGGA WIRA', role: 'Bhayangkara', text: 'Because this is our home.' },
      { who: 'YUAN SOLDIER', role: '', text: 'Home? You do not even have a living king.' },
      { who: 'RANGGA WIRA', role: 'Bhayangkara', text: 'Not yet. That is why I am still here.' },
    ],
  },

  pantaiBoss: {
    ID: [
      { who: 'ZHANG BAIHU', role: 'Perwira Penjaga Kapal', text: 'Anak Jawa. Kau memakai kami untuk membakar kota itu, lalu berbalik. Kau tahu apa yang dilakukan orang seperti kami kepada orang sepertimu?' },
      { who: 'RANGGA WIRA', role: 'Bhayangkara', text: 'Tidak. Aku tidak berdagang.' },
      { who: 'ZHANG BAIHU', role: 'Perwira Penjaga Kapal', text: 'Aku akan menulis surat kepada kaisarku: tanah ini tidak layak ditaklukkan — hanya layak dibakar.' },
      { who: 'RANGGA WIRA', role: 'Bhayangkara', text: 'Tulis dengan tangan yang masih kau punya.' },
    ],
    EN: [
      { who: 'ZHANG BAIHU', role: 'Ship-guard officer', text: 'Javanese boy. You used us to burn that city, then turned. Do you know what men like us do to men like you?' },
      { who: 'RANGGA WIRA', role: 'Bhayangkara', text: 'No. I do not trade.' },
      { who: 'ZHANG BAIHU', role: 'Ship-guard officer', text: 'I will write to my emperor: this land is not worth conquering — only worth burning.' },
      { who: 'RANGGA WIRA', role: 'Bhayangkara', text: 'Write it with the hand you still have.' },
    ],
  },

  pantaiVictory: {
    ID: [
      { who: 'ZHANG BAIHU', role: '', text: 'Kau... akan mengingat kami... setiap kali kau menutup gerbang...' },
      { who: 'ARYA WIRARAJA', role: 'Bupati Madura', text: 'Kapal mereka pergi. Untuk sekarang.' },
      { who: 'RADEN WIJAYA', role: 'Menantu Kertanegara', text: 'Maka aku harus jadi raja sebelum mereka kembali.' },
      { who: 'ARYA WIRARAJA', role: 'Bupati Madura', text: 'Kemenangan selalu ditagih, anak muda. Ingat itu ketika kau sudah jadi orang tua.' },
    ],
    EN: [
      { who: 'ZHANG BAIHU', role: '', text: 'You... will remember us... every time you close your gates...' },
      { who: 'ARYA WIRARAJA', role: 'Regent of Madura', text: 'Their ships are leaving. For now.' },
      { who: 'RADEN WIJAYA', role: 'Son-in-law of Kertanegara', text: 'Then I must become king before they come back.' },
      { who: 'ARYA WIRARAJA', role: 'Regent of Madura', text: 'Victory always sends a bill, boy. Remember that when you are old.' },
    ],
  },

  kediriIntro: {
    ID: [
      { who: 'ARYA WIRARAJA', role: 'Bupati Madura', text: 'Gerbang Kediri. Bata setebal tiga hasta, dan di belakangnya seluruh kota yang membunuh raja kita.' },
      { who: 'JENDRAL SHI BI', role: 'Panglima Yuan', text: 'Raja kami menuntut takluk. Kami sudah di sini. Buka gerbang, atau kami buka sendiri.' },
      { who: 'RADEN WIJAYA', role: 'Menantu Kertanegara', text: 'Buka gerbangnya. Lalu biarkan prajuritku yang pertama masuk.' },
      { who: 'RANGGA WIRA', role: 'Bhayangkara', text: '(kepada dirinya) Kau memakai orang asing untuk merebut rumahmu. Ingat harga ini.' },
    ],
    EN: [
      { who: 'ARYA WIRARAJA', role: 'Regent of Madura', text: 'The Kediri gate. Bricks three cubits thick, and behind it the whole city that killed our king.' },
      { who: 'GENERAL SHI BI', role: 'Yuan commander', text: 'Our king demands submission. We are already here. Open the gate, or we open it ourselves.' },
      { who: 'RADEN WIJAYA', role: 'Son-in-law of Kertanegara', text: 'Open it. Then let my soldiers be the first through.' },
      { who: 'RANGGA WIRA', role: 'Bhayangkara', text: '(to himself) You borrow strangers to retake your house. Remember the price.' },
    ],
  },

  kediriWave2: {
    ID: [
      { who: 'TUMENGGUNG SURANTIKA', role: 'dari atas tembok', text: 'Anak-anak Singhasari! Aku menyimpan kepala raja kalian di lemari. Mau kulihat kepalamu juga?' },
      { who: 'RANGGA WIRA', role: 'Bhayangkara', text: 'Turun dan ambil sendiri.' },
      { who: 'TUMENGGUNG SURANTIKA', role: '', text: 'Panah! Bikin dia berhenti bicara!' },
    ],
    EN: [
      { who: 'TUMENGGUNG SURANTIKA', role: 'from the wall', text: "Singhasari boys! I keep your king's skull in a cabinet. Shall I take yours as well?" },
      { who: 'RANGGA WIRA', role: 'Bhayangkara', text: 'Come down and take it.' },
      { who: 'TUMENGGUNG SURANTIKA', role: '', text: 'Archers! Make him stop talking!' },
    ],
  },

  kediriBoss: {
    ID: [
      { who: 'TUMENGGUNG SURANTIKA', role: 'Kepala Gerbang Kediri', text: 'Kau yang membakar pondokku di Tarik. Kau bau rawa.' },
      { who: 'RANGGA WIRA', role: 'Bhayangkara', text: 'Dan kau bau minyak.' },
      { who: 'TUMENGGUNG SURANTIKA', role: 'Kepala Gerbang Kediri', text: 'Setelah kau mati, gerbang ini tetap berdiri. Kota ini tetap punya raja.' },
      { who: 'RANGGA WIRA', role: 'Bhayangkara', text: 'Raja kalian sudah mati sejak dia membunuh raja kami. Dia cuma belum tahu.' },
    ],
    EN: [
      { who: 'TUMENGGUNG SURANTIKA', role: 'Gate-lord of Kediri', text: 'You are the one who burned my post at Tarik. You smell of swamp.' },
      { who: 'RANGGA WIRA', role: 'Bhayangkara', text: 'And you smell of oil.' },
      { who: 'TUMENGGUNG SURANTIKA', role: 'Gate-lord of Kediri', text: 'After you die, this gate still stands. This city still has a king.' },
      { who: 'RANGGA WIRA', role: 'Bhayangkara', text: 'Your king died the day he killed ours. He just does not know it yet.' },
    ],
  },

  kediriVictory: {
    ID: [
      { who: 'TUMENGGUNG SURANTIKA', role: '', text: 'Gerbang... sudah dibuka...' },
      { who: 'RADEN WIJAYA', role: 'Menantu Kertanegara', text: 'Bawa dia ke belakang. Jangan bunuh. Aku butuh orang yang bisa menunjukkan jalan ke istana.' },
      { who: 'JENDRAL SHI BI', role: 'Panglima Yuan', text: 'Kota ini milik kami sekarang, Raden Wijaya. Kami yang membawa kuda.' },
      { who: 'ARYA WIRARAJA', role: 'Bupati Madura', text: '(berbisik) Dengar itu? Besok, tamu kita yang jadi gerbang berikutnya.' },
    ],
    EN: [
      { who: 'TUMENGGUNG SURANTIKA', role: '', text: 'The gate... is open...' },
      { who: 'RADEN WIJAYA', role: 'Son-in-law of Kertanegara', text: 'Take him to the rear. Do not kill him. I need a man who can point the way to the palace.' },
      { who: 'GENERAL SHI BI', role: 'Yuan commander', text: 'This city is ours now, Raden Wijaya. We brought the horses.' },
      { who: 'ARYA WIRARAJA', role: 'Regent of Madura', text: '(whispering) Hear that? Tomorrow, our guests become the next gate.' },
    ],
  },

  // ================= BABAK III - SAWAH JOMBANG (1295) =================
  sawahIntro: {
    ID: [
      { who: 'ARYA WIRARAJA', role: 'Bupati Madura', text: 'Tiga bulan sejak penabonannya. Trowulan belum juga berdiri utuh. Sekarang Ranggalawe memberontak di Tuban.' },
      { who: 'RADEN WIJAYA', role: 'Raja Majapahit', text: 'Ranggalawe? Yang membunuh Sagara Winotan di benteng timur Kediri? Yang kugelar bupati Tuban?' },
      { who: 'ARYA WIRARAJA', role: 'Bupati Madura', text: 'Ya. Dan ia tidak lagi sendirian.' },
      { who: 'RADEN WIJAYA', role: 'Raja Majapahit', text: '...Ranggalawe adalah anakmu, Wiraraja.' },
      { who: 'RANGGA WIRA', role: 'Bhayangkara', text: 'Tuanku?' },
      { who: 'ARYA WIRARAJA', role: 'Bupati Madura', text: 'Dengarkan. Ia menuntut kursi rakryan patih untuk Lembu Sora. Aku menyuruhnya menghadap raja dengan hormat. Yang kudengar, ia kembali ke Tuban dengan dua puluh tujuh kuda.' },
      { who: 'RADEN WIJAYA', role: 'Raja Majapahit', text: 'Majapahit baru berdiri tiga bulan dan sudah berdarah. Namamu, Wiraraja... namamu sendiri yang akan dipertanyakan.' },
      { who: 'ARYA WIRARAJA', role: 'Bupati Madura', text: 'Maka aku yang ikut. Biarkan mereka bertanya pada anakku kenapa ia membakar kerajaannya sendiri.' },
      { who: 'RANGGA WIRA', role: 'Bhayangkara', text: 'Kuda mereka. Di sawah, kuda tidak bisa berputar cepat. Kita menunggu mereka di sisi yang licin.' },
    ],
    EN: [
      { who: 'ARYA WIRARAJA', role: 'Regent of Madura', text: 'Three months since the crowning. Trowulan is not yet finished. Now Ranggalawe has risen in Tuban.' },
      { who: 'RADEN WIJAYA', role: 'King of Majapahit', text: 'Ranggalawe? The man who killed Sagara Winotan at the eastern gate of Kediri? The one I appointed lord of Tuban?' },
      { who: 'ARYA WIRARAJA', role: 'Regent of Madura', text: 'Yes. And he is no longer alone.' },
      { who: 'RADEN WIJAYA', role: 'King of Majapahit', text: '...Ranggalawe is my son, Wiraraja.' },
      { who: 'RANGGA WIRA', role: 'Bhayangkara', text: 'My lord?' },
      { who: 'ARYA WIRARAJA', role: 'Regent of Madura', text: 'Listen. He demanded the office of rakryan patih for Lembu Sora. I told him to come and ask the king face to face. Instead he made trouble in the court and rode home to Tuban with twenty-seven horses and every man loyal to him.' },
      { who: 'RADEN WIJAYA', role: 'King of Majapahit', text: 'Majapahit has stood three months and it is already bleeding. Your name, Wiraraja... your own name will be questioned.' },
      { who: 'ARYA WIRARAJA', role: 'Regent of Madura', text: 'Then I will ride with you. Let them ask my son why he burned his own kingdom.' },
      { who: 'RANGGA WIRA', role: 'Bhayangkara', text: 'Their horses. In the paddies, a horse cannot turn quickly. We wait for them where the ground is slick.' },
    ],
  },

  sawahWave2: {
    ID: [
      { who: 'PEMIMPIN SAWAH', role: 'pemberontak Tuban', text: 'Bumi ini bukan milikmu! Ini sawah orang Tuban!' },
      { who: 'RANGGA WIRA', role: 'Bhayangkara', text: 'Ini tanah nenek moyangku.' },
      { who: 'PEMIMPIN SAWAH', role: 'pemberontak Tuban', text: 'Maka makin cepat petakmu jadi kubur!' },
      { who: 'RANGGA WIRA', role: 'Bhayangkara', text: 'Tapi kuburanmu tidak akan terlalu dalam.' },
    ],
    EN: [
      { who: 'PADDY OVERSEER', role: 'Tuban rebel', text: 'This ground is not yours! These are the fields of Tuban!' },
      { who: 'RANGGA WIRA', role: 'Bhayangkara', text: 'This is the ground of my ancestors.' },
      { who: 'PADDY OVERSEER', role: 'Tuban rebel', text: 'Then your field will be your grave soon enough!' },
      { who: 'RANGGA WIRA', role: 'Bhayangkara', text: 'But your grave will not be deep.' },
    ],
  },

  sawahBoss: {
    ID: [
      { who: 'RANGGALAWE', role: 'Bupati Tuban', text: 'Rangga Wira. Dulu di Tarik, kau masih berjalan di belakangku.' },
      { who: 'RANGGA WIRA', role: 'Bhayangkara', text: 'Kau yang memberiku jalan ke Kediri. Aku tidak lupa.' },
      { who: 'RANGGALAWE', role: 'Bupati Tuban', text: 'Aku memberimu jalan supaya Majapahit berdiri. Sekarang aku meminta satu kursi: rakryan patih untuk orang yang benar-benar berkorban. Ditolak. Aku pulang ke rumahku. Lalu rumahku kubakar sendiri.' },
      { who: 'RANGGALAWE', role: 'Bupati Tuban', text: 'Kudengar ayahku akan membawa pasukan ke sini. Sialan, anak. Orang yang mengajari kau berayau di lumpur sekarang akan menggigit lehermu.' },
      { who: 'RANGGA WIRA', role: 'Bhayangkara', text: 'Dia mengajari aku bahwa seorang raja tidak pernah salah.' },
      { who: 'RANGGALAWE', role: 'Bupati Tuban', text: 'Kalau begitu menungguku. Aku sudah tidak menunggu lagi.' },
    ],
    EN: [
      { who: 'RANGGALAWE', role: 'Lord of Tuban', text: 'Rangga Wira. In Tarik you still walked behind me.' },
      { who: 'RANGGA WIRA', role: 'Bhayangkara', text: 'You are the one who gave me the road to Kediri. I have not forgotten it.' },
      { who: 'RANGGALAWE', role: 'Lord of Tuban', text: 'I gave you that road so Majapahit could stand. Now I ask for one seat: rakryan patih, for the man who truly sacrificed. It was refused. So I went home. And then I burned my own home.' },
      { who: 'RANGGALAWE', role: 'Lord of Tuban', text: 'I hear my father is bringing soldiers here. Poor boy. The man who taught you to walk through mud will now bite your throat.' },
      { who: 'RANGGA WIRA', role: 'Bhayangkara', text: 'He taught me that a king is never wrong.' },
      { who: 'RANGGALAWE', role: 'Lord of Tuban', text: 'Then wait for me. I am done waiting.' },
    ],
  },

  sawahVictory: {
    ID: [
      { who: 'RANGGALAWE', role: '', text: 'Bok... akhirnya kau yang mengalah.' },
      { who: 'ARYA WIRARAJA', role: 'Bupati Madura', text: 'Ranggalawe. ...' },
      { who: 'ARYA WIRARAJA', role: 'Bupati Madura', text: 'Kembalilah, anak. Tak seorang pun dari keluargaku yang masih berdiri hari ini.' },
      { who: 'RADEN WIJAYA', role: 'Raja Majapahit', text: 'Wiraraja. Aku tak tahu kata yang tepat untuk ini.' },
      { who: 'ARYA WIRARAJA', role: 'Bupati Madura', text: 'Tidak ada kata yang tepat, Tuanku. Karena tidak ada kemenangan di sini.' },
      { who: 'ARYA WIRARAJA', role: 'Bupati Madura', text: 'Ambil kerisnya, Rangga Wira. Suatu hari kau akan butuh nama orang yang kau bunuh hari ini. Aku sudah punya cukup nama seperti itu.' },
      { who: 'RANGGA WIRA', role: 'Bhayangkara', text: 'Selamat jalan, Ranggalawe.' },
    ],
    EN: [
      { who: 'RANGGALAWE', role: '', text: 'I killed... you are the one who...' },
      { who: 'ARYA WIRARAJA', role: 'Regent of Madura', text: 'Ranggalawe. ...' },
      { who: 'ARYA WIRARAJA', role: 'Regent of Madura', text: 'Come home, my son. Not one of my family is still standing today.' },
      { who: 'RADEN WIJAYA', role: 'King of Majapahit', text: 'Wiraraja. I do not know what words are proper for this.' },
      { who: 'ARYA WIRARAJA', role: 'Regent of Madura', text: 'There are no proper words, my lord. Because there is no victory here.' },
      { who: 'ARYA WIRARAJA', role: 'Regent of Madura', text: 'Take his keris, Rangga Wira. One day you will need the name of the man you killed today. I have enough names like that already.' },
      { who: 'RANGGA WIRA', role: 'Bhayangkara', text: 'Farewell, Ranggalawe.' },
    ],
  },
  victory: {
    ID: [
      { who: 'RADEN ARDHARAJA', role: '', text: 'Jayakatwang... sudah membunuh raja kalian. Kenapa kau masih berkelahi?' },
      { who: 'RANGGA WIRA', role: 'Bhayangkara', text: 'Karena masih ada yang hidup.' },
      { who: 'ARYA WIRARAJA', role: 'Bupati Madura', text: 'Ambil kerisnya. Suatu hari kau akan butuh nama orang yang kau bunuh hari ini.' },
    ],
    EN: [
      { who: 'RADEN ARDHARAJA', role: '', text: 'Jayakatwang... has already killed your king. Why do you still fight?' },
      { who: 'RANGGA WIRA', role: 'Bhayangkara', text: 'Because some of us are still alive.' },
      { who: 'ARYA WIRARAJA', role: 'Regent of Madura', text: 'Take his keris. One day you will need the name of the man you killed today.' },
    ],
  },
  bubatVictory: {
    ID: [
      { who: 'JURU TANDANG', role: 'Panglima rombongan Sunda', text: 'Jangan... hitung mayat kami... kau akan... salah hitung...' },
      { who: 'BAGUS WIRA', role: 'Bhayangkara · veteran', text: 'Lapangan sudah tenang. Kain putih di tanah, panji merah terinjak, dan seorang perempuan yang tidak mau menjadi bagian dari perjanjian apa pun.' },
      { who: 'GAJAH MADA', role: 'Patih Amangkubhumi', text: 'Ini bukan yang aku perintahkan.' },
      { who: 'BAGUS WIRA', role: 'Bhayangkara · veteran', text: 'Aku tahu, Patih. Ini yang terjadi setelah perintahmu.' },
      { who: 'BAGUS WIRA', role: 'Bhayangkara · veteran', text: 'Ayahku bertanya, di akhir hidupnya, apakah ada perang yang tidak perlu. Aku baru bisa menjawabnya sekarang.' },
    ],
    EN: [
      { who: 'FIELD CHAMPION', role: 'War-leader of the Sunda party', text: 'Do not... count our dead... you will... miscount...' },
      { who: 'BAGUS WIRA', role: 'Bhayangkara · veteran', text: 'The field is quiet now. White cloth on the ground, red banners trampled, and a woman who would not be made part of any agreement at all.' },
      { who: 'GAJAH MADA', role: 'Patih Amangkubhumi', text: 'This is not what I ordered.' },
      { who: 'BAGUS WIRA', role: 'Bhayangkara · veteran', text: 'I know, Patih. This is what happened after your order.' },
      { who: 'BAGUS WIRA', role: 'Bhayangkara · veteran', text: 'My father asked, at the end of his life, whether there is such a thing as a war that need not happen. I can answer him now.' },
    ],
  },
  paregregIntro: {
    ID: [
      { who: 'WIRA DANTA', role: 'Prajurit · generasi keempat', text: 'Ayahku bilang kakek buyutnya pernah membawa keris Ranggalawe. Keris itu sekarang ada di dinding rumah, dan tidak ada yang berani memakainya lagi.' },
      { who: 'PERWIRA POS', role: 'Pos perbatasan Sungai Paregreg', text: 'Dua surat datang malam ini. Satu bercap Trowulan, satu bercap Blambangan. Keduanya mengatakan perang sudah dimulai, dan keduanya memerintahkan kita melawan yang lain.' },
      { who: 'WIRA DANTA', role: 'Prajurit · generasi keempat', text: 'Dan raja?' },
      { who: 'PERWIRA POS', role: 'Pos perbatasan Sungai Paregreg', text: 'Raja sudah wafat empat belas tahun lalu. Yang tersisa dua orang yang sama-sama merasa berhak: menantu dan putra. Kerajaan ini sekarang punya dua istana dan satu sawah di antaranya.' },
      { who: 'WIRA DANTA', role: 'Prajurit · generasi keempat', text: 'Jadi siapa yang kita lawan di seberang jembatan itu?' },
      { who: 'PERWIRA POS', role: 'Pos perbatasan Sungai Paregreg', text: 'Orang-orang yang tahun lalu masih berbagi air irigasi dengan kita. Itulah perang saudara: kau mengenal wajah semua orang yang kau bunuh.' },
      { who: 'WIRA DANTA', role: 'Prajurit · generasi keempat', text: 'Kakek buyutku bertanya di akhir hidupnya apakah ada perang yang tidak perlu. Ayahku bilang itu pertanyaan orang tua. Sekarang aku mengerti kenapa ia bertanya.' },
    ],
    EN: [
      { who: 'WIRA DANTA', role: 'Soldier · fourth generation', text: 'My father said his great-grandfather once carried Ranggalawe\u2019s keris. That keris is on a wall at home now, and nobody dares use it again.' },
      { who: 'POST OFFICER', role: 'Paregreg river border post', text: 'Two letters arrived tonight. One sealed at Trowulan, one at Blambangan. Both say the war has begun, and both order us to fight the other.' },
      { who: 'WIRA DANTA', role: 'Soldier · fourth generation', text: 'And the king?' },
      { who: 'POST OFFICER', role: 'Paregreg river border post', text: 'The king died fourteen years ago. What is left is two men who both believe they are owed the throne: a son-in-law and a son. This kingdom now has two palaces and one rice field between them.' },
      { who: 'WIRA DANTA', role: 'Soldier · fourth generation', text: 'So who do we fight across that bridge?' },
      { who: 'POST OFFICER', role: 'Paregreg river border post', text: 'The people who shared the irrigation channel with us last year. That is what a family war is: you know the face of every man you kill.' },
      { who: 'WIRA DANTA', role: 'Soldier · fourth generation', text: 'My great-grandfather asked, at the end of his life, whether there is such a thing as a war that need not happen. My father called it an old man\u2019s question. I understand now why he asked it.' },
    ],
  },

  paregregWave2: {
    ID: [
      { who: 'PRAJURIT SEBERANG', role: 'Laskar istana timur', text: 'Kalian memakai panji yang sama seperti kami. Hanya warnanya dibalik.' },
      { who: 'WIRA DANTA', role: 'Prajurit · generasi keempat', text: 'Aku tahu. Itu sebabnya aku tidak bisa mengingat wajahmu sebagai musuh.' },
      { who: 'PRAJURIT SEBERANG', role: 'Laskar istana timur', text: 'Jangan ingat. Kalau kau ingat, kau akan ragu — dan yang ragu di jembatan ini selalu jatuh lebih dulu.' },
    ],
    EN: [
      { who: 'SOLDIER ACROSS', role: 'Eastern palace levy', text: 'You carry the same banner we do. Only the colours are reversed.' },
      { who: 'WIRA DANTA', role: 'Soldier · fourth generation', text: 'I know. That is why I cannot remember your face as an enemy.' },
      { who: 'SOLDIER ACROSS', role: 'Eastern palace levy', text: 'Then do not remember it. If you remember, you hesitate — and the one who hesitates on this bridge always falls first.' },
    ],
  },

  paregregBoss: {
    ID: [
      { who: 'KI JURU', role: 'Panglima lapangan', text: 'Kau dulu muridku. Aku yang mengajarimu berdiri, memegang pedang, dan tidak menutup mata saat memukul.' },
      { who: 'WIRA DANTA', role: 'Prajurit · generasi keempat', text: 'Dan sekarang kau berdiri di seberang jembatan dengan panji yang berbeda.' },
      { who: 'KI JURU', role: 'Panglima lapangan', text: 'Aku tidak berdiri di seberang apa pun. Jembatan ini hanya punya dua ujung, dan keduanya milik kerajaan yang sama.' },
      { who: 'KI JURU', role: 'Panglima lapangan', text: 'Kalau kau menang hari ini, jangan pernah menyebutnya kemenangan. Sebut saja: yang tersisa.' },
    ],
    EN: [
      { who: 'KI JURU', role: 'Field commander', text: 'You were my student. I taught you how to stand, how to hold a sword, and how not to close your eyes when you strike.' },
      { who: 'WIRA DANTA', role: 'Soldier · fourth generation', text: 'And now you stand across the bridge under a different banner.' },
      { who: 'KI JURU', role: 'Field commander', text: 'I stand across nothing. This bridge has only two ends, and both of them belong to the same kingdom.' },
      { who: 'KI JURU', role: 'Field commander', text: 'If you win today, never call it a victory. Call it: what is left.' },
    ],
  },

  paregregVictory: {
    ID: [
      { who: 'KI JURU', role: 'Panglima lapangan', text: 'Jangan... bangun tugu... di sini. Tidak ada yang bisa... ditulis dengan jujur...' },
      { who: 'WIRA DANTA', role: 'Prajurit · generasi keempat', text: 'Jembatan itu masih berdiri. Air di bawahnya masih mengalir ke sawah yang sama. Tidak ada yang berubah, kecuali jumlah orang yang menyeberangnya.' },
      { who: 'PERWIRA POS', role: 'Pos perbatasan Sungai Paregreg', text: 'Kabar dari timur: Bhre Wirabhumi lari dari istananya dan terbunuh di jalan. Perangnya selesai.' },
      { who: 'WIRA DANTA', role: 'Prajurit · generasi keempat', text: 'Berapa lama?' },
      { who: 'PERWIRA POS', role: 'Pos perbatasan Sungai Paregreg', text: 'Empat tahun untuk memutuskan siapa yang menang. Kerajaan ini butuh tujuh puluh tahun untuk memutuskan apakah masih ada.' },
    ],
    EN: [
      { who: 'KI JURU', role: 'Field commander', text: 'Do not... raise a monument... here. Nothing here can be... written honestly...' },
      { who: 'WIRA DANTA', role: 'Soldier · fourth generation', text: 'The bridge is still standing. The water under it still runs to the same fields. Nothing has changed, except the number of people who cross it.' },
      { who: 'POST OFFICER', role: 'Paregreg river border post', text: 'Word from the east: Bhre Wirabhumi fled his palace and was killed on the road. The war is over.' },
      { who: 'WIRA DANTA', role: 'Soldier · fourth generation', text: 'How long did it take?' },
      { who: 'POST OFFICER', role: 'Paregreg river border post', text: 'Four years to decide who won. This kingdom will need seventy more to decide whether it still exists.' },
    ],
  },
  sirnaIntro: {
    ID: [
      { who: 'SUTA WIRA', role: 'Juru tulis kanselir · generasi kelima', text: 'Aku tidak pernah memegang pedang. Pekerjaanku menyalin angka: berapa karung beras, berapa kepala keluarga, berapa upeti yang datang dari desa mana.' },
      { who: 'PENJAGA ARSIP', role: 'Kanselir Trowulan', text: 'Suta, dengar. Pasukan dari Kediri sudah di jembatan utara. Mereka tidak datang untuk mengganti raja. Mereka datang untuk mengambil sisa-sisa.' },
      { who: 'SUTA WIRA', role: 'Juru tulis kanselir · generasi kelima', text: 'Dan kita?' },
      { who: 'PENJAGA ARSIP', role: 'Kanselir Trowulan', text: 'Kita sudah tidak punya apa-apa untuk dipertahankan. Pasar kosong sejak tahun lalu. Kanal kering. Prajurit yang tersisa dibayar dengan beras yang tidak ada.' },
      { who: 'SUTA WIRA', role: 'Juru tulis kanselir · generasi kelima', text: 'Kakekku pernah bilang keluarganya selalu pulang dari perang dengan membawa sesuatu: tombak, keris, cerita. Aku cuma bisa membawa kertas.' },
      { who: 'PENJAGA ARSIP', role: 'Kanselir Trowulan', text: 'Kertas itu yang membuat kerajaan ini diingat. Batu dan candi bisa dirobohkan. Angka yang tersalin bisa bertahan seratus tahun lebih lama dari temboknya.' },
      { who: 'SUTA WIRA', role: 'Juru tulis kanselir · generasi kelima', text: 'Kalau begitu aku akan membawa satu peti, dan berjalan secepat orang yang membawa seluruh masa lalu.' },
    ],
    EN: [
      { who: 'SUTA WIRA', role: 'Chancery scribe · fifth generation', text: 'I have never held a sword. My work is copying numbers: how many sacks of rice, how many households, how much tribute came from which village.' },
      { who: 'ARCHIVE KEEPER', role: 'Chancery of Trowulan', text: 'Suta, listen. Kediri\u2019s troops are already at the north bridge. They did not come to replace a king. They came to take what is left.' },
      { who: 'SUTA WIRA', role: 'Chancery scribe · fifth generation', text: 'And us?' },
      { who: 'ARCHIVE KEEPER', role: 'Chancery of Trowulan', text: 'We have nothing left worth defending. The market has been empty since last year. The canal is dry. The soldiers who remain are paid with rice that does not exist.' },
      { who: 'SUTA WIRA', role: 'Chancery scribe · fifth generation', text: 'My grandfather used to say his family always came home from a war carrying something: a spear, a keris, a story. All I can carry is paper.' },
      { who: 'ARCHIVE KEEPER', role: 'Chancery of Trowulan', text: 'That paper is what makes this kingdom remembered. Stone and temples can be torn down. Numbers that were copied survive a hundred years longer than the walls around them.' },
      { who: 'SUTA WIRA', role: 'Chancery scribe · fifth generation', text: 'Then I will carry one chest, and walk as slowly as a man carrying an entire past.' },
    ],
  },

  sirnaWave2: {
    ID: [
      { who: 'BAYARAN', role: 'Pasukan sewaan', text: 'Kosong. Semua kosong. Bahkan kanselirnya sudah dibakar orang lain.' },
      { who: 'SUTA WIRA', role: 'Juru tulis kanselir · generasi kelima', text: 'Kalian tidak datang untuk sebuah kerajaan. Kalian datang untuk barang.' },
      { who: 'BAYARAN', role: 'Pasukan sewaan', text: 'Kerajaan sudah tidak membayar siapa pun. Barang masih bisa dijual. Kau mau bertahan untuk apa?' },
    ],
    EN: [
      { who: 'MERCENARY', role: 'Hired levy', text: 'Empty. All of it empty. Someone else already burned the chancery.' },
      { who: 'SUTA WIRA', role: 'Chancery scribe · fifth generation', text: 'You did not come for a kingdom. You came for goods.' },
      { who: 'MERCENARY', role: 'Hired levy', text: 'A kingdom stopped paying anyone long ago. Goods can still be sold. What exactly are you holding that line for?' },
    ],
  },

  hujanBoss: {
    ID: [
      { who: 'PENJAGA JALAN', role: 'Tidak tercatat di naskah mana pun', text: 'Jalan ini ditutup sejak hujan pertama. Kalian boleh lewat besok.' },
      { who: 'JURU TULIS', role: 'Membawa peti', text: 'Besok kota itu sudah tidak ada yang menjaga.' },
      { who: 'PENJAGA JALAN', role: 'Tidak tercatat di naskah mana pun', text: 'Kalau begitu aku menjaga jalan yang tidak menuju ke mana-mana. Tetap aku jaga.' },
      { who: 'PENJAGA JALAN', role: 'Tidak tercatat di naskah mana pun', text: 'Kau akan menulis malam ini? Tulis bahwa aku tidak mundur karena hujan.' },
    ],
    EN: [
      { who: 'THE ROAD WARDEN', role: 'Recorded in no chronicle', text: 'This road has been closed since the first rain. You may pass tomorrow.' },
      { who: 'THE SCRIBE', role: 'Carrying a chest', text: 'By tomorrow there will be no one left guarding that city.' },
      { who: 'THE ROAD WARDEN', role: 'Recorded in no chronicle', text: 'Then I am guarding a road that leads nowhere. I guard it anyway.' },
      { who: 'THE ROAD WARDEN', role: 'Recorded in no chronicle', text: 'You will write tonight? Write that I did not step back because of the rain.' },
    ],
  },

  sirnaBoss: {
    ID: [
      { who: 'KOMANDAN TERAKHIR', role: 'Panglima Trowulan', text: 'Kau juru tulis. Aku masih mengenal seragammu.' },
      { who: 'SUTA WIRA', role: 'Juru tulis kanselir · generasi kelima', text: 'Aku tidak datang untuk bertempur. Aku datang untuk membawa satu peti keluar dari kota ini.' },
      { who: 'KOMANDAN TERAKHIR', role: 'Panglima Trowulan', text: 'Kalau kau lewat, mereka akan masuk. Kalau mereka masuk, tidak ada yang tersisa untuk ditulis.' },
      { who: 'KOMANDAN TERAKHIR', role: 'Panglima Trowulan', text: 'Aku sudah empat puluh tahun menyebut diriku Majapahit. Malam ini aku ingin tahu apakah kata itu masih berarti sesuatu.' },
      { who: 'SUTA WIRA', role: 'Juru tulis kanselir · generasi kelima', text: 'Aku juga ingin tahu. Tapi salah satu dari kita harus tetap berdiri sampai peti ini keluar.' },
    ],
    EN: [
      { who: 'THE LAST COMMANDER', role: 'Commander of Trowulan', text: 'You are a scribe. I still recognise the uniform.' },
      { who: 'SUTA WIRA', role: 'Chancery scribe · fifth generation', text: 'I did not come to fight. I came to carry one chest out of this city.' },
      { who: 'THE LAST COMMANDER', role: 'Commander of Trowulan', text: 'If you pass, they come in. If they come in, there will be nothing left to write down.' },
      { who: 'THE LAST COMMANDER', role: 'Commander of Trowulan', text: 'For forty years I have called myself Majapahit. Tonight I want to know whether the word still means anything.' },
      { who: 'SUTA WIRA', role: 'Chancery scribe · fifth generation', text: 'So do I. But one of us has to stay standing until this chest is out.' },
    ],
  },

  sirnaVictory: {
    ID: [
      { who: 'KOMANDAN TERAKHIR', role: 'Panglima Trowulan', text: 'Jangan... tulis... bahwa kami kalah... Tulis bahwa kami... tinggal...' },
      { who: 'SUTA WIRA', role: 'Juru tulis kanselir · generasi kelima', text: 'Aku menulisnya di halaman terakhir, dengan tinta yang tinggal sedikit: gerbang jatuh, pasar kosong, dan tidak ada raja yang menyerah karena tidak ada raja yang tersisa.' },
      { who: 'PENJAGA ARSIP', role: 'Kanselir Trowulan', text: 'Kau membawa petinya keluar?' },
      { who: 'SUTA WIRA', role: 'Juru tulis kanselir · generasi kelima', text: 'Aku membawanya sampai ke selatan. Di jalan, aku bertemu orang-orang yang tidak tahu nama rajanya sendiri — tapi mereka masih menyebut nama kota ini.' },
      { who: 'PENJAGA ARSIP', role: 'Kanselir Trowulan', text: 'Itu sudah cukup, Suta. Kerajaan bisa hilang. Namanya tidak.' },
    ],
    EN: [
      { who: 'THE LAST COMMANDER', role: 'Commander of Trowulan', text: 'Do not... write that we lost... Write that we... stayed...' },
      { who: 'SUTA WIRA', role: 'Chancery scribe · fifth generation', text: 'I write it on the last page, with what ink is left: the gate fell, the market was empty, and no king surrendered because no king was left.' },
      { who: 'ARCHIVE KEEPER', role: 'Chancery of Trowulan', text: 'Did you get the chest out?' },
      { who: 'SUTA WIRA', role: 'Chancery scribe · fifth generation', text: 'I carried it south. On the road I met people who did not know the name of their own king — but they still said the name of this city.' },
      { who: 'ARCHIVE KEEPER', role: 'Chancery of Trowulan', text: 'That is enough, Suta. A kingdom can be lost. Its name cannot.' },
    ],
  },
  // ---- BABAK VI · BAGIAN 2: MEMBANGUN TROWULAN (1334–1350) ----
  buildIntro: {
    ID: [
      { who: 'GAJAH MADA', role: 'Mahapatih Amangkubhumi', text: 'Selama seratus tahun keluargamu menghitung musuh. Sekarang hitungkan aku sesuatu yang lain: berapa orang yang bisa tinggal di kota ini.' },
      { who: 'BAGUS WIRA', role: 'Kepala Balai Pekerjaan', text: 'Dan kalau aku salah menghitung?' },
      { who: 'GAJAH MADA', role: 'Mahapatih Amangkubhumi', text: 'Maka yang mati bukan prajurit. Warga. Mulai dari air; sisanya bisa menunggu.' },
      { who: 'BAGUS WIRA', role: 'Kepala Balai Pekerjaan', text: 'Lima tahun.' },
      { who: 'GAJAH MADA', role: 'Mahapatih Amangkubhumi', text: 'Lima tahun. Setelah itu aku punya perang lain untukmu.' },
    ],
    EN: [
      { who: 'GAJAH MADA', role: 'Mahapatih Amangkubhumi', text: 'For a hundred years your family counted enemies. Now count something else for me: how many people can live in this city.' },
      { who: 'BAGUS WIRA', role: 'Keeper of the Works', text: 'And if I count wrong?' },
      { who: 'GAJAH MADA', role: 'Mahapatih Amangkubhumi', text: 'Then it is not soldiers who die. It is citizens. Start with the water; the rest can wait.' },
      { who: 'BAGUS WIRA', role: 'Keeper of the Works', text: 'Five years.' },
      { who: 'GAJAH MADA', role: 'Mahapatih Amangkubhumi', text: 'Five years. After that I have another war for you.' },
    ],
  },

  // ---- BABAK IX: PERANG BESAR (1478) ----
  siegeStart: {
    ID: [
      { who: 'PRAJURIT TUA', role: 'Bhayangkara', text: 'Kami masih di sini. Tidak banyak — tapi cukup untuk satu malam.' },
      { who: 'SUTA WIRA', role: 'Bhayangkara', text: 'Warga dulu. Keluarkan mereka lewat gerbang selatan; aku pegang jalan ini.' },
      { who: 'PRAJURIT TUA', role: 'Bhayangkara', text: 'Dan kalau mereka datang serentak?' },
      { who: 'SUTA WIRA', role: 'Bhayangkara', text: 'Maka kita mati serentak. Gerak.' },
    ],
    EN: [
      { who: 'OLD SOLDIER', role: 'Bhayangkara', text: 'We are still here. Not many — but enough for one night.' },
      { who: 'SUTA WIRA', role: 'Bhayangkara', text: 'The civilians first. Get them out through the south gate; I hold this road.' },
      { who: 'OLD SOLDIER', role: 'Bhayangkara', text: 'And if they all come at once?' },
      { who: 'SUTA WIRA', role: 'Bhayangkara', text: 'Then we die at once. Move.' },
    ],
  },

};

// ---------- pengendali UI dialog ----------
export class Dialogue {
  constructor(el) {
    this.screen = el.screen;
    this.nameEl = el.name;
    this.textEl = el.text;
    this.lines = [];
    this.idx = 0;
    this.typed = 0;
    this.full = '';
    this.typing = false;
    this.onDone = null;
    this.lang = 'ID';
    // Satu listener di layar penuh: klik di mana pun (bukan hanya kotak) melanjutkan.
    // Hanya satu — listener ganda membuat satu klik melompati dua baris.
    this.screen.addEventListener('click', () => this.advance());
  }

  /** tutup paksa tanpa memanggil onDone (dipakai saat alur dibatalkan) */
  cancel() {
    clearInterval(this._iv);
    this.typing = false;
    this.screen.classList.remove('on');
    this.onDone = null;
  }

  play(sceneKey, lang, onDone) {
    this.lang = lang;
    this.lines = SCENES[sceneKey][lang];
    this.idx = 0;
    this.onDone = onDone;
    this.screen.classList.add('on');
    this._render();
  }

  _render() {
    const line = this.lines[this.idx];
    this.nameEl.innerHTML = line.who + (line.role ? `<span>${line.role}</span>` : '');
    this.full = line.text;
    this.typed = 0;
    this.textEl.textContent = '';
    this.typing = true;
    clearInterval(this._iv);
    this._iv = setInterval(() => {
      this.typed += 2;
      this.textEl.textContent = this.full.slice(0, this.typed);
      if (this.typed >= this.full.length) {
        this.typing = false;
        clearInterval(this._iv);
      }
    }, 16);
  }

  advance() {
    if (!this.screen.classList.contains('on')) return;
    if (this.typing) {
      clearInterval(this._iv);
      this.textEl.textContent = this.full;
      this.typing = false;
      return;
    }
    this.idx++;
    if (this.idx >= this.lines.length) {
      this.screen.classList.remove('on');
      const cb = this.onDone;
      this.onDone = null;
      if (cb) cb();
    } else {
      this._render();
    }
  }

  get active() {
    return this.screen.classList.contains('on');
  }
}
