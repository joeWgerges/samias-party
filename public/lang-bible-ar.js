// Easy, warm Egyptian Arabic (العامية المصرية السهلة) translations for Bible Trivia & Bible Clue Race.

export const BIBLE_CONTENT = {
  books: {
    'Genesis': 'تكوين',
    'Exodus': 'خروج',
    'Numbers': 'عدد',
    'Joshua': 'يشوع',
    'Judges': 'قضاة',
    'Ruth': 'راعوث',
    '1 Samuel': 'صموئيل الأول',
    '2 Samuel': 'صموئيل الثاني',
    '1 Kings': 'ملوك الأول',
    '2 Kings': 'ملوك الثاني',
    '2 Chronicles': 'أخبار الأيام الثاني',
    'Nehemiah': 'نحميا',
    'Esther': 'إستير',
    'Psalms': 'مزمور',
    'Proverbs': 'أمثال',
    'Isaiah': 'إشعياء',
    'Daniel': 'دانيال',
    'Hosea': 'هوشع',
    'Jonah': 'يونان',
    'Micah': 'ميخا',
    'Matthew': 'متى',
    'Mark': 'مرقس',
    'Luke': 'لوقا',
    'John': 'يوحنا',
    'Acts': 'أعمال الرسل',
    '1 Corinthians': 'كورنثوس الأولى',
    'Galatians': 'غلاطية',
    'Philippians': 'فيلبي',
    'James': 'يعقوب',
    'Jude': 'يهوذا',
    'Revelation': 'رؤيا',
  },

  trivia: {
    // ── TRIVIA (1–75) ──────────────────────────────────────────────────────────
    'Which town was Jesus born in?': {
      q: 'يسوع اتولد في أنهي مدينة؟',
      a: {
        'Bethlehem': 'بيت لحم',
        'Nazareth': 'الناصرة',
        'Jerusalem': 'أورشليم',
        'Capernaum': 'كفرناحوم',
      },
    },
    'Which angel told Mary she would have a son?': {
      q: 'مين الملاك اللي بشّر مريم إنها هتجيب ولد؟',
      a: {
        'Gabriel': 'الملاك جبرائيل',
        'Michael': 'الملاك ميخائيل',
        'Raphael': 'الملاك رافائيل',
        'The Bible does not name him': 'الكتاب المقدس ماذكرش اسمه',
      },
    },
    'How many wise men does the Bible say there were?': {
      q: 'الكتاب المقدس قال إن عدد المجوس كان كام؟',
      a: {
        'It does not say': 'ماذكرش العدد',
        'Three': 'تلاتة',
        'Two': 'اتنين',
        'Twelve': 'اتناشر',
      },
      note: 'إنجيل متى ذكر تلات هدايا في آية 11، لكن ماقالش عدد المجوس كان كام.',
    },
    'What gifts did the wise men bring?': {
      q: 'إيه الهدايا اللي جابها المجوس؟',
      a: {
        'Gold, frankincense and myrrh': 'دهب ولبان ومُر',
        'Gold, silver and bronze': 'دهب وفضة ونحاس',
        'Gold, linen and spices': 'دهب وكتان وتوابل',
        'Silver, oil and incense': 'فضة وزيت وبخور',
      },
    },
    'What did Mary lay the newborn Jesus in?': {
      q: 'مريم نيمت الطفل يسوع فين لما اتولد؟',
      a: {
        'A manger': 'في مذود',
        'A basket': 'في سلة',
        'A cradle': 'في سرير هزاز',
        'Her cloak': 'في عبايتها',
      },
    },
    'What animal does the Bible say Mary rode to Bethlehem?': {
      q: 'الكتاب المقدس قال إن مريم ركبت حيوان إيه وهي رايحة بيت لحم؟',
      a: {
        'It does not mention one': 'ماذكرش أي حيوان',
        'A donkey': 'حمار',
        'A camel': 'جمل',
        'A horse': 'حصان',
      },
      note: 'إنجيل لوقا حكى عن الرحلة من غير ما يذكر اسم أي حيوان.',
    },
    'What were the shepherds doing when the angel appeared?': {
      q: 'الرعاة كانوا بيعملوا إيه لما الملاك ظهر لهم؟',
      a: {
        'Watching their flocks at night': 'سهرانين يحرسوا غنمهم بالليل',
        'Sleeping': 'نايمين',
        'Eating supper': 'بيتعشوا',
        'Walking to Bethlehem': 'ماشيين في الطريق لبيت لحم',
      },
    },
    'Who was king of Judea when Jesus was born?': {
      q: 'مين كان ملك اليهودية وقت ميلاد يسوع؟',
      a: {
        'Herod': 'هيرودس',
        'David': 'داود',
        'Pontius Pilate': 'بيلاطس البنطي',
        'Solomon': 'سليمان',
      },
    },
    'Who issued the decree for a census in Luke 2?': {
      q: 'مين اللي طلع قرار الاكتتاب (تعداد السكان) في لوقا 2؟',
      a: {
        'Caesar Augustus': 'قيصر أوغسطس',
        'King Herod': 'الملك هيرودس',
        'Quirinius': 'كيرينيوس',
        'Pontius Pilate': 'بيلاطس البنطي',
      },
      note: 'كيرينيوس كان والي سوريا في الوقت ده.',
    },
    "What was Joseph's trade?": {
      q: 'يوسف كانت مهنته إيه؟',
      a: {
        'Carpenter': 'نجار',
        'Fisherman': 'صياد سمك',
        'Shepherd': 'راعي غنم',
        'Tax collector': 'عشّار (جامع ضرايب)',
      },
    },
    'Where did the family flee to escape Herod?': {
      q: 'العيلة المقدسة هربت على فين عشان تنجو من هيرودس؟',
      a: {
        'Egypt': 'مصر',
        'Syria': 'سوريا',
        'Rome': 'روما',
        'Greece': 'اليونان',
      },
    },
    'What does the name Immanuel mean?': {
      q: 'اسم «عمانوئيل» معناه إيه؟',
      a: {
        'God with us': 'الله معنا',
        'Prince of Peace': 'رئيس السلام',
        'Light of the world': 'نور العالم',
        'Son of David': 'ابن داود',
      },
    },
    'In Matthew, how did an angel tell Joseph about the baby?': {
      q: 'في إنجيل متى، الملاك كلّم يوسف عن الطفل إزاي؟',
      a: {
        'In a dream': 'في حلم',
        'From a burning bush': 'من العليقة المشتعلة',
        'At the temple': 'في الهيكل',
        'On the road': 'في الطريق',
      },
    },
    "Who was Elizabeth's son?": {
      q: 'مين كان ابن أليصابات؟',
      a: {
        'John the Baptist': 'يوحنا المعمدان',
        'James': 'يعقوب',
        'Peter': 'بطرس',
        'Samuel': 'صموئيل',
      },
    },
    'What happened to Zechariah when he doubted the angel?': {
      q: 'حصل إيه لزكريا لما شك في كلام الملاك؟',
      a: {
        'He could not speak': 'ماقدرش يتكلم',
        'He went blind': 'مابقاش يشوف',
        'He fell asleep': 'نام في مكانه',
        'He could not walk': 'ماقدرش يمشي',
      },
    },
    "What did Elizabeth's unborn baby do when Mary said hello?": {
      q: 'جنين أليصابات عمل إيه لما سمع سلام مريم؟',
      a: {
        'Leaped': 'ركض (نط من الفرحة)',
        'Fell asleep': 'نام',
        'Hiccupped': 'جاتله زغطة',
        'The Bible does not say': 'الكتاب المقدس ماذكرش',
      },
    },
    'Who was Mary engaged to when she was expecting Jesus?': {
      q: 'مريم كانت مخطوبة لمين لما كانت حامل بيسوع؟',
      a: {
        'Joseph': 'يوسف',
        'Zechariah': 'زكريا',
        'Simeon': 'سمعان',
        'Andrew': 'أندراوس',
      },
    },
    'Which prophet said a ruler would come from Bethlehem?': {
      q: 'مين النبي اللي قال إن حاكم هيطلع من بيت لحم؟',
      a: {
        'Micah': 'ميخا',
        'Isaiah': 'إشعياء',
        'Jeremiah': 'إرميا',
        'Daniel': 'دانيال',
      },
    },
    'Which prophet wrote "For to us a child is born"?': {
      q: 'مين النبي اللي كتب: «لأنه يولد لنا ولد»؟',
      a: {
        'Isaiah': 'إشعياء',
        'Micah': 'ميخا',
        'Ezekiel': 'حزقيال',
        'Jeremiah': 'إرميا',
      },
    },
    'Which city did the wise men go to first to ask where the king was?': {
      q: 'المجوس راحوا أنهي مدينة الأول عشان يسألوا الملك فين؟',
      a: {
        'Jerusalem': 'أورشليم',
        'Nazareth': 'الناصرة',
        'Jericho': 'أريحا',
        'Damascus': 'دمشق',
      },
    },
    'In Matthew, where was Jesus when the wise men found him?': {
      q: 'في إنجيل متى، يسوع كان فين لما المجوس لقوه؟',
      a: {
        'In a house': 'في بيت',
        'In a manger': 'في المذود',
        'In the temple': 'في الهيكل',
        'In a field': 'في حقل',
      },
      note: 'إنجيل متى بيقول إن المجوس دخلوا البيت لما شافوه.',
    },
    'How were the wise men warned not to go back to Herod?': {
      q: 'ربنا حذّر المجوس إزاي إنهم مايرجعوش لهيرودس؟',
      a: {
        'In a dream': 'في حلم',
        'By the star': 'عن طريق النجم',
        'By Joseph': 'عن طريق يوسف',
        'By a shepherd': 'عن طريق راعي غنم',
      },
    },
    'What sign did the angel tell the shepherds to look for?': {
      q: 'إيه العلامة اللي الملاك قال للرعاة يدوروا عليها؟',
      a: {
        'A baby lying in a manger': 'طفل نايم في مذود',
        'A star over a stable': 'نجم فوق إسطبل',
        'A white dove': 'حمامة بيضا',
        'Three kings': 'تلات ملوك',
      },
    },
    'What did the shepherds do after they saw Jesus?': {
      q: 'الرعاة عملوا إيه بعد ما شافوا يسوع؟',
      a: {
        'Told people about it': 'حكوا للناس على اللي شافوه',
        'Kept it a secret': 'خبوا الموضوع سر',
        'Reported to Herod': 'بلغوا هيرودس',
        'Gave him a lamb': 'ادوله خروف صغير',
      },
    },
    'How many days after he was born was Jesus given his name?': {
      q: 'يسوع اتسمى باسمه بعد كام يوم من ولادته؟',
      a: {
        'Eight': 'تمن أيام',
        'One': 'يوم واحد',
        'Three': 'تلات أيام',
        'Forty': 'أربعين يوم',
      },
    },
    'Which offering does Luke mention when Jesus was taken to the temple?': {
      q: 'إيه التقدمة اللي ذكرها لوقا لما أخدوا يسوع للهيكل؟',
      a: {
        'Two doves or pigeons': 'يمامتين أو فرخين حمام',
        'A lamb': 'خروف',
        'A goat': 'معزة',
        'Gold coins': 'عملات دهب',
      },
    },
    'Who was promised he would see the Messiah before he died?': {
      q: 'مين اللي اتوعد إنه يشوف المسيح قبل ما يموت؟',
      a: {
        'Simeon': 'سمعان الشيخ',
        'Zechariah': 'زكريا',
        'Nicodemus': 'نيقوديموس',
        'Joseph': 'يوسف',
      },
    },
    'Which elderly prophetess met baby Jesus at the temple?': {
      q: 'مين النبية الكبيرة في السن اللي قابلت الطفل يسوع في الهيكل؟',
      a: {
        'Anna': 'حنة النبية',
        'Deborah': 'دبورة',
        'Ruth': 'راعوث',
        'Elizabeth': 'أليصابات',
      },
    },
    'Who does Luke leave out of his account of the birth in Bethlehem?': {
      q: 'مين الشخصية اللي لوقا ماذكرهاش خالص في قصة الميلاد في بيت لحم؟',
      a: {
        'An innkeeper': 'صاحب الخان (الفندق)',
        'Mary': 'مريم',
        'Joseph': 'يوسف',
        'Shepherds': 'الرعاة',
      },
      note: 'لوقا ذكر إنه ماكانش ليهم مكان في المنزل، لكن ماجاش سيرة صاحب الخان.',
    },
    'Bethlehem was known as the city of which king?': {
      q: 'بيت لحم كانت معروفة إنها مدينة أنهي ملك؟',
      a: {
        'David': 'داود',
        'Solomon': 'سليمان',
        'Saul': 'شاول',
        'Herod': 'هيرودس',
      },
    },
    'Why did Joseph have to go to Bethlehem for the census?': {
      q: 'ليه يوسف كان لازم يروح بيت لحم عشان الاكتتاب؟',
      a: {
        'He was descended from David': 'عشان هو من بيت وعيلة داود',
        'He was looking for work': 'كان بيدور على شغل',
        'He was hiding from Herod': 'كان مستخبي من هيرودس',
        'Mary was born there': 'عشان مريم اتولدت هناك',
      },
    },
    'Which town did Mary live in when the angel visited her?': {
      q: 'مريم كانت عايشة في أنهي مدينة لما الملاك زارها؟',
      a: {
        'Nazareth': 'الناصرة',
        'Bethlehem': 'بيت لحم',
        'Cana': 'قانا',
        'Jericho': 'أريحا',
      },
    },
    'What did Joseph plan to do when he learned Mary was pregnant?': {
      q: 'يوسف كان ناوي يعمل إيه لما عرف إن مريم حامل؟',
      a: {
        'End the engagement quietly': 'يفك الخطوبة في السر بهدوء',
        'Move to Egypt': 'يسافر مصر',
        'Tell the king': 'يبلغ الملك',
        'Ask Zechariah what to do': 'يسأل زكريا يعمل إيه',
      },
    },
    'As Mary begins her song of praise, who does she call her Savior?': {
      q: 'في بداية تسبحة مريم، سمّت مين مخلّصها؟',
      a: {
        'God': 'الله',
        'An angel': 'ملاك',
        'A king': 'ملك',
        'A priest': 'كاهن',
      },
    },
    'How long did Mary stay with Elizabeth?': {
      q: 'مريم قعدت عند أليصابات قد إيه؟',
      a: {
        'About three months': 'حوالي تلات شهور',
        'One week': 'أسبوع واحد',
        'Nine months': 'تسع شهور',
        'A year': 'سنة',
      },
    },
    'Finish what the angels said: "Glory to God in the..."': {
      q: 'كمّل تسبحة الملايكة: «المجد لله في...»',
      a: {
        'Highest': 'الأعالي',
        'City': 'المدينة',
        'Temple': 'الهيكل',
        'Beginning': 'البدء',
      },
    },
    'What was the first thing the angel told the shepherds?': {
      q: 'إيه أول حاجة الملاك قالها للرعاة؟',
      a: {
        'Do not be afraid': 'ما تخافوش',
        'Follow the star': 'امشوا ورا النجم',
        'Go to Jerusalem': 'روحوا أورشليم',
        'Bring your sheep': 'هاتوا غنمكم',
      },
    },
    'Which direction did the wise men come from?': {
      q: 'المجوس جم من أنهي اتجاه؟',
      a: {
        'The east': 'المشرق (الشرق)',
        'The west': 'الغرب',
        'The north': 'الشمال',
        'The south': 'الجنوب',
      },
    },
    'Who is listed as the father of Isaac in Matthew’s family tree?': {
      q: 'مين مكتوب إنه أبو إسحاق في سلسلة النسب في إنجيل متى؟',
      a: {
        'Abraham': 'إبراهيم',
        'Adam': 'آدم',
        'Noah': 'نوح',
        'Moses': 'موسى',
      },
    },
    "What was Zechariah's job?": {
      q: 'زكريا كان بيشتغل إيه؟',
      a: {
        'Priest': 'كاهن',
        'Carpenter': 'نجار',
        'Fisherman': 'صياد سمك',
        'Soldier': 'جندي',
      },
    },
    "How did Zechariah tell everyone his son's name?": {
      q: 'زكريا عرّف الناس اسم ابنه إزاي؟',
      a: {
        'He wrote it on a tablet': 'كتبه على لوح',
        'He whispered it': 'همس بيه',
        'He sang it': 'غناه',
        'He sent a messenger': 'بعت رسول يقولهم',
      },
    },
    'Where did the family settle after they came back from Egypt?': {
      q: 'العيلة استقرت فين بعد ما رجعت من مصر؟',
      a: {
        'Nazareth': 'الناصرة',
        'Bethlehem': 'بيت لحم',
        'Jerusalem': 'أورشليم',
        'Capernaum': 'كفرناحوم',
      },
    },
    "What date does the Bible give for Jesus' birth?": {
      q: 'إيه التاريخ اللي الكتاب المقدس حدده لميلاد يسوع؟',
      a: {
        'It does not give one': 'ماذكرش تاريخ محدد',
        'December 25': '25 ديسمبر',
        'January 6': '6 يناير',
        'The first day of Passover': 'أول يوم في عيد الفصح',
      },
      note: 'إنجيل لوقا حكى عن الميلاد من غير ما يذكر يوم أو شهر في النتيجة.',
    },
    "What are the first words of John's Gospel?": {
      q: 'إيه أول كلمات في إنجيل يوحنا؟',
      a: {
        'In the beginning': 'في البدء',
        'In those days': 'في الأيام دي',
        'Once in Bethlehem': 'كان يا ما كان في بيت لحم',
        'Glory to God': 'المجد لله',
      },
    },
    'What did Herod tell the wise men he wanted to do?': {
      q: 'هيرودس قال للمجوس إنه عايز يعمل إيه للطفل؟',
      a: {
        'To worship him': 'يسجد له',
        'To crown him': 'يلبّسه تاج',
        'To count him in the census': 'يسجله في التعداد',
        'To give him gold': 'يديله دهب',
      },
      note: 'هيرودس ادّعى إنه عايز يسجد له، لكن الملاك حذّر يوسف من الخطر.',
    },
    'How far along was Elizabeth when Gabriel visited Mary?': {
      q: 'أليصابات كانت حامل في الشهر الكام لما الملاك جبرائيل زار مريم؟',
      a: {
        'Six months': 'الشهر السادس',
        'One month': 'الشهر الأول',
        'Three months': 'الشهر التالت',
        'Nine months': 'الشهر التاسع',
      },
    },
    'What did Mary do with everything the shepherds told her?': {
      q: 'مريم عملت إيه بكل الكلام اللي الرعاة قالوه؟',
      a: {
        'Pondered it in her heart': 'كانت حافظة الكلام ده وبتتأمل فيه في قلبها',
        'Wrote it down': 'كتبته في ورقة',
        'Told Herod': 'قالت لهيرودس',
        'Sang about it': 'غنت بيه ترنيمة',
      },
    },
    'Which relative of Mary was also expecting a baby?': {
      q: 'مين قريبة مريم اللي كانت هي كمان مستنية مولود؟',
      a: {
        'Elizabeth': 'أليصابات',
        'Anna': 'حنة',
        'Martha': 'مرثا',
        'Naomi': 'نعمي',
      },
    },
    'Where was Zechariah when an angel appeared to him?': {
      q: 'زكريا كان فين لما الملاك ظهر له؟',
      a: {
        'In the temple': 'في الهيكل',
        'At home in bed': 'في البيت على سريره',
        'In a field': 'في حقل',
        'On a mountain': 'فوق جبل',
      },
    },
    "What was Zechariah's task in the temple the day he saw the angel?": {
      q: 'إيه الخدمة اللي كانت على زكريا في الهيكل يوم ما شاف الملاك؟',
      a: {
        'Burning incense': 'يرفع البخور',
        'Leading the singing': 'يقود التسبيح',
        'Guarding the door': 'يحرس الباب',
        'Reading a scroll': 'يقرا من الدَرْج',
      },
    },
    'What did the angel say John the Baptist must not drink?': {
      q: 'الملاك قال إن يوحنا المعمدان ممنوع يشرب إيه؟',
      a: {
        'Wine': 'خمر',
        'Milk': 'لبن',
        'Well water': 'مية بير',
        'Honey water': 'مية بعسل',
      },
    },
    'Which Old Testament prophet did the angel compare John the Baptist to?': {
      q: 'الملاك شبّه يوحنا المعمدان بأنهي نبي من العهد القديم؟',
      a: {
        'Elijah': 'إيليا',
        'Moses': 'موسى',
        'Jonah': 'يونان',
        'Samuel': 'صموئيل',
      },
    },
    'Where did Gabriel tell Zechariah that he stands?': {
      q: 'الملاك جبرائيل قال لزكريا إنه واقف فين؟',
      a: {
        'In the presence of God': 'قدام الله',
        'At the gates of Eden': 'عند أبواب عدن',
        'On the temple roof': 'فوق سطح الهيكل',
        'Beside the Jordan': 'جنب نهر الأردن',
      },
    },
    'What did Gabriel call Mary when he greeted her?': {
      q: 'الملاك جبرائيل وصف مريم بإيه لما سلّم عليها؟',
      a: {
        'Highly favoured': 'المُنعم عليها',
        'Queen of heaven': 'ملكة السما',
        'Daughter of Eve': 'بنت حواء',
        'Little one': 'الصغيرة',
      },
    },
    'Whose throne did Gabriel say Jesus would be given?': {
      q: 'جبرائيل قال إن يسوع هياخد عرش مين؟',
      a: {
        "David's": 'عرش داود',
        "Solomon's": 'عرش سليمان',
        "Caesar's": 'عرش قيصر',
        "Herod's": 'عرش هيرودس',
      },
    },
    "How long did Gabriel say Jesus' kingdom would last?": {
      q: 'جبرائيل قال إن مملكة يسوع هتفضل قد إيه؟',
      a: {
        'Forever': 'للأبد (ملهاش نهاية)',
        'A thousand years': 'ألف سنة',
        'Forty years': 'أربعين سنة',
        'Seventy years': 'سبعين سنة',
      },
    },
    'What did Mary ask Gabriel?': {
      q: 'مريم سألت الملاك جبرائيل قالتله إيه؟',
      a: {
        'How it could happen': 'إزاي ده هيحصل؟',
        'What his name was': 'اسمك إيه؟',
        'What to tell Joseph': 'أقول إيه ليوسف؟',
        'When to leave Nazareth': 'إمتى أمشي من الناصرة؟',
      },
    },
    'What did Mary call herself when she accepted the news?': {
      q: 'مريم سمّت نفسها إيه لما قبلت بشارة الملاك؟',
      a: {
        "The Lord's servant": 'أَمَة الرب (خادمة الرب)',
        'The least in Nazareth': 'أصغر واحدة في الناصرة',
        'A daughter of kings': 'بنت الملوك',
        'A humble shepherd': 'راعية متواضعة',
      },
    },
    'How did Gabriel describe what God had promised?': {
      q: 'جبرائيل وصف وعد ربنا بإيه؟',
      a: {
        'Nothing God says is impossible': 'مفيش أي حاجة مستحيلة عند ربنا',
        'It could only happen in winter': 'مش ممكن يحصل غير في الشتا',
        'It would require a king': 'محتاج ملك عشان يتم',
        'It would have to wait': 'لازم يستنى شوية',
      },
    },
    'What kind of country did Mary travel through to visit Elizabeth?': {
      q: 'إيه طبيعة المنطقة اللي سافرت فيها مريم عشان تزور أليصابات؟',
      a: {
        'Hill country': 'منطقة جبلية',
        'Desert': 'صحرا',
        'Coastline': 'ساحل البحر',
        'Marshland': 'أرض مستنقعات',
      },
    },
    "What was Elizabeth filled with when she heard Mary's greeting?": {
      q: 'أليصابات امتلأت بإيه أول ما سمعت سلام مريم؟',
      a: {
        'The Holy Spirit': 'الروح القدس',
        'Fear': 'الخوف',
        'Sorrow': 'الحزن',
        'Doubt': 'الشك',
      },
    },
    "What did the neighbours want to name Elizabeth's baby?": {
      q: 'الجيران والقرايب كانوا عايزين يسمّوا ابن أليصابات إيه؟',
      a: {
        'Zechariah, after his father': 'زكريا على اسم أبوه',
        'Abraham': 'إبراهيم',
        'David': 'داود',
        'Samuel': 'صموئيل',
      },
    },
    'Why did people object to the name John?': {
      q: 'ليه الناس اعترضت على اسم «يوحنا»؟',
      a: {
        'No relative had that name': 'ماكانش فيه حد في عيلتهم بالاسم ده',
        'It was a Roman name': 'كان اسم روماني',
        'It belonged to a king': 'كان اسم ملك',
        'It was too short': 'كان اسم قصير أوي',
      },
    },
    'When did Zechariah get his voice back?': {
      q: 'إمتى رجع صوت زكريا وقدر يتكلم تاني؟',
      a: {
        "After he wrote his son's name": 'بعد ما كتب اسم ابنه',
        'When he left the temple': 'أول ما خرج من الهيكل',
        'When Mary visited': 'لما مريم زارتهم',
        'When he saw a star': 'لما شاف نجم',
      },
    },
    'Where did John the Baptist live before he began preaching?': {
      q: 'يوحنا المعمدان كان عايش فين قبل ما يبدأ خدمته ووعظه؟',
      a: {
        'In the wilderness': 'في البرية',
        'In Jerusalem': 'في أورشليم',
        'In Nazareth': 'في الناصرة',
        'In Egypt': 'في مصر',
      },
    },
    'Whose descendant was Elizabeth?': {
      q: 'أليصابات كانت من نسل مين؟',
      a: {
        'Aaron': 'هارون',
        'Benjamin': 'بنيامين',
        'Esau': 'عيسو',
        'Saul': 'شاول',
      },
    },
    "Why did Zechariah find the angel's news hard to believe?": {
      q: 'ليه زكريا استصعب يصدّق بشارة الملاك؟',
      a: {
        'He and Elizabeth were old': 'عشان هو وأليصابات كانوا كبروا في السن',
        'He already had ten children': 'كان عنده عشر ولاد أصلاً',
        'He was not married': 'ماكانش متجوز',
        'He thought it was a dream': 'افتكر إنه بيحلم',
      },
    },
    'Who did Luke address his Gospel to?': {
      q: 'لوقا وجّه إنجيله لمين؟',
      a: {
        'Theophilus': 'ثاوفيلس',
        'Timothy': 'تيموثاوس',
        'Titus': 'تيطس',
        'Philemon': 'فليمون',
      },
    },
    "In Mary's song, what does God do for the hungry?": {
      q: 'في تسبحة مريم، ربنا بيعمل إيه للجعانين؟',
      a: {
        'Fills them with good things': 'بيشبعهم من الخيرات',
        'Leads them to Egypt': 'بياخدهم لمصر',
        'Gives them gold': 'بيديهم دهب',
        'Sends them quail': 'بيبعتلهم سمان',
      },
    },
    "In Mary's song, who does God bring down from their thrones?": {
      q: 'في تسبحة مريم، ربنا بينزّل مين من على الكراسي (العروش)؟',
      a: {
        'Princes': 'الأعزاء (الرؤساء والحكام)',
        'The shepherds': 'الرعاة',
        'The prophets': 'الأنبياء',
        'The poor': 'الفقراء',
      },
    },
    'How long did Elizabeth keep to herself after she became pregnant?': {
      q: 'أليصابات قعدت معتزلة في بيتها قد إيه بعد ما حملت؟',
      a: {
        'Five months': 'خمس شهور',
        'Five days': 'خمس أيام',
        'One year': 'سنة',
        'Two weeks': 'أسبوعين',
      },
    },
    'Which governor of Syria does Luke mention with the census?': {
      q: 'مين والي سوريا اللي ذكره لوقا وقت الاكتتاب؟',
      a: {
        'Quirinius': 'كيرينيوس',
        'Pontius Pilate': 'بيلاطس البنطي',
        'Felix': 'فيلكس',
        'Festus': 'فستوس',
      },
    },
    'What did Mary wrap the newborn Jesus in?': {
      q: 'مريم لفّت الطفل يسوع بإيه لما اتولد؟',
      a: {
        'Strips of cloth': 'أقمطة (لفايف قماش)',
        'A wool blanket': 'بطانية صوف',
        "Joseph's cloak": 'عباية يوسف',
        'A lambskin': 'جلد خروف',
      },
    },
    'Why was Jesus laid in a manger?': {
      q: 'ليه نيموا يسوع في المذود؟',
      a: {
        'There was no room for them': 'عشان ماكانش ليهم مكان في المنزل',
        'It was the custom': 'عشان دي كانت العادة وقتها',
        'The shepherds suggested it': 'الرعاة هما اللي اقترحوا كده',
        'An angel told them to': 'ملاك هو اللي قالهم يعملوا كده',
      },
    },
    'What shone around the shepherds?': {
      q: 'إيه اللي نوّر حوالين الرعاة؟',
      a: {
        'The glory of the Lord': 'مجد الرب',
        'The full moon': 'القمر البدر',
        'A ring of fire': 'دايرة نار',
        'The morning sun': 'شمس الصبح',
      },
    },
    // ── TRIVIA (76–150) ────────────────────────────────────────────────────────
    'Who did the angel say the good news was for?': {
      q: 'الملاك قال إن البشارة المفرحة دي لمين؟',
      a: {
        'All people': 'لكل الشعب',
        'Only kings': 'للملوك بس',
        'Only shepherds': 'للرعاة بس',
        'Only Bethlehem': 'لأهل بيت لحم بس',
      },
    },
    'How did the shepherds feel when the angel appeared?': {
      q: 'الرعاة حسوا بإيه أول ما الملاك ظهر لهم؟',
      a: {
        'Terrified': 'خافوا خوف عظيم',
        'Bored': 'زهقانين',
        'Sleepy': 'نعسانين',
        'Angry': 'متضايقين',
      },
    },
    'Who did the angel tell the shepherds had been born?': {
      q: 'الملاك قال للرعاة إن مين اتولد النهارده؟',
      a: {
        'A Saviour': 'مخلّص',
        'A soldier': 'قائد جيش',
        'A high priest': 'رئيس كهنة',
        'A shepherd': 'راعي غنم',
      },
    },
    "Who suddenly joined the angel in the shepherds' field?": {
      q: 'مين اللي ظهر فجأة مع الملاك في حقل الرعاة؟',
      a: {
        'A great company of angels': 'جمهور من جند السما (ملايكة كتير)',
        'Three kings': 'تلات ملوك',
        'Moses and Elijah': 'موسى وإيليا',
        'Mary and Joseph': 'مريم ويوسف',
      },
    },
    'Where did the shepherds decide to go when the angels left?': {
      q: 'الرعاة قرروا يروحوا فين بعد ما الملايكة طلعوا السما؟',
      a: {
        'Bethlehem': 'بيت لحم',
        'Jerusalem': 'أورشليم',
        'Nazareth': 'الناصرة',
        'Back to sleep': 'يرجعوا يناموا',
      },
    },
    'How did the shepherds travel to Bethlehem?': {
      q: 'الرعاة راحوا بيت لحم إزاي؟',
      a: {
        'In a hurry': 'بسرعة (مسرعين)',
        'By boat': 'بمركب',
        'On camels': 'راكبين جمال',
        'After three days': 'بعد تلات أيام',
      },
    },
    "How did people react to the shepherds' story?": {
      q: 'الناس كان رد فعلها إيه لما سمعوا حكاية الرعاة؟',
      a: {
        'They were amazed': 'اتعجبوا واندهشوا',
        'They laughed': 'ضحكوا',
        'They were angry': 'زعلوا وغضبوا',
        'They fell asleep': 'ناموا',
      },
    },
    'What were the shepherds doing as they went back?': {
      q: 'الرعاة كانوا بيعملوا إيه وهما راجعين؟',
      a: {
        'Praising God': 'بيمجدوا ويسبحوا ربنا',
        'Arguing': 'بيتجادلوا سوا',
        'Counting sheep': 'بيعدوا الغنم',
        'Looking for the star': 'بيدوروا على النجم',
      },
    },
    'Who gave Jesus his name before he was conceived?': {
      q: 'مين اللي سمّى يسوع بالاسم ده قبل ما يُحبل بيه؟',
      a: {
        'The angel': 'الملاك',
        "Joseph's father": 'أبو يوسف',
        'The wise men': 'المجوس',
        'Simeon': 'سمعان',
      },
    },
    'Where did Mary and Joseph take Jesus to present him to the Lord?': {
      q: 'مريم ويوسف أخدوا يسوع فين عشان يقدموه للرب؟',
      a: {
        'Jerusalem': 'أورشليم',
        'Nazareth': 'الناصرة',
        'Jericho': 'أريحا',
        'Hebron': 'حبرون',
      },
    },
    'What did Simeon do when he saw baby Jesus?': {
      q: 'سمعان عمل إيه لما شاف الطفل يسوع؟',
      a: {
        'Took him in his arms': 'شاله على دراعاته',
        'Gave him a coin': 'اداله عملة',
        'Blew a trumpet': 'نفخ في البوق',
        'Ran to tell Herod': 'جري يبلغ هيرودس',
      },
    },
    'Simeon called Jesus a light for whom?': {
      q: 'سمعان قال إن يسوع نور لمين؟',
      a: {
        'The Gentiles': 'للأمم (كل الشعوب)',
        'The Romans': 'للرومان بس',
        'The priests': 'للكهنة بس',
        'The shepherds': 'للرعاة بس',
      },
    },
    'What did Simeon tell Mary would pierce her soul?': {
      q: 'سمعان قال لمريم إن إيه اللي هيجوز في نفسها؟',
      a: {
        'A sword': 'سيف',
        'An arrow': 'سهم',
        'A thorn': 'شوكة',
        'A nail': 'مسمار',
      },
    },
    'Which number does Luke mention when describing Anna’s widowhood?': {
      q: 'إيه الرقم اللي ذكره لوقا وهو بيتكلم عن سنين ترمل حنة النبية؟',
      a: {
        'Eighty-four': 'أربعة وتمانين',
        'Forty': 'أربعين',
        'Sixty-six': 'ستة وستين',
        'One hundred': 'مية',
      },
    },
    'Which tribe was Anna from?': {
      q: 'حنة النبية كانت من سبط مين؟',
      a: {
        'Asher': 'أشير',
        'Judah': 'يهوذا',
        'Levi': 'لاوي',
        'Dan': 'دان',
      },
    },
    'What did Anna do night and day at the temple?': {
      q: 'حنة النبية كانت بتعمل إيه ليل ونهار في الهيكل؟',
      a: {
        'Fasted and prayed': 'بتعبد ربنا بأصوام وصلوات',
        'Sewed robes': 'بتخيط هدوم',
        'Sold doves': 'بتبيع حمام',
        'Swept the floors': 'بتكنس الأرض',
      },
    },
    'Which feast did Mary and Joseph go to Jerusalem for every year?': {
      q: 'مريم ويوسف كانوا بيروحوا أورشليم كل سنة في أنهي عيد؟',
      a: {
        'Passover': 'عيد الفصح',
        'Pentecost': 'عيد الخمسين',
        'Tabernacles': 'عيد المظال',
        'Purim': 'عيد الفوريم',
      },
    },
    'How old was Jesus when his parents lost track of him in Jerusalem?': {
      q: 'يسوع كان عنده كام سنة لما مريم ويوسف قعدوا يدوروا عليه في أورشليم؟',
      a: {
        'Twelve': 'اتناشر سنة',
        'Seven': 'سبع سنين',
        'Three': 'تلات سنين',
        'Eighteen': 'تمنتاشر سنة',
      },
    },
    'How many days did it take to find the boy Jesus?': {
      q: 'لقوا الصبي يسوع بعد كام يوم؟',
      a: {
        'Three': 'تلات أيام',
        'One': 'يوم واحد',
        'Seven': 'سبع أيام',
        'Ten': 'عشر أيام',
      },
    },
    'Where did Mary and Joseph find the boy Jesus?': {
      q: 'مريم ويوسف لقوا الصبي يسوع فين؟',
      a: {
        'In the temple': 'في الهيكل',
        'At the market': 'في السوق',
        'By the river': 'عند النهر',
        'With the shepherds': 'مع الرعاة',
      },
    },
    'What was the boy Jesus doing when they found him?': {
      q: 'الصبي يسوع كان بيعمل إيه لما لقوه؟',
      a: {
        'Listening and asking questions': 'بيسمع المعلمين وبيسألهم',
        'Playing with friends': 'بيلعب مع صحابه',
        'Sleeping': 'نايم',
        'Helping a carpenter': 'بيساعد نجار',
      },
    },
    'Luke says Jesus grew in stature and in what?': {
      q: 'لوقا قال إن يسوع كان بيكبر في القامة وفي إيه كمان؟',
      a: {
        'Wisdom': 'الحكمة',
        'Wealth': 'الغنى',
        'Silence': 'الصمت',
        'Fame': 'الشهرة',
      },
    },
    "Who was Joseph's father, according to Matthew?": {
      q: 'مين كان أبو يوسف النجار حسب إنجيل متى؟',
      a: {
        'Jacob': 'يعقوب',
        'Isaac': 'إسحاق',
        'Reuben': 'رأوبين',
        'Zechariah': 'زكريا',
      },
    },
    'Who does Matthew name as the mother of Obed?': {
      q: 'إنجيل متى ذكر إن مين هي أم عوبيد؟',
      a: {
        'Ruth': 'راعوث',
        'Esther': 'إستير',
        'Deborah': 'دبورة',
        'Naomi': 'نعمي',
      },
    },
    "Who comes right after King David in Matthew's family tree?": {
      q: 'مين اللي جاي بعد الملك داود على طول في سلسلة النسب في متى؟',
      a: {
        'Solomon': 'سليمان',
        'Saul': 'شاول',
        'Hezekiah': 'حزقيا',
        'Ahab': 'أخاب',
      },
    },
    'Matthew counts how many generations from Abraham to David?': {
      q: 'إنجيل متى حسب كام جيل من إبراهيم لحد داود؟',
      a: {
        'Fourteen': 'أربعتاشر جيل',
        'Seven': 'سبع أجيال',
        'Ten': 'عشر أجيال',
        'Forty': 'أربعين جيل',
      },
    },
    "How does Matthew describe Joseph's character?": {
      q: 'إنجيل متى وصف شخصية يوسف بإيه؟',
      a: {
        'Just': 'بار (راجل صالح وعادل)',
        'Rich': 'غني',
        'Stubborn': 'عنيد',
        'Famous': 'مشهور',
      },
    },
    'What did the angel tell Joseph not to be afraid to do?': {
      q: 'الملاك قال ليوسف مايخافش يعمل إيه؟',
      a: {
        'Take Mary as his wife': 'ياخد مريم مراته',
        'Speak to Herod': 'يكلم هيرودس',
        'Leave Nazareth': 'يمشي من الناصرة',
        'Go to the temple': 'يروح الهيكل',
      },
    },
    'What did the angel say Jesus would save his people from?': {
      q: 'الملاك قال إن يسوع هيخلّص شعبه من إيه؟',
      a: {
        'Their sins': 'خطاياهم',
        'The Romans': 'الرومان',
        'Famine': 'المجاعة',
        'King Herod': 'الملك هيرودس',
      },
    },
    'What did Joseph do when he woke from his dream?': {
      q: 'يوسف عمل إيه أول ما صحي من النوم؟',
      a: {
        'What the angel had told him': 'عمل زي ما أمره ملاك الرب',
        'Went back to sleep': 'رجع نام تاني',
        'Ran to the temple': 'جري على الهيكل',
        'Wrote it down': 'كتب الحلم',
      },
    },
    'Which prophet wrote about a child called Immanuel?': {
      q: 'مين النبي اللي كتب عن طفل اسمه «عمانوئيل»؟',
      a: {
        'Isaiah': 'إشعياء',
        'Micah': 'ميخا',
        'Hosea': 'هوشع',
        'Malachi': 'ملاخي',
      },
    },
    'What did the wise men see that made them set out?': {
      q: 'المجوس شافوا إيه خلاهم يتحركوا في رحلتهم؟',
      a: {
        'A star': 'نجم',
        'An angel': 'ملاك',
        'A rainbow': 'قوس قزح',
        'A burning bush': 'عليقة مشتعلة',
      },
    },
    'What title did the wise men use for the child they were looking for?': {
      q: 'إيه اللقب اللي المجوس قالوه على الطفل اللي بيدوروا عليه؟',
      a: {
        'King of the Jews': 'ملك اليهود',
        'Prince of Peace': 'رئيس السلام',
        'Son of Man': 'ابن الإنسان',
        'Lamb of God': 'حمل الله',
      },
    },
    "How did Herod react to the wise men's news?": {
      q: 'هيرودس حصل له إيه لما سمع كلام المجوس؟',
      a: {
        'He was troubled': 'اضطرب وانزعج',
        'He celebrated': 'احتفل',
        'He laughed': 'ضحك',
        'He ignored it': 'ما اهتمش',
      },
    },
    'Who did Herod ask where the Messiah would be born?': {
      q: 'هيرودس سأل مين عن المكان اللي هيتولد فيه المسيح؟',
      a: {
        'Chief priests and scribes': 'رؤساء الكهنة والكتبة',
        'His generals': 'قادة الجيش',
        'The shepherds': 'الرعاة',
        'Joseph': 'يوسف',
      },
    },
    'What did Herod want the wise men to tell him in private?': {
      q: 'هيرودس دعا المجوس سراً عشان يتحقق منهم عن إيه؟',
      a: {
        'When the star had appeared': 'زمان النجم اللي ظهر (ظهر إمتى بالظبط)',
        'How much gold they had': 'معاهم دهب قد إيه',
        'Who had sent them': 'مين اللي بعتهم',
        'How they got past the guards': 'عدوا من الحرس إزاي',
      },
    },
    'What did the star do when it reached the child?': {
      q: 'النجم عمل إيه لما وصل للمكان اللي فيه الصبي؟',
      a: {
        'Stopped over the place': 'وقف فوق المكان',
        'Fell to earth': 'وقع على الأرض',
        'Turned red': 'لونه بقى أحمر',
        'Split in two': 'اتقسم نصين',
      },
    },
    'How did the wise men feel when they saw the star again?': {
      q: 'المجوس حسوا بإيه لما شافوا النجم تاني؟',
      a: {
        'Overjoyed': 'فرحوا فرح عظيم جداً',
        'Afraid': 'خافوا',
        'Confused': 'احتاروا',
        'Disappointed': 'اتحبطوا',
      },
    },
    'What did the wise men do before they opened their gifts?': {
      q: 'المجوس عملوا إيه قبل ما يفتحوا كنوزهم ويقدموا الهدايا؟',
      a: {
        'Bowed down and worshipped': 'خرّوا وسجدوا له',
        'Asked for a room': 'طلبوا أوضة يباتوا فيها',
        'Lit a fire': 'ولعوا نار',
        'Sang a hymn': 'رنموا ترنيمة',
      },
    },
    'How did the wise men go home?': {
      q: 'المجوس رجعوا بلدهم إزاي؟',
      a: {
        'By a different route': 'من طريق تاني',
        'By ship': 'بسفينة في البحر',
        'With the shepherds': 'مع الرعاة',
        'Through Jerusalem': 'عدوا على أورشليم',
      },
    },
    'When did Joseph set out for Egypt?': {
      q: 'يوسف اتحرك بالعيلة لمصر إمتى؟',
      a: {
        'At night': 'بالليل',
        'At noon': 'الضهر',
        'On the Sabbath': 'يوم السبت',
        'After the harvest': 'بعد موسم الحصاد',
      },
    },
    'How long did the family stay in Egypt?': {
      q: 'العيلة المقدسة فضلت في مصر لحد إمتى؟',
      a: {
        'Until Herod died': 'لحد ما مات هيرودس',
        'Forty days': 'أربعين يوم',
        'Seven years': 'سبع سنين',
        'Until Jesus was twelve': 'لحد ما يسوع بقى عنده اتناشر سنة',
      },
    },
    'Which prophet does "Out of Egypt I called my son" come from?': {
      q: 'نبوة «من مصر دعوت ابني» جت في سفر أنهي نبي؟',
      a: {
        'Hosea': 'هوشع',
        'Joel': 'يوئيل',
        'Amos': 'عاموس',
        'Jonah': 'يونان',
      },
    },
    'How did Joseph learn it was safe to leave Egypt?': {
      q: 'يوسف عرف إزاي إن الأمان رجع ويقدر يخرج من مصر؟',
      a: {
        'An angel told him in a dream': 'ملاك قاله في حلم',
        'A trader brought news': 'تاجر جابله الخبر',
        'He got a letter': 'جاتله رسالة',
        'He saw the star again': 'شاف النجم تاني',
      },
    },
    'Which son of Herod was ruling Judea when Joseph came back?': {
      q: 'مين ابن هيرودس اللي كان بيحكم اليهودية لما يوسف رجع؟',
      a: {
        'Archelaus': 'أرخيلاوس',
        'Antipas': 'أنتيباس',
        'Philip': 'فيلبس',
        'Agrippa': 'أغريباس',
      },
    },
    'Which region is Nazareth in?': {
      q: 'مدينة الناصرة موجودة في أنهي منطقة؟',
      a: {
        'Galilee': 'الجليل',
        'Judea': 'اليهودية',
        'Samaria': 'السامرة',
        'Syria': 'سوريا',
      },
    },
    'What did Matthew say Jesus would be called because of his home town?': {
      q: 'إنجيل متى قال إن يسوع هيتسمى إيه نسبةً لمدينته؟',
      a: {
        'A Nazarene': 'ناصري',
        'A Samaritan': 'سامري',
        'A Judean': 'يهودي',
        'A Levite': 'لاوي',
      },
    },
    "Which name goes with Bethlehem in Micah's prophecy?": {
      q: 'إيه الاسم اللي جه مع بيت لحم في نبوة ميخا؟',
      a: {
        'Ephrathah': 'أفراتة',
        'Shiloh': 'شيلوه',
        'Zion': 'صهيون',
        'Gilead': 'جلعاد',
      },
    },
    'Which of these titles is in Isaiah 9:6?': {
      q: 'أنهي لقب من دول جه في إشعياء 9: 6؟',
      a: {
        'Prince of Peace': 'رئيس السلام',
        'King of Kings': 'ملك الملوك',
        'Lion of Judah': 'أسد سبط يهوذا',
        'Morning Star': 'كوكب الصبح',
      },
    },
    'Isaiah wrote that people walking in darkness have seen a great what?': {
      q: 'إشعياء كتب إن الشعب السالك في الظلمة أبصر إيه عظيم؟',
      a: {
        'Light': 'نوراً عظيماً',
        'Star': 'نجماً عظيماً',
        'King': 'ملكاً عظيماً',
        'Fire': 'ناراً عظيمة',
      },
    },
    'Isaiah wrote about a new shoot from the stump of whom?': {
      q: 'إشعياء كتب عن قضيب وغصن هيطلع من جذع مين؟',
      a: {
        'Jesse': 'يسّى',
        'Jacob': 'يعقوب',
        'Joseph': 'يوسف',
        'Levi': 'لاوي',
      },
    },
    "Who was King David's father?": {
      q: 'مين كان أبو الملك داود؟',
      a: {
        'Jesse': 'يسّى',
        'Saul': 'شاول',
        'Samuel': 'صموئيل',
        'Boaz': 'بوعز',
      },
    },
    'Who said "a star will come out of Jacob"?': {
      q: 'مين اللي قال نبوة «يبرز كوكب من يعقوب»؟',
      a: {
        'Balaam': 'بلعام',
        'Moses': 'موسى',
        'Elijah': 'إيليا',
        'Joshua': 'يشوع',
      },
    },
    'Who received an explanation of a vision from Gabriel?': {
      q: 'مين النبي اللي الملاك جبرائيل فسّر له الرؤيا؟',
      a: {
        'Daniel': 'دانيال',
        'Jonah': 'يونان',
        'Amos': 'عاموس',
        'Joel': 'يوئيل',
      },
    },
    'Which wife of Jacob was buried on the way to Bethlehem?': {
      q: 'مين زوجة يعقوب اللي اتدفنت في الطريق لبيت لحم؟',
      a: {
        'Rachel': 'راحيل',
        'Leah': 'ليئة',
        'Bilhah': 'بلهة',
        'Zilpah': 'زلفة',
      },
    },
    'Which future king was anointed in Bethlehem?': {
      q: 'مين الملك اللي اتمسح ملك في بيت لحم؟',
      a: {
        'David': 'داود',
        'Solomon': 'سليمان',
        'Josiah': 'يوشيا',
        'Hezekiah': 'حزقيا',
      },
    },
    'Which prophet went to Bethlehem to anoint David?': {
      q: 'مين النبي اللي راح بيت لحم عشان يمسح داود ملك؟',
      a: {
        'Samuel': 'صموئيل',
        'Nathan': 'ناثان',
        'Elijah': 'إيليا',
        'Elisha': 'أليشع',
      },
    },
    'Who came to Bethlehem with her mother-in-law Naomi?': {
      q: 'مين اللي جت بيت لحم مع حماتها نُعمي؟',
      a: {
        'Ruth': 'راعوث',
        'Esther': 'إستير',
        'Deborah': 'دبورة',
        'Hannah': 'حنة',
      },
    },
    'Who married Ruth and became the father of her son?': {
      q: 'مين اللي اتجوز راعوث وبقى أبو ابنها؟',
      a: {
        'Boaz': 'بوعز',
        'Obed': 'عوبيد',
        'Jesse': 'يسّى',
        'Elimelech': 'أليمالك',
      },
    },
    'What did young David look after in Bethlehem?': {
      q: 'داود وهو شاب صغير كان بيرعى إيه في بيت لحم؟',
      a: {
        "His father's sheep": 'غنم أبوه',
        'A vineyard': 'كرم عنب',
        'Fishing nets': 'شباك صيد',
        "The king's horses": 'خيول الملك',
      },
    },
    'Finish John\'s line: "And the Word became..."': {
      q: 'كمّل آية يوحنا: «والكلمة صار...»',
      a: {
        'Flesh': 'جسداً',
        'Fire': 'ناراً',
        'Law': 'شريعة',
        'Song': 'ترنيمة',
      },
    },
    'John says God loved the world so much that he gave what?': {
      q: 'إنجيل يوحنا بيقول إنه هكذا أحب الله العالم حتى بذل إيه؟',
      a: {
        'His only Son': 'ابنه الوحيد',
        'The ten commandments': 'الوصايا العشر',
        'A new temple': 'هيكلاً جديداً',
        'A rainbow': 'قوس قزح',
      },
    },
    'Who asked if anything good could come out of Nazareth?': {
      q: 'مين اللي سأل: «أمن الناصرة يمكن أن يكون شيء صالح؟»',
      a: {
        'Nathanael': 'نثنائيل',
        'Thomas': 'توما',
        'Peter': 'بطرس',
        'Judas': 'يهوذا',
      },
    },
    'Which town was Jesus brought up in?': {
      q: 'يسوع اتربى وكبر في أنهي مدينة؟',
      a: {
        'Nazareth': 'الناصرة',
        'Bethlehem': 'بيت لحم',
        'Jerusalem': 'أورشليم',
        'Cana': 'قانا',
      },
    },
    'About how old was Jesus when he began his ministry?': {
      q: 'يسوع كان عنده حوالي كام سنة لما بدأ خدمته؟',
      a: {
        'Thirty': 'حوالي تلاتين سنة',
        'Twenty': 'عشرين سنة',
        'Forty': 'أربعين سنة',
        'Fifty': 'خمسين سنة',
      },
    },
    'Who baptized Jesus?': {
      q: 'مين اللي عمّد يسوع؟',
      a: {
        'John the Baptist': 'يوحنا المعمدان',
        'Peter': 'بطرس',
        'Zechariah': 'زكريا',
        'Andrew': 'أندراوس',
      },
    },
    'What did John the Baptist eat in the wilderness?': {
      q: 'يوحنا المعمدان كان بياكل إيه في البرية؟',
      a: {
        'Locusts and wild honey': 'جراد وعسل بري',
        'Bread and fish': 'عيش وسمك',
        'Figs and olives': 'تين وزيتون',
        'Manna': 'المنّ',
      },
    },
    "What were John the Baptist's clothes made of?": {
      q: 'هدوم يوحنا المعمدان كانت مصنوعة من إيه؟',
      a: {
        "Camel's hair": 'وبر الإبل (شعر الجمال)',
        'Linen': 'كتان',
        'Sheepskin': 'جلد غنم',
        'Palm leaves': 'سعف النخل',
      },
    },
    'Which river was Jesus baptized in?': {
      q: 'يسوع اتعمد في أنهي نهر؟',
      a: {
        'The Jordan': 'نهر الأردن',
        'The Nile': 'نهر النيل',
        'The Euphrates': 'نهر الفرات',
        'The Tigris': 'نهر دجلة',
      },
    },
    "At Jesus' baptism, the Spirit came down like what?": {
      q: 'وقت معمودية يسوع، الروح القدس نزل في هيئة إيه؟',
      a: {
        'A dove': 'حمامة',
        'A flame': 'شعلة نار',
        'An eagle': 'نسر',
        'A cloud': 'سحابة',
      },
    },
    "Which of these does Matthew name as one of Jesus' brothers?": {
      q: 'مين من دول ذكره إنجيل متى كواحد من إخوة يسوع؟',
      a: {
        'James': 'يعقوب',
        'Andrew': 'أندراوس',
        'Philip': 'فيلبس',
        'Stephen': 'إستفانوس',
      },
    },
    'Where did Jesus turn water into wine?': {
      q: 'يسوع حوّل المية لخمر فين؟',
      a: {
        'Cana': 'قانا الجليل',
        'Nazareth': 'الناصرة',
        'Bethlehem': 'بيت لحم',
        'Jericho': 'أريحا',
      },
    },
    'At the wedding in Cana, who told the servants to do whatever Jesus said?': {
      q: 'في فرح قانا الجليل، مين اللي قال للخدام يعملوا كل اللي يسوع يقولهم عليه؟',
      a: {
        'His mother': 'أمه (العذراء مريم)',
        'The groom': 'العريس',
        'Peter': 'بطرس',
        'The host': 'رئيس المتكأ',
      },
    },
    'Which archangel is named in the book of Jude?': {
      q: 'مين رئيس الملايكة اللي اتذكر اسمه في رسالة يهوذا؟',
      a: {
        'Michael': 'ميخائيل',
        'Gabriel': 'جبرائيل',
        'Uriel': 'أوريئيل',
        'Raphael': 'رافائيل',
      },
    },
    "Which gift of the wise men comes first in Matthew's list?": {
      q: 'إيه أول هدية من هدايا المجوس اتذكرت في إنجيل متى؟',
      a: {
        'Gold': 'الدهب',
        'Frankincense': 'اللبان',
        'Myrrh': 'المُر',
        'Silver': 'الفضة',
      },
    },

    // ── FAMILY_TRIVIA (1–100) ──────────────────────────────────────────────────
    'What did God call the dry land in Genesis?': {
      q: 'ربنا سمّى اليابسة إيه في سفر التكوين؟',
      a: {
        'Earth': 'أرض',
        'Heaven': 'سما',
        'Sea': 'بحر',
        'Night': 'ليل',
      },
    },
    'What did God make along with the two great lights in Genesis?': {
      q: 'ربنا خلق إيه كمان مع النورين العظيمين في سفر التكوين؟',
      a: {
        'The stars': 'النجوم',
        'A pillar of smoke': 'عمود دخان',
        'The ark': 'الفُلك',
        'A burning bush': 'العليقة المشتعلة',
      },
    },
    'What job did God give Adam in the garden?': {
      q: 'إيه الشغل اللي ربنا اداه لآدم في الجنة؟',
      a: {
        'Tend and keep it': 'يعملها ويحفظها (يهتم بيها ويحافظ عليها)',
        'Build a tower': 'يبني برج',
        'Make a boat': 'يصنع مركب',
        'Count the stars': 'يعد النجوم',
      },
    },
    'What did Adam give names to?': {
      q: 'آدم سمّى إيه بأساميها؟',
      a: {
        'Animals and birds': 'الحيوانات والطيور',
        'Rivers and mountains': 'الأنهار والجبال',
        'The sun and moon': 'الشمس والقمر',
        'Cities and villages': 'المدن والقرى',
      },
    },
    'What material did Noah use to waterproof the ark?': {
      q: 'نوح طلى الفُلك بإيه من جوه ومن بره عشان يعزله من المية؟',
      a: {
        'Pitch': 'القار (الزفت)',
        'Clay': 'الطين',
        'Sand': 'الرمل',
        'Wool': 'الصوف',
      },
    },
    'How many of his sons went into the ark with Noah?': {
      q: 'كام واحد من ولاد نوح دخلوا معاه الفُلك؟',
      a: {
        'Three': 'تلاتة',
        'Two': 'اتنين',
        'Four': 'أربعة',
        'Seven': 'سبعة',
      },
    },
    'Which bird brought Noah a fresh olive leaf?': {
      q: 'أنهي طير رجع لنوح بورقة زيتون خضرا؟',
      a: {
        'A dove': 'حمامة',
        'A raven': 'غراب',
        'A sparrow': 'عصفور',
        'An eagle': 'نسر',
      },
    },
    'How old was Noah when the flood came?': {
      q: 'نوح كان عنده كام سنة لما جه الطوفان؟',
      a: {
        '600 years old': '600 سنة',
        '60 years old': '60 سنة',
        '100 years old': '100 سنة',
        '300 years old': '300 سنة',
      },
    },
    'What sign did God put in the clouds after the flood?': {
      q: 'إيه العلامة اللي ربنا حطها في السحاب بعد الطوفان؟',
      a: {
        'A rainbow': 'قوس قزح',
        'A ladder': 'سلّم',
        'A golden crown': 'تاج دهب',
        'A shining sword': 'سيف منوّر',
      },
    },
    'What were the builders of Babel trying to make very tall?': {
      q: 'الناس في بابل كانوا بيحاولوا يبنوا إيه عالي جداً يوصل للسما؟',
      a: {
        'A tower': 'برج',
        'A ship': 'سفينة',
        'A wall': 'سور',
        'An altar': 'مذبح',
      },
    },
    'What did God ask Abram to count as a picture of his descendants?': {
      q: 'ربنا طلب من أبرام يعد إيه كصورة لنسله الكتير؟',
      a: {
        'The stars': 'النجوم',
        'His sheep': 'غنمه',
        'The trees': 'الشجر',
        'The hills': 'التلال',
      },
    },
    'What new name did God give Abram?': {
      q: 'إيه الاسم الجديد اللي ربنا اداه لأبرام؟',
      a: {
        'Abraham': 'إبراهيم',
        'Israel': 'إسرائيل',
        'Isaac': 'إسحاق',
        'Joseph': 'يوسف',
      },
    },
    'What did Sarah do when she heard she would have a son?': {
      q: 'سارة عملت إيه لما سمعت إنها هتجيب ولد؟',
      a: {
        'Laughed to herself': 'ضحكت في سرها',
        'Clapped her hands': 'سقفت بإيديها',
        'Played a harp': 'عزفت على القيثارة',
        'Ran to a well': 'جريت على البير',
      },
    },
    "What name did Abraham give Sarah's son?": {
      q: 'إبراهيم سمّى ابن سارة إيه؟',
      a: {
        'Isaac': 'إسحاق',
        'Ishmael': 'إسماعيل',
        'Esau': 'عيسو',
        'Jacob': 'يعقوب',
      },
    },
    "What did Rebekah offer to water for Abraham's servant?": {
      q: 'رفقة عرضت تسقي إيه كمان لعبد إبراهيم؟',
      a: {
        'His camels': 'جماله',
        'His sheep': 'غنمه',
        'His goats': 'معيزه',
        'His horses': 'خيوله',
      },
    },
    'What did Esau sell in exchange for bread and lentil stew?': {
      q: 'عيسو باع إيه مقابل عيش وطبيخ عدس؟',
      a: {
        'His birthright': 'بكوريته',
        'His bow': 'قوسه',
        'His tent': 'خيمته',
        'His sandals': 'حذاءه',
      },
    },
    'What did Jacob see stretching from earth to heaven in a dream?': {
      q: 'يعقوب شاف إيه واصل من الأرض للسما في حلمه؟',
      a: {
        'A stairway or ladder': 'سلّم منصوب للسما',
        'A vine': 'كرمة عنب',
        'A rainbow': 'قوس قزح',
        'A tower': 'برج',
      },
    },
    'How many years did Jacob first serve for Rachel?': {
      q: 'يعقوب اشتغل كام سنة في الأول عشان يتجوز راحيل؟',
      a: {
        'Seven years': 'سبع سنين',
        'Seven days': 'سبع أيام',
        'One year': 'سنة واحدة',
        'Forty years': 'أربعين سنة',
      },
    },
    'What new name was Jacob given?': {
      q: 'إيه الاسم الجديد اللي اتسمى بيه يعقوب؟',
      a: {
        'Israel': 'إسرائيل',
        'Abraham': 'إبراهيم',
        'Joshua': 'يشوع',
        'Benjamin': 'بنيامين',
      },
    },
    "In Joseph's dream, what did his brothers' sheaves do?": {
      q: 'في حلم يوسف، حُزَم القمح بتاعة إخواته عملت إيه؟',
      a: {
        'Bowed to his sheaf': 'سجدت لحزمته',
        'Turned into trees': 'اتحولت لشجر',
        'Floated on water': 'عامت على المية',
        'Caught fire': 'ولعت فيها النار',
      },
    },
    "What job did Joseph have in Pharaoh's plan for the famine?": {
      q: 'إيه كانت مهمة يوسف في خطة فرعون لمواجهة المجاعة؟',
      a: {
        'Store food during good years': 'يخزن القمح والأكل في سنين الشبع',
        'Build more ships': 'يبني سفن أكتر',
        'Plant olive groves': 'يزرع شجر زيتون',
        'Dig a new river': 'يحفر نهر جديد',
      },
    },
    "What did Joseph put in Benjamin's sack?": {
      q: 'يوسف حط إيه في شوال بنيامين؟',
      a: {
        'His silver cup': 'طاسه (كاسه) الفضة',
        'A golden crown': 'تاج دهب',
        'A scroll': 'دَرْج مكتوب',
        'His ring': 'خاتمه',
      },
    },
    "What did Moses' mother make into a floating basket?": {
      q: 'أم موسى عملت السلة اللي بتعوم على المية من إيه؟',
      a: {
        'Papyrus reeds': 'ورق البردي',
        'Cedar wood': 'خشب أرز',
        'Wool cloth': 'قماش صوف',
        'Clay bricks': 'طوب لبن',
      },
    },
    "Who found Moses' basket by the river?": {
      q: 'مين اللي لقى سلة موسى عند النهر؟',
      a: {
        "Pharaoh's daughter": 'بنت فرعون',
        'Miriam': 'مريم أخت موسى',
        'Aaron': 'هارون',
        'Jethro': 'يثرون',
      },
    },
    'What was unusual about the bush Moses saw?': {
      q: 'إيه الحاجة الغريبة في العليقة اللي موسى شافها؟',
      a: {
        'It burned without being consumed': 'كانت مولعة بالنار ومش بتتحرق',
        'It grew silver leaves': 'طلع لها ورق فضة',
        'It floated in the air': 'كانت طايرة في الهوا',
        'It sang a song': 'كانت بتغني ترنيمة',
      },
    },
    'What did God tell Moses to take off at the burning bush?': {
      q: 'ربنا قال لموسى يقلع إيه عند العليقة المشتعلة؟',
      a: {
        'His sandals': 'حذاءه من رجليه',
        'His cloak': 'عبايته',
        'His belt': 'حزامه',
        'His turban': 'عمامته',
      },
    },
    'What instrument did Miriam play after crossing the sea?': {
      q: 'مريم أخت موسى عزفت على آلة إيه بعد عبور البحر؟',
      a: {
        'A tambourine': 'الدُف',
        'A harp': 'القيثارة',
        'A trumpet': 'البوق',
        'A flute': 'الناي',
      },
    },
    'What did the Israelites call the bread from heaven?': {
      q: 'شعب بني إسرائيل سمّوا الخبز اللي نزل من السما إيه؟',
      a: {
        'Manna': 'المنّ',
        'Grapes': 'عنب',
        'Lentils': 'عدس',
        'Figs': 'تين',
      },
    },
    'How many days each week could the Israelites gather manna?': {
      q: 'كام يوم في الأسبوع كان الشعب بيجمعوا فيه المنّ؟',
      a: {
        'Six': 'ست أيام',
        'Five': 'خمس أيام',
        'Seven': 'سبع أيام',
        'One': 'يوم واحد',
      },
    },
    'What did God give Moses on two stone tablets?': {
      q: 'ربنا ادى موسى إيه مكتوب على لوحين الحجر؟',
      a: {
        'The Ten Commandments': 'الوصايا العشر',
        'A map of Egypt': 'خريطة مصر',
        'A list of kings': 'قايمة بالملوك',
        'A song for Miriam': 'ترنيمة لمريم',
      },
    },
    'What fruit did the spies carry on a pole between two men?': {
      q: 'إيه الفاكهة اللي الجواسيس شالوها على عصاية بين راجلين؟',
      a: {
        'A cluster of grapes': 'عنقود عنب كبير',
        'A bunch of bananas': 'سباطة موز',
        'A basket of olives': 'سلة زيتون',
        'A branch of figs': 'فرع تين',
      },
    },
    'Who took over leadership after Moses?': {
      q: 'مين اللي استلم قيادة الشعب بعد موسى؟',
      a: {
        'Joshua': 'يشوع',
        'Caleb': 'كالب',
        'Gideon': 'جدعون',
        'Samuel': 'صموئيل',
      },
    },
    'What did Rahab tie in her window as a sign?': {
      q: 'راحاب ربطت إيه في شباك بيتها كعلامة؟',
      a: {
        'A scarlet cord': 'حبل قرمزي (أحمر)',
        'A white cloth': 'قماشة بيضا',
        'A golden ribbon': 'شريطة دهبي',
        'A green branch': 'فرع أخضر',
      },
    },
    'How many times did the people march around Jericho on the seventh day?': {
      q: 'الشعب لفوا حوالين سور أريحا كام مرة في اليوم السابع؟',
      a: {
        'Seven': 'سبع مرات',
        'One': 'مرة واحدة',
        'Three': 'تلات مرات',
        'Twelve': 'اتناشر مرة',
      },
    },
    'What did Gideon ask to be wet while the ground stayed dry?': {
      q: 'جدعون طلب إيه يكون مبلول بالندى والأرض كلها ناشفة؟',
      a: {
        'A wool fleece': 'جزة الصوف',
        'His cloak': 'عبايته',
        'A stone': 'حجر',
        'A basket': 'سلة',
      },
    },
    "How many men were left in Gideon's army after the drinking test?": {
      q: 'اتبقى كام راجل في جيش جدعون بعد اختبار شرب المية؟',
      a: {
        '300': '300 راجل',
        '30': '30 راجل',
        '3,000': '3,000 راجل',
        '30,000': '30,000 راجل',
      },
    },
    "What unusual items did Gideon's men carry with their trumpets?": {
      q: 'رجالة جدعون شالوا إيه غير مألوف مع الأبواق؟',
      a: {
        'Empty jars with torches inside': 'جرار فاضية جواها مصابيح نار',
        'Baskets of fish': 'سلال سمك',
        'Bowls of flour': 'أطباق دقيق',
        'Strings of bells': 'حبال أجراس',
      },
    },
    'Where was young Samuel lying when God called him?': {
      q: 'الصبي صموئيل كان نايم فين لما ربنا نادى عليه؟',
      a: {
        "In the Lord's temple": 'في هيكل الرب',
        'In a boat': 'في مركب',
        'Under an oak tree': 'تحت شجرة بلوط',
        'On a city wall': 'فوق سور المدينة',
      },
    },
    'What did David pick up from the brook before facing Goliath?': {
      q: 'داود نقّى إيه من الوادي قبل ما يواجه جليات؟',
      a: {
        'Five smooth stones': 'خمس حجارة ملساء (ناعمة)',
        'Seven reeds': 'سبع أعواد قصب',
        'Three sticks': 'تلات عصيان',
        'Twelve shells': 'اتناشر قوقعة',
      },
    },
    "What did Samuel's mother bring him each year?": {
      q: 'أم صموئيل كانت بتجيبله إيه معاها كل سنة؟',
      a: {
        'A little robe': 'جبّة صغيرة (رداء صغير)',
        'A bronze shield': 'ترس نحاس',
        'A basket of figs': 'سلة تين',
        'A new harp': 'قيثارة جديدة',
      },
    },
    'What did Solomon ask God for to help him lead?': {
      q: 'سليمان طلب إيه من ربنا عشان يساعده يحكم الشعب؟',
      a: {
        'An understanding heart': 'قلب فهيم وحكيم',
        'More horses': 'خيول أكتر',
        'A bigger palace': 'قصر أكبر',
        'A longer crown': 'تاج أطول',
      },
    },
    'Beside which brook did Elijah stay before visiting the widow?': {
      q: 'إيليا قعد جنب نهر (وادي) إيه قبل ما يروح للأرملة؟',
      a: {
        'Cherith': 'نهر كريث',
        'Kidron': 'وادي قدرون',
        'Jabbok': 'نهر يبوق',
        'Arnon': 'نهر أرنون',
      },
    },
    "What did the widow's flour and oil do during the famine?": {
      q: 'حصل إيه للدقيق والزيت اللي عند الأرملة وقت المجاعة؟',
      a: {
        'They did not run out': 'ما خلصوش أبداً',
        'They turned into honey': 'اتحولوا لعسل',
        'They filled the sea': 'ملوا البحر',
        'They disappeared at once': 'اختفوا في ساعتها',
      },
    },
    'What happened to the borrowed axe head when Elisha threw a stick into the water?': {
      q: 'حصل إيه لحديدة الفأس المستعارة لما أليشع رمى عود خشب في المية؟',
      a: {
        'It floated': 'عامت على وش المية',
        'It turned to gold': 'اتحولت لدهب',
        'It split in two': 'اتقسمت نصين',
        'It sank deeper': 'غرقت لتحت أكتر',
      },
    },
    'How many times did Naaman wash in the Jordan?': {
      q: 'نعمان اغتسل (غطس) كام مرة في نهر الأردن؟',
      a: {
        'Seven': 'سبع مرات',
        'Three': 'تلات مرات',
        'Ten': 'عشر مرات',
        'Twelve': 'اتناشر مرة',
      },
    },
    "What did Daniel ask to eat instead of the king's food?": {
      q: 'دانيال طلب ياكل إيه بدل أكل الملك؟',
      a: {
        'Vegetables and water': 'بقول (خضار) ومية',
        'Bread and honey': 'عيش وعسل',
        'Fish and milk': 'سمك ولبن',
        'Meat and wine': 'لحمة وخمر',
      },
    },
    'How often did Daniel pray each day in Daniel 6?': {
      q: 'دانيال كان بيصلي كام مرة كل يوم في دانيال 6؟',
      a: {
        'Three times': 'تلات مرات',
        'Once': 'مرة واحدة',
        'Seven times': 'سبع مرات',
        'Twelve times': 'اتناشر مرة',
      },
    },
    'How many people did the king see walking in the fiery furnace?': {
      q: 'الملك شاف كام شخص ماشيين جوه أتون النار؟',
      a: {
        'Four': 'أربعة',
        'Two': 'اتنين',
        'Three': 'تلاتة',
        'Seven': 'سبعة',
      },
    },
    'Which city did God first tell Jonah to go to?': {
      q: 'ربنا قال ليونان في الأول يروح أنهي مدينة؟',
      a: {
        'Nineveh': 'نينوى',
        'Jerusalem': 'أورشليم',
        'Damascus': 'دمشق',
        'Bethlehem': 'بيت لحم',
      },
    },
    'What grew over Jonah to give him shade?': {
      q: 'إيه اللي طلع فوق يونان عشان يضلّل عليه؟',
      a: {
        'A vine': 'يقطينة (نبات مضلّل)',
        'A stone roof': 'سقف حجر',
        'A cedar house': 'بيت خشب أرز',
        'A tent': 'خيمة',
      },
    },
    'Where did Jesus tell the crowd to sit before he shared the five loaves?': {
      q: 'يسوع طلب من الجموع يقعدوا فين قبل ما يبارك الخمس خبزات؟',
      a: {
        'On the grass': 'على العشب',
        'Inside the temple': 'جوه الهيكل',
        'On boats': 'على المراكب',
        'In a palace': 'في قصر',
      },
    },
    'How many loaves did the boy have before Jesus fed the crowd?': {
      q: 'الولد الصغير كان معاه كام رغيف قبل ما يسوع يشبّع الجموع؟',
      a: {
        'Five': 'خمس أرغفة',
        'Two': 'رغيفين',
        'Seven': 'سبع أرغفة',
        'Twelve': 'اتناشر رغيف',
      },
    },
    'What kind of loaves did the boy bring?': {
      q: 'الأرغفة اللي كانت مع الولد كانت معمولـة من إيه؟',
      a: {
        'Barley loaves': 'خبز شعير',
        'Wheat loaves': 'خبز قمح',
        'Rye loaves': 'خبز شوفان',
        'Rice loaves': 'خبز رز',
      },
    },
    'What was Jesus doing in the boat when the storm came?': {
      q: 'يسوع كان بيعمل إيه في المركب لما قامت العاصفة؟',
      a: {
        'Sleeping': 'نايم',
        'Cooking': 'بيحضر أكل',
        'Mending a net': 'بيصلح الشبكة',
        'Reading a scroll': 'بيقرا في دَرْج',
      },
    },
    'What did Jesus say to the storm?': {
      q: 'يسوع قال إيه للعاصفة والبحر؟',
      a: {
        'Peace, be still': 'اسكت، ابكم! (سلام، اهدأ)',
        'Row harder': 'جدفوا أسرع',
        'Build a bigger boat': 'ابنوا مركب أكبر',
        'Wait until morning': 'استنوا للصبح',
      },
    },
    'Which disciple began walking on the water toward Jesus?': {
      q: 'مين التلميذ اللي مشي على المية رايح ناحية يسوع؟',
      a: {
        'Peter': 'بطرس',
        'John': 'يوحنا',
        'Thomas': 'توما',
        'Philip': 'فيلبس',
      },
    },
    'What did Jesus do for the children brought to him in Mark 10?': {
      q: 'يسوع عمل إيه للأطفال اللي جابوهم له في مرقس 10؟',
      a: {
        'Took them in his arms and blessed them': 'أخدهم في حضنه وباركهم',
        'Sent them to find a coin': 'بعتهم يدوروا على عملة',
        'Asked them to count fish': 'طلب منهم يعدوا السمك',
        'Told them to climb a tree': 'قالهم يطلعوا فوق شجرة',
      },
    },
    'How much did Zacchaeus promise to repay anyone he had cheated?': {
      q: 'زكا وعد يرد قد إيه لأي حد ظلمه؟',
      a: {
        'Four times as much': 'أربعة أضعاف',
        'Twice as much': 'الضعف (مرتين)',
        'Exactly the same amount': 'نفس المبلغ بالظبط',
        'Ten times as much': 'عشر أضعاف',
      },
    },
    'Why did Zacchaeus climb a tree?': {
      q: 'ليه زكا طلع فوق الشجرة؟',
      a: {
        'He was short and could not see over the crowd': 'عشان كان قصير ومش عارف يشوف من الزحمة',
        'He was picking fruit': 'كان بيقطف فاكهة',
        'He was hiding from birds': 'كان مستخبي من الطيور',
        'He wanted to build a house': 'كان عايز يبني بيت',
      },
    },
    'What did Zacchaeus promise to give to the poor?': {
      q: 'زكا وعد يدي إيه للفقراء؟',
      a: {
        'Half his possessions': 'نص أمواله',
        'One loaf': 'رغيف واحد',
        'A fishing boat': 'مركب صيد',
        'A single coin': 'عملة واحدة',
      },
    },
    'How many people carried the man on a mat to Jesus in Mark 2?': {
      q: 'كام واحد شالوا الراجل المفلوج على فراشه وجابوه ليسوع في مرقس 2؟',
      a: {
        'Four': 'أربعة',
        'Two': 'اتنين',
        'Seven': 'سبعة',
        'Twelve': 'اتناشر',
      },
    },
    'What did Jesus tell the healed man to pick up?': {
      q: 'يسوع قال للراجل بعد ما شفاه يشيل إيه؟',
      a: {
        'His mat': 'سريره (فراشه)',
        'A basket': 'سلة',
        'A net': 'شبكة',
        'A water jar': 'جرة مية',
      },
    },
    'How many healed men returned to thank Jesus in Luke 17?': {
      q: 'كام واحد من العشرة البرص اللي خفوا رجع يشكر يسوع في لوقا 17؟',
      a: {
        'One': 'واحد بس',
        'Two': 'اتنين',
        'Five': 'خمسة',
        'Ten': 'العشرة كلهم',
      },
    },
    "What did the father give his returning son in Jesus' parable?": {
      q: 'الأب ادى ابنه الراجع إيه في مَثَل يسوع عن الابن الضال؟',
      a: {
        'A robe, a ring and sandals': 'الحُلة الأولى وخاتم وحذاء',
        'A fishing net': 'شبكة صيد',
        'A walking stick': 'عصاية مشي',
        'A bag of seed': 'كيس بذور',
      },
    },
    'What job was the lost son doing before he came home?': {
      q: 'الابن الضال كان بيشتغل إيه قبل ما يرجع لبيت أبوه؟',
      a: {
        'Feeding pigs': 'بيرعى ويأكّل الخنازير',
        'Keeping sheep': 'بيرعى الغنم',
        'Planting olives': 'بيزرع زيتون',
        'Building boats': 'بيبني مراكب',
      },
    },
    'How many sheep did the shepherd leave to look for the lost one?': {
      q: 'الراعي ساب كام خروف عشان يروح يدور على الخروف الضال؟',
      a: {
        'Ninety-nine': 'تسعة وتسعين',
        'Nine': 'تسعة',
        'Forty': 'أربعين',
        'Twelve': 'اتناشر',
      },
    },
    'What did the woman use to search for her lost coin?': {
      q: 'الست ولعت إيه عشان تدور على الدرهم المفقود؟',
      a: {
        'A lamp': 'سراج (مصباح)',
        'A fishing net': 'شبكة صيد',
        'A telescope': 'تليسكوب',
        'A ladder': 'سلّم',
      },
    },
    "What did the good Samaritan pour on the injured man's wounds?": {
      q: 'السامري الصالح حط إيه على جروح الراجل المصاب؟',
      a: {
        'Oil and wine': 'زيت وخمر',
        'Milk and honey': 'لبن وعسل',
        'Water and salt': 'مية وملح',
        'Flour and oil': 'دقيق وزيت',
      },
    },
    "What did Martha's sister Mary do while Jesus visited?": {
      q: 'مريم أخت مرثا عملت إيه وقت زيارة يسوع لبيتهم؟',
      a: {
        'Sat at his feet and listened': 'قعدت عند رجليه تسمع كلامه',
        'Climbed a tree': 'طلعت فوق شجرة',
        'Went fishing': 'راحت تصطاد',
        'Slept in a boat': 'نامت في مركب',
      },
    },
    'Who came to speak with Jesus at night in John 3?': {
      q: 'مين اللي جه يكلم يسوع بالليل في يوحنا 3؟',
      a: {
        'Nicodemus': 'نيقوديموس',
        'Zacchaeus': 'زكا',
        'Cornelius': 'كرنيليوس',
        'Barnabas': 'برنابا',
      },
    },
    'What did Jesus ask the Samaritan woman to give him?': {
      q: 'يسوع طلب إيه من المرأة السامرية؟',
      a: {
        'A drink': 'يشرب مية',
        'A loaf of bread': 'رغيف عيش',
        'A coin': 'عملة',
        'A place to sleep': 'مكان يبات فيه',
      },
    },
    'Where did Jesus tell the man to wash after putting mud on his eyes?': {
      q: 'يسوع قال للراجل المولود أعمى يروح يغتسل فين بعد ما طلى عينيه بالطين؟',
      a: {
        'The pool of Siloam': 'بركة سلوام',
        'The Jordan River': 'نهر الأردن',
        'The Sea of Galilee': 'بحر الجليل',
        'The pool of Bethesda': 'بركة بيت حسدا',
      },
    },
    'How many days had Lazarus been in the tomb when Jesus arrived?': {
      q: 'لعازر كان بقاله كام يوم في القبر لما يسوع وصل؟',
      a: {
        'Four': 'أربع أيام',
        'One': 'يوم واحد',
        'Two': 'يومين',
        'Seven': 'سبع أيام',
      },
    },
    'Which follower said he would not believe unless he saw the nail marks?': {
      q: 'مين التلميذ اللي قال مش هآمن غير لما أشوف أثر المسامير؟',
      a: {
        'Thomas': 'توما',
        'Andrew': 'أندراوس',
        'Philip': 'فيلبس',
        'Matthew': 'متى',
      },
    },
    'Which side of the boat did Jesus tell the disciples to cast their net on?': {
      q: 'يسوع قال للتلاميذ يرموا الشبكة من أنهي جنب في المركب؟',
      a: {
        'The right side': 'الجانب اليمين',
        'The left side': 'الجانب الشمال',
        'The front': 'قدام المركب',
        'The back': 'ورا المركب',
      },
    },
    "How many fish were in the disciples' large catch in John 21?": {
      q: 'كان فيه كام سمكة كبيرة في صيد التلاميذ العجيب في يوحنا 21؟',
      a: {
        '153': '153 سمكة',
        '12': '12 سمكة',
        '70': '70 سمكة',
        '100': '100 سمكة',
      },
    },
    'Which disciple ran to the tomb with Peter?': {
      q: 'مين التلميذ اللي جري للقبر مع بطرس؟',
      a: {
        'The disciple Jesus loved': 'التلميذ اللي كان يسوع بيحبه',
        'Matthew': 'متى',
        'Thomas': 'توما',
        'Philip': 'فيلبس',
      },
    },
    'Who sat at the tax booth when Jesus called him in Matthew 9?': {
      q: 'مين اللي كان قاعد عند مكان الجباية (الضرايب) لما يسوع دعاه في متى 9؟',
      a: {
        'Matthew': 'متى',
        'Andrew': 'أندراوس',
        'Thomas': 'توما',
        'James': 'يعقوب',
      },
    },
    "What was Andrew's brother's name?": {
      q: 'أخو أندراوس كان اسمه إيه؟',
      a: {
        'Simon Peter': 'سمعان بطرس',
        'James': 'يعقوب',
        'Philip': 'فيلبس',
        'Thomas': 'توما',
      },
    },
    "In Jesus' parable, where did the wise man build his house?": {
      q: 'في مَثَل يسوع، الراجل العاقل بنى بيته فين؟',
      a: {
        'On rock': 'على الصخر',
        'On sand': 'على الرمل',
        'In a tree': 'فوق شجرة',
        'On a boat': 'فوق مركب',
      },
    },
    "In Jesus' parable, which tiny seed grew into a large garden plant?": {
      q: 'في مَثَل يسوع، أنهي بذرة صغيرة خالص كبرت وبقت شجرة كبيرة؟',
      a: {
        'A mustard seed': 'حبة الخردل',
        'A grape seed': 'بذرة عنب',
        'An olive stone': 'بذرة زيتون',
        'A fig seed': 'بذرة تين',
      },
    },
    'What did Jesus compare the kingdom to in dough?': {
      q: 'يسوع شبّه ملكوت السماوات بإيه بيتحط في العجين؟',
      a: {
        'Yeast': 'خميرة',
        'Salt': 'ملح',
        'Oil': 'زيت',
        'Water': 'مية',
      },
    },
    'What did Jesus tell his followers to be toward their enemies?': {
      q: 'يسوع وصّى أتباعه يكونوا إزاي مع أعدائهم؟',
      a: {
        'Loving': 'يحبوا أعداءهم',
        'Silent': 'ساكتين',
        'Boastful': 'متفاخرين',
        'Jealous': 'غيورين',
      },
    },
    'What did Jesus do before giving the loaves to the crowd?': {
      q: 'يسوع عمل إيه قبل ما يوزع الأرغفة على الجموع؟',
      a: {
        'Gave thanks': 'شكر ربنا',
        'Sold them': 'باعهم',
        'Hid them': 'خباهم',
        'Counted coins': 'عد الفلوس',
      },
    },
    'What appeared above the disciples at Pentecost?': {
      q: 'إيه اللي ظهر فوق التلاميذ في يوم الخمسين؟',
      a: {
        'Tongues like fire': 'ألسنة زي النار',
        'A rainbow': 'قوس قزح',
        'An olive branch': 'غصن زيتون',
        'A cloud of dust': 'سحابة تراب',
      },
    },
    'How many people joined the believers on the day described in Acts 2?': {
      q: 'كام شخص انضم للمؤمنين في اليوم المذكور في أعمال الرسل 2؟',
      a: {
        'About 3,000': 'حوالي 3,000 نفس',
        'About 30': 'حوالي 30 نفس',
        'About 300': 'حوالي 300 نفس',
        'About 12,000': 'حوالي 12,000 نفس',
      },
    },
    'What did the first believers share with one another?': {
      q: 'المؤمنين الأوائل كانوا بيتشاركوا إيه مع بعض؟',
      a: {
        'Their possessions': 'كل ممتلكاتهم وحاجتهم',
        'Only their names': 'أساميهم بس',
        'Only their sandals': 'أحذيتهم بس',
        'Only their tools': 'أدواتهم بس',
      },
    },
    'What did Dorcas make for others?': {
      q: 'طابيثا (غزالة) كانت بتخيط وتعمل إيه للناس؟',
      a: {
        'Coats and garments': 'أقمصة وثياب',
        'Fishing boats': 'مراكب صيد',
        'Clay jars': 'جرار فخار',
        'Trumpets': 'أبواق',
      },
    },
    "What was Cornelius' job?": {
      q: 'كرنيليوس كان بيشتغل إيه؟',
      a: {
        'A centurion': 'قائد مئة (ضابط روماني)',
        'A tentmaker': 'صانع خيام',
        'A fisherman': 'صياد سمك',
        'A farmer': 'مزارع',
      },
    },
    'Who met an Ethiopian traveler reading Isaiah?': {
      q: 'مين اللي قابل المسافر الحبشي وهو بيقرا سفر إشعياء؟',
      a: {
        'Philip': 'فيلبس',
        'Peter': 'بطرس',
        'Barnabas': 'برنابا',
        'Silas': 'سيلا',
      },
    },
    'Who was singing hymns with Paul in prison?': {
      q: 'مين اللي كان بيصلي ويسبح مع بولس في السجن؟',
      a: {
        'Silas': 'سيلا',
        'Peter': 'بطرس',
        'Philip': 'فيلبس',
        'Stephen': 'إستفانوس',
      },
    },
    'What did Lydia sell?': {
      q: 'ليدية كانت بتبيع إيه؟',
      a: {
        'Purple cloth': 'الأرجوان (قماش أرجواني غالي)',
        'Fish': 'سمك',
        'Pottery': 'فخار',
        'Spices': 'توابل',
      },
    },
    'What job did Paul share with Aquila and Priscilla?': {
      q: 'إيه الصنعة اللي بولس اشتغلها مع أكيلا وبريسكلا؟',
      a: {
        'Tentmaking': 'صناعة الخيام',
        'Carpentry': 'النجارة',
        'Fishing': 'صيد السمك',
        'Shepherding': 'رعي الغنم',
      },
    },
    'Who fell asleep while Paul spoke for a long time?': {
      q: 'مين الشاب اللي غلبه النوم وبولس بيتكلم لوقت طويل؟',
      a: {
        'Eutychus': 'أفتيخوس',
        'Timothy': 'تيموثاوس',
        'Titus': 'تيطس',
        'Silas': 'سيلا',
      },
    },
    'What did Paul and the others use to reach land after the ship broke apart?': {
      q: 'بولس واللي معاه استخدموا إيه عشان يوصلوا للشط بعد ما السفينة اتكسرت؟',
      a: {
        'Planks and pieces of the ship': 'ألواح وقطع خشب من السفينة',
        'Chariots': 'مركبات خيل',
        'Fishing baskets': 'سلال صيد',
        'Stone steps': 'سلالم حجر',
      },
    },
    'Which island welcomed Paul after the shipwreck?': {
      q: 'أنهي جزيرة استقبلت بولس والركاب بعد غرق السفينة؟',
      a: {
        'Malta': 'مالطة',
        'Crete': 'كريت',
        'Cyprus': 'قبرص',
        'Patmos': 'بطمس',
      },
    },
    'What did Paul say love is at the start of 1 Corinthians 13:4?': {
      q: 'بولس وصف المحبة بإيه في بداية كورنثوس الأولى 13: 4؟',
      a: {
        'Patient and kind': 'تتأنى وترفق (صبورة وحنينة)',
        'Loud and proud': 'صوتها عالي ومتكبرة',
        'Quick to anger': 'سريعة الغضب',
        'Always boastful': 'دايماً بتتفاخر',
      },
    },
    'Which is listed among the fruit of the Spirit?': {
      q: 'أنهي صفة من دول من ثمر الروح؟',
      a: {
        'Kindness': 'اللطف',
        'Jealousy': 'الغيرة',
        'Boasting': 'التفاخر',
        'Quarreling': 'الخصام',
      },
    },
    'What does James say people should be quick to do?': {
      q: 'رسالة يعقوب بتقول إن كل إنسان لازم يكون مسرع في إيه؟',
      a: {
        'Listen': 'الاستماع',
        'Speak': 'الكلام',
        'Become angry': 'الغضب',
        'Boast': 'التفاخر',
      },
    },
    'What does Philippians tell believers to do always in the Lord?': {
      q: 'رسالة فيلبي بتوصي المؤمنين يعملوا إيه في الرب كل حين؟',
      a: {
        'Rejoice': 'افرحوا',
        'Worry': 'اقلقوا',
        'Argue': 'اتجادلوا',
        'Complain': 'اتذمروا',
      },
    },

    // ── FUN_TRIVIA (1–40) ──────────────────────────────────────────────────────
    'Balaam had an unexpected conversation with which animal?': {
      q: 'بلعام دخل في حوار غير متوقع خالص مع أنهي حيوان؟',
      a: {
        'His donkey': 'حمارته (الأتان)',
        'A polite giraffe': 'زرافة مؤدبة',
        'A gossiping goldfish': 'سمكة دهبية رغّاية',
        'A singing camel': 'جمل بيغني',
      },
      note: 'ربنا فتح بُق الأتان (الحمارة) فاتكلمت مع بلعام.',
    },
    'During one of the plagues, what hopped into Egyptian ovens?': {
      q: 'في ضربة من ضربات مصر، إيه اللي نط دخل جوه الأفران؟',
      a: {
        'Frogs': 'ضفادع',
        'Tiny bakers': 'خبازين صغننين',
        'Chocolate rabbits': 'أرانب شوكولاتة',
        'Rubber ducks': 'بط لعبة كاوتش',
      },
      note: 'الكتاب بيقول إن الضفادع دخلت البيوت وأوض النوم والأفران والمعاجن.',
    },
    'Esau was so hungry that he traded his birthright for what meal?': {
      q: 'عيسو من كتر الجوع باع بكوريته مقابل أكلة إيه؟',
      a: {
        'Bread and lentil stew': 'عيش وطبيخ عدس',
        'A mountain of pancakes': 'جبل بان كيك',
        'A giant birthday cake': 'تورتة عيد ميلاد عملاقة',
        'A cheese sandwich with wings': 'ساندوتش جبنة بجناحات',
      },
      note: 'يعقوب ادى عيسو خبز وطبيخ عدس بعد ما اتفقوا.',
    },
    'How did Jacob describe his brother Esau’s skin?': {
      q: 'يعقوب وصف جلد أخوه عيسو بإيه؟',
      a: {
        'Hairy': 'أشعر (مليان شعر)',
        'Covered in polka dots': 'منقّط نقط مدورة',
        'Bright blue': 'لونه أزرق فاقع',
        'Made of feathers': 'مغطى بالريش',
      },
      note: 'يعقوب قال إن أخوه عيسو راجل أشعر وهو راجل أملس.',
    },
    'In the baker’s dream, where were the birds helping themselves to food?': {
      q: 'في حلم رئيس الخبازين، الطيور كانت بتاكل المخبوزات منين؟',
      a: {
        'A basket on his head': 'من سلة فوق راسه',
        'A tiny bird restaurant': 'مطعم صغنن للعصافير',
        'A refrigerator in a tree': 'تلاجة فوق الشجرة',
        'A royal lunchbox on wheels': 'لانش بوكس ملكي بعجل',
      },
      note: 'رئيس الخبازين حلم إن الطيور بتاكل من السلة اللي فوق راسه.',
    },
    'Gideon squeezed his wet fleece and filled what?': {
      q: 'جدعون عصر جزة الصوف المبلولة وملا منها إيه؟',
      a: {
        'A bowl with water': 'طبق مليان مية',
        'A swimming pool with lemonade': 'حمام سباحة ليمونادة',
        'A bucket with popcorn': 'جردل فشار',
        'A teapot with feathers': 'براد شاي مليان ريش',
      },
      note: 'الندى اللي كان في جزة الصوف ملا طبق كامل مية لما جدعون عصرها.',
    },
    'Gideon’s water test compared some drinkers to which animal?': {
      q: 'اختبار شرب المية مع جدعون شبّه بعض اللي شربوا بأنهي حيوان؟',
      a: {
        'A dog': 'الكلب',
        'A tap-dancing elephant': 'فيل بيرقص',
        'A hiccupping penguin': 'بطريق عنده زغطة',
        'A surfing rabbit': 'أرنب راكب أمواج',
      },
      note: 'الآية شبّهت اللي بيلغوا المية بلسانهم زي ما بيلغ الكلب.',
    },
    'Which birds delivered Elijah’s breakfast and dinner?': {
      q: 'أنهي طيور كانت بتوصل الفطار والعشا لإيليا دليفري؟',
      a: {
        'Ravens': 'الغربان',
        'Penguins with trays': 'بطاريق شايلة صواني',
        'Flamingos in aprons': 'فلامنجو لابسين مريلة مطبخ',
        'Parrots on scooters': 'بغبغانات راكبة سكوتر',
      },
      note: 'الغربان كانت بتجيب لإيليا خبز ولحمة الصبح وبالليل.',
    },
    'Elijah woke up to an angel and which ready-made snack?': {
      q: 'إيليا صحي من النوم لقى ملاك وإيه جاهز يتاكل جنبه؟',
      a: {
        'A baked cake and water': 'كعكة مخبوزة على الجمر وكوز مية',
        'A pizza and milkshake': 'بيتزا وميلك شيك',
        'A bag of jelly beans': 'كيس جيلي وبونبوني',
        'A tower of ice cream': 'برج آيس كريم',
      },
      note: 'إيليا لقى عند راسه كعكة مخبوزة على الجمر وكوز مية.',
    },
    'What borrowed tool part did Elisha make float?': {
      q: 'إيه الأداة المستعارة اللي وقعت في المية وأليشع خلاها تعوم؟',
      a: {
        'An iron axe head': 'حديدة فأس',
        'A rubber hammer': 'شاكوش كاوتش',
        'A wooden screwdriver': 'مفك خشب',
        'A giant paper clip': 'دبوس ورق عملاق',
      },
      note: 'بعد ما حديدة الفأس وقعت في المية، أليشع خلى الحديد يعوم على الوش.',
    },
    'Jonah’s unusual three-night accommodation was inside what?': {
      q: 'يونان قضى تلات ليالي عجيبة جداً جوه إيه؟',
      a: {
        'A huge fish': 'حوت عظيم (سمكة ضخمة)',
        'A submarine hotel': 'فندق غواصة',
        'A giant teapot': 'براد شاي عملاق',
        'A floating cupboard': 'دولاب عايم على المية',
      },
      note: 'النص بيقول إن ربنا أعد حوت عظيم يبتلع يونان.',
    },
    'What tiny creature chewed the plant that shaded Jonah?': {
      q: 'إيه الكائن الصغير خالص اللي أكل اليقطينة اللي كانت مضلّلة على يونان؟',
      a: {
        'A worm': 'دودة',
        'A miniature lawnmower': 'مكنة قص نجيلة صغننة',
        'A hungry toy robot': 'روبوت لعبة جعان',
        'A caterpillar with scissors': 'يرقة ماسكة مقص',
      },
      note: 'ربنا أعد دودة ضربت اليقطينة لحد ما نشفت ودبلت.',
    },
    'Proverbs sends a lazy person to study which tiny worker?': {
      q: 'سفر الأمثال بيبعت الكسلان يتعلم النشاط من أنهي كائن شغيل؟',
      a: {
        'An ant': 'النملة',
        'A butterfly accountant': 'فراشة محاسبة',
        'A beetle in a necktie': 'خنفسة لابسة كرافتة',
        'A snail with a stopwatch': 'قوقعة ماسكة ساعة إيقاف',
      },
      note: 'النملة بتخزن أكلها في الصيف من غير ما تحتاج قائد أو مشرف عليها.',
    },
    'In Proverbs, a lazy person turning in bed is compared to what?': {
      q: 'في سفر الأمثال، الكسلان وهو بيتقلب على سريره متشبّه بإيه؟',
      a: {
        'A door turning on hinges': 'باب بيلف على مفصلاته',
        'A spinning pizza': 'بيتزا بتلف في الهوا',
        'A dancing wardrobe': 'دولاب بيرقص',
        'A runaway wheelbarrow': 'عربية يد جارية لوحدها',
      },
      note: 'الآية بتشبّه الكسلان على فراشه بالباب اللي رايح جاي على مفصلاته في مكانه.',
    },
    'What wild excuse does a lazy person give for staying indoors in Proverbs?': {
      q: 'إيه الحجة العجيبة اللي بيقولها الكسلان في سفر الأمثال عشان مايخرجش من البيت؟',
      a: {
        'There is a lion outside': 'فيه أسد بره في الشارع!',
        'The pavement is made of jelly': 'الرصيف بقى جيلي!',
        'My shoes turned into ducks': 'جزمتي اتحولت لبط!',
        'The clouds stole my socks': 'السحاب سرق شراباتي!',
      },
      note: 'الكسلان بيتحجج ويقول: فيه أسد بره في الشوارع!',
    },
    'Where was Saul hiding when the people were looking for him?': {
      q: 'شاول كان مستخبي فين لما الشعب قعدوا يدوروا عليه؟',
      a: {
        'Among the baggage': 'بين الأمتعة والشنط',
        'Inside a giant sandwich': 'جوه ساندوتش عملاق',
        'Behind a dancing camel': 'ورا جمل بيرقص',
        'In a royal laundry basket': 'في سبت الغسيل الملكي',
      },
      note: 'لما دوروا على شاول ومالقوهوش، الرب قال إنه مستخبي بين الأمتعة.',
    },
    'What did David do with Saul’s armor after trying to move in it?': {
      q: 'داود عمل إيه بدرع وسلاح شاول بعد ما جرّب يمشي بيهم؟',
      a: {
        'Took it off': 'قلعهم من عليه',
        'Added roller skates': 'ركّب لهم باتيناج بعجل',
        'Painted it pink': 'دهنهم لون بمبي',
        'Asked for a matching handbag': 'طلب شنطة إيد طقم معاهم',
      },
      note: 'داود قال إنه مش متعود عليهم وقلعهم من عليه.',
    },
    'Solomon’s ships brought treasure and which animals?': {
      q: 'سفن الملك سليمان كانت بتجيب كنوز ومعاها حيوانات وطيور إيه؟',
      a: {
        'Apes and peacocks': 'قرود وطواويس',
        'Polar bears in sunglasses': 'دببة قطبية بنضارات شمس',
        'Hamsters with crowns': 'هامستر لابسين تيجان',
        'Ducks wearing boots': 'بط لابس بوت طويل',
      },
      note: 'سفن سليمان كانت بتجيب دهب وفضة وعاج وقرود وطواويس.',
    },
    'What did manna taste like, according to Exodus?': {
      q: 'طعم المنّ كان عامل إزاي حسب سفر الخروج؟',
      a: {
        'Wafers with honey': 'زي رقاق بعسل',
        'A pepperoni pizza': 'بيتزا مارجريتا',
        'Bubble-gum ice cream': 'آيس كريم بطعم اللبان',
        'Extra-salty popcorn': 'فشار بملح زيادة',
      },
      note: 'الآية بتوصف المنّ إنه كان أبيض وطعمه زي رقاق بعسل.',
    },
    'What wriggly problem appeared in manna kept overnight against Moses’ instructions?': {
      q: 'إيه المشكلة اللي حصلت في المنّ لما ناس خزنوه لتاني يوم عكس كلام موسى؟',
      a: {
        'Worms': 'طلع فيه دود',
        'Tiny dancing noodles': 'مكرونة صغننة بترقص',
        'Wind-up snakes': 'تعابين لعبة بزمبلك',
        'Glowing spaghetti': 'اسباجتي بتنور في الضلمة',
      },
      note: 'المنّ اللي سابوه للصبح دوّد وبقت ريحته وحشة.',
    },
    'Jesus told Peter to look in a fish’s mouth for what surprising item?': {
      q: 'يسوع قال لبطرس يفتح بُق أول سمكة يصطادها هيلاقي جواه إيه مفاجئ؟',
      a: {
        'A coin': 'عملة فضة (إستار)',
        'A toothbrush': 'فرشة سنان',
        'A tiny crown': 'تاج صغنن',
        'A library card': 'كارنيه مكتبة',
      },
      note: 'يسوع قال إن أول سمكة تطلع هيكون في بُقها عملة يدفع بيها الضريبة عنهم هما الاتنين.',
    },
    'In Jesus’ picture about judging others, what enormous thing is in someone’s own eye?': {
      q: 'في تشبيه يسوع عن إدانة الآخرين، إيه الحاجة الضخمة اللي في عين الواحد نفسه؟',
      a: {
        'A wooden beam': 'خشبة كبيرة',
        'A beach umbrella': 'شمسية بحر',
        'A whole palm tree': 'نخلة بحالها',
        'A sofa cushion': 'مخدة كنبة',
      },
      note: 'يسوع قارن بين القشة الصغيرة في عين أخوك والخشبة الكبيرة في عينك.',
    },
    'Jesus described people straining out a gnat but swallowing what?': {
      q: 'يسوع وصف المرائين إنهم بيصفّوا عن البعوضة لكن بيبلعوا إيه؟',
      a: {
        'A camel': 'الجمل',
        'A double-decker bus': 'أتوبيس بدورين',
        'A marching band': 'فرقة موسيقية كاملة',
        'A birthday balloon': 'بلونة عيد ميلاد',
      },
      note: 'ده تشبيه قوي من يسوع عن اللي يدقق في توافه الأمور ويسيب الوصايا العظيمة.',
    },
    'When the door was too crowded, how did friends get a man on a mat to Jesus?': {
      q: 'لما الباب كان زحمة جداً، الأصحاب الأربعة وصلوا صاحبهم المفلوج ليسوع إزاي؟',
      a: {
        'Lowered him through the roof': 'نزلوه بفراشه من السقف',
        'Booked a flying carpet': 'حجزوا له بساط سحري',
        'Sent him down a slide': 'نزلوه على زحليقة',
        'Ordered a giant elevator': 'طلبوا أسانسير عملاق',
      },
      note: 'كشفوا السقف ونزلوا الفراش اللي كان راقد عليه قدام يسوع.',
    },
    'In the storm, Jesus was sleeping on what at the back of the boat?': {
      q: 'وقت العاصفة، يسوع كان نايم على إيه في آخر المركب؟',
      a: {
        'A cushion': 'وسادة (مخدة)',
        'An inflatable flamingo': 'عوامة فلامنجو منفوخة',
        'A pile of teddy bears': 'كومة دباديب',
        'A waterproof trampoline': 'ترامبولين ضد المية',
      },
      note: 'إنجيل مرقس بيقول إن يسوع كان نايم على وسادة في مؤخر السفينة.',
    },
    'After Jesus fed the crowd, how many baskets of leftovers needed carrying?': {
      q: 'بعد ما يسوع أشبع الجموع، التلاميذ لموا كام قفة مليانة من الكِسَر الفاضلة؟',
      a: {
        'Twelve': 'اتناشر قفة',
        'One enormous lunchbox': 'لانش بوكس واحد عملاق',
        'A hundred shopping carts': 'مية عربية سوبرماركت',
        'Zero crumbs at all': 'ولا فتفوتة واحدة',
      },
      note: 'التلاميذ رفعوا اتناشر قفة مملوءة من الكِسَر ومن السمك.',
    },
    'Zacchaeus wanted a better view of Jesus. What did he climb?': {
      q: 'زكا كان عايز يشوف يسوع كويس، فطلع فوق إيه؟',
      a: {
        'A sycamore tree': 'شجرة جميز',
        'A stack of pancakes': 'برج بان كيك',
        'A giraffe’s neck': 'رقبة زرافة',
        'A giant step ladder': 'سلّم عملاق',
      },
      note: 'جري زكا لقدام وطلع فوق شجرة جميز عشان يشوف يسوع.',
    },
    'In Jesus’ story about a lost coin, what housework helped the search?': {
      q: 'في مَثَل يسوع عن الدرهم المفقود، الست عملت إيه في البيت عشان تلاقيه؟',
      a: {
        'Sweeping the house': 'كنست البيت',
        'Polishing the ceiling': 'لمعت السقف',
        'Vacuuming the garden': 'كنست الجنينة بالمكنسة',
        'Ironing the curtains': 'كوت الستاير',
      },
      note: 'ولعت سراج وكنست البيت وفتشت باجتهاد لحد ما لقيته.',
    },
    'The hungry son in Jesus’ story wished he could eat what?': {
      q: 'الابن الضال وهو جعان جداً كان بيتمنى يملا بطنه من إيه؟',
      a: {
        'The pods the pigs ate': 'الخرنوب اللي كانت الخنازير بتاكله',
        'A cloud made of candy': 'سحابة من غزل البنات',
        'A golden sandwich': 'ساندوتش دهب',
        'A basket of moon cheese': 'سلة جبنة من القمر',
      },
      note: 'كان بيشتهي يملا بطنه من الخرنوب اللي كانت الخنازير بتاكله.',
    },
    'What happened to the fishing net when Simon followed Jesus’ instruction?': {
      q: 'حصل إيه لشبكة الصيد لما سمعان بطرس سمع كلام يسوع ورماها؟',
      a: {
        'It began breaking from the catch': 'قربت تتقطع من كتر السمك',
        'It turned into a hammock': 'اتحولت لمرجيحة بحر',
        'It caught a rubber duck army': 'اصطادت جيش بط كاوتش',
        'It grew a pair of wings': 'طلع لها جناحين وطارت',
      },
      note: 'اصطادوا سمك كتير جداً لدرجة إن شبكتهم كانت بتتخرق.',
    },
    'At the wedding, how many stone water pots were waiting to be filled?': {
      q: 'في فرح قانا الجليل، كان فيه كام جرة مية حجرية جاهزة تتملي؟',
      a: {
        'Six': 'ست أجران',
        'A thousand tiny teacups': 'ألف فنجان شاي صغنن',
        'One giant bathtub': 'بانيو واحد عملاق',
        'Two inflatable pools': 'حمامين سباحة نفخ',
      },
      note: 'إنجيل يوحنا ذكر ست أجران حجرية ملاها الخدام لحد آخرها.',
    },
    'What did the boy have for lunch before Jesus fed the crowd?': {
      q: 'الولد الصغير كان معاه أكل إيه قبل ما يسوع يشبّع الجموع؟',
      a: {
        'Five barley loaves and two fish': 'خمس خبزات شعير وسمكتين',
        'A suitcase of sandwiches': 'شنطة سفر مليانة ساندوتشات',
        'Three pizzas and a milkshake': 'تلات بيتزات وميلك شيك',
        'A picnic basket of jelly beans': 'سبت رحلات مليان بونبوني',
      },
      note: 'أندراوس قال ليسوع إن فيه ولد هنا معاه خمس خبزات شعير وسمكتين.',
    },
    'Jesus wrapped a towel around himself before doing what?': {
      q: 'يسوع اتّزر بمنشفة (فوطة) قبل ما يعمل إيه؟',
      a: {
        'Washing the disciples’ feet': 'يغسل رجلين التلاميذ',
        'Entering a swimming race': 'يدخل سباق سباحة',
        'Building a blanket fort': 'يبني خيمة بالبطاطين',
        'Opening a shoe shop': 'يفتح محل جزم',
      },
      note: 'يسوع غسل رجلين التلاميذ ونشفها بالمنشفة اللي كان متّزر بيها.',
    },
    'What was waiting on the charcoal fire when the disciples reached shore?': {
      q: 'التلاميذ لقوا إيه محطوط على جمر النار لما وصلوا الشط؟',
      a: {
        'Fish and bread': 'سمك وخبز',
        'A marshmallow mountain': 'جبل مارشميلو مشوي',
        'A sizzling pizza': 'بيتزا سخنة مولعة',
        'A giant birthday cake': 'تورتة عيد ميلاد عملاقة',
      },
      note: 'أول ما طلعوا على البر شافوا جمر محطوط عليه سمك وخبز.',
    },
    'Before recognizing Jesus, Mary thought she was talking to whom?': {
      q: 'قبل ما مريم المجدلية تعرف إنه يسوع، افتكرت إنها بتكلم مين؟',
      a: {
        'The gardener': 'البستاني (جنايني البستان)',
        'A pizza delivery driver': 'بتاع دليفري البيتزا',
        'A traveling magician': 'ساحر متجول',
        'A lost tour guide': 'مرشد سياحي تايه',
      },
      note: 'مريم افتكرت إن الشخص اللي بيكلمها هو البستاني.',
    },
    'Rhoda was so excited Peter was outside that she forgot to do what?': {
      q: 'رودا من كتر الفرحة إن بطرس واقف بره نسيت تعمل إيه؟',
      a: {
        'Open the gate': 'تفتح له الباب',
        'Ring the dinner bell': 'ترن جرس العشا',
        'Put on a party hat': 'تلبس طرطور حفلة',
        'Offer him a cookie': 'تعزم عليه ببسكوتة',
      },
      note: 'لما رودا عرفت صوت بطرس، من الفرحة ما فتحتش الباب وجريت تبلغ اللي جوه.',
    },
    'How did Saul’s disciples lower him through the city wall at night?': {
      q: 'التلاميذ نزلوا شاول من سور المدينة بالليل إزاي؟',
      a: {
        'In a basket': 'في سَلّ كبير',
        'In a giant teacup': 'في فنجان شاي عملاق',
        'On a flying sofa': 'على كنبة طايرة',
        'In a laundry-powered elevator': 'في أسانسير شغال بالغسيل',
      },
      note: 'أخده التلاميذ بالليل ونزلوه من السور مدلّينه في سَلّ.',
    },
    'The upstairs gathering where Paul spoke had plenty of what?': {
      q: 'الأوضة العِلية اللي بولس كان بيتكلم فيها كان فيها إيه كتير؟',
      a: {
        'Lights': 'مصابيح كتير منورة',
        'Disco balls': 'كور ديسكو بتلمع',
        'Glow-in-the-dark slippers': 'شباشب بتنور في الضلمة',
        'Birthday candles on cakes': 'شموع تورتة عيد ميلاد',
      },
      note: 'سفر أعمال الرسل بيقول إنه كانت فيه مصابيح كتيرة في العِلية اللي اجتمعوا فيها.',
    },
    'A viper latched onto Paul’s hand. What did he do?': {
      q: 'لما أفعى مسكت في إيد بولس، عمل إيه؟',
      a: {
        'Shook it off into the fire': 'نفضها في النار',
        'Knitted it a tiny scarf': 'عملها كوفية صوف صغننة',
        'Asked it to fetch a stick': 'قالها تروح تجيب عصاية',
        'Gave it a name tag': 'علّق لها كارت باسمها',
      },
      note: 'بولس نفض الوحش في النار وماحصلوش أي أذى.',
    },
    'How did Philip catch up with the man reading Isaiah?': {
      q: 'فيلبس لحق الراجل اللي كان بيقرا سفر إشعياء في المركبة إزاي؟',
      a: {
        'He ran to him': 'جري لحد عنده',
        'He rode a rocket-powered donkey': 'ركب حمار بصاروخ نفاث',
        'He took a shortcut by submarine': 'اخترق الطريق بغواصة',
        'He called a taxi camel': 'طلب أوبر جمل',
      },
      note: 'فيلبس بادر وجري ليه وسمعه بيقرا في سفر النبي إشعياء.',
    },

    // ── KIDS_TRIVIA (1–60) ─────────────────────────────────────────────────────
    'Who made the heavens and the earth?': {
      q: 'مين اللي خلق السما والأرض؟',
      a: {
        'God': 'الله',
        'Noah': 'نوح',
        'A king': 'ملك',
      },
      note: 'الكتاب المقدس بيبدأ بإن الله خلق السماوات والأرض.',
    },
    'What did God call the light?': {
      q: 'ربنا سمّى النور إيه؟',
      a: {
        'Day': 'نهار',
        'Winter': 'شتا',
        'Rain': 'مطر',
      },
      note: 'ربنا سمّى النور نهاراً، والظلمة سماها ليلاً.',
    },
    'What did God put in the sky besides the sun and moon?': {
      q: 'ربنا حط إيه في السما جنب الشمس والقمر؟',
      a: {
        'Stars': 'النجوم',
        'Chairs': 'كراسي',
        'Boats': 'مراكب',
      },
      note: 'ربنا عمل النورين العظيمين والنجوم كمان.',
    },
    'What did God tell the birds to do?': {
      q: 'ربنا خلق الطيور عشان تعمل إيه؟',
      a: {
        'Fly above the earth': 'تطير فوق الأرض في السما',
        'Build a boat': 'تبني مركب',
        'Bake bread': 'تخبز عيش',
      },
      note: 'ربنا أمر الطيور تطير فوق الأرض في السما.',
    },
    'What did God tell Noah to build?': {
      q: 'ربنا طلب من نوح يبني إيه؟',
      a: {
        'An ark': 'فُلك كبير (سفينة ضخمة)',
        'A tower': 'برج',
        'A palace': 'قصر',
      },
      note: 'الفُلك هو سفينة كبيرة جداً، وربنا قال لنوح يبنيه من الخشب.',
    },
    'Which bird brought Noah an olive leaf?': {
      q: 'أنهي طير جاب لنوح ورقة زيتون؟',
      a: {
        'A dove': 'حمامة',
        'An owl': 'بومة',
        'A chicken': 'فرخة',
      },
      note: 'الحمامة رجعت لنوح بالليل وفي منقارها ورقة زيتون خضرا.',
    },
    'What colorful sign did God put in the clouds?': {
      q: 'إيه العلامة الملونة الجميلة اللي ربنا حطها في السحاب؟',
      a: {
        'A rainbow': 'قوس قزح',
        'A kite': 'طيارة ورق',
        'A flag': 'عَلَم',
      },
      note: 'ربنا حط قوس قزح في السحاب علامة لوعده وعهده.',
    },
    'What did God ask Abraham to count in the sky?': {
      q: 'ربنا طلب من إبراهيم يبص للسما ويعد إيه؟',
      a: {
        'Stars': 'النجوم',
        'Balloons': 'البلالين',
        'Airplanes': 'الطيارات',
      },
      note: 'ربنا قال لإبراهيم يبص للسما ويعد النجوم لو يقدر.',
    },
    'What was the name of Abraham and Sarah’s son?': {
      q: 'ابن إبراهيم وسارة كان اسمه إيه؟',
      a: {
        'Isaac': 'إسحاق',
        'Moses': 'موسى',
        'David': 'داود',
      },
      note: 'إبراهيم سمّى ابنه اللي ولدته سارة «إسحاق».',
    },
    'What did Joseph’s father give him to wear?': {
      q: 'أبو يوسف عمله إيه حلو يلبسه؟',
      a: {
        'A colorful coat': 'قميص ملون جميل',
        'A crown': 'تاج',
        'A suit of armor': 'درع حديد',
      },
      note: 'يعقوب (إسرائيل) عمل ليوسف قميص ملون جميل.',
    },
    'Where did Moses’ mother place his little basket?': {
      q: 'أم موسى حطت السلة الصغيرة بتاعته فين؟',
      a: {
        'Among the reeds': 'وسط الحلفاء (نبات البردي عند النهر)',
        'On a mountain': 'فوق الجبل',
        'In a tree': 'فوق شجرة',
      },
      note: 'حطت الطفل في سلة بين الحلفاء على حافة النهر.',
    },
    'What instrument did Miriam play?': {
      q: 'مريم أخت موسى عزفت على آلة إيه؟',
      a: {
        'A tambourine': 'الدُف',
        'A trumpet': 'البوق',
        'A harp': 'القيثارة',
      },
      note: 'أخدت مريم الدُف في إيدها وخرجت الستات وراها بالتسبيح.',
    },
    'What did the people call the food God gave them in the wilderness?': {
      q: 'الشعب سمّوا الأكل اللي ربنا بعته ليهم في البرية إيه؟',
      a: {
        'Manna': 'المنّ',
        'Pizza': 'بيتزا',
        'Popcorn': 'فشار',
      },
      note: 'سموه «منّ»، وكان طعمه حلو زي رقاق بعسل.',
    },
    'Where did water come from when Moses struck it?': {
      q: 'المية طلعت منين لما موسى ضربها بالعصاية؟',
      a: {
        'A rock': 'من الصخرة',
        'A cloud': 'من سحابة',
        'A basket': 'من سلة',
      },
      note: 'ربنا قال لموسى يضرب الصخرة فطلعت منها مية يشرب منها الشعب.',
    },
    'Which animal spoke to Balaam?': {
      q: 'أنهي حيوان اتكلم مع بلعام؟',
      a: {
        'A donkey': 'حمارة (أتان)',
        'A rabbit': 'أرنب',
        'A fish': 'سمكة',
      },
      note: 'ربنا فتح فم الأتان فاتكلمت مع بلعام.',
    },
    'What did the priests blow near Jericho?': {
      q: 'الكهنة نفخوا في إيه حوالين مدينة أريحا؟',
      a: {
        'Trumpets': 'الأبواق',
        'Whistles': 'صفارات',
        'Bubbles': 'فقاقيع صابون',
      },
      note: 'سبع كهنة كانوا شايلين سبع أبواق قدام تابوت الرب.',
    },
    'What did Ruth pick up in the fields?': {
      q: 'راعوث كانت بتلم إيه في الحقل؟',
      a: {
        'Grain': 'سنابل القمح والشعير',
        'Seashells': 'قواقع البحر',
        'Flowers': 'ورد',
      },
      note: 'راعوث استأذنت نُعمي تروح تلتقط السنابل في الحقل.',
    },
    'Who called young Samuel by name?': {
      q: 'مين اللي نادى على الصبي صموئيل باسمه؟',
      a: {
        'The Lord': 'الرب',
        'Pharaoh': 'فرعون',
        'A sailor': 'بحار',
      },
      note: 'الرب نادى صموئيل، وصموئيل جاوب وقال إن عبدك سامع.',
    },
    'Which instrument did David play for Saul?': {
      q: 'داود كان بيعزف على إيه للملك شاول؟',
      a: {
        'A harp': 'القيثارة (العود)',
        'A drum': 'الطبلة',
        'A flute': 'الناي',
      },
      note: 'داود كان بيعزف على العود (القيثارة) فشاول يرتاح ويهدى.',
    },
    'What animals did young David look after?': {
      q: 'داود وهو صغير كان بيرعى حيوانات إيه؟',
      a: {
        'Sheep': 'الغنم',
        'Camels': 'الجمال',
        'Dolphins': 'الدلافين',
      },
      note: 'داود كان بيرعى غنم أبوه في بيت لحم.',
    },
    'What did Solomon ask God to help him do?': {
      q: 'سليمان طلب من ربنا يساعده يعمل إيه؟',
      a: {
        'Judge wisely': 'يحكم بحكمة',
        'Run faster': 'يجري أسرع',
        'Become taller': 'يبقى أطول',
      },
      note: 'سليمان طلب من ربنا قلب حكيم وفهيم عشان يقضي بين الشعب.',
    },
    'Which birds brought Elijah food?': {
      q: 'أنهي طيور كانت بتجيب الأكل لإيليا؟',
      a: {
        'Ravens': 'الغربان',
        'Ducks': 'البط',
        'Peacocks': 'الطواويس',
      },
      note: 'الغربان كانت بتجيب لإيليا خبز ولحمة الصبح وبالليل.',
    },
    'What filled the widow’s borrowed jars?': {
      q: 'إيه اللي ملا الأوعية الفاضية اللي الأرملة استلفتها؟',
      a: {
        'Oil': 'الزيت',
        'Sand': 'الرمل',
        'Marbles': 'البلي',
      },
      note: 'الأرملة فضلت تصب الزيت لحد ما كل الأوعية اتملت للآخر.',
    },
    'What did Daniel ask to eat?': {
      q: 'دانيال وأصحابه طلبوا ياكلوا إيه؟',
      a: {
        'Vegetables': 'بقول وخضار',
        'Candy': 'حلويات وبونبوني',
        'Ice cream': 'آيس كريم',
      },
      note: 'طلبوا ياكلوا بقول (خضار) ويشربوا مية.',
    },
    'Who shut the lions’ mouths for Daniel?': {
      q: 'مين اللي قفل بُق الأسود عشان ما تأذيش دانيال؟',
      a: {
        'God’s angel': 'ملاك الله',
        'A zookeeper': 'حارس جنينة الحيوانات',
        'A giant mouse': 'فار عملاق',
      },
      note: 'دانيال قال إن إلهي بعت ملاكه وسد أفواه الأسود.',
    },
    'What swallowed Jonah?': {
      q: 'إيه اللي بلع يونان في البحر؟',
      a: {
        'A great fish': 'حوت عظيم (سمكة كبيرة)',
        'A tiny frog': 'ضفدعة صغننة',
        'A duck': 'بطة',
      },
      note: 'أعد الرب حوتاً عظيماً عشان يبتلع يونان.',
    },
    'Where was Jonah when he prayed to God?': {
      q: 'يونان كان فين لما صلى لربنا؟',
      a: {
        'Inside the fish': 'جوه جوف الحوت',
        'In a palace': 'في قصر',
        'On a camel': 'فوق جمل',
      },
      note: 'فصلى يونان إلى الرب إلهه من جوف الحوت.',
    },
    'What did Nehemiah invite the people to rebuild?': {
      q: 'نحميا شجّع الشعب يرجعوا يبنوا إيه؟',
      a: {
        'Jerusalem’s wall': 'سور أورشليم',
        'An ark': 'فُلك كبير',
        'A lighthouse': 'فنار بحر',
      },
      note: 'نحميا شجّع الشعب يقوموا ويبنوا سور أورشليم من جديد.',
    },
    'What did the king make Esther?': {
      q: 'الملك خلّى إستير تبقى إيه؟',
      a: {
        'Queen': 'ملكة',
        'A sailor': 'بحارة',
        'A shepherd': 'راعية غنم',
      },
      note: 'الملك حط التاج الملكي على راس إستير وخلاها ملكة.',
    },
    'In Psalm 23, the Lord is called my what?': {
      q: 'في مزمور 23، داود بيقول: «الرب...» إيه؟',
      a: {
        'Shepherd': 'راعيّ',
        'Baker': 'خبازي',
        'Builder': 'بنائي',
      },
      note: 'مزمور داود الشهير بيبدأ بـ «الرب راعيّ فلا يعوزني شيء».',
    },
    'Which angel spoke to Mary?': {
      q: 'مين الملاك اللي كلّم العذراء مريم؟',
      a: {
        'Gabriel': 'الملاك جبرائيل',
        'Peter': 'بطرس',
        'Noah': 'نوح',
      },
      note: 'ربنا أرسل الملاك جبرائيل لمدينة الناصرة للعذراء مريم.',
    },
    'What name did the angel tell Mary to give her baby?': {
      q: 'الملاك قال لمريم تسمّي ابنها إيه؟',
      a: {
        'Jesus': 'يسوع',
        'David': 'داود',
        'Joseph': 'يوسف',
      },
      note: 'الملاك قال لمريم إنها هتجيب ابناً وتسميه يسوع.',
    },
    'Where was baby Jesus laid?': {
      q: 'الطفل يسوع اتنيم فين أول ما اتولد؟',
      a: {
        'In a manger': 'في مذود',
        'In a boat': 'في مركب',
        'In a basket': 'في سلة',
      },
      note: 'مريم قمّطت الطفل يسوع ونيمته في المذود.',
    },
    'Who were watching sheep near Bethlehem?': {
      q: 'مين اللي كانوا سهرانين يحرسوا الغنم جنب بيت لحم؟',
      a: {
        'Shepherds': 'الرعاة',
        'Fishermen': 'الصيادين',
        'Kings': 'الملوك',
      },
      note: 'الرعاة كانوا سهرانين في الحقل بيحرسوا رعيتهم بالليل.',
    },
    'What led the wise men toward Jesus?': {
      q: 'إيه اللي ارشد المجوس لحد مكان يسوع؟',
      a: {
        'A star': 'نجم',
        'A rainbow': 'قوس قزح',
        'A kite': 'طيارة ورق',
      },
      note: 'النجم كان بيتقدمهم لحد ما وقف فوق المكان اللي كان فيه الصبي.',
    },
    'Which gift did the wise men bring?': {
      q: 'أنهي هدية من دول جابها المجوس ليسوع؟',
      a: {
        'Gold': 'الدهب',
        'A teddy bear': 'دبدوب لعبة',
        'A bicycle': 'عجلة',
      },
      note: 'المجوس قدموا ليسوع هدايا: دهب ولبان ومُر.',
    },
    'Which town did Jesus grow up in?': {
      q: 'يسوع كبر واتربى في أنهي مدينة؟',
      a: {
        'Nazareth': 'الناصرة',
        'Jericho': 'أريحا',
        'Bethlehem': 'بيت لحم',
      },
      note: 'يسوع اتربى وكبر في مدينة الناصرة.',
    },
    'How old was Jesus when his family visited Jerusalem for the feast?': {
      q: 'يسوع كان عنده كام سنة لما طلع مع عيلته أورشليم في العيد؟',
      a: {
        'Twelve': 'اتناشر سنة',
        'Two': 'سنتين',
        'Twenty': 'عشرين سنة',
      },
      note: 'إنجيل لوقا بيقولنا إن يسوع كان عنده اتناشر سنة في الزيارة دي.',
    },
    'After Jesus was baptized, where did a voice come from?': {
      q: 'بعد ما يسوع اتعمد، جه صوت منين؟',
      a: {
        'The sky': 'من السما',
        'A boat': 'من مركب',
        'A cave': 'من مغارة',
      },
      note: 'صار صوت من السماوات بيقول: «أنت ابني الحبيب الذي به سررت».',
    },
    'What were Peter and Andrew doing when Jesus called them?': {
      q: 'بطرس وأندراوس كانوا بيعملوا إيه لما يسوع دعاهم؟',
      a: {
        'Fishing': 'بيصطادوا سمك',
        'Baking': 'بيخبزوا عيش',
        'Painting': 'بيرسموا',
      },
      note: 'الأخين كانوا بيرموا الشبكة في البحر لأنهم كانوا صيادين.',
    },
    'At Cana, what did Jesus turn water into?': {
      q: 'في فرح قانا الجليل، يسوع حوّل المية لإيه؟',
      a: {
        'Wine': 'خمر',
        'Milk': 'لبن',
        'Honey': 'عسل',
      },
      note: 'رئيس المتكأ داق المية بعد ما اتحولت لخمر.',
    },
    'What happened when Jesus told the storm to be still?': {
      q: 'حصل إيه لما يسوع أمر العاصفة والبحر يسكتوا؟',
      a: {
        'It became calm': 'سكنت الريح وصار هدوء عظيم',
        'It started snowing': 'الدنيا مطرت تلج',
        'A rainbow boat appeared': 'ظهرت مركب ملونة',
      },
      note: 'وقفت الريح وصار هدوء عظيم في البحر.',
    },
    'Who walked on the water toward Jesus?': {
      q: 'مين اللي نزل من المركب ومشي على المية رايح ليسوع؟',
      a: {
        'Peter': 'بطرس',
        'Noah': 'نوح',
        'Solomon': 'سليمان',
      },
      note: 'بطرس نزل من السفينة ومشي على المية عشان يروح ليسوع.',
    },
    'What food did a boy have before Jesus fed the crowd?': {
      q: 'الولد الصغير كان معاه أكل إيه قبل ما يسوع يشبّع الجموع؟',
      a: {
        'Bread and fish': 'خبز وسمك',
        'Cake and sweets': 'تورتة وحلويات',
        'Eggs and cheese': 'بيض وجبنة',
      },
      note: 'الولد كان معاه خمس خبزات شعير وسمكتين.',
    },
    'After five loaves fed a crowd, how many baskets were filled?': {
      q: 'بعد ما الخمس خبزات شبّعوا الجموع، ملوا كام قفة من اللي فاض؟',
      a: {
        'Twelve': 'اتناشر قفة',
        'Two': 'قفتين',
        'One': 'قفة واحدة',
      },
      note: 'ملوا اتناشر قفة من الكِسَر اللي فضلت عن اللي أكلوا.',
    },
    'What did Zacchaeus climb to see Jesus?': {
      q: 'زكا طلع فوق إيه عشان يشوف يسوع؟',
      a: {
        'A tree': 'شجرة',
        'A ladder': 'سلّم',
        'A mountain': 'جبل',
      },
      note: 'زكا طلع فوق شجرة جميز عشان يسوع كان معدي من الطريق ده.',
    },
    'Who did Jesus say could come to him?': {
      q: 'يسوع قال سيبوا مين ييجوا لعنده؟',
      a: {
        'Little children': 'الأولاد الصغيرين',
        'Only kings': 'الملوك بس',
        'Only tall people': 'الطوال بس',
      },
      note: 'يسوع قال للتلاميذ: «دعوا الأولاد يأتون إليّ ولا تمنعوهم».',
    },
    'What did Jesus teach us to do for our enemies?': {
      q: 'يسوع علّمنا نعمل إيه مع أعدائنا؟',
      a: {
        'Love them': 'نحبهم ونصلي ليهم',
        'Hide their shoes': 'نخبي جزمهم',
        'Call them names': 'نشتمهم',
      },
      note: 'يسوع علّمنا نحب أعداءنا ونصلي للي بيسيئوا لينا.',
    },
    'In Jesus’ story, where did a wise man build his house?': {
      q: 'في قصة يسوع، الراجل العاقل بنى بيته فين؟',
      a: {
        'On rock': 'على الصخر',
        'On sand': 'على الرمل',
        'On snow': 'على التلج',
      },
      note: 'يسوع شبّه اللي بيسمع كلامه ويعمل بيه براجل عاقل بنى بيته على الصخر.',
    },
    'What tiny seed did Jesus compare God’s kingdom to?': {
      q: 'إيه البذرة الصغيرة خالص اللي يسوع شبّه بيها ملكوت الله؟',
      a: {
        'A mustard seed': 'حبة الخردل',
        'A pumpkin seed': 'بذرة قرع',
        'A coconut': 'جوزة هند',
      },
      note: 'يسوع استخدم حبة الخردل الصغيرة عشان يوصف بيها ملكوت الله.',
    },
    'In Jesus’ story, what animal did the shepherd go to find?': {
      q: 'في قصة يسوع، الراعي خرج يدور على إيه؟',
      a: {
        'A lost sheep': 'خروف ضال (تايه)',
        'A lost camel': 'جمل تايه',
        'A lost parrot': 'بغبغان تايه',
      },
      note: 'الراعي راح يدور على الخروف الضال لحد ما يلاقيه.',
    },
    'In Jesus’ story, what did a woman light to find her lost coin?': {
      q: 'في قصة يسوع، الست ولعت إيه عشان تلاقي الدرهم المفقود؟',
      a: {
        'A lamp': 'سراج (مصباح)',
        'A campfire': 'نار حطب',
        'A birthday candle': 'شمعة عيد ميلاد',
      },
      note: 'ولعت سراج وكنست البيت وفتشت كويس لحد ما لقيته.',
    },
    'Who helped the hurt traveler in Jesus’ story?': {
      q: 'مين اللي ساعد المسافر المجروح في قصة يسوع؟',
      a: {
        'A Samaritan': 'راجل سامري صالح',
        'A king': 'ملك',
        'A fisherman': 'صياد سمك',
      },
      note: 'السامري الصالح اتحنن على المسافر المجروح واهتم بيه.',
    },
    'What did Jesus ride into Jerusalem?': {
      q: 'يسوع ركب إيه وهو داخل أورشليم؟',
      a: {
        'A young donkey': 'جحش صغير',
        'A horse': 'حصان',
        'An elephant': 'فيل',
      },
      note: 'يسوع لقى جحش صغير وقعد عليه وهو داخل أورشليم.',
    },
    'What did the crowd take to welcome Jesus?': {
      q: 'الجموع مسكوا إيه في إيديهم وهما بيستقبلوا يسوع؟',
      a: {
        'Palm branches': 'سعف النخل',
        'Umbrellas': 'شمسيات',
        'Balloons': 'بلالين',
      },
      note: 'الشعب أخدوا سعف النخل وخرجوا يستقبلوا يسوع بفرح.',
    },
    'What did Jesus wash for his disciples?': {
      q: 'يسوع غسل إيه لتلاميذه؟',
      a: {
        'Their feet': 'رجليهم',
        'Their hats': 'طواقيهم',
        'Their boats': 'مراكبهم',
      },
      note: 'يسوع صب مية في مغسل وابتدى يغسل رجلين التلاميذ.',
    },
    'Who said, “My Lord and my God!” to Jesus?': {
      q: 'مين اللي قال ليسوع: «ربي وإلهي!»؟',
      a: {
        'Thomas': 'توما',
        'Moses': 'موسى',
        'Noah': 'نوح',
      },
      note: 'توما جاوب وقال ليسوع: «ربي وإلهي!».',
    },
    'What did Jesus have ready by the sea for breakfast?': {
      q: 'يسوع كان مجهز إيه للتلاميذ يفطروا بيه على الشط؟',
      a: {
        'Bread and fish': 'خبز وسمك',
        'Pancakes': 'بان كيك',
        'Porridge': 'بليلة',
      },
      note: 'التلاميذ شافوا جمر نار محطوط عليه سمك وخبز.',
    },
    'Who sang and prayed in prison at midnight?': {
      q: 'مين اللي صلوا وسبحوا ربنا في السجن نص الليل؟',
      a: {
        'Paul and Silas': 'بولس وسيلا',
        'Peter and Andrew': 'بطرس وأندراوس',
        'Moses and Aaron': 'موسى وهارون',
      },
      note: 'بولس وسيلا كانوا بيصلوا ويسبحوا الله في نص الليل والمساجين سامعينهم.',
    },
    'Which of these is a fruit of the Spirit?': {
      q: 'إيه من دول من ثمر الروح القدس؟',
      a: {
        'Kindness': 'اللطف',
        'Grumbling': 'التذمر',
        'Boasting': 'التفاخر',
      },
      note: 'اللطف هو واحد من ثمار الروح القدس مع المحبة والفرح والسلام.',
    },
  },

  clues: {
    // ── Answers & Options (People & Places) ────────────────────────────────────
    'Adam': 'آدم',
    'Eve': 'حواء',
    'Noah': 'نوح',
    'Abraham': 'إبراهيم',
    'Sarah': 'سارة',
    'Isaac': 'إسحاق',
    'Rebekah': 'رفقة',
    'Esau': 'عيسو',
    'Jacob': 'يعقوب',
    'Joseph': 'يوسف',
    'Joseph (Jacob’s son)': 'يوسف (ابن يعقوب)',
    'Moses': 'موسى',
    'Aaron': 'هارون',
    'Miriam': 'مريم أخت موسى',
    'Joshua': 'يشوع',
    'Caleb': 'كالب',
    'Deborah': 'دبورة',
    'Gideon': 'جدعون',
    'Ruth': 'راعوث',
    'Samuel': 'صموئيل',
    'Saul': 'شاول',
    'David': 'داود',
    'Solomon': 'سليمان',
    'Elijah': 'إيليا',
    'Esther': 'إستير',
    'Daniel': 'دانيال',
    'Jonah': 'يونان',
    'Mary (Jesus’ mother)': 'العذراء مريم (أم يسوع)',
    'Joseph (Mary’s husband)': 'يوسف النجار (خطيب مريم)',
    'John the Baptist': 'يوحنا المعمدان',
    'Elizabeth': 'أليصابات',
    'Zechariah': 'زكريا',
    'Simeon': 'سمعان الشيخ',
    'Anna': 'حنة النبية',
    'Peter': 'بطرس',
    'Andrew': 'أندراوس',
    'Jesus': 'يسوع',
    'John': 'يوحنا',
    'John (son of Zebedee)': 'يوحنا (ابن زبدي)',
    'James (son of Zebedee)': 'يعقوب (ابن زبدي)',
    'Matthew': 'متى',
    'Zacchaeus': 'زكا',
    'Nicodemus': 'نيقوديموس',
    'Martha': 'مرثا',
    'Mary Magdalene': 'مريم المجدلية',
    'Paul': 'بولس',

    'Eden': 'عدن',
    'Canaan': 'كنعان',
    'Moab': 'موآب',
    'Egypt': 'مصر',
    'Mountains of Ararat': 'جبال أراراط',
    'Mount Ararat': 'جبل أراراط',
    'Mount Sinai': 'جبل سيناء',
    'Mount Carmel': 'جبل الكرمل',
    'Mount of Olives': 'جبل الزيتون',
    'Mount Tabor': 'جبل طابور',
    'Babel': 'بابل',
    'Babylon': 'بابل',
    'Ur': 'أور',
    'Haran': 'حاران',
    'Bethel': 'بيت إيل',
    'Midian': 'مديان',
    'Jericho': 'أريحا',
    'Jordan River': 'نهر الأردن',
    'Nile River': 'نهر النيل',
    'Euphrates River': 'نهر الفرات',
    'Tigris River': 'نهر دجلة',
    'Shiloh': 'شيلوه',
    'Bethlehem': 'بيت لحم',
    'Jerusalem': 'أورشليم',
    'Nineveh': 'نينوى',
    'Nazareth': 'الناصرة',
    'Cana': 'قانا الجليل',
    'Capernaum': 'كفرناحوم',
    'Sea of Galilee': 'بحر الجليل',
    'Dead Sea': 'البحر الميت',
    'Red Sea': 'البحر الأحمر',
    'Mediterranean Sea': 'البحر المتوسط',
    'Bethany': 'بيت عنيا',
    'Samaria': 'السامرة',
    'Galilee': 'الجليل',
    'Judea': 'اليهودية',
    'Cilicia': 'كيليكية',
    'Sychar': 'سوخار',
    'Emmaus': 'عمواس',
    'Damascus': 'دمشق',
    'Antioch': 'أنطاكية',
    'Tarsus': 'طرسوس',
    'Philippi': 'فيلبي',
    'Athens': 'أثينا',
    'Corinth': 'كورنثوس',
    'Ephesus': 'أفسس',
    'Patmos': 'بطمس',
    'Malta': 'مالطة',
    'Cyprus': 'قبرص',
    'Crete': 'كريت',

    // ── Person Mysteries (1–32, 96 hints — first-person "أنا...") ──────────────
    // 1. Adam
    'God gave me work in a garden.': 'أنا ربنا اداني شغل أهتم بيه في جنة جميلة.',
    'I gave names to the animals.': 'أنا اللي سمّيت كل الحيوانات بأساميها.',
    'God formed me from dust and breathed life into me.': 'أنا ربنا جبلني من تراب الأرض ونفخ فيّ نسمة حياة.',

    // 2. Eve
    'I lived beside the first man.': 'أنا عشت جنب أول إنسان ربنا خلقه.',
    'My son Seth was born after Abel.': 'أنا ابني شيث اتولد بعد هابيل.',
    'I was called the mother of all living.': 'أنا اتسمّيت «أم كل حي».',

    // 3. Noah
    'God told me to use wood and pitch for a huge project.': 'أنا ربنا طلب مني أستخدم الخشب والقار عشان أبني مشروع ضخم.',
    'I sent out a dove that returned with an olive leaf.': 'أنا بعتّ حمامة ورجعت لي بورقة زيتون خضرا.',
    'My family and the animals entered the ark.': 'أنا وعيلتي والحيوانات دخلنا جوه الفُلك.',

    // 4. Abraham
    'I left Haran when I was seventy-five.': 'أنا خرجت من حاران لما كان عندي خمسة وسبعين سنة.',
    'God told me to look up and count the stars.': 'أنا ربنا قالي أبص للسما وأعد النجوم لو أقدر.',
    'I was a hundred years old when my son Isaac was born.': 'أنا كان عندي مية سنة لما ابني إسحاق اتولد.',

    // 5. Sarah
    'I heard visitors speaking from the tent door.': 'أنا سمعت الضيوف وهما بيتكلموا من ورا باب الخيمة.',
    'I laughed when I heard I would have a son in old age.': 'أنا ضحكت لما سمعت إني هجيب ولد وأنا كبيرة في السن.',
    'I was Isaac’s mother.': 'أنا أم إسحاق.',

    // 6. Isaac
    'I meditated in a field in the evening.': 'أنا خرجت أتمشى وأتأمل في الحقل وقت المساء.',
    'Rebekah became my wife.': 'أنا اتجوزت رفقة.',
    'My parents were Abraham and Sarah.': 'أنا أبويا وأمي هما إبراهيم وسارة.',

    // 7. Jacob
    'I held my twin brother’s heel when I was born.': 'أنا كنت ماسك كعب أخويا التوأم وأنا بتولد.',
    'I dreamed of angels going up and down a stairway.': 'أنا حلمت بملايكة طالعة ونازلة على سلّم واصل للسما.',
    'God gave me the name Israel.': 'أنا ربنا اداني اسم جديد هو «إسرائيل».',

    // 8. Joseph (Jacob’s son)
    'Pharaoh gave me his signet ring.': 'أنا فرعون قلع خاتمه ولبّسهوني في إيدي.',
    'I stored so much grain that I stopped counting.': 'أنا خزنت قمح كتير جداً لدرجة إني بطّلت أعده.',
    'My father gave me a special colorful coat.': 'أنا أبويا عمل لي قميص ملون مخصوص.',

    // 9. Moses
    'I took off my sandals on holy ground.': 'أنا قلعت حذائي من رجليّ عشان كنت واقف على أرض مقدسة.',
    'My sister watched my basket among the reeds.': 'أنا أختي وقفت تراقب السلة بتاعتي وسط البردي في النهر.',
    'God spoke to me from a burning bush.': 'أنا ربنا كلّمني من جوه العليقة المشتعلة.',

    // 10. Miriam
    'I was a prophetess.': 'أنا كنت نبية.',
    'The women followed me with tambourines and dancing.': 'أنا الستات خرجوا ورايا بالدفوف والتسبيح.',
    'I was Aaron’s sister and sang after the sea crossing.': 'أنا أخت هارون وموسى، ورنمت بعد عبور البحر.',

    // 11. Joshua
    'I was Moses’ helper.': 'أنا كنت خادم ومساعد موسى.',
    'God told me to be strong and courageous.': 'أنا ربنا قالي: «تشدد وتشجع!».',
    'I led Israel when Jericho’s walls fell.': 'أنا قدت شعب بني إسرائيل لما أسوار أريحا وقعت.',

    // 12. Ruth
    'I gathered grain in someone else’s field.': 'أنا كنت بلم سنابل القمح والشعير في حقل مش بتاعي.',
    'I chose to stay with Naomi.': 'أنا اخترت أفضل مع حماتي نُعمي وما أسيبهاش.',
    'Boaz married me, and our son was Obed.': 'أنا اتجوزت بوعز وجبنا ابننا عوبيد.',

    // 13. Samuel
    'My mother brought me a little robe each year.': 'أنا أمي كانت بتجيبلي جبّة صغيرة كل سنة.',
    'I helped Eli when I was a boy.': 'أنا كنت بخدم الرب قدام عالي الكاهن وأنا صبي صغير.',
    'I answered God, “Speak, for your servant hears.”': 'أنا جاوبت ربنا وقلت: «تكلم لأن عبدك سامع».',

    // 14. David
    'I played the harp for King Saul.': 'أنا كنت بعزف على القيثارة للملك شاول.',
    'I chose five smooth stones from a brook.': 'أنا نقّيت خمس حجارة ملساء من الوادي.',
    'I faced Goliath with a sling.': 'أنا واجهت جليات الجبار بالمقلاع.',

    // 15. Solomon
    'God appeared to me in a dream.': 'أنا ربنا تراءى لي في حلم بالليل.',
    'I asked for an understanding heart to judge the people.': 'أنا طلبت من ربنا قلب فهيم وحكيم عشان أحكم بين الشعب.',
    'God chose me, David’s son, to build his house.': 'أنا ابن داود، وربنا اختارني أبني بيته (الهيكل).',

    // 16. Daniel
    'I asked for vegetables and water instead of royal food.': 'أنا طلبت آكل خضار وبقول وأشرب مية بدل أكل الملك.',
    'I prayed three times a day.': 'أنا كنت بصلي لربنا تلات مرات كل يوم.',
    'God’s angel shut the lions’ mouths when I was in their den.': 'أنا ملاك ربنا سد أفواه الأسود لما اترميت في الجُب.',

    // 17. Mary (Jesus’ mother)
    'I visited a relative in the hill country.': 'أنا سافرت لمنطقة جبلية عشان أزور قريبتي.',
    'Gabriel told me I would have a son.': 'أنا الملاك جبرائيل بشّرني إني هجيب ولد.',
    'I laid baby Jesus in a manger.': 'أنا نيمت الطفل يسوع في المذود.',

    // 18. Joseph (Mary’s husband)
    'An angel guided me in a dream.': 'أنا ملاك الرب أرشدني وطمّني في حلم.',
    'I took my family to Egypt during the night.': 'أنا قمت بالليل وأخدت عيلتي وهربنا على مصر.',
    'I took Mary as my wife and named her baby Jesus.': 'أنا أخدت مريم مراتي وسمّيت ابنها «يسوع».',

    // 19. John the Baptist
    'My food included locusts and wild honey.': 'أنا كان أكلي في البرية جراد وعسل بري.',
    'I wore clothing made from camel’s hair.': 'أنا كان لبسي معمول من وبر الإبل (شعر الجمال).',
    'I baptized Jesus in the Jordan.': 'أنا عمّدت يسوع في نهر الأردن.',

    // 20. Elizabeth
    'I was a descendant of Aaron.': 'أنا كنت من بنات ونسل هارون.',
    'My baby leaped when Mary greeted me.': 'أنا الجنين نط من الفرحة في بطني لما سمعت سلام مريم.',
    'I said that my son should be named John.': 'أنا اللي قلت إن ابني لازم يتسمى «يوحنا».',

    // 21. Zechariah
    'I served as a priest and was chosen to burn incense.': 'أنا كنت كاهن وطلعت عليّ القرعة أدخل أرفع البخور.',
    'Gabriel told me I would be unable to speak for a time.': 'أنا الملاك جبرائيل قالي إني هفضل صامت ومش هقدر أتكلم لفترة.',
    'I wrote “His name is John,” and then could speak again.': 'أنا كتبت على لوح «اسمه يوحنا»، وفي ساعتها لساني انفتح واتكلمت.',

    // 22. Simeon
    'The Holy Spirit was upon me.': 'أنا كان الروح القدس عليّ.',
    'I was promised I would see the Lord’s Christ before I died.': 'أنا اتوعدت من الروح القدس إني مش هموت قبل ما أشوف مسيح الرب.',
    'I held baby Jesus in the temple and praised God.': 'أنا شلت الطفل يسوع على دراعاتي في الهيكل وباركت ربنا.',

    // 23. Anna
    'I was a prophetess from the tribe of Asher.': 'أنا كنت نبية من سبط أشير.',
    'I worshiped with fasting and prayer night and day.': 'أنا كنت بعبد ربنا بأصوام وصلوات ليل ونهار في الهيكل.',
    'I thanked God and spoke about baby Jesus to those waiting for redemption.': 'أنا شكرت الرب واتكلمت عن الطفل يسوع مع كل اللي مستنيين الفداء.',

    // 24. Peter
    'Jesus gave me the name Cephas.': 'أنا يسوع سمّاني «صفا» (يعني صخرة).',
    'I stepped out of a boat and walked toward Jesus.': 'أنا نزلت من المركب ومشيت على المية رايح ليسوع.',
    'I was a fisherman whose brother was Andrew.': 'أنا كنت صياد سمك وأخويا هو أندراوس.',

    // 25. Andrew
    'I first heard John speak about Jesus.': 'أنا سمعت في الأول يوحنا المعمدان وهو بيتكلم عن يسوع.',
    'I told Jesus about a boy with five loaves and two fish.': 'أنا اللي قلت ليسوع عن الولد اللي معاه خمس خبزات وسمكتين.',
    'I brought my brother Simon to Jesus.': 'أنا اللي جبت أخويا سمعان بطرس ليسوع.',

    // 26. Jesus
    'I calmed a storm by speaking to the wind and sea.': 'أنا هدّيت العاصفة بكلمة لما انتهرت الريح والبحر.',
    'I fed a large crowd with five loaves and two fish.': 'أنا أشبعت جموع كتيرة بخمس خبزات وسمكتين.',
    'Mary wrapped me in cloths and laid me in a manger.': 'أنا مريم قمّطتني ونيمتني في مذود.',

    // 27. John (son of Zebedee)
    'Jesus called my brother and me “Sons of Thunder.”': 'أنا وأخويا يسوع لقّبنا «ابني الرعد».',
    'I was with Peter when a man unable to walk asked for help at the temple.': 'أنا كنت مع بطرس لما الراجل الأعرج طلب صدقة عند باب الهيكل.',
    'My brother was James, and our father was Zebedee.': 'أنا أخويا يعقوب وأبونا اسمه زبدي.',

    // 28. Matthew
    'I was sitting at a tax office.': 'أنا كنت قاعد عند مكان الجباية (تحصيل الضرايب).',
    'Jesus told me to follow him, and I got up.': 'أنا يسوع قالي «اتبعني»، فقمت ومشيت وراه على طول.',
    'My name appears in the apostles’ list with the words “the tax collector.”': 'أنا اسمي مكتوب في قايمة الرسل ومعاه لقب «العشّار».',

    // 29. Zacchaeus
    'I was wealthy and a chief tax collector.': 'أنا كنت راجل غني ورئيس عشّارين.',
    'I could not see past the crowd because I was short.': 'أنا ماكنتش قادر أشوف من الزحمة عشان كنت قصير.',
    'I climbed a sycamore tree to see Jesus.': 'أنا طلعت فوق شجرة جميز عشان أشوف يسوع.',

    // 30. Martha
    'I welcomed Jesus into my home.': 'أنا استقبلت يسوع ورحبت بيه في بيتي.',
    'I was busy with serving while my sister listened.': 'أنا كنت مشغولة بخدمة كتير وأختي قاعدة تسمع كلام يسوع.',
    'Jesus said my name twice and told me I was worried about many things.': 'أنا يسوع نادى اسمي مرتين وقالي إني مهتمة ومضطربة لأجل أمور كتيرة.',

    // 31. Mary Magdalene
    'I was among women who supported Jesus’ ministry.': 'أنا كنت من الستات اللي خدموا يسوع من أموالهم.',
    'I came to the tomb early while it was still dark.': 'أنا رحت القبر بدري جداً والدنيا لسه ضلمة.',
    'I told the disciples, “I have seen the Lord!”': 'أنا رحت بشّرت التلاميذ وقلت لهم: «قد رأيت الرب!».',

    // 32. Paul
    'I was from Tarsus.': 'أنا اتولدت في مدينة طرسوس.',
    'Ananias came to help me after I lost my sight.': 'أنا حنانيا جالي وساعدني بعد ما فقدت بصري تلات أيام.',
    'On the way to Damascus, I heard Jesus call me Saul.': 'أنا وأنا في الطريق لدمشق سمعت يسوع بيناديني: «شاول، شاول!».',

    // ── Place Mysteries (33–64, 96 hints — first-person "أنا..." place voice) ──
    // 33. Eden
    'A river watered a garden here.': 'أنا المكان اللي كان بيخرج منه نهر يسقي الجنة.',
    'The tree of life was in the middle of its garden.': 'أنا الجنة بتاعتي كان في وسطها شجرة الحياة.',
    'God planted the garden here and put the first man in it.': 'أنا المكان اللي ربنا غرس فيه الجنة وحط فيها آدم أول إنسان.',

    // 34. Mountains of Ararat
    'A ship came to rest here.': 'أنا الجبال اللي استقرت عليها سفينة كبيرة.',
    'This happened in the seventh month, on the seventeenth day.': 'أنا حصل ده عندي في الشهر السابع في اليوم السابع عشر.',
    'Noah’s ark rested on these mountains after the flood.': 'أنا الجبال اللي استقر عليها فُلك نوح بعد الطوفان.',

    // 35. Babel
    'Builders used bricks and tar here.': 'أنا المكان اللي البنايين استخدموا فيه الطوب اللبن والحُمَر.',
    'People planned a tower reaching toward the sky.': 'أنا المدينة اللي الناس خططوا يبنوا فيها برج راسه توصل للسما.',
    'God confused the builders’ language here.': 'أنا المكان اللي ربنا بلبل فيه ألسنة ولغات الناس.',

    // 36. Ur
    'Terah’s family set out from here.': 'أنا المدينة اللي خرجت منها عيلة تارح في بداية رحلتهم.',
    'Their planned destination was Canaan.': 'أنا خرجوا من عندي وهما قاصدين يروحوا أرض كنعان.',
    'God brought Abram out of this city of the Chaldeans.': 'أنا مدينة الكلدانيين اللي ربنا خرج أبرام منها.',

    // 37. Canaan
    'Spies brought back a bunch of grapes from this land.': 'أنا الأرض اللي الجواسيس جابوا منها عنقود عنب كبير.',
    'Abram and Sarai entered this land after leaving Haran.': 'أنا الأرض اللي دخلها أبرام وساراي بعد ما سابوا حاران.',
    'God promised this land to Abram’s descendants.': 'أنا الأرض اللي ربنا وعد يديها لنسل إبراهيم.',

    // 38. Bethel
    'Its earlier name was Luz.': 'أنا كان اسمي زمان «لوز».',
    'Jacob set up a stone pillar here.': 'أنا المكان اللي يعقوب أقام فيه عمود حجر وصب عليه زيت.',
    'Jacob named this place after dreaming of angels on a stairway.': 'أنا المكان اللي سمّاه يعقوب بعد ما حلم بالملايكة على السلّم.',

    // 39. Egypt
    'People traveled here to buy grain during a famine.': 'أنا البلد اللي الناس سافروا ليها عشان يشتروا قمح وقت المجاعة.',
    'Joseph became a ruler in this land.': 'أنا الأرض اللي يوسف بقى فيها حاكم كبير.',
    'Moses led the Israelites out of this land.': 'أنا البلد اللي موسى خرج بشعب بني إسرائيل منها.',

    // 40. Midian
    'Moses stopped here after fleeing Pharaoh.': 'أنا الأرض اللي موسى قعد فيها بعد ما هرب من فرعون.',
    'He helped a priest’s daughters water their flock here.': 'أنا المكان اللي موسى ساعد فيه بنات الكاهن يسقوا غنمهم.',
    'This was the land where Moses married Zipporah.': 'أنا الأرض اللي موسى اتجوز فيها صفورة.',

    // 41. Mount Sinai
    'Israel camped before this mountain.': 'أنا الجبل اللي شعب بني إسرائيل نصبوا خيامهم قدامه.',
    'There was thunder, lightning, and a thick cloud here.': 'أنا الجبل اللي حصل عليه رعد وبرق وسحاب تقيل.',
    'God called Moses to the top of this mountain.': 'أنا الجبل اللي ربنا دعا موسى يطلع لقمته عشان يستلم الشريعة.',

    // 42. Jericho
    'Rahab hid two spies here.': 'أنا المدينة اللي راحاب خبت فيها الجاسوسين.',
    'The people marched around this city.': 'أنا المدينة اللي الشعب لفوا حواليها سبع أيام.',
    'Its wall fell when the people shouted.': 'أنا المدينة اللي سورها وقع لما الشعب هتفوا ونفخوا في الأبواق.',

    // 43. Jordan River
    'The Israelites crossed it on dry ground.': 'أنا النهر اللي بنو إسرائيل عبروه على أرض ناشفة.',
    'Naaman washed in it seven times.': 'أنا النهر اللي نعمان السرياني غطس فيه سبع مرات فخف.',
    'John baptized Jesus in this river.': 'أنا النهر اللي يوحنا المعمدان عمّد فيه يسوع.',

    // 44. Shiloh
    'Hannah’s family worshiped here each year.': 'أنا المكان اللي عيلة حنة كانوا بيطلعوا يسجدوا لربنا فيه كل سنة.',
    'The tent of meeting was set up here.': 'أنا المكان اللي اتنصبت فيه خيمة الاجتماع.',
    'Hannah brought young Samuel here to Eli.': 'أنا المكان اللي حنة جابت فيه الصبي صموئيل لعالي الكاهن.',

    // 45. Bethlehem
    'Naomi and Ruth arrived here at the start of the barley harvest.': 'أنا المدينة اللي وصلتها نُعمي وراعوث في بداية حصاد الشعير.',
    'David’s father Jesse lived here.': 'أنا المدينة اللي كان عايش فيها يسّى أبو داود.',
    'Jesus was born here in Judea.': 'أنا المدينة اللي في اليهودية اللي اتولد فيها يسوع.',

    // 46. Jerusalem
    'David called its stronghold David’s city.': 'أنا المدينة اللي داود سمّى حصنها «مدينة داود».',
    'Solomon built the temple here.': 'أنا المدينة اللي سليمان بنى فيها هيكل الرب.',
    'The child Jesus stayed in this city and was found in the temple.': 'أنا المدينة اللي فضل فيها الصبي يسوع ولقوه قاعد في الهيكل.',

    // 47. Mount Carmel
    'King Ahab gathered the prophets here.': 'أنا الجبل اللي الملك أخاب جمع عليه الأنبياء.',
    'Elijah repaired an altar here.': 'أنا الجبل اللي إيليا رمم عليه مذبح الرب المهدوم.',
    'Fire from the Lord fell after Elijah prayed on this mountain.': 'أنا الجبل اللي نزلت عليه نار من عند الرب بعد صلاة إيليا.',

    // 48. Nineveh
    'It took three days to go through this great city.': 'أنا المدينة العظيمة اللي مسيرتها كانت بتاخد تلات أيام.',
    'Its people believed God and put on sackcloth.': 'أنا المدينة اللي أهلها آمنوا بالله وصاموا ولبسوا مسوح وتابوا.',
    'Jonah was sent to preach to this great city.': 'أنا المدينة العظيمة اللي ربنا بعت يونان ينادي فيها بالتوبة.',

    // 49. Nazareth
    'Gabriel was sent to a city in Galilee.': 'أنا المدينة اللي في الجليل اللي اتبعت ليها الملاك جبرائيل.',
    'Mary and Joseph returned here after taking Jesus to the temple.': 'أنا المدينة اللي مريم ويوسف رجعوا ليها بعد تقديم يسوع في الهيكل.',
    'Jesus grew up here and was called a Nazarene.': 'أنا المدينة اللي يسوع كبر واتربى فيها واتسمى «ناصري».',

    // 50. Cana
    'A celebration here ran short of wine.': 'أنا البلدة اللي كان فيها فرح وفرغت منهم الخمر.',
    'There were six stone water jars here.': 'أنا المكان اللي كان فيه ست أجران مية حجرية.',
    'Jesus turned water into wine at a wedding here.': 'أنا البلدة اللي يسوع حوّل فيها المية لخمر في الفرح.',

    // 51. Capernaum
    'Jesus lived here after leaving Nazareth.': 'أنا المدينة اللي سكن فيها يسوع بعد ما ترك الناصرة.',
    'Four people brought a man unable to walk to Jesus here.': 'أنا المدينة اللي أربع رجالة جابوا فيها مفلوج ليسوع.',
    'They lowered the man through a roof in this town.': 'أنا المدينة اللي نزلوا فيها الراجل المفلوج من السقف قدام يسوع.',

    // 52. Sea of Galilee
    'Jesus called fishermen beside this water.': 'أنا البحر اللي يسوع دعا الصيادين وهما شغالين على شاطئي.',
    'A storm terrified the disciples on this lake.': 'أنا البحيرة اللي هاجت فيها عاصفة خوفت التلاميذ في المركب.',
    'Simon and Andrew were fishing here when Jesus called them.': 'أنا البحر اللي سمعان بطرس وأندراوس كانوا بيصطادوا فيه لما يسوع دعاهم.',

    // 53. Bethany
    'This village was near Jerusalem.': 'أنا قرية قريبة من أورشليم.',
    'Martha and Mary lived here.': 'أنا القرية اللي كانت عايشة فيها مرثا وأختها مريم.',
    'Jesus called Lazarus out of his tomb here.': 'أنا القرية اللي يسوع نادى فيها لعازر وأقامه من القبر.',

    // 54. Samaria
    'Jesus traveled through this region.': 'أنا المنطقة اللي كان لازم يسوع يجتاز ويعبر فيها.',
    'Many people here believed after a woman spoke about Jesus.': 'أنا المنطقة اللي ناس كتير فيها آمنوا بعد شهادة المرأة اللي قابلها يسوع.',
    'Philip preached about Christ in a city of this region.': 'أنا المنطقة اللي نزل فيلبس لمدينة فيها وبشّرهم بالمسيح.',

    // 55. Sychar
    'It was near land Jacob gave to Joseph.': 'أنا المدينة اللي جنب الحقل اللي يعقوب اداه لابنه يوسف.',
    'Jacob’s well was here.': 'أنا المكان اللي كانت موجودة فيه بير يعقوب.',
    'Jesus spoke with a Samaritan woman at its well.': 'أنا المدينة اللي يسوع قعد عند بيرها واتكلم مع المرأة السامرية.',

    // 56. Emmaus
    'Two travelers headed to this village from Jerusalem.': 'أنا القرية اللي كان فيه تلميذين مسافرين ليها من أورشليم.',
    'Jesus walked with them, but they did not recognize him.': 'أنا القرية اللي يسوع مشي مع التلميذين في طريقها وهما مش عارفينه.',
    'They recognized Jesus here when he broke bread.': 'أنا القرية اللي انفتحت فيها عيون التلميذين وعرفوا يسوع لما كسر الخبز.',

    // 57. Damascus
    'A disciple named Ananias lived here.': 'أنا المدينة اللي كان ساكن فيها تلميذ اسمه حنانيا.',
    'A street called Straight was in this city.': 'أنا المدينة اللي كان فيها شارع اسمه «المستقيم».',
    'Saul was traveling here when a light flashed around him.': 'أنا المدينة اللي شاول كان رايح ليها لما أبرق حواليه نور من السما.',

    // 58. Antioch
    'Barnabas brought Saul here to teach.': 'أنا المدينة اللي برنابا جاب شاول ليها عشان يعلّموا مع بعض.',
    'The church here sent out Barnabas and Saul.': 'أنا المدينة اللي الكنيسة فيها صلّت وبعتت برنابا وشاول للخدمة.',
    'The disciples were first called Christians here.': 'أنا المدينة اللي دُعي فيها التلاميذ «مسيحيين» لأول مرة.',

    // 59. Tarsus
    'Barnabas went here to look for Saul.': 'أنا المدينة اللي برنابا سافر ليها عشان يدور على شاول.',
    'Paul described it as a city in Cilicia.': 'أنا المدينة المشهورة اللي بولس قال إنها في كيليكية.',
    'Paul said he was born in this city.': 'أنا المدينة اللي بولس الرسول اتولد فيها.',

    // 60. Philippi
    'Paul met Lydia near a river outside this city.': 'أنا المدينة اللي بولس قابل فيها ليدية بائعة الأرجوان جنب النهر.',
    'Paul and Silas prayed and sang in a prison here.': 'أنا المدينة اللي بولس وسيلا صلّوا وسبحوا ربنا في سجنها نص الليل.',
    'An earthquake opened the prison doors here.': 'أنا المدينة اللي حصل فيها زلزال عظيم فتح أبواب السجن.',

    // 61. Athens
    'Paul saw many idols in this city.': 'أنا المدينة اللي بولس شافها مليانة أصنام وتماثيل.',
    'He found an altar marked “To an unknown god.”': 'أنا المدينة اللي بولس لقى فيها مذبح مكتوب عليه «لإله مجهول».',
    'He spoke at the Areopagus in this city.': 'أنا المدينة اللي بولس وقف ووعظ فيها في «أريوس باغوس».',

    // 62. Corinth
    'Paul stayed here with Aquila and Priscilla.': 'أنا المدينة اللي بولس أقام فيها عند أكيلا وبريسكلا.',
    'He worked with them as a tentmaker.': 'أنا المدينة اللي بولس اشتغل فيها معاهم في صناعة الخيام.',
    'Paul left Athens and came to this city.': 'أنا المدينة اللي بولس جالها على طول بعد ما مشي من أثينا.',

    // 63. Patmos
    'John was on this island because of God’s word.': 'أنا الجزيرة اللي كان فيها يوحنا من أجل كلمة الله وشهادة يسوع.',
    'John heard a voice like a trumpet while he was here.': 'أنا الجزيرة اللي يوحنا سمع فيها صوت عظيم زي صوت البوق.',
    'John was told here to write to seven churches.': 'أنا الجزيرة اللي اتقال فيها ليوحنا يكتب الرؤيا للسبع كنائس.',

    // 64. Malta
    'The people welcomed shipwreck survivors around a fire.': 'أنا الجزيرة اللي أهلها ولعوا نار واستقبلوا الناجين من غرق السفينة.',
    'Publius showed Paul and his companions hospitality here.': 'أنا الجزيرة اللي بوبليوس استضاف فيها بولس واللي معاه تلات أيام بلطف.',
    'Paul shook a viper into a fire here and was unharmed.': 'أنا الجزيرة اللي بولس نفض فيها الأفعى في النار وماحصلوش أي أذى.',
  },
};
