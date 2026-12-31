// Polish translations for Bible Trivia (Christmas, Family, Fun, Kids) and Bible Clue Race.
export const BIBLE_CONTENT = {
  books: {
    'Genesis': 'Księga Rodzaju',
    'Exodus': 'Księga Wyjścia',
    'Numbers': 'Księga Liczb',
    'Joshua': 'Księga Jozuego',
    'Judges': 'Księga Sędziów',
    'Ruth': 'Księga Rut',
    '1 Samuel': '1 Księga Samuela',
    '2 Samuel': '2 Księga Samuela',
    '1 Kings': '1 Księga Królewska',
    '2 Kings': '2 Księga Królewska',
    '2 Chronicles': '2 Księga Kronik',
    'Nehemiah': 'Księga Nehemiasza',
    'Esther': 'Księga Estery',
    'Psalms': 'Księga Psalmów',
    'Proverbs': 'Księga Przysłów',
    'Isaiah': 'Księga Izajasza',
    'Daniel': 'Księga Daniela',
    'Hosea': 'Księga Ozeasza',
    'Jonah': 'Księga Jonasza',
    'Micah': 'Księga Micheasza',
    'Matthew': 'Ew. Mateusza',
    'Mark': 'Ew. Marka',
    'Luke': 'Ew. Łukasza',
    'John': 'Ew. Jana',
    'Acts': 'Dzieje Apostolskie',
    '1 Corinthians': '1 List do Koryntian',
    'Galatians': 'List do Galatów',
    'Philippians': 'List do Filipian',
    'James': 'List Jakuba',
    'Jude': 'List Judy',
    'Revelation': 'Apokalipsa św. Jana',
  },

  trivia: {
    // ── Christmas Bible Trivia (TRIVIA — 150) ──
    'Which town was Jesus born in?': {
      q: 'W jakim mieście urodził się Jezus?',
      a: { 'Bethlehem': 'W Betlejem', 'Nazareth': 'W Nazarecie', 'Jerusalem': 'W Jerozolimie', 'Capernaum': 'W Kafarnaum' },
    },
    'Which angel told Mary she would have a son?': {
      q: 'Który anioł powiedział Maryi, że urodzi syna?',
      a: { 'Gabriel': 'Gabriel', 'Michael': 'Michał', 'Raphael': 'Rafał', 'The Bible does not name him': 'Biblia nie podaje jego imienia' },
    },
    'How many wise men does the Bible say there were?': {
      q: 'Ilu Mędrców było według Biblii?',
      a: { 'It does not say': 'Biblia tego nie mówi', 'Three': 'Trzech', 'Two': 'Dwóch', 'Twelve': 'Dwunastu' },
      note: 'Mateusz wymienia trzy dary w wersecie 11, ale nie podaje liczby przybyszów.',
    },
    'What gifts did the wise men bring?': {
      q: 'Jakie dary przynieśli Mędrcy?',
      a: {
        'Gold, frankincense and myrrh': 'Złoto, kadzidło i mirrę',
        'Gold, silver and bronze': 'Złoto, srebro i brąz',
        'Gold, linen and spices': 'Złoto, płótno i przyprawy',
        'Silver, oil and incense': 'Srebro, oliwę i kadzidło',
      },
    },
    'What did Mary lay the newborn Jesus in?': {
      q: 'W czym Maryja położyła nowo narodzonego Jezusa?',
      a: { 'A manger': 'W żłóbku', 'A basket': 'W koszyku', 'A cradle': 'W kołysce', 'Her cloak': 'W swoim płaszczu' },
    },
    'What animal does the Bible say Mary rode to Bethlehem?': {
      q: 'Na jakim zwierzęciu według Biblii Maryja jechała do Betlejem?',
      a: { 'It does not mention one': 'Biblia o żadnym nie wspomina', 'A donkey': 'Na osiołku', 'A camel': 'Na wielbłądzie', 'A horse': 'Na koniu' },
      note: 'Łukasz opisuje podróż, nie wymieniając żadnego zwierzęcia.',
    },
    'What were the shepherds doing when the angel appeared?': {
      q: 'Co robili pasterze, gdy ukazał się im anioł?',
      a: {
        'Watching their flocks at night': 'Pilnowali nocą swoich stad',
        'Sleeping': 'Spali',
        'Eating supper': 'Jedli kolację',
        'Walking to Bethlehem': 'Szli do Betlejem',
      },
    },
    'Who was king of Judea when Jesus was born?': {
      q: 'Kto był królem Judei, gdy urodził się Jezus?',
      a: { 'Herod': 'Herod', 'David': 'Dawid', 'Pontius Pilate': 'Poncjusz Piłat', 'Solomon': 'Salomon' },
    },
    'Who issued the decree for a census in Luke 2?': {
      q: 'Kto wydał dekret o spisie ludności w 2 rozdziale Ewangelii Łukasza?',
      a: { 'Caesar Augustus': 'Oktawian August', 'King Herod': 'Król Herod', 'Quirinius': 'Kwiryniusz', 'Pontius Pilate': 'Poncjusz Piłat' },
      note: 'Kwiryniusz był wtedy wielkorządcą Syrii.',
    },
    'What was Joseph\'s trade?': {
      q: 'Jaki zawód wykonywał Józef?',
      a: { 'Carpenter': 'Cieśla', 'Fisherman': 'Rybak', 'Shepherd': 'Pasterz', 'Tax collector': 'Poborca podatkowy' },
    },
    'Where did the family flee to escape Herod?': {
      q: 'Dokąd uciekła rodzina, aby schronić się przed Herodem?',
      a: { 'Egypt': 'Do Egiptu', 'Syria': 'Do Syrii', 'Rome': 'Do Rzymu', 'Greece': 'Do Grecji' },
    },
    'What does the name Immanuel mean?': {
      q: 'Co oznacza imię Emmanuel?',
      a: { 'God with us': 'Bóg z nami', 'Prince of Peace': 'Książę Pokoju', 'Light of the world': 'Światłość świata', 'Son of David': 'Syn Dawida' },
    },
    'In Matthew, how did an angel tell Joseph about the baby?': {
      q: 'W jaki sposób w Ewangelii Mateusza anioł powiedział Józefowi o dziecku?',
      a: { 'In a dream': 'We śnie', 'From a burning bush': 'Z płonącego krzewu', 'At the temple': 'W świątyni', 'On the road': 'W drodze' },
    },
    'Who was Elizabeth\'s son?': {
      q: 'Kto był synem Elżbiety?',
      a: { 'John the Baptist': 'Jan Chrzciciel', 'James': 'Jakub', 'Peter': 'Piotr', 'Samuel': 'Samuel' },
    },
    'What happened to Zechariah when he doubted the angel?': {
      q: 'Co spotkało Zachariasza, gdy zwątpił w słowa anioła?',
      a: { 'He could not speak': 'Nie mógł mówić', 'He went blind': 'Oślepł', 'He fell asleep': 'Zasnął', 'He could not walk': 'Nie mógł chodzić' },
    },
    'What did Elizabeth\'s unborn baby do when Mary said hello?': {
      q: 'Co zrobiło nienarodzone dziecko Elżbiety, gdy Maryja ją pozdrowiła?',
      a: { 'Leaped': 'Poruszyło się z radości', 'Fell asleep': 'Zasnęło', 'Hiccupped': 'Dostało czkawki', 'The Bible does not say': 'Biblia tego nie mówi' },
    },
    'Who was Mary engaged to when she was expecting Jesus?': {
      q: 'Z kim Maryja była zaręczona, gdy spodziewała się Jezusa?',
      a: { 'Joseph': 'Z Józefem', 'Zechariah': 'Z Zachariaszem', 'Simeon': 'Z Symeonem', 'Andrew': 'Z Andrzejem' },
    },
    'Which prophet said a ruler would come from Bethlehem?': {
      q: 'Który prorok zapowiedział, że władca wyjdzie z Betlejem?',
      a: { 'Micah': 'Micheasz', 'Isaiah': 'Izajasz', 'Jeremiah': 'Jeremiasz', 'Daniel': 'Daniel' },
    },
    'Which prophet wrote "For to us a child is born"?': {
      q: 'Który prorok napisał: „Albowiem Dziecię nam się narodziło”?',
      a: { 'Isaiah': 'Izajasz', 'Micah': 'Micheasz', 'Ezekiel': 'Ezechiel', 'Jeremiah': 'Jeremiasz' },
    },
    'Which city did the wise men go to first to ask where the king was?': {
      q: 'Do którego miasta najpierw udali się Mędrcy, by zapytać, gdzie jest król?',
      a: { 'Jerusalem': 'Do Jerozolimy', 'Nazareth': 'Do Nazaretu', 'Jericho': 'Do Jerycha', 'Damascus': 'Do Damaszku' },
    },
    'In Matthew, where was Jesus when the wise men found him?': {
      q: 'Gdzie według Ewangelii Mateusza był Jezus, gdy znaleźli Go Mędrcy?',
      a: { 'In a house': 'W domu', 'In a manger': 'W żłóbku', 'In the temple': 'W świątyni', 'In a field': 'Na polu' },
      note: 'Mateusz opisuje, że przybysze weszli do domu.',
    },
    'How were the wise men warned not to go back to Herod?': {
      q: 'Jak Mędrcy zostali ostrzeżeni, aby nie wracać do Heroda?',
      a: { 'In a dream': 'We śnie', 'By the star': 'Przez gwiazdę', 'By Joseph': 'Przez Józefa', 'By a shepherd': 'Przez pasterza' },
    },
    'What sign did the angel tell the shepherds to look for?': {
      q: 'Jakiego znaku anioł kazał szukać pasterzom?',
      a: {
        'A baby lying in a manger': 'Niemowlęcia leżącego w żłóbku',
        'A star over a stable': 'Gwiazdy nad stajenką',
        'A white dove': 'Białej gołębicy',
        'Three kings': 'Trzech królów',
      },
    },
    'What did the shepherds do after they saw Jesus?': {
      q: 'Co zrobili pasterze po tym, jak zobaczyli Jezusa?',
      a: {
        'Told people about it': 'Opowiedzieli o tym ludziom',
        'Kept it a secret': 'Zachowali to w tajemnicy',
        'Reported to Herod': 'Donieśli Herodowi',
        'Gave him a lamb': 'Dali Mu baranka',
      },
    },
    'How many days after he was born was Jesus given his name?': {
      q: 'Ile dni po narodzinach nadano Jezusowi imię?',
      a: { 'Eight': 'Osiem', 'One': 'Jeden', 'Three': 'Trzy', 'Forty': 'Czterdzieści' },
    },
    'Which offering does Luke mention when Jesus was taken to the temple?': {
      q: 'O jakiej ofierze wspomina Łukasz, gdy Jezusa przyniesiono do świątyni?',
      a: { 'Two doves or pigeons': 'Dwie synogarlice lub dwa młode gołębie', 'A lamb': 'Baranek', 'A goat': 'Koźlę', 'Gold coins': 'Złote monety' },
    },
    'Who was promised he would see the Messiah before he died?': {
      q: 'Komu obiecano, że ujrzy Mesjasza przed swoją śmiercią?',
      a: { 'Simeon': 'Symeonowi', 'Zechariah': 'Zachariaszowi', 'Nicodemus': 'Nikodemowi', 'Joseph': 'Józefowi' },
    },
    'Which elderly prophetess met baby Jesus at the temple?': {
      q: 'Która sędziwa prorokini spotkała małego Jezusa w świątyni?',
      a: { 'Anna': 'Anna', 'Deborah': 'Debora', 'Ruth': 'Rut', 'Elizabeth': 'Elżbieta' },
    },
    'Who does Luke leave out of his account of the birth in Bethlehem?': {
      q: 'Kogo Łukasz nie wymienia w swoim opisie narodzin w Betlejem?',
      a: { 'An innkeeper': 'Gospodarza gospody', 'Mary': 'Maryi', 'Joseph': 'Józefa', 'Shepherds': 'Pasterzy' },
      note: 'Łukasz wspomina o gospodzie, ale nie opisuje jej właściciela.',
    },
    'Bethlehem was known as the city of which king?': {
      q: 'Miastem którego króla nazywano Betlejem?',
      a: { 'David': 'Dawida', 'Solomon': 'Salomona', 'Saul': 'Saula', 'Herod': 'Heroda' },
    },
    'Why did Joseph have to go to Bethlehem for the census?': {
      q: 'Dlaczego Józef musiał udać się na spis ludności do Betlejem?',
      a: {
        'He was descended from David': 'Pochodził z rodu Dawida',
        'He was looking for work': 'Szukał pracy',
        'He was hiding from Herod': 'Ukrywał się przed Herodem',
        'Mary was born there': 'Tam urodziła się Maryja',
      },
    },
    'Which town did Mary live in when the angel visited her?': {
      q: 'W jakim mieście mieszkała Maryja, gdy odwiedził ją anioł?',
      a: { 'Nazareth': 'W Nazarecie', 'Bethlehem': 'W Betlejem', 'Cana': 'W Kanie', 'Jericho': 'W Jerychu' },
    },
    'What did Joseph plan to do when he learned Mary was pregnant?': {
      q: 'Co zamierzał zrobić Józef, gdy dowiedział się, że Maryja spodziewa się dziecka?',
      a: {
        'End the engagement quietly': 'Potajemnie ją oddalić',
        'Move to Egypt': 'Wyjechać do Egiptu',
        'Tell the king': 'Powiedzieć o tym królowi',
        'Ask Zechariah what to do': 'Zapytać Zachariasza, co robić',
      },
    },
    'As Mary begins her song of praise, who does she call her Savior?': {
      q: 'Kogo Maryja nazywa swoim Zbawicielem na początku swojego hymnu uwielbienia?',
      a: { 'God': 'Boga', 'An angel': 'Anioła', 'A king': 'Króla', 'A priest': 'Kapłana' },
    },
    'How long did Mary stay with Elizabeth?': {
      q: 'Jak długo Maryja pozostała u Elżbiety?',
      a: { 'About three months': 'Około trzech miesięcy', 'One week': 'Jeden tydzień', 'Nine months': 'Dziewięć miesięcy', 'A year': 'Rok' },
    },
    'Finish what the angels said: "Glory to God in the..."': {
      q: 'Dokończ słowa aniołów: „Chwała Bogu na...”',
      a: { 'Highest': 'Wysokościach', 'City': 'Mieście', 'Temple': 'Świątyni', 'Beginning': 'Początku' },
    },
    'What was the first thing the angel told the shepherds?': {
      q: 'Co anioł powiedział pasterzom na samym początku?',
      a: { 'Do not be afraid': 'Nie bójcie się', 'Follow the star': 'Idźcie za gwiazdą', 'Go to Jerusalem': 'Idźcie do Jerozolimy', 'Bring your sheep': 'Przyprowadźcie swoje owce' },
    },
    'Which direction did the wise men come from?': {
      q: 'Z którego kierunku przybyli Mędrcy?',
      a: { 'The east': 'Ze Wschodu', 'The west': 'Z Zachodu', 'The north': 'Z Północy', 'The south': 'Z Południa' },
    },
    'Who is listed as the father of Isaac in Matthew’s family tree?': {
      q: 'Kto jest wymieniony jako ojciec Izaaka w rodowodzie u Mateusza?',
      a: { 'Abraham': 'Abraham', 'Adam': 'Adam', 'Noah': 'Noe', 'Moses': 'Mojżesz' },
    },
    'What was Zechariah\'s job?': {
      q: 'Kim z zawodu był Zachariasz?',
      a: { 'Priest': 'Kapłanem', 'Carpenter': 'Cieślą', 'Fisherman': 'Rybakiem', 'Soldier': 'Żołnierzem' },
    },
    'How did Zechariah tell everyone his son\'s name?': {
      q: 'Jak Zachariasz przekazał wszystkim imię swojego syna?',
      a: { 'He wrote it on a tablet': 'Napisał je na tabliczce', 'He whispered it': 'Wyszeptał je', 'He sang it': 'Zaśpiewał je', 'He sent a messenger': 'Wysłał posłańca' },
    },
    'Where did the family settle after they came back from Egypt?': {
      q: 'Gdzie zamieszkała rodzina po powrocie z Egiptu?',
      a: { 'Nazareth': 'W Nazarecie', 'Bethlehem': 'W Betlejem', 'Jerusalem': 'W Jerozolimie', 'Capernaum': 'W Kafarnaum' },
    },
    'What date does the Bible give for Jesus\' birth?': {
      q: 'Jaką datę narodzin Jezusa podaje Biblia?',
      a: { 'It does not give one': 'Nie podaje żadnej daty', 'December 25': '25 grudnia', 'January 6': '6 stycznia', 'The first day of Passover': 'Pierwszy dzień Paschy' },
      note: 'Łukasz opisuje narodziny, nie podając daty kalendarzowej.',
    },
    'What are the first words of John\'s Gospel?': {
      q: 'Jak brzmią pierwsze słowa Ewangelii Jana?',
      a: { 'In the beginning': 'Na początku', 'In those days': 'W owych dniach', 'Once in Bethlehem': 'Dawno temu w Betlejem', 'Glory to God': 'Chwała Bogu' },
    },
    'What did Herod tell the wise men he wanted to do?': {
      q: 'Co Herod powiedział Mędrcom, że chce zrobić?',
      a: { 'To worship him': 'Oddać Mu pokłon', 'To crown him': 'Ukoronować Go', 'To count him in the census': 'Wpisać Go do spisu', 'To give him gold': 'Podarować Mu złoto' },
      note: 'Herod mówił, że chce oddać pokłon, ale anioł ostrzegł Józefa przed niebezpieczeństwem.',
    },
    'How far along was Elizabeth when Gabriel visited Mary?': {
      q: 'W którym miesiącu ciąży była Elżbieta, gdy Gabriel odwiedził Maryję?',
      a: { 'Six months': 'W szóstym miesiącu', 'One month': 'W pierwszym miesiącu', 'Three months': 'W trzecim miesiącu', 'Nine months': 'W dziewiątym miesiącu' },
    },
    'What did Mary do with everything the shepherds told her?': {
      q: 'Co Maryja robiła ze wszystkim, co opowiedzieli pasterze?',
      a: { 'Pondered it in her heart': 'Rozważała to w swoim sercu', 'Wrote it down': 'Spisała to', 'Told Herod': 'Powiedziała Herodowi', 'Sang about it': 'Śpiewała o tym' },
    },
    'Which relative of Mary was also expecting a baby?': {
      q: 'Która krewna Maryi również spodziewała się dziecka?',
      a: { 'Elizabeth': 'Elżbieta', 'Anna': 'Anna', 'Martha': 'Marta', 'Naomi': 'Noemi' },
    },
    'Where was Zechariah when an angel appeared to him?': {
      q: 'Gdzie był Zachariasz, gdy ukazał mu się anioł?',
      a: { 'In the temple': 'W świątyni', 'At home in bed': 'W domu w łóżku', 'In a field': 'Na polu', 'On a mountain': 'Na górze' },
    },
    'What was Zechariah\'s task in the temple the day he saw the angel?': {
      q: 'Jakie zadanie miał Zachariasz w świątyni w dniu, gdy ujrzał anioła?',
      a: { 'Burning incense': 'Złożenie ofiary kadzenia', 'Leading the singing': 'Prowadzenie śpiewu', 'Guarding the door': 'Pilnowanie drzwi', 'Reading a scroll': 'Czytanie zwoju' },
    },
    'What did the angel say John the Baptist must not drink?': {
      q: 'Czego według słów anioła nie miał pić Jan Chrzciciel?',
      a: { 'Wine': 'Wina', 'Milk': 'Mleka', 'Well water': 'Wody ze studni', 'Honey water': 'Wody z miodem' },
    },
    'Which Old Testament prophet did the angel compare John the Baptist to?': {
      q: 'Do którego proroka ze Starego Testamentu anioł porównał Jana Chrzciciela?',
      a: { 'Elijah': 'Do Eliasza', 'Moses': 'Do Mojżesza', 'Jonah': 'Do Jonasza', 'Samuel': 'Do Samuela' },
    },
    'Where did Gabriel tell Zechariah that he stands?': {
      q: 'Gdzie według własnych słów stoi Gabriel, jak powiedział Zachariaszowi?',
      a: { 'In the presence of God': 'Przed obliczem Boga', 'At the gates of Eden': 'U bram Edenu', 'On the temple roof': 'Na dachu świątyni', 'Beside the Jordan': 'Nad Jordanem' },
    },
    'What did Gabriel call Mary when he greeted her?': {
      q: 'Jak Gabriel nazwał Maryję, gdy ją pozdrowił?',
      a: { 'Highly favoured': 'Pełną łaski', 'Queen of heaven': 'Królową nieba', 'Daughter of Eve': 'Córką Ewy', 'Little one': 'Maleńką' },
    },
    'Whose throne did Gabriel say Jesus would be given?': {
      q: 'Czyj tron według słów Gabriela miał otrzymać Jezus?',
      a: { 'David\'s': 'Dawida', 'Solomon\'s': 'Salomona', 'Caesar\'s': 'Cezara', 'Herod\'s': 'Heroda' },
    },
    'How long did Gabriel say Jesus\' kingdom would last?': {
      q: 'Jak długo według Gabriela będzie trwało królestwo Jezusa?',
      a: { 'Forever': 'Na wieki', 'A thousand years': 'Tysiąc lat', 'Forty years': 'Czterdzieści lat', 'Seventy years': 'Siedemdziesiąt lat' },
    },
    'What did Mary ask Gabriel?': {
      q: 'O co Maryja zapytała Gabriela?',
      a: { 'How it could happen': 'Jak to się stanie', 'What his name was': 'Jak ma na imię', 'What to tell Joseph': 'Co powiedzieć Józefowi', 'When to leave Nazareth': 'Kiedy opuścić Nazaret' },
    },
    'What did Mary call herself when she accepted the news?': {
      q: 'Jak Maryja nazwała samą siebie, przyjmując tę wiadomość?',
      a: { 'The Lord\'s servant': 'Służebnicą Pańską', 'The least in Nazareth': 'Najmniejszą w Nazarecie', 'A daughter of kings': 'Córką królów', 'A humble shepherd': 'Pokorną pasterką' },
    },
    'How did Gabriel describe what God had promised?': {
      q: 'Jak Gabriel podsumował Bożą obietnicę?',
      a: {
        'Nothing God says is impossible': 'Dla Boga nie ma nic niemożliwego',
        'It could only happen in winter': 'Może się to stać tylko zimą',
        'It would require a king': 'Potrzebny będzie do tego król',
        'It would have to wait': 'Trzeba będzie długo czekać',
      },
    },
    'What kind of country did Mary travel through to visit Elizabeth?': {
      q: 'W jakie okolice udała się Maryja, aby odwiedzić Elżbietę?',
      a: { 'Hill country': 'W okolice górzyste', 'Desert': 'Na pustynię', 'Coastline': 'Nad wybrzeże morskie', 'Marshland': 'Na mokradła' },
    },
    'What was Elizabeth filled with when she heard Mary\'s greeting?': {
      q: 'Czym została napełniona Elżbieta, gdy usłyszała pozdrowienie Maryi?',
      a: { 'The Holy Spirit': 'Duchem Świętym', 'Fear': 'Strachem', 'Sorrow': 'Smutkiem', 'Doubt': 'Zwątpieniem' },
    },
    'What did the neighbours want to name Elizabeth\'s baby?': {
      q: 'Jak sąsiedzi chcieli nazwać dziecko Elżbiety?',
      a: { 'Zechariah, after his father': 'Zachariasz, po ojcu', 'Abraham': 'Abraham', 'David': 'Dawid', 'Samuel': 'Samuel' },
    },
    'Why did people object to the name John?': {
      q: 'Dlaczego dziwiono się wyborowi imienia Jan?',
      a: {
        'No relative had that name': 'Nikt w rodzinie nie nosił tego imienia',
        'It was a Roman name': 'Było to imię rzymskie',
        'It belonged to a king': 'Należało do króla',
        'It was too short': 'Było za krótkie',
      },
    },
    'When did Zechariah get his voice back?': {
      q: 'Kiedy Zachariasz odzyskał głos?',
      a: {
        'After he wrote his son\'s name': 'Gdy napisał imię swojego syna',
        'When he left the temple': 'Gdy wyszedł ze świątyni',
        'When Mary visited': 'Gdy przyszła Maryja',
        'When he saw a star': 'Gdy zobaczył gwiazdę',
      },
    },
    'Where did John the Baptist live before he began preaching?': {
      q: 'Gdzie przebywał Jan Chrzciciel, zanim zaczął nauczać?',
      a: { 'In the wilderness': 'Na pustyni', 'In Jerusalem': 'W Jerozolimie', 'In Nazareth': 'W Nazarecie', 'In Egypt': 'W Egipcie' },
    },
    'Whose descendant was Elizabeth?': {
      q: 'Czyją potomkinią była Elżbieta?',
      a: { 'Aaron': 'Aarona', 'Benjamin': 'Beniamina', 'Esau': 'Ezawa', 'Saul': 'Saula' },
    },
    'Why did Zechariah find the angel\'s news hard to believe?': {
      q: 'Dlaczego Zachariaszowi trudno było uwierzyć w słowa anioła?',
      a: {
        'He and Elizabeth were old': 'On i Elżbieta byli już w podeszłym wieku',
        'He already had ten children': 'Miał już dziesięcioro dzieci',
        'He was not married': 'Nie był żonaty',
        'He thought it was a dream': 'Myślał, że to tylko sen',
      },
    },
    'Who did Luke address his Gospel to?': {
      q: 'Do kogo Łukasz skierował swoją Ewangelię?',
      a: { 'Theophilus': 'Do Teofila', 'Timothy': 'Do Tymoteusza', 'Titus': 'Do Tytusa', 'Philemon': 'Do Filemona' },
    },
    'In Mary\'s song, what does God do for the hungry?': {
      q: 'Co w pieśni Maryi Bóg czyni dla głodnych?',
      a: {
        'Fills them with good things': 'Nasyca ich dobrami',
        'Leads them to Egypt': 'Prowadzi ich do Egiptu',
        'Gives them gold': 'Daje im złoto',
        'Sends them quail': 'Zsyła im przepiórki',
      },
    },
    'In Mary\'s song, who does God bring down from their thrones?': {
      q: 'Kogo w pieśni Maryi Bóg strąca z tronów?',
      a: { 'Princes': 'Władców', 'The shepherds': 'Pasterzy', 'The prophets': 'Proroków', 'The poor': 'Ubogich' },
    },
    'How long did Elizabeth keep to herself after she became pregnant?': {
      q: 'Jak długo Elżbieta pozostawała w ukryciu po tym, jak zaszła w ciążę?',
      a: { 'Five months': 'Pięć miesięcy', 'Five days': 'Pięć dni', 'One year': 'Jeden rok', 'Two weeks': 'Dwa tygodnie' },
    },
    'Which governor of Syria does Luke mention with the census?': {
      q: 'Którego wielkorządcę Syrii wymienia Łukasz przy okazji spisu ludności?',
      a: { 'Quirinius': 'Kwiryniusza', 'Pontius Pilate': 'Poncjusza Piłata', 'Felix': 'Feliksa', 'Festus': 'Festusa' },
    },
    'What did Mary wrap the newborn Jesus in?': {
      q: 'W co Maryja owinęła nowo narodzonego Jezusa?',
      a: { 'Strips of cloth': 'W pieluszki', 'A wool blanket': 'W wełniany koc', 'Joseph\'s cloak': 'W płaszcz Józefa', 'A lambskin': 'W owczą skórę' },
    },
    'Why was Jesus laid in a manger?': {
      q: 'Dlaczego Jezusa położono w żłóbku?',
      a: {
        'There was no room for them': 'Nie było dla nich miejsca w gospodzie',
        'It was the custom': 'Taki był zwyczaj',
        'The shepherds suggested it': 'Podpowiedzieli to pasterze',
        'An angel told them to': 'Tak nakazał im anioł',
      },
    },
    'What shone around the shepherds?': {
      q: 'Co rozbłysło wokół pasterzy?',
      a: { 'The glory of the Lord': 'Chwała Pańska', 'The full moon': 'Pełnia księżyca', 'A ring of fire': 'Krąg ognia', 'The morning sun': 'Poranne słońce' },
    },
    'Who did the angel say the good news was for?': {
      q: 'Dla kogo według słów anioła była przeznaczona dobra nowina?',
      a: { 'All people': 'Dla całego ludu', 'Only kings': 'Tylko dla królów', 'Only shepherds': 'Tylko dla pasterzy', 'Only Bethlehem': 'Tylko dla Betlejem' },
    },
    'How did the shepherds feel when the angel appeared?': {
      q: 'Co poczuli pasterze, gdy ukazał się anioł?',
      a: { 'Terrified': 'Wielki strach', 'Bored': 'Znudzenie', 'Sleepy': 'Senność', 'Angry': 'Gniew' },
    },
    'Who did the angel tell the shepherds had been born?': {
      q: 'Kto według słów anioła narodził się pasterzom?',
      a: { 'A Saviour': 'Zbawiciel', 'A soldier': 'Żołnierz', 'A high priest': 'Najwyższy kapłan', 'A shepherd': 'Pasterz' },
    },
    'Who suddenly joined the angel in the shepherds\' field?': {
      q: 'Kto nagle dołączył do anioła na polu pasterzy?',
      a: {
        'A great company of angels': 'Wielki zastęp aniołów',
        'Three kings': 'Trzej królowie',
        'Moses and Elijah': 'Mojżesz i Eliasz',
        'Mary and Joseph': 'Maryja i Józef',
      },
    },
    'Where did the shepherds decide to go when the angels left?': {
      q: 'Dokąd postanowili pójść pasterze, gdy aniołowie odeszli?',
      a: { 'Bethlehem': 'Do Betlejem', 'Jerusalem': 'Do Jerozolimy', 'Nazareth': 'Do Nazaretu', 'Back to sleep': 'Z powrotem spać' },
    },
    'How did the shepherds travel to Bethlehem?': {
      q: 'Jak pasterze udali się do Betlejem?',
      a: { 'In a hurry': 'Pośpiesznie', 'By boat': 'Łodzią', 'On camels': 'Na wielbłądach', 'After three days': 'Po trzech dniach' },
    },
    'How did people react to the shepherds\' story?': {
      q: 'Jak ludzie zareagowali na opowieść pasterzy?',
      a: { 'They were amazed': 'Dziwili się', 'They laughed': 'Śmiali się', 'They were angry': 'Rozgniewali się', 'They fell asleep': 'Zasnęli' },
    },
    'What were the shepherds doing as they went back?': {
      q: 'Co robili pasterze w drodze powrotnej?',
      a: { 'Praising God': 'Wielbili i wysławiali Boga', 'Arguing': 'Spierali się', 'Counting sheep': 'Liczyli owce', 'Looking for the star': 'Szukali gwiazdy' },
    },
    'Who gave Jesus his name before he was conceived?': {
      q: 'Kto podał imię Jezusa jeszcze przed Jego poczęciem?',
      a: { 'The angel': 'Anioł', 'Joseph\'s father': 'Ojciec Józefa', 'The wise men': 'Mędrcy', 'Simeon': 'Symeon' },
    },
    'Where did Mary and Joseph take Jesus to present him to the Lord?': {
      q: 'Dokąd Maryja i Józef zanieśli Jezusa, aby przedstawić Go Panu?',
      a: { 'Jerusalem': 'Do Jerozolimy', 'Nazareth': 'Do Nazaretu', 'Jericho': 'Do Jerycha', 'Hebron': 'Do Hebronu' },
    },
    'What did Simeon do when he saw baby Jesus?': {
      q: 'Co zrobił Symeon, gdy zobaczył małego Jezusa?',
      a: { 'Took him in his arms': 'Wziął Go w objęcia', 'Gave him a coin': 'Dał Mu monetę', 'Blew a trumpet': 'Zadął w trąbę', 'Ran to tell Herod': 'Pobiegł powiedzieć Herodowi' },
    },
    'Simeon called Jesus a light for whom?': {
      q: 'Dla kogo Symeon nazwał Jezusa światłem?',
      a: { 'The Gentiles': 'Dla pogan', 'The Romans': 'Dla Rzymian', 'The priests': 'Dla kapłanów', 'The shepherds': 'Dla pasterzy' },
    },
    'What did Simeon tell Mary would pierce her soul?': {
      q: 'Co według słów Symeona miało przeniknąć duszę Maryi?',
      a: { 'A sword': 'Miecz', 'An arrow': 'Strzała', 'A thorn': 'Cierń', 'A nail': 'Gwóźdź' },
    },
    'Which number does Luke mention when describing Anna’s widowhood?': {
      q: 'Jaką liczbę wymienia Łukasz, opisując wdowieństwo Anny?',
      a: { 'Eighty-four': 'Osiemdziesiąt cztery', 'Forty': 'Czterdzieści', 'Sixty-six': 'Sześćdziesiąt sześć', 'One hundred': 'Sto' },
    },
    'Which tribe was Anna from?': {
      q: 'Z jakiego pokolenia pochodziła Anna?',
      a: { 'Asher': 'Aszera', 'Judah': 'Judy', 'Levi': 'Lewiego', 'Dan': 'Dana' },
    },
    'What did Anna do night and day at the temple?': {
      q: 'Co Anna robiła dniem i nocą w świątyni?',
      a: { 'Fasted and prayed': 'Pościła i modliła się', 'Sewed robes': 'Szyła szaty', 'Sold doves': 'Sprzedawała gołębie', 'Swept the floors': 'Zamiatała posadzki' },
    },
    'Which feast did Mary and Joseph go to Jerusalem for every year?': {
      q: 'Na jakie święto Maryja i Józef chodzili co roku do Jerozolimy?',
      a: { 'Passover': 'Na Paschę', 'Pentecost': 'Na Pięćdziesiątnicę', 'Tabernacles': 'Na Święto Namiotów', 'Purim': 'Na Purim' },
    },
    'How old was Jesus when his parents lost track of him in Jerusalem?': {
      q: 'Ile lat miał Jezus, gdy rodzice zgubili Go w Jerozolimie?',
      a: { 'Twelve': 'Dwanaście', 'Seven': 'Siedem', 'Three': 'Trzy', 'Eighteen': 'Osiemnaście' },
    },
    'How many days did it take to find the boy Jesus?': {
      q: 'Po ilu dniach odnaleziono nastoletniego Jezusa?',
      a: { 'Three': 'Po trzech', 'One': 'Po jednym', 'Seven': 'Po siedmiu', 'Ten': 'Po dziesięciu' },
    },
    'Where did Mary and Joseph find the boy Jesus?': {
      q: 'Gdzie Maryja i Józef odnaleźli dwunastoletniego Jezusa?',
      a: { 'In the temple': 'W świątyni', 'At the market': 'Na targu', 'By the river': 'Nad rzeką', 'With the shepherds': 'U pasterzy' },
    },
    'What was the boy Jesus doing when they found him?': {
      q: 'Co robił młody Jezus, gdy Go odnaleźli?',
      a: {
        'Listening and asking questions': 'Słuchał i zadawał pytania',
        'Playing with friends': 'Bawił się z kolegami',
        'Sleeping': 'Spał',
        'Helping a carpenter': 'Pomagał cieśli',
      },
    },
    'Luke says Jesus grew in stature and in what?': {
      q: 'Łukasz pisze, że Jezus wzrastał w latach i w czym jeszcze?',
      a: { 'Wisdom': 'W mądrości', 'Wealth': 'W bogactwie', 'Silence': 'W milczeniu', 'Fame': 'W sławie' },
    },
    'Who was Joseph\'s father, according to Matthew?': {
      q: 'Kto był ojcem Józefa według Ewangelii Mateusza?',
      a: { 'Jacob': 'Jakub', 'Isaac': 'Izaak', 'Reuben': 'Ruben', 'Zechariah': 'Zachariasz' },
    },
    'Who does Matthew name as the mother of Obed?': {
      q: 'Kogo Mateusz wymienia jako matkę Obeda?',
      a: { 'Ruth': 'Rut', 'Esther': 'Esterę', 'Deborah': 'Deborę', 'Naomi': 'Noemi' },
    },
    'Who comes right after King David in Matthew\'s family tree?': {
      q: 'Kto pojawia się tuż po królu Dawidzie w rodowodzie u Mateusza?',
      a: { 'Solomon': 'Salomon', 'Saul': 'Saul', 'Hezekiah': 'Ezechiasz', 'Ahab': 'Achab' },
    },
    'Matthew counts how many generations from Abraham to David?': {
      q: 'Ile pokoleń od Abrahama do Dawida wylicza Mateusz?',
      a: { 'Fourteen': 'Czternaście', 'Seven': 'Siedem', 'Ten': 'Dziesięć', 'Forty': 'Czterdzieści' },
    },
    'How does Matthew describe Joseph\'s character?': {
      q: 'Jak Mateusz opisuje charakter Józefa?',
      a: { 'Just': 'Sprawiedliwy', 'Rich': 'Bogaty', 'Stubborn': 'Uparty', 'Famous': 'Sławny' },
    },
    'What did the angel tell Joseph not to be afraid to do?': {
      q: 'Czego anioł kazał Józefowi nie bać się uczynić?',
      a: {
        'Take Mary as his wife': 'Wziąć Maryi za swoją małżonkę',
        'Speak to Herod': 'Porozmawiać z Herodem',
        'Leave Nazareth': 'Opuścić Nazaretu',
        'Go to the temple': 'Pójść do świątyni',
      },
    },
    'What did the angel say Jesus would save his people from?': {
      q: 'Od czego według słów anioła Jezus miał zbawić swój lud?',
      a: { 'Their sins': 'Od jego grzechów', 'The Romans': 'Od Rzymian', 'Famine': 'Od głodu', 'King Herod': 'Od króla Heroda' },
    },
    'What did Joseph do when he woke from his dream?': {
      q: 'Co zrobił Józef, gdy obudził się ze snu?',
      a: {
        'What the angel had told him': 'Uczynił tak, jak mu polecił anioł',
        'Went back to sleep': 'Poszedł dalej spać',
        'Ran to the temple': 'Pobiegł do świątyni',
        'Wrote it down': 'Zapisał wszystko',
      },
    },
    'Which prophet wrote about a child called Immanuel?': {
      q: 'Który prorok pisał o dziecku nazwanym Emmanuel?',
      a: { 'Isaiah': 'Izajasz', 'Micah': 'Micheasz', 'Hosea': 'Ozeasz', 'Malachi': 'Malachiasz' },
    },
    'What did the wise men see that made them set out?': {
      q: 'Co zobaczyli Mędrcy, że wyruszyli w drogę?',
      a: { 'A star': 'Gwiazdę', 'An angel': 'Anioła', 'A rainbow': 'Tęczę', 'A burning bush': 'Płonący krzew' },
    },
    'What title did the wise men use for the child they were looking for?': {
      q: 'Jakim tytułem Mędrcy nazwali dziecko, którego szukali?',
      a: { 'King of the Jews': 'Król Żydowski', 'Prince of Peace': 'Książę Pokoju', 'Son of Man': 'Syn Człowieczy', 'Lamb of God': 'Baranek Boży' },
    },
    'How did Herod react to the wise men\'s news?': {
      q: 'Jak Herod zareagował na wiadomość od Mędrców?',
      a: { 'He was troubled': 'Przeraził się i zaniepokoił', 'He celebrated': 'Świętował', 'He laughed': 'Roześmiał się', 'He ignored it': 'Zignorował ją' },
    },
    'Who did Herod ask where the Messiah would be born?': {
      q: 'Kogo Herod zapytał o to, gdzie ma się narodzić Mesjasz?',
      a: {
        'Chief priests and scribes': 'Arcykapłanów i uczonych w Piśmie',
        'His generals': 'Swoich wodzów',
        'The shepherds': 'Pasterzy',
        'Joseph': 'Józefa',
      },
    },
    'What did Herod want the wise men to tell him in private?': {
      q: 'O co Herod wypytał Mędrców potajemnie?',
      a: {
        'When the star had appeared': 'O dokładny czas ukazania się gwiazdy',
        'How much gold they had': 'Ile mają ze sobą złota',
        'Who had sent them': 'Kto ich przysłał',
        'How they got past the guards': 'Jak ominęli straże',
      },
    },
    'What did the star do when it reached the child?': {
      q: 'Co zrobiła gwiazda, gdy dotarła nad miejsce pobytu dziecka?',
      a: { 'Stopped over the place': 'Zatrzymała się nad tym miejscem', 'Fell to earth': 'Spadła na ziemię', 'Turned red': 'Zrobiła się czerwona', 'Split in two': 'Rozdzieliła się na dwie' },
    },
    'How did the wise men feel when they saw the star again?': {
      q: 'Co poczuli Mędrcy, gdy znów zobaczyli gwiazdę?',
      a: { 'Overjoyed': 'Ogromną radość', 'Afraid': 'Strach', 'Confused': 'Zakłopotanie', 'Disappointed': 'Rozczarowanie' },
    },
    'What did the wise men do before they opened their gifts?': {
      q: 'Co zrobili Mędrcy, zanim otworzyli swoje dary?',
      a: { 'Bowed down and worshipped': 'Upadli na twarz i oddali pokłon', 'Asked for a room': 'Poprosili o pokój', 'Lit a fire': 'Rozpalili ogień', 'Sang a hymn': 'Zaśpiewali hymn' },
    },
    'How did the wise men go home?': {
      q: 'Jak Mędrcy wrócili do swojej ojczyzny?',
      a: { 'By a different route': 'Inną drogą', 'By ship': 'Statkiem', 'With the shepherds': 'Razem z pasterzami', 'Through Jerusalem': 'Przez Jerozolimę' },
    },
    'When did Joseph set out for Egypt?': {
      q: 'O jakiej porze Józef wyruszył do Egiptu?',
      a: { 'At night': 'W nocy', 'At noon': 'W południe', 'On the Sabbath': 'W szabat', 'After the harvest': 'Po żniwach' },
    },
    'How long did the family stay in Egypt?': {
      q: 'Jak długo rodzina przebywała w Egipcie?',
      a: { 'Until Herod died': 'Aż do śmierci Heroda', 'Forty days': 'Czterdzieści dni', 'Seven years': 'Siedem lat', 'Until Jesus was twelve': 'Aż Jezus skończył dwanaście lat' },
    },
    'Which prophet does "Out of Egypt I called my son" come from?': {
      q: 'Z księgi którego proroka pochodzą słowa: „Z Egiptu wezwałem Syna mego”?',
      a: { 'Hosea': 'Ozeasza', 'Joel': 'Joela', 'Amos': 'Amosa', 'Jonah': 'Jonasza' },
    },
    'How did Joseph learn it was safe to leave Egypt?': {
      q: 'Skąd Józef dowiedział się, że można bezpiecznie opuścić Egipt?',
      a: {
        'An angel told him in a dream': 'Anioł powiedział mu we śnie',
        'A trader brought news': 'Kupiec przyniósł wieści',
        'He got a letter': 'Dostał list',
        'He saw the star again': 'Znów zobaczył gwiazdę',
      },
    },
    'Which son of Herod was ruling Judea when Joseph came back?': {
      q: 'Który syn Heroda panował w Judei, gdy Józef wracał?',
      a: { 'Archelaus': 'Archelaos', 'Antipas': 'Antypas', 'Philip': 'Filip', 'Agrippa': 'Agryppa' },
    },
    'Which region is Nazareth in?': {
      q: 'W jakiej krainie leży Nazaret?',
      a: { 'Galilee': 'W Galilei', 'Judea': 'W Judei', 'Samaria': 'W Samarii', 'Syria': 'W Syrii' },
    },
    'What did Matthew say Jesus would be called because of his home town?': {
      q: 'Jak według Mateusza miał być nazwany Jezus od nazwy swojego rodzinnego miasta?',
      a: { 'A Nazarene': 'Nazarejczykiem', 'A Samaritan': 'Samarytaninem', 'A Judean': 'Judejczykiem', 'A Levite': 'Lewitą' },
    },
    'Which name goes with Bethlehem in Micah\'s prophecy?': {
      q: 'Jakie drugie określenie towarzyszy Betlejem w proroctwie Micheasza?',
      a: { 'Ephrathah': 'Efrata', 'Shiloh': 'Szilo', 'Zion': 'Syjon', 'Gilead': 'Gilead' },
    },
    'Which of these titles is in Isaiah 9:6?': {
      q: 'Który z tych tytułów znajduje się w Księdze Izajasza 9,6?',
      a: { 'Prince of Peace': 'Książę Pokoju', 'King of Kings': 'Król Królów', 'Lion of Judah': 'Lew z pokolenia Judy', 'Morning Star': 'Gwiazda Poranna' },
    },
    'Isaiah wrote that people walking in darkness have seen a great what?': {
      q: 'Izajasz napisał, że lud chodzący w ciemnościach ujrzał wielką... co?',
      a: { 'Light': 'Światłość', 'Star': 'Gwiazdę', 'King': 'Króla', 'Fire': 'Łunę ognia' },
    },
    'Isaiah wrote about a new shoot from the stump of whom?': {
      q: 'O nowej odrośli z pnia czyjego rodu pisał Izajasz?',
      a: { 'Jesse': 'Jessego', 'Jacob': 'Jakuba', 'Joseph': 'Józefa', 'Levi': 'Lewiego' },
    },
    'Who was King David\'s father?': {
      q: 'Kto był ojcem króla Dawida?',
      a: { 'Jesse': 'Jesse', 'Saul': 'Saul', 'Samuel': 'Samuel', 'Boaz': 'Booz' },
    },
    'Who said "a star will come out of Jacob"?': {
      q: 'Kto wypowiedział słowa: „Wschodzi Gwiazda z Jakuba”?',
      a: { 'Balaam': 'Balaam', 'Moses': 'Mojżesz', 'Elijah': 'Eliasz', 'Joshua': 'Jozue' },
    },
    'Who received an explanation of a vision from Gabriel?': {
      q: 'Kto otrzymał od Gabriela wyjaśnienie widzenia?',
      a: { 'Daniel': 'Daniel', 'Jonah': 'Jonasz', 'Amos': 'Amos', 'Joel': 'Joel' },
    },
    'Which wife of Jacob was buried on the way to Bethlehem?': {
      q: 'Która żona Jakuba została pochowana w drodze do Betlejem?',
      a: { 'Rachel': 'Rachela', 'Leah': 'Lea', 'Bilhah': 'Bilha', 'Zilpah': 'Zilpa' },
    },
    'Which future king was anointed in Bethlehem?': {
      q: 'Który przyszły król został namaszczony w Betlejem?',
      a: { 'David': 'Dawid', 'Solomon': 'Salomon', 'Josiah': 'Jozjasz', 'Hezekiah': 'Ezechiasz' },
    },
    'Which prophet went to Bethlehem to anoint David?': {
      q: 'Który prorok udał się do Betlejem, aby namaścić Dawida?',
      a: { 'Samuel': 'Samuel', 'Nathan': 'Natan', 'Elijah': 'Eliasz', 'Elisha': 'Elizeusz' },
    },
    'Who came to Bethlehem with her mother-in-law Naomi?': {
      q: 'Kto przyszedł do Betlejem ze swoją teściową Noemi?',
      a: { 'Ruth': 'Rut', 'Esther': 'Estera', 'Deborah': 'Debora', 'Hannah': 'Anna' },
    },
    'Who married Ruth and became the father of her son?': {
      q: 'Kto poślubił Rut i został ojcem jej syna?',
      a: { 'Boaz': 'Booz', 'Obed': 'Obed', 'Jesse': 'Jesse', 'Elimelech': 'Elimelek' },
    },
    'What did young David look after in Bethlehem?': {
      q: 'Czym opiekował się młody Dawid w Betlejem?',
      a: { 'His father\'s sheep': 'Owcami swojego ojca', 'A vineyard': 'Winnicą', 'Fishing nets': 'Sieciami rybackimi', 'The king\'s horses': 'Królewskimi końmi' },
    },
    'Finish John\'s line: "And the Word became..."': {
      q: 'Dokończ zdanie z Ewangelii Jana: „A Słowo stało się...”',
      a: { 'Flesh': 'Ciałem', 'Fire': 'Ogniem', 'Law': 'Prawem', 'Song': 'Pieśnią' },
    },
    'John says God loved the world so much that he gave what?': {
      q: 'Jan pisze, że Bóg tak umiłował świat, że co dał?',
      a: { 'His only Son': 'Swojego Jednorodzonego Syna', 'The ten commandments': 'Dziesięć przykazań', 'A new temple': 'Nową świątynię', 'A rainbow': 'Tęczę' },
    },
    'Who asked if anything good could come out of Nazareth?': {
      q: 'Kto zapytał, czy może być coś dobrego z Nazaretu?',
      a: { 'Nathanael': 'Natanael', 'Thomas': 'Tomasz', 'Peter': 'Piotr', 'Judas': 'Judasz' },
    },
    'Which town was Jesus brought up in?': {
      q: 'W jakim mieście wychował się Jezus?',
      a: { 'Nazareth': 'W Nazarecie', 'Bethlehem': 'W Betlejem', 'Jerusalem': 'W Jerozolimie', 'Cana': 'W Kanie' },
    },
    'About how old was Jesus when he began his ministry?': {
      q: 'Ile mniej więcej lat miał Jezus, gdy rozpoczynał swoją działalność?',
      a: { 'Thirty': 'Trzydzieści', 'Twenty': 'Dwadzieścia', 'Forty': 'Czterdzieści', 'Fifty': 'Pięćdziesiąt' },
    },
    'Who baptized Jesus?': {
      q: 'Kto ochrzcił Jezusa?',
      a: { 'John the Baptist': 'Jan Chrzciciel', 'Peter': 'Piotr', 'Zechariah': 'Zachariasz', 'Andrew': 'Andrzej' },
    },
    'What did John the Baptist eat in the wilderness?': {
      q: 'Co jadł Jan Chrzciciel na pustyni?',
      a: { 'Locusts and wild honey': 'Szarańczę i miód leśny', 'Bread and fish': 'Chleb i ryby', 'Figs and olives': 'Figi i oliwki', 'Manna': 'Mannę' },
    },
    'What were John the Baptist\'s clothes made of?': {
      q: 'Z czego było zrobione odzienie Jana Chrzciciela?',
      a: { 'Camel\'s hair': 'Z sierści wielbłądziej', 'Linen': 'Z lnu', 'Sheepskin': 'Z owczej skóry', 'Palm leaves': 'Z liści palmowych' },
    },
    'Which river was Jesus baptized in?': {
      q: 'W jakiej rzece został ochrzczony Jezus?',
      a: { 'The Jordan': 'W Jordanie', 'The Nile': 'W Nilu', 'The Euphrates': 'W Eufracie', 'The Tigris': 'W Tygrysie' },
    },
    'At Jesus\' baptism, the Spirit came down like what?': {
      q: 'Pod jaką postacią zstąpił Duch podczas chrztu Jezusa?',
      a: { 'A dove': 'Gołębicy', 'A flame': 'Płomienia', 'An eagle': 'Orła', 'A cloud': 'Obłoku' },
    },
    'Which of these does Matthew name as one of Jesus\' brothers?': {
      q: 'Którego z nich Mateusz wymienia wśród braci Jezusa?',
      a: { 'James': 'Jakuba', 'Andrew': 'Andrzeja', 'Philip': 'Filipa', 'Stephen': 'Szczepana' },
    },
    'Where did Jesus turn water into wine?': {
      q: 'Gdzie Jezus przemienił wodę w wino?',
      a: { 'Cana': 'W Kanie', 'Nazareth': 'W Nazarecie', 'Bethlehem': 'W Betlejem', 'Jericho': 'W Jerychu' },
    },
    'At the wedding in Cana, who told the servants to do whatever Jesus said?': {
      q: 'Kto na weselu w Kanie powiedział sługom, aby zrobili wszystko, cokolwiek Jezus im powie?',
      a: { 'His mother': 'Jego Matka', 'The groom': 'Pan młody', 'Peter': 'Piotr', 'The host': 'Gospodarz' },
    },
    'Which archangel is named in the book of Jude?': {
      q: 'Który archanioł jest wymieniony z imienia w Liście Judy?',
      a: { 'Michael': 'Michał', 'Gabriel': 'Gabriel', 'Uriel': 'Uriel', 'Raphael': 'Rafał' },
    },
    'Which gift of the wise men comes first in Matthew\'s list?': {
      q: 'Który dar Mędrców jest wymieniony jako pierwszy u Mateusza?',
      a: { 'Gold': 'Złoto', 'Frankincense': 'Kadzidło', 'Myrrh': 'Mirra', 'Silver': 'Srebro' },
    },

    // ── Family Bible Trivia (FAMILY_TRIVIA — 100) ──
    'What did God call the dry land in Genesis?': {
      q: 'Jak Bóg nazwał suchy ląd w Księdze Rodzaju?',
      a: { 'Earth': 'Ziemią', 'Heaven': 'Niebem', 'Sea': 'Morzem', 'Night': 'Nocą' },
    },
    'What did God make along with the two great lights in Genesis?': {
      q: 'Co Bóg uczynił wraz z dwoma wielkimi światłami w Księdze Rodzaju?',
      a: { 'The stars': 'Gwiazdy', 'A pillar of smoke': 'Słup dymu', 'The ark': 'Arkę', 'A burning bush': 'Płonący krzew' },
    },
    'What job did God give Adam in the garden?': {
      q: 'Jakie zadanie Bóg powierzył Adamowi w ogrodzie?',
      a: { 'Tend and keep it': 'Uprawiać go i doglądać', 'Build a tower': 'Zbudować wieżę', 'Make a boat': 'Zrobić łódź', 'Count the stars': 'Policzyć gwiazdy' },
    },
    'What did Adam give names to?': {
      q: 'Komu Adam nadał nazwy?',
      a: { 'Animals and birds': 'Zwierzętom i ptakom', 'Rivers and mountains': 'Rzekom i górom', 'The sun and moon': 'Słońcu i księżycowi', 'Cities and villages': 'Miastom i wioskom' },
    },
    'What material did Noah use to waterproof the ark?': {
      q: 'Jakiego materiału użył Noe, aby uszczelnić arkę przed wodą?',
      a: { 'Pitch': 'Smoły', 'Clay': 'Gliny', 'Sand': 'Piasku', 'Wool': 'Wełny' },
    },
    'How many of his sons went into the ark with Noah?': {
      q: 'Ilu synów Noego weszło z nim do arki?',
      a: { 'Three': 'Trzech', 'Two': 'Dwóch', 'Four': 'Czterech', 'Seven': 'Siedmiu' },
    },
    'Which bird brought Noah a fresh olive leaf?': {
      q: 'Który ptak przyniósł Noemu świeży listek oliwny?',
      a: { 'A dove': 'Gołębica', 'A raven': 'Kruk', 'A sparrow': 'Wróbel', 'An eagle': 'Orzeł' },
    },
    'How old was Noah when the flood came?': {
      q: 'Ile lat miał Noe, gdy nadszedł potop?',
      a: { '600 years old': '600 lat', '60 years old': '60 lat', '100 years old': '100 lat', '300 years old': '300 lat' },
    },
    'What sign did God put in the clouds after the flood?': {
      q: 'Jaki znak Bóg umieścił na obłokach po potopie?',
      a: { 'A rainbow': 'Tęczę', 'A ladder': 'Drabinę', 'A golden crown': 'Złotą koronę', 'A shining sword': 'Lśniący miecz' },
    },
    'What were the builders of Babel trying to make very tall?': {
      q: 'Co budowniczowie w Babel próbowali wznieść bardzo wysoko?',
      a: { 'A tower': 'Wieżę', 'A ship': 'Statek', 'A wall': 'Mur', 'An altar': 'Ołtarz' },
    },
    'What did God ask Abram to count as a picture of his descendants?': {
      q: 'Co Bóg kazał policzyć Abramowi jako obraz jego potomstwa?',
      a: { 'The stars': 'Gwiazdy', 'His sheep': 'Jego owce', 'The trees': 'Drzewa', 'The hills': 'Wzgórza' },
    },
    'What new name did God give Abram?': {
      q: 'Jakie nowe imię Bóg nadał Abramowi?',
      a: { 'Abraham': 'Abraham', 'Israel': 'Izrael', 'Isaac': 'Izaak', 'Joseph': 'Józef' },
    },
    'What did Sarah do when she heard she would have a son?': {
      q: 'Co zrobiła Sara, gdy usłyszała, że będzie miała syna?',
      a: { 'Laughed to herself': 'Roześmiała się w duchu', 'Clapped her hands': 'Zaklaskała w dłonie', 'Played a harp': 'Zagrała na harfie', 'Ran to a well': 'Pobiegła do studni' },
    },
    'What name did Abraham give Sarah\'s son?': {
      q: 'Jakie imię Abraham nadał synowi Sary?',
      a: { 'Isaac': 'Izaak', 'Ishmael': 'Izmael', 'Esau': 'Ezaw', 'Jacob': 'Jakub' },
    },
    'What did Rebekah offer to water for Abraham\'s servant?': {
      q: 'Co Rebeka zaproponowała, że napoi dla sługi Abrahama?',
      a: { 'His camels': 'Jego wielbłądy', 'His sheep': 'Jego owce', 'His goats': 'Jego kozy', 'His horses': 'Jego konie' },
    },
    'What did Esau sell in exchange for bread and lentil stew?': {
      q: 'Co Ezaw sprzedał w zamian za chleb i potrawę z soczewicy?',
      a: { 'His birthright': 'Swoje pierworództwo', 'His bow': 'Swój łuk', 'His tent': 'Swój namiot', 'His sandals': 'Swoje sandały' },
    },
    'What did Jacob see stretching from earth to heaven in a dream?': {
      q: 'Co Jakub zobaczył we śnie, sięgające od ziemi aż do nieba?',
      a: { 'A stairway or ladder': 'Drabinę lub schody', 'A vine': 'Krzew winny', 'A rainbow': 'Tęczę', 'A tower': 'Wieżę' },
    },
    'How many years did Jacob first serve for Rachel?': {
      q: 'Ile lat Jakub służył najpierw za Rachelę?',
      a: { 'Seven years': 'Siedem lat', 'Seven days': 'Siedem dni', 'One year': 'Jeden rok', 'Forty years': 'Czterdzieści lat' },
    },
    'What new name was Jacob given?': {
      q: 'Jakie nowe imię otrzymał Jakub?',
      a: { 'Israel': 'Izrael', 'Abraham': 'Abraham', 'Joshua': 'Jozue', 'Benjamin': 'Beniamin' },
    },
    'In Joseph\'s dream, what did his brothers\' sheaves do?': {
      q: 'Co zrobiły snopy braci we śnie Józefa?',
      a: { 'Bowed to his sheaf': 'Pokłoniły się jego snopowi', 'Turned into trees': 'Zamieniły się w drzewa', 'Floated on water': 'Unosiły się na wodzie', 'Caught fire': 'Stanęły w ogniu' },
    },
    'What job did Joseph have in Pharaoh\'s plan for the famine?': {
      q: 'Jakie zadanie miał Józef w planie faraona na czas głodu?',
      a: {
        'Store food during good years': 'Gromadzić żywność w latach urodzaju',
        'Build more ships': 'Budować więcej statków',
        'Plant olive groves': 'Sadzić gaje oliwne',
        'Dig a new river': 'Wykopać nową rzekę',
      },
    },
    'What did Joseph put in Benjamin\'s sack?': {
      q: 'Co Józef kazał włożyć do worka Beniamina?',
      a: { 'His silver cup': 'Swój srebrny kubek', 'A golden crown': 'Złotą koronę', 'A scroll': 'Zwój pisma', 'His ring': 'Swój pierścień' },
    },
    'What did Moses\' mother make into a floating basket?': {
      q: 'Z czego matka Mojżesza zrobiła pływający koszyk?',
      a: { 'Papyrus reeds': 'Z trzciny papirusowej', 'Cedar wood': 'Z drewna cedrowego', 'Wool cloth': 'Z wełnianego sukna', 'Clay bricks': 'Z glinianych cegieł' },
    },
    'Who found Moses\' basket by the river?': {
      q: 'Kto znalazł koszyk z Mojżeszem nad rzeką?',
      a: { 'Pharaoh\'s daughter': 'Córka faraona', 'Miriam': 'Miriam', 'Aaron': 'Aaron', 'Jethro': 'Jetro' },
    },
    'What was unusual about the bush Moses saw?': {
      q: 'Co niezwykłego było w krzewie, który zobaczył Mojżesz?',
      a: {
        'It burned without being consumed': 'Płonął, ale się nie spalał',
        'It grew silver leaves': 'Rosły na nim srebrne liście',
        'It floated in the air': 'Unosił się w powietrzu',
        'It sang a song': 'Śpiewał pieśń',
      },
    },
    'What did God tell Moses to take off at the burning bush?': {
      q: 'Co Bóg kazał Mojżeszowi zdjąć przy płonącym krzewie?',
      a: { 'His sandals': 'Sandały', 'His cloak': 'Płaszcz', 'His belt': 'Pas', 'His turban': 'Zawój' },
    },
    'What instrument did Miriam play after crossing the sea?': {
      q: 'Na jakim instrumencie grała Miriam po przejściu przez morze?',
      a: { 'A tambourine': 'Na bębenku', 'A harp': 'Na harfie', 'A trumpet': 'Na trąbie', 'A flute': 'Na flecie' },
    },
    'What did the Israelites call the bread from heaven?': {
      q: 'Jak Izraelici nazwali chleb z nieba?',
      a: { 'Manna': 'Manna', 'Grapes': 'Winogrona', 'Lentils': 'Soczewica', 'Figs': 'Figi' },
    },
    'How many days each week could the Israelites gather manna?': {
      q: 'Przez ile dni w tygodniu Izraelici mogli zbierać mannę?',
      a: { 'Six': 'Sześć', 'Five': 'Pięć', 'Seven': 'Siedem', 'One': 'Jeden' },
    },
    'What did God give Moses on two stone tablets?': {
      q: 'Co Bóg dał Mojżeszowi na dwóch kamiennych tablicach?',
      a: { 'The Ten Commandments': 'Dziesięć Przykazań', 'A map of Egypt': 'Mapę Egiptu', 'A list of kings': 'Listę królów', 'A song for Miriam': 'Pieśń dla Miriam' },
    },
    'What fruit did the spies carry on a pole between two men?': {
      q: 'Jakie owoce zwiadowcy nieśli na drągu we dwóch?',
      a: { 'A cluster of grapes': 'Kiść winogron', 'A bunch of bananas': 'Kiść bananów', 'A basket of olives': 'Kosz oliwek', 'A branch of figs': 'Gałąź fig' },
    },
    'Who took over leadership after Moses?': {
      q: 'Kto przejął przywództwo po Mojżeszu?',
      a: { 'Joshua': 'Jozue', 'Caleb': 'Kaleb', 'Gideon': 'Gedeon', 'Samuel': 'Samuel' },
    },
    'What did Rahab tie in her window as a sign?': {
      q: 'Co Rachab przywiązała w swoim oknie jako znak?',
      a: { 'A scarlet cord': 'Szkarłatny sznur', 'A white cloth': 'Białą chustę', 'A golden ribbon': 'Złotą wstążkę', 'A green branch': 'Zieloną gałązkę' },
    },
    'How many times did the people march around Jericho on the seventh day?': {
      q: 'Ile razy lud obszedł Jerycho siódmego dnia?',
      a: { 'Seven': 'Siedem', 'One': 'Jeden', 'Three': 'Trzy', 'Twelve': 'Dwanaście' },
    },
    'What did Gideon ask to be wet while the ground stayed dry?': {
      q: 'Co na prośbę Gedeona miało być mokre, podczas gdy ziemia pozostanie sucha?',
      a: { 'A wool fleece': 'Runo wełny', 'His cloak': 'Jego płaszcz', 'A stone': 'Kamień', 'A basket': 'Kosz' },
    },
    'How many men were left in Gideon\'s army after the drinking test?': {
      q: 'Ilu ludzi pozostało w wojsku Gedeona po próbie picia wody?',
      a: { '300': '300', '30': '30', '3,000': '3 000', '30,000': '30 000' },
    },
    'What unusual items did Gideon\'s men carry with their trumpets?': {
      q: 'Jakie niezwykłe przedmioty nieśli ludzie Gedeona oprócz trąb?',
      a: { 'Empty jars with torches inside': 'Puste dzbany z pochodniami w środku', 'Baskets of fish': 'Kosze z rybami', 'Bowls of flour': 'Misy z mąką', 'Strings of bells': 'Sznury dzwonków' },
    },
    'Where was young Samuel lying when God called him?': {
      q: 'Gdzie leżał młody Samuel, gdy zawołał go Bóg?',
      a: { 'In the Lord\'s temple': 'W przybytku Pańskim', 'In a boat': 'W łodzi', 'Under an oak tree': 'Pod dębem', 'On a city wall': 'Na murze miejskim' },
    },
    'What did David pick up from the brook before facing Goliath?': {
      q: 'Co Dawid wybrał z potoku przed walką z Goliatem?',
      a: { 'Five smooth stones': 'Pięć gładkich kamieni', 'Seven reeds': 'Siedem trzcin', 'Three sticks': 'Trzy kije', 'Twelve shells': 'Dwanaście muszelek' },
    },
    'What did Samuel\'s mother bring him each year?': {
      q: 'Co matka Samuela przynosiła mu każdego roku?',
      a: { 'A little robe': 'Małą szatkę', 'A bronze shield': 'Tarczę z brązu', 'A basket of figs': 'Koszyk fig', 'A new harp': 'Nową harfę' },
    },
    'What did Solomon ask God for to help him lead?': {
      q: 'O co Salomon poprosił Boga, aby pomógł mu mądrze rządzić?',
      a: { 'An understanding heart': 'O rozumne serce', 'More horses': 'O więcej koni', 'A bigger palace': 'O większy pałac', 'A longer crown': 'O wyższą koronę' },
    },
    'Beside which brook did Elijah stay before visiting the widow?': {
      q: 'Nad jakim potokiem przebywał Eliasz, zanim udał się do wdowy?',
      a: { 'Cherith': 'Kerit', 'Kidron': 'Cedron', 'Jabbok': 'Jabbok', 'Arnon': 'Arnon' },
    },
    'What did the widow\'s flour and oil do during the famine?': {
      q: 'Co działo się z mąką i oliwą wdowy w czasie głodu?',
      a: { 'They did not run out': 'Nie wyczerpały się', 'They turned into honey': 'Zamieniły się w miód', 'They filled the sea': 'Wypełniły morze', 'They disappeared at once': 'Od razu zniknęły' },
    },
    'What happened to the borrowed axe head when Elisha threw a stick into the water?': {
      q: 'Co stało się z pożyczonym ostrzem siekiery, gdy Elizeusz wrzucił kawałek drewna do wody?',
      a: { 'It floated': 'Wypłynęło na powierzchnię', 'It turned to gold': 'Zamieniło się w złoto', 'It split in two': 'Pękło na pół', 'It sank deeper': 'Zatonęło jeszcze głębiej' },
    },
    'How many times did Naaman wash in the Jordan?': {
      q: 'Ile razy Naaman obmył się w Jordanie?',
      a: { 'Seven': 'Siedem', 'Three': 'Trzy', 'Ten': 'Dziesięć', 'Twelve': 'Dwanaście' },
    },
    'What did Daniel ask to eat instead of the king\'s food?': {
      q: 'O jakie jedzenie poprosił Daniel zamiast potraw ze stołu królewskiego?',
      a: { 'Vegetables and water': 'O jarzyny i wodę', 'Bread and honey': 'O chleb i miód', 'Fish and milk': 'O ryby i mleko', 'Meat and wine': 'O mięso i wino' },
    },
    'How often did Daniel pray each day in Daniel 6?': {
      q: 'Ile razy dziennie modlił się Daniel według 6 rozdziału Księgi Daniela?',
      a: { 'Three times': 'Trzy razy', 'Once': 'Raz', 'Seven times': 'Siedem razy', 'Twelve times': 'Dwanaście razy' },
    },
    'How many people did the king see walking in the fiery furnace?': {
      q: 'Ile postaci chodzących w rozpalonym piecu zobaczył król?',
      a: { 'Four': 'Cztery', 'Two': 'Dwie', 'Three': 'Trzy', 'Seven': 'Siedem' },
    },
    'Which city did God first tell Jonah to go to?': {
      q: 'Do jakiego miasta Bóg najpierw posłał Jonasza?',
      a: { 'Nineveh': 'Do Niniwy', 'Jerusalem': 'Do Jerozolimy', 'Damascus': 'Do Damaszku', 'Bethlehem': 'Do Betlejem' },
    },
    'What grew over Jonah to give him shade?': {
      q: 'Co wyrosło nad Jonaszem, aby dać mu cień?',
      a: { 'A vine': 'Krzew rącznika', 'A stone roof': 'Kamienny dach', 'A cedar house': 'Cedrowy domek', 'A tent': 'Namiot' },
    },
    'Where did Jesus tell the crowd to sit before he shared the five loaves?': {
      q: 'Gdzie Jezus kazał usiąść tłumom, zanim rozdzielił pięć chlebów?',
      a: { 'On the grass': 'Na trawie', 'Inside the temple': 'W świątyni', 'On boats': 'W łodziach', 'In a palace': 'W pałacu' },
    },
    'How many loaves did the boy have before Jesus fed the crowd?': {
      q: 'Ile chlebów miał chłopiec, zanim Jezus nakarmił tłum?',
      a: { 'Five': 'Pięć', 'Two': 'Dwa', 'Seven': 'Siedem', 'Twelve': 'Dwanaście' },
    },
    'What kind of loaves did the boy bring?': {
      q: 'Jakie chleby miał ze sobą chłopiec?',
      a: { 'Barley loaves': 'Chleby jęczmienne', 'Wheat loaves': 'Chleby pszenne', 'Rye loaves': 'Chleby żytnie', 'Rice loaves': 'Chleby ryżowe' },
    },
    'What was Jesus doing in the boat when the storm came?': {
      q: 'Co robił Jezus w łodzi, gdy zerwała się burza?',
      a: { 'Sleeping': 'Spał', 'Cooking': 'Gotował', 'Mending a net': 'Naprawiał sieć', 'Reading a scroll': 'Czytał zwój' },
    },
    'What did Jesus say to the storm?': {
      q: 'Co Jezus powiedział do burzy?',
      a: { 'Peace, be still': 'Milcz, ucisz się', 'Row harder': 'Wiosłujcie mocniej', 'Build a bigger boat': 'Zbudujcie większą łódź', 'Wait until morning': 'Poczekajcie do rana' },
    },
    'Which disciple began walking on the water toward Jesus?': {
      q: 'Który uczeń zaczął iść po wodzie w stronę Jezusa?',
      a: { 'Peter': 'Piotr', 'John': 'Jan', 'Thomas': 'Tomasz', 'Philip': 'Filip' },
    },
    'What did Jesus do for the children brought to him in Mark 10?': {
      q: 'Co Jezus zrobił dla dzieci, które przynoszono do Niego w 10 rozdziale Ewangelii Marka?',
      a: {
        'Took them in his arms and blessed them': 'Brał je w objęcia i błogosławił',
        'Sent them to find a coin': 'Wysłał je po monetę',
        'Asked them to count fish': 'Poprosił je, by policzyły ryby',
        'Told them to climb a tree': 'Kazał im wejść na drzewo',
      },
    },
    'How much did Zacchaeus promise to repay anyone he had cheated?': {
      q: 'Ile Zacheusz obiecał zwrócić każdemu, kogo skrzywdził?',
      a: { 'Four times as much': 'Poczwórnie', 'Twice as much': 'Podwójnie', 'Exactly the same amount': 'Dokładnie tyle samo', 'Ten times as much': 'Dziesięciokrotnie' },
    },
    'Why did Zacchaeus climb a tree?': {
      q: 'Dlaczego Zacheusz wspiął się na drzewo?',
      a: {
        'He was short and could not see over the crowd': 'Był niskiego wzrostu i nie mógł zobaczyć przez tłum',
        'He was picking fruit': 'Zbierał owoce',
        'He was hiding from birds': 'Chował się przed ptakami',
        'He wanted to build a house': 'Chciał zbudować domek',
      },
    },
    'What did Zacchaeus promise to give to the poor?': {
      q: 'Co Zacheusz obiecał oddać ubogim?',
      a: { 'Half his possessions': 'Połowę swojego majątku', 'One loaf': 'Jeden bochenek', 'A fishing boat': 'Łódź rybacką', 'A single coin': 'Jedną monetę' },
    },
    'How many people carried the man on a mat to Jesus in Mark 2?': {
      q: 'Ile osób niosło sparaliżowanego na macie do Jezusa w 2 rozdziale Ewangelii Marka?',
      a: { 'Four': 'Cztery', 'Two': 'Dwie', 'Seven': 'Siedem', 'Twelve': 'Dwanaście' },
    },
    'What did Jesus tell the healed man to pick up?': {
      q: 'Co Jezus kazał podnieść uzdrowionemu człowiekowi?',
      a: { 'His mat': 'Swoje łoże', 'A basket': 'Kosz', 'A net': 'Sieć', 'A water jar': 'Dzban na wodę' },
    },
    'How many healed men returned to thank Jesus in Luke 17?': {
      q: 'Ilu uzdrowionych wróciło, aby podziękować Jezusowi w 17 rozdziale Ewangelii Łukasza?',
      a: { 'One': 'Jeden', 'Two': 'Dwóch', 'Five': 'Pięciu', 'Ten': 'Dziesięciu' },
    },
    'What did the father give his returning son in Jesus\' parable?': {
      q: 'Co ojciec dał powracającemu synowi w przypowieści Jezusa?',
      a: { 'A robe, a ring and sandals': 'Szatę, pierścień i sandały', 'A fishing net': 'Sieć rybacką', 'A walking stick': 'Laskę podróżną', 'A bag of seed': 'Worek ziarna' },
    },
    'What job was the lost son doing before he came home?': {
      q: 'Jaką pracę wykonywał syn marnotrawny, zanim wrócił do domu?',
      a: { 'Feeding pigs': 'Pasł świnie', 'Keeping sheep': 'Pilnował owiec', 'Planting olives': 'Sadził oliwki', 'Building boats': 'Budował łodzie' },
    },
    'How many sheep did the shepherd leave to look for the lost one?': {
      q: 'Ile owiec zostawił pasterz, aby szukać tej jednej zagubionej?',
      a: { 'Ninety-nine': 'Dziewięćdziesiąt dziewięć', 'Nine': 'Dziewięć', 'Forty': 'Czterdzieści', 'Twelve': 'Dwanaście' },
    },
    'What did the woman use to search for her lost coin?': {
      q: 'Czego użyła kobieta, aby odszukać zgubioną monetę?',
      a: { 'A lamp': 'Lampy', 'A fishing net': 'Sieci rybackiej', 'A telescope': 'Lunety', 'A ladder': 'Drabiny' },
    },
    'What did the good Samaritan pour on the injured man\'s wounds?': {
      q: 'Czym miłosierny Samarytanin polał rany pobitego człowieka?',
      a: { 'Oil and wine': 'Oliwą i winem', 'Milk and honey': 'Mlekiem i miodem', 'Water and salt': 'Wodą z solą', 'Flour and oil': 'Mąką i oliwą' },
    },
    'What did Martha\'s sister Mary do while Jesus visited?': {
      q: 'Co robiła Maria, siostra Marty, podczas wizyty Jezusa?',
      a: {
        'Sat at his feet and listened': 'Usiadła u Jego stóp i słuchała',
        'Climbed a tree': 'Weszła na drzewo',
        'Went fishing': 'Poszła łowić ryby',
        'Slept in a boat': 'Spała w łodzi',
      },
    },
    'Who came to speak with Jesus at night in John 3?': {
      q: 'Kto przyszedł porozmawiać z Jezusem nocą w 3 rozdziale Ewangelii Jana?',
      a: { 'Nicodemus': 'Nikodem', 'Zacchaeus': 'Zacheusz', 'Cornelius': 'Korneliusz', 'Barnabas': 'Barnaba' },
    },
    'What did Jesus ask the Samaritan woman to give him?': {
      q: 'O co Jezus poprosił Samarytankę przy studni?',
      a: { 'A drink': 'O wodę do picia', 'A loaf of bread': 'O bochenek chleba', 'A coin': 'O monetę', 'A place to sleep': 'O nocleg' },
    },
    'Where did Jesus tell the man to wash after putting mud on his eyes?': {
      q: 'Gdzie Jezus kazał obmyć się niewidomemu po nałożeniu błota na jego oczy?',
      a: { 'The pool of Siloam': 'W sadzawce Siloam', 'The Jordan River': 'W rzece Jordan', 'The Sea of Galilee': 'W Jeziorze Galilejskim', 'The pool of Bethesda': 'W sadzawce Betesda' },
    },
    'How many days had Lazarus been in the tomb when Jesus arrived?': {
      q: 'Od ilu dni Łazarz leżał w grobie, gdy przybył Jezus?',
      a: { 'Four': 'Od czterech', 'One': 'Od jednego', 'Two': 'Od dwóch', 'Seven': 'Od siedmiu' },
    },
    'Which follower said he would not believe unless he saw the nail marks?': {
      q: 'Który uczeń powiedział, że nie uwierzy, dopóki nie zobaczy śladów gwoździ?',
      a: { 'Thomas': 'Tomasz', 'Andrew': 'Andrzej', 'Philip': 'Filip', 'Matthew': 'Mateusz' },
    },
    'Which side of the boat did Jesus tell the disciples to cast their net on?': {
      q: 'Po której stronie łodzi Jezus kazał uczniom zarzucić sieć?',
      a: { 'The right side': 'Po prawej stronie', 'The left side': 'Po lewej stronie', 'The front': 'Z przodu', 'The back': 'Z tyłu' },
    },
    'How many fish were in the disciples\' large catch in John 21?': {
      q: 'Ile wielkich ryb złowili uczniowie w 21 rozdziale Ewangelii Jana?',
      a: { '153': '153', '12': '12', '70': '70', '100': '100' },
    },
    'Which disciple ran to the tomb with Peter?': {
      q: 'Który uczeń pobiegł do grobu razem z Piotrem?',
      a: { 'The disciple Jesus loved': 'Uczeń, którego Jezus miłował', 'Matthew': 'Mateusz', 'Thomas': 'Tomasz', 'Philip': 'Filip' },
    },
    'Who sat at the tax booth when Jesus called him in Matthew 9?': {
      q: 'Kto siedział w komorze celnej, gdy Jezus powołał go w 9 rozdziale Ewangelii Mateusza?',
      a: { 'Matthew': 'Mateusz', 'Andrew': 'Andrzej', 'Thomas': 'Tomasz', 'James': 'Jakub' },
    },
    'What was Andrew\'s brother\'s name?': {
      q: 'Jak nazywał się brat Andrzeja?',
      a: { 'Simon Peter': 'Szymon Piotr', 'James': 'Jakub', 'Philip': 'Filip', 'Thomas': 'Tomasz' },
    },
    'In Jesus\' parable, where did the wise man build his house?': {
      q: 'Gdzie roztropny człowiek zbudował swój dom w przypowieści Jezusa?',
      a: { 'On rock': 'Na skale', 'On sand': 'Na piasku', 'In a tree': 'Na drzewie', 'On a boat': 'Na łodzi' },
    },
    'In Jesus\' parable, which tiny seed grew into a large garden plant?': {
      q: 'Jakie maleńkie ziarenko wyrosło na wielką roślinę w przypowieści Jezusa?',
      a: { 'A mustard seed': 'Ziarnko gorczycy', 'A grape seed': 'Pestka winogrona', 'An olive stone': 'Pestka oliwki', 'A fig seed': 'Nasionko figi' },
    },
    'What did Jesus compare the kingdom to in dough?': {
      q: 'Do czego dodawanego do ciasta Jezus porównał królestwo niebieskie?',
      a: { 'Yeast': 'Do zaczynu', 'Salt': 'Do soli', 'Oil': 'Do oliwy', 'Water': 'Do wody' },
    },
    'What did Jesus tell his followers to be toward their enemies?': {
      q: 'Jaką postawę wobec nieprzyjaciół nakazał swoim uczniom Jezus?',
      a: { 'Loving': 'Pełną miłości', 'Silent': 'Milczącą', 'Boastful': 'Przechwalającą się', 'Jealous': 'Zazdrosną' },
    },
    'What did Jesus do before giving the loaves to the crowd?': {
      q: 'Co zrobił Jezus, zanim rozdał chleby tłumowi?',
      a: { 'Gave thanks': 'Podziękował Bogu', 'Sold them': 'Sprzedał je', 'Hid them': 'Schował je', 'Counted coins': 'Policzył monety' },
    },
    'What appeared above the disciples at Pentecost?': {
      q: 'Co ukazało się nad uczniami w dniu Pięćdziesiątnicy?',
      a: { 'Tongues like fire': 'Języki jakby z ognia', 'A rainbow': 'Tęcza', 'An olive branch': 'Gałązka oliwna', 'A cloud of dust': 'Chmura kurzu' },
    },
    'How many people joined the believers on the day described in Acts 2?': {
      q: 'Ile osób dołączyło do wierzących w dniu opisanym w 2 rozdziale Dziejów Apostolskich?',
      a: { 'About 3,000': 'Około 3 000', 'About 30': 'Około 30', 'About 300': 'Około 300', 'About 12,000': 'Około 12 000' },
    },
    'What did the first believers share with one another?': {
      q: 'Czym dzielili się między sobą pierwsi wierzący?',
      a: { 'Their possessions': 'Swoim dobytkiem', 'Only their names': 'Tylko swoimi imionami', 'Only their sandals': 'Tylko swoimi sandałami', 'Only their tools': 'Tylko swoimi narzędziami' },
    },
    'What did Dorcas make for others?': {
      q: 'Co Dorkas szyła dla innych?',
      a: { 'Coats and garments': 'Suknie i płaszcze', 'Fishing boats': 'Łodzie rybackie', 'Clay jars': 'Gliniane dzbany', 'Trumpets': 'Trąby' },
    },
    'What was Cornelius\' job?': {
      q: 'Kim był Korneliusz?',
      a: { 'A centurion': 'Setnikiem', 'A tentmaker': 'Wytwórcą namiotów', 'A fisherman': 'Rybakiem', 'A farmer': 'Rolnikiem' },
    },
    'Who met an Ethiopian traveler reading Isaiah?': {
      q: 'Kto spotkał podróżnego z Etiopii czytającego Księgę Izajasza?',
      a: { 'Philip': 'Filip', 'Peter': 'Piotr', 'Barnabas': 'Barnaba', 'Silas': 'Sylas' },
    },
    'Who was singing hymns with Paul in prison?': {
      q: 'Kto śpiewał hymny razem z Pawłem w więzieniu?',
      a: { 'Silas': 'Sylas', 'Peter': 'Piotr', 'Philip': 'Filip', 'Stephen': 'Szczepan' },
    },
    'What did Lydia sell?': {
      q: 'Czym handlowała Lidia?',
      a: { 'Purple cloth': 'Purpurą', 'Fish': 'Rybami', 'Pottery': 'Naczyniami z gliny', 'Spices': 'Przyprawami' },
    },
    'What job did Paul share with Aquila and Priscilla?': {
      q: 'Jaki wspólny zawód wykonywał Paweł z Akwilą i Pryscyllą?',
      a: { 'Tentmaking': 'Wytwarzanie namiotów', 'Carpentry': 'Ciesielstwo', 'Fishing': 'Rybołówstwo', 'Shepherding': 'Pasterstwo' },
    },
    'Who fell asleep while Paul spoke for a long time?': {
      q: 'Kto zasnął, gdy Paweł bardzo długo przemawiał?',
      a: { 'Eutychus': 'Eutych', 'Timothy': 'Tymoteusz', 'Titus': 'Tytus', 'Silas': 'Sylas' },
    },
    'What did Paul and the others use to reach land after the ship broke apart?': {
      q: 'Czego użyli Paweł i pozostali rozbitkowie, aby dostać się na ląd po rozbiciu statku?',
      a: { 'Planks and pieces of the ship': 'Desek i szczątków okrętu', 'Chariots': 'Rydwanów', 'Fishing baskets': 'Koszy na ryby', 'Stone steps': 'Kamiennych schodów' },
    },
    'Which island welcomed Paul after the shipwreck?': {
      q: 'Jaka wyspa przyjęła Pawła po rozbiciu okrętu?',
      a: { 'Malta': 'Malta', 'Crete': 'Kreta', 'Cyprus': 'Cypr', 'Patmos': 'Patmos' },
    },
    'What did Paul say love is at the start of 1 Corinthians 13:4?': {
      q: 'Jaka według Pawła jest miłość na początku 1 Listu do Koryntian 13,4?',
      a: { 'Patient and kind': 'Cierpliwa i łaskawa', 'Loud and proud': 'Głośna i dumna', 'Quick to anger': 'Skora do gniewu', 'Always boastful': 'Zawsze chełpliwa' },
    },
    'Which is listed among the fruit of the Spirit?': {
      q: 'Co jest wymienione wśród owoców Ducha?',
      a: { 'Kindness': 'Uprzejmość', 'Jealousy': 'Zazdrość', 'Boasting': 'Przechwałki', 'Quarreling': 'Kłótliwość' },
    },
    'What does James say people should be quick to do?': {
      q: 'Do czego według Listu Jakuba każdy człowiek powinien być chętny i skory?',
      a: { 'Listen': 'Do słuchania', 'Speak': 'Do mówienia', 'Become angry': 'Do gniewu', 'Boast': 'Do chwalenia się' },
    },
    'What does Philippians tell believers to do always in the Lord?': {
      q: 'Do czego List do Filipian zachęca wierzących, by czynili zawsze w Panu?',
      a: { 'Rejoice': 'Radowali się', 'Worry': 'Martwili się', 'Argue': 'Spierali się', 'Complain': 'Narzekali' },
    },

    // ── Fun Bible Trivia (FUN_TRIVIA — 40) ──
    'Balaam had an unexpected conversation with which animal?': {
      q: 'Z jakim zwierzęciem Balaam odbył niespodziewaną rozmowę?',
      a: {
        'His donkey': 'Ze swoją oślicą',
        'A polite giraffe': 'Z uprzejmą żyrafą',
        'A gossiping goldfish': 'Z plotkującą złotą rybką',
        'A singing camel': 'Ze śpiewającym wielbłądem',
      },
      note: 'Pan otworzył usta oślicy i przemówiła ona do Balaama.',
    },
    'During one of the plagues, what hopped into Egyptian ovens?': {
      q: 'Co wskakiwało do egipskich pieców podczas jednej z plag?',
      a: {
        'Frogs': 'Żaby',
        'Tiny bakers': 'Malutcy piekarze',
        'Chocolate rabbits': 'Czekoladowe zajączki',
        'Rubber ducks': 'Gumowe kaczuszki',
      },
      note: 'Tekst wymienia żaby w domach, sypialniach, piecach i dzieżach do ciasta.',
    },
    'Esau was so hungry that he traded his birthright for what meal?': {
      q: 'Za jaki posiłek wygłodniały Ezaw oddał swoje pierworództwo?',
      a: {
        'Bread and lentil stew': 'Za chleb i potrawę z soczewicy',
        'A mountain of pancakes': 'Za górę naleśników',
        'A giant birthday cake': 'Za ogromny tort urodzinowy',
        'A cheese sandwich with wings': 'Za latającą kanapkę z serem',
      },
      note: 'Po zawarciu umowy Jakub podał Ezawowi chleb i potrawę z soczewicy.',
    },
    'How did Jacob describe his brother Esau’s skin?': {
      q: 'Jak Jakub opisał skórę swojego brata Ezawa?',
      a: {
        'Hairy': 'Owłosiona',
        'Covered in polka dots': 'W kolorowe grochy',
        'Bright blue': 'Jaskrawoniebieska',
        'Made of feathers': 'Pokryta piórami',
      },
      note: 'Jakub powiedział, że Ezaw jest owłosiony, a on sam ma gładką skórę.',
    },
    'In the baker’s dream, where were the birds helping themselves to food?': {
      q: 'Skąd ptaki wyjadały wypieki we śnie królewskiego piekarza?',
      a: {
        'A basket on his head': 'Z kosza na jego głowie',
        'A tiny bird restaurant': 'Z malutkiej ptasiej restauracji',
        'A refrigerator in a tree': 'Z lodówki na drzewie',
        'A royal lunchbox on wheels': 'Z królewskiej śniadaniówki na kółkach',
      },
      note: 'Piekarzowi śniło się, że ptaki wyjadają pieczywo z najwyższego kosza na jego głowie.',
    },
    'Gideon squeezed his wet fleece and filled what?': {
      q: 'Co napełnił Gedeon, gdy wycisnął mokre runo wełny?',
      a: {
        'A bowl with water': 'Czaszę pełną wody',
        'A swimming pool with lemonade': 'Basen pełen lemoniady',
        'A bucket with popcorn': 'Wiadro popcornu',
        'A teapot with feathers': 'Czajniczek z piórkami',
      },
      note: 'Rosa wyciśnięta z runa napełniła całą czaszę wodą.',
    },
    'Gideon’s water test compared some drinkers to which animal?': {
      q: 'Do jakiego zwierzęcia porównano niektórych żołnierzy podczas próby wody u Gedeona?',
      a: {
        'A dog': 'Do psa',
        'A tap-dancing elephant': 'Do stepującego słonia',
        'A hiccupping penguin': 'Do pingwina z czkawką',
        'A surfing rabbit': 'Do surfującego królika',
      },
      note: 'Pismo porównuje chłeptanie wody językiem do sposobu, w jaki pije pies.',
    },
    'Which birds delivered Elijah’s breakfast and dinner?': {
      q: 'Jakie ptaki dostarczały Eliaszowi śniadanie i kolację?',
      a: {
        'Ravens': 'Kruki',
        'Penguins with trays': 'Pingwiny z tacami',
        'Flamingos in aprons': 'Flamingi w fartuszkach',
        'Parrots on scooters': 'Papugi na hulajnogach',
      },
      note: 'Kruki przynosiły mu chleb i mięso rano oraz wieczorem.',
    },
    'Elijah woke up to an angel and which ready-made snack?': {
      q: 'Jaki gotowy posiłek zobaczył Eliasz po przebudzeniu przez anioła?',
      a: {
        'A baked cake and water': 'Podpłomyk i dzban wody',
        'A pizza and milkshake': 'Pizzę i koktajl mleczny',
        'A bag of jelly beans': 'Torebkę żelków',
        'A tower of ice cream': 'Wieżę z lodów',
      },
      note: 'Eliasz znalazł przy swojej głowie podpłomyk upieczony na rozżarzonych kamieniach i dzban wody.',
    },
    'What borrowed tool part did Elisha make float?': {
      q: 'Jaka pożyczona część narzędzia wypłynęła na wodę dzięki Elizeuszowi?',
      a: {
        'An iron axe head': 'Żelazne ostrze siekiery',
        'A rubber hammer': 'Gumowy młotek',
        'A wooden screwdriver': 'Drewniany śrubokręt',
        'A giant paper clip': 'Olbrzymi spinacz biurowy',
      },
      note: 'Gdy ostrze siekiery wpadło do wody, Elizeusz sprawił, że żelazo wypłynęło.',
    },
    'Jonah’s unusual three-night accommodation was inside what?': {
      q: 'Wewnątrz czego Jonasz spędził trzy niezwykłe noce?',
      a: {
        'A huge fish': 'W wielkiej rybie',
        'A submarine hotel': 'W podwodnym hotelu',
        'A giant teapot': 'W olbrzymim imbryku',
        'A floating cupboard': 'W pływającej szafie',
      },
      note: 'Tekst mówi, że Jonasza połknęła wielka ryba — nie podaje jej gatunku.',
    },
    'What tiny creature chewed the plant that shaded Jonah?': {
      q: 'Jakie małe stworzenie podgryzło roślinę, która dawała Jonaszowi cień?',
      a: {
        'A worm': 'Robak',
        'A miniature lawnmower': 'Miniaturowa kosiarka',
        'A hungry toy robot': 'Głodny robocik-zabawka',
        'A caterpillar with scissors': 'Gąsienica z nożyczkami',
      },
      note: 'Bóg zesłał robaka, który podgryzł krzew tak, że ten usechł.',
    },
    'Proverbs sends a lazy person to study which tiny worker?': {
      q: 'Jakiego małego pracusia Księga Przysłów każe podpatrywać leniwemu?',
      a: {
        'An ant': 'Mrówkę',
        'A butterfly accountant': 'Motyla-księgowego',
        'A beetle in a necktie': 'Żuka pod krawatem',
        'A snail with a stopwatch': 'Ślimaka ze stoperem',
      },
      note: 'Mrówka gromadzi swój pokarm bez wodza, nadzorcy ani władcy.',
    },
    'In Proverbs, a lazy person turning in bed is compared to what?': {
      q: 'Do czego Księga Przysłów porównuje leniwego przewracającego się na łóżku?',
      a: {
        'A door turning on hinges': 'Do drzwi obracających się na zawiasach',
        'A spinning pizza': 'Do wirującej pizzy',
        'A dancing wardrobe': 'Do tańczącej szafy',
        'A runaway wheelbarrow': 'Do rozpędzonej taczki',
      },
      note: 'Werset porównuje drzwi na zawiasach z leniwym na jego posłaniu.',
    },
    'What wild excuse does a lazy person give for staying indoors in Proverbs?': {
      q: 'Jaką niezwykłą wymówkę znajduje leniwy w Księdze Przysłów, by nie wychodzić z domu?',
      a: {
        'There is a lion outside': 'Lew jest na dworze',
        'The pavement is made of jelly': 'Chodnik zamienił się w galaretkę',
        'My shoes turned into ducks': 'Moje buty zmieniły się w kaczki',
        'The clouds stole my socks': 'Chmury ukradły mi skarpetki',
      },
      note: 'Leniwy wmawia sobie, że na ulicy na zewnątrz czai się lew.',
    },
    'Where was Saul hiding when the people were looking for him?': {
      q: 'Gdzie schował się Saul, gdy szukali go ludzie?',
      a: {
        'Among the baggage': 'Między bagażami',
        'Inside a giant sandwich': 'W wielkiej kanapce',
        'Behind a dancing camel': 'Za tańczącym wielbłądem',
        'In a royal laundry basket': 'W królewskim koszu na pranie',
      },
      note: 'Gdy nie mogli znaleźć Saula, Pan wskazał, że ukrył się między bagażami.',
    },
    'What did David do with Saul’s armor after trying to move in it?': {
      q: 'Co Dawid zrobił ze zbroją Saula, gdy spróbował w niej pochodzić?',
      a: {
        'Took it off': 'Zdjął ją z siebie',
        'Added roller skates': 'Doczepił do niej wrotki',
        'Painted it pink': 'Pomalował ją na różowo',
        'Asked for a matching handbag': 'Poprosił o torebkę pod kolor',
      },
      note: 'Dawid przyznał, że nie przywykł do takiego uzbrojenia, i zdjął je z siebie.',
    },
    'Solomon’s ships brought treasure and which animals?': {
      q: 'Jakie zwierzęta oprócz skarbów przywoziły okręty Salomona?',
      a: {
        'Apes and peacocks': 'Małpy i pawie',
        'Polar bears in sunglasses': 'Niedźwiedzie polarne w okularach',
        'Hamsters with crowns': 'Chomiki w koronach',
        'Ducks wearing boots': 'Kaczki w kaloszach',
      },
      note: 'Na liście ładunków znajdują się złoto, srebro, kość słoniowa, małpy i pawie.',
    },
    'What did manna taste like, according to Exodus?': {
      q: 'Jak smakowała manna według Księgi Wyjścia?',
      a: {
        'Wafers with honey': 'Jak placki z miodem',
        'A pepperoni pizza': 'Jak pizza pepperoni',
        'Bubble-gum ice cream': 'Jak lody o smaku gumy balonowej',
        'Extra-salty popcorn': 'Jak mocno solony popcorn',
      },
      note: 'Werset opisuje mannę jako białą i smakującą jak placki z miodem.',
    },
    'What wriggly problem appeared in manna kept overnight against Moses’ instructions?': {
      q: 'Jaki pełzający problem pojawił się w mannie zostawionej do rana wbrew słowom Mojżesza?',
      a: {
        'Worms': 'Robaki',
        'Tiny dancing noodles': 'Tańczące kluseczki',
        'Wind-up snakes': 'Nakręcane wężyki',
        'Glowing spaghetti': 'Świecące spaghetti',
      },
      note: 'W mannie zostawionej przez niektórych do rana zalęgły się robaki i zaczęła brzydko pachnieć.',
    },
    'Jesus told Peter to look in a fish’s mouth for what surprising item?': {
      q: 'Jaki zaskakujący przedmiot Piotr miał znaleźć w pyszczku ryby na polecenie Jezusa?',
      a: {
        'A coin': 'Monetę',
        'A toothbrush': 'Szczoteczkę do zębów',
        'A tiny crown': 'Malutką koronę',
        'A library card': 'Kartę biblioteczną',
      },
      note: 'Jezus powiedział, że pierwsza złowiona ryba będzie miała w pyszczku monetę na podatek za nich obu.',
    },
    'In Jesus’ picture about judging others, what enormous thing is in someone’s own eye?': {
      q: 'Jaka ogromna rzecz tkwi w oku człowieka osądzającego innych w obrazowym porównaniu Jezusa?',
      a: {
        'A wooden beam': 'Belka',
        'A beach umbrella': 'Parasol plażowy',
        'A whole palm tree': 'Cała palma',
        'A sofa cushion': 'Poduszka z kanapy',
      },
      note: 'Jezus zestawił małą drzazgę w oku brata z wielką belką we własnym oku.',
    },
    'Jesus described people straining out a gnat but swallowing what?': {
      q: 'Jezus mówił o ludziach, którzy przecedzają komara, a połykają... co?',
      a: {
        'A camel': 'Wielbłąda',
        'A double-decker bus': 'Piętrowy autobus',
        'A marching band': 'Orkiestrę dętą',
        'A birthday balloon': 'Balon urodzinowy',
      },
      note: 'To barwne porównanie Jezusa o skupianiu się na drobiazgach przy pomijaniu spraw najważniejszych.',
    },
    'When the door was too crowded, how did friends get a man on a mat to Jesus?': {
      q: 'Gdy przy drzwiach był zbyt wielki tłok, jak przyjaciele dostali się z chorym na macie do Jezusa?',
      a: {
        'Lowered him through the roof': 'Spuścili go przez dach',
        'Booked a flying carpet': 'Zamówili latający dywan',
        'Sent him down a slide': 'Zjechali z nim po zjeżdżalni',
        'Ordered a giant elevator': 'Zbudowali wielką windę',
      },
      note: 'Rozebrali dach nad miejscem, gdzie był Jezus, i spuścili łoże z chorym.',
    },
    'In the storm, Jesus was sleeping on what at the back of the boat?': {
      q: 'Na czym spał Jezus w tyle łodzi podczas burzy?',
      a: {
        'A cushion': 'Na wezgłowiu',
        'An inflatable flamingo': 'Na dmuchanym flamingu',
        'A pile of teddy bears': 'Na górze pluszowych misiów',
        'A waterproof trampoline': 'Na wodoodpornej trampolinie',
      },
      note: 'Marek opisuje, że Jezus spał na rufie, oparty na poduszce (wezgłowiu).',
    },
    'After Jesus fed the crowd, how many baskets of leftovers needed carrying?': {
      q: 'Ile koszy z pozostałymi kawałkami zebrano po nakarmieniu tłumu przez Jezusa?',
      a: {
        'Twelve': 'Dwanaście',
        'One enormous lunchbox': 'Jedną ogromną śniadaniówkę',
        'A hundred shopping carts': 'Sto wózków sklepowych',
        'Zero crumbs at all': 'Ani jednego okruszka',
      },
      note: 'Zebrano dwanaście pełnych koszy ułomków chleba i ryb.',
    },
    'Zacchaeus wanted a better view of Jesus. What did he climb?': {
      q: 'Na co wspiął się Zacheusz, żeby lepiej widzieć Jezusa?',
      a: {
        'A sycamore tree': 'Na sykomorę',
        'A stack of pancakes': 'Na stos naleśników',
        'A giraffe’s neck': 'Na szyję żyrafy',
        'A giant step ladder': 'Na olbrzymią drabinę malarską',
      },
      note: 'Pobiegł naprzód i wspiął się na drzewo sykomory, aby ujrzeć Jezusa.',
    },
    'In Jesus’ story about a lost coin, what housework helped the search?': {
      q: 'Jakie porządki domowe pomogły w szukaniu zgubionej monety w przypowieści Jezusa?',
      a: {
        'Sweeping the house': 'Zamiatanie domu',
        'Polishing the ceiling': 'Polerowanie sufitu',
        'Vacuuming the garden': 'Odkurzanie ogrodu',
        'Ironing the curtains': 'Prasowanie zasłon',
      },
      note: 'Kobieta zapaliła lampę, wymiotła dom i starannie szukała.',
    },
    'The hungry son in Jesus’ story wished he could eat what?': {
      q: 'Czym głodny syn z przypowieści Jezusa pragnął się najeść?',
      a: {
        'The pods the pigs ate': 'Strąkami, które jadły świnie',
        'A cloud made of candy': 'Chmurką z waty cukrowej',
        'A golden sandwich': 'Złotą kanapką',
        'A basket of moon cheese': 'Koszykiem księżycowego sera',
      },
      note: 'Pragnął napełnić swój żołądek strąkami, którymi karmiono świnie.',
    },
    'What happened to the fishing net when Simon followed Jesus’ instruction?': {
      q: 'Co stało się z siecią rybacką, gdy Szymon posłuchał polecenia Jezusa?',
      a: {
        'It began breaking from the catch': 'Zaczęła się rwać od nadmiaru ryb',
        'It turned into a hammock': 'Zamieniła się w hamak',
        'It caught a rubber duck army': 'Złapała armię gumowych kaczuszek',
        'It grew a pair of wings': 'Wyrosła jej para skrzydeł',
      },
      note: 'Zagarnęli tak wielkie mnóstwo ryb, że ich sieci zaczynały się rwać.',
    },
    'At the wedding, how many stone water pots were waiting to be filled?': {
      q: 'Ile kamiennych stągwi na wodę czekało na napełnienie podczas wesela w Kanie?',
      a: {
        'Six': 'Sześć',
        'A thousand tiny teacups': 'Tysiąc malutkich filiżanek',
        'One giant bathtub': 'Jedna wielka wanna',
        'Two inflatable pools': 'Dwa dmuchane baseny',
      },
      note: 'Jan wymienia sześć kamiennych stągwi, które słudzy napełnili aż po brzegi.',
    },
    'What did the boy have for lunch before Jesus fed the crowd?': {
      q: 'Jaki prowiant miał ze sobą chłopiec, zanim Jezus nakarmił tłum?',
      a: {
        'Five barley loaves and two fish': 'Pięć chlebów jęczmiennych i dwie ryby',
        'A suitcase of sandwiches': 'Walizkę kanapek',
        'Three pizzas and a milkshake': 'Trzy pizze i koktajl',
        'A picnic basket of jelly beans': 'Kosz piknikowy pełen żelków',
      },
      note: 'Andrzej wskazał chłopca, który miał pięć chlebów jęczmiennych i dwie ryby.',
    },
    'Jesus wrapped a towel around himself before doing what?': {
      q: 'Co zrobił Jezus po przepasaniu się prześcieradłem?',
      a: {
        'Washing the disciples’ feet': 'Umył uczniom nogi',
        'Entering a swimming race': 'Wystartował w zawodach pływackich',
        'Building a blanket fort': 'Zbudował bazę z koców',
        'Opening a shoe shop': 'Otworzył sklep z butami',
      },
      note: 'Jezus umył uczniom nogi i otarł je prześcieradłem, którym był przepasany.',
    },
    'What was waiting on the charcoal fire when the disciples reached shore?': {
      q: 'Co czekało na ognisku z węgla, gdy uczniowie dopłynęli do brzegu?',
      a: {
        'Fish and bread': 'Ryba i chleb',
        'A marshmallow mountain': 'Góra pianek marshmallow',
        'A sizzling pizza': 'Skwiercząca pizza',
        'A giant birthday cake': 'Wielki tort urodzinowy',
      },
      note: 'Zobaczyli rozłożone ognisko, a na nim rybę oraz chleb.',
    },
    'Before recognizing Jesus, Mary thought she was talking to whom?': {
      q: 'Za kogo Maria wzięła Jezusa, zanim Go rozpoznała przy grobie?',
      a: {
        'The gardener': 'Za ogrodnika',
        'A pizza delivery driver': 'Za dostawcę pizzy',
        'A traveling magician': 'Za wędrownego iluzjonistę',
        'A lost tour guide': 'Za zagubionego przewodnika wycieczki',
      },
      note: 'Maria sądziła, że człowiek rozmawiający z nią jest ogrodnikiem.',
    },
    'Rhoda was so excited Peter was outside that she forgot to do what?': {
      q: 'Z radości, że Piotr stoi przed domem, o czym zapomniała służąca Rode?',
      a: {
        'Open the gate': 'Otworzyć bramę',
        'Ring the dinner bell': 'Zadzwonić dzwonkiem na obiad',
        'Put on a party hat': 'Założyć czapeczkę urodzinową',
        'Offer him a cookie': 'Poczęstować go ciasteczkiem',
      },
      note: 'Rozpoznawszy głos Piotra, z radości nie otworzyła bramy, lecz pobiegła oznajmić to innym.',
    },
    'How did Saul’s disciples lower him through the city wall at night?': {
      q: 'W czym uczniowie spuścili Szawła nocą przez mur miejski?',
      a: {
        'In a basket': 'W koszu',
        'In a giant teacup': 'W ogromnej filiżance',
        'On a flying sofa': 'Na latającej kanapie',
        'In a laundry-powered elevator': 'W windzie napędzanej praniem',
      },
      note: 'Uczniowie spuścili go w nocy w koszu przez mur.',
    },
    'The upstairs gathering where Paul spoke had plenty of what?': {
      q: 'Czego było pod dostatkiem w sali na piętrze, gdzie przemawiał Paweł?',
      a: {
        'Lights': 'Lamp',
        'Disco balls': 'Kul dyskotekowych',
        'Glow-in-the-dark slippers': 'Świecących w ciemności kapci',
        'Birthday candles on cakes': 'Świeczek na tortach',
      },
      note: 'Dzieje Apostolskie wspominają, że w górnej sali, gdzie się zebrali, paliło się wiele lamp.',
    },
    'A viper latched onto Paul’s hand. What did he do?': {
      q: 'Co zrobił Paweł, gdy żmija uczepiła się jego ręki?',
      a: {
        'Shook it off into the fire': 'Strząsnął ją w ogień',
        'Knitted it a tiny scarf': 'Zrobił jej na drutach mały szaliczek',
        'Asked it to fetch a stick': 'Poprosił ją, by aportowała patyk',
        'Gave it a name tag': 'Przypiął jej identyfikator z imieniem',
      },
      note: 'Paweł strząsnął gada w ogień i nie doznał żadnej szkody.',
    },
    'How did Philip catch up with the man reading Isaiah?': {
      q: 'Jak Filip dogonił wędrowca czytającego Księgę Izajasza?',
      a: {
        'He ran to him': 'Podbiegł do niego',
        'He rode a rocket-powered donkey': 'Podjechał na odrzutowym osiołku',
        'He took a shortcut by submarine': 'Popłynął na skróty łodzią podwodną',
        'He called a taxi camel': 'Wezwał wielbłąda-taksówkę',
      },
      note: 'Filip podbiegł i usłyszał, że tamten czyta proroka Izajasza.',
    },

    // ── Kids Bible Trivia (KIDS_TRIVIA — 60) ──
    'Who made the heavens and the earth?': {
      q: 'Kto stworzył niebo i ziemię?',
      a: { 'God': 'Bóg', 'Noah': 'Noe', 'A king': 'Król' },
      note: 'Biblia zaczyna się od tego, że Bóg stworzył niebo i ziemię.',
    },
    'What did God call the light?': {
      q: 'Jak Bóg nazwał światłość?',
      a: { 'Day': 'Dniem', 'Winter': 'Zimą', 'Rain': 'Deszczem' },
      note: 'Bóg nazwał światłość dniem, a ciemność nazwał nocą.',
    },
    'What did God put in the sky besides the sun and moon?': {
      q: 'Co Bóg umieścił na niebie oprócz słońca i księżyca?',
      a: { 'Stars': 'Gwiazdy', 'Chairs': 'Krzesła', 'Boats': 'Łódki' },
      note: 'Bóg uczynił dwa wielkie światła oraz gwiazdy.',
    },
    'What did God tell the birds to do?': {
      q: 'Co Bóg polecił robić ptakom?',
      a: { 'Fly above the earth': 'Latać nad ziemią', 'Build a boat': 'Zbudować łódkę', 'Bake bread': 'Piec chleb' },
      note: 'Bóg stworzył ptaki, aby latały wysoko po niebie.',
    },
    'What did God tell Noah to build?': {
      q: 'Co Bóg kazał zbudować Noemu?',
      a: { 'An ark': 'Arkę', 'A tower': 'Wieżę', 'A palace': 'Pałac' },
      note: 'Arka to bardzo duża łódź. Bóg kazał Noemu zbudować ją z drewna.',
    },
    'Which bird brought Noah an olive leaf?': {
      q: 'Jaki ptak przyniósł Noemu listek oliwny?',
      a: { 'A dove': 'Gołębica', 'An owl': 'Sowa', 'A chicken': 'Kurka' },
      note: 'Gołębica wróciła wieczorem ze świeżym listkiem oliwnym.',
    },
    'What colorful sign did God put in the clouds?': {
      q: 'Jaki kolorowy znak Bóg umieścił na chmurach?',
      a: { 'A rainbow': 'Tęczę', 'A kite': 'Latawiec', 'A flag': 'Flagę' },
      note: 'Bóg umieścił na obłokach tęczę jako znak swojego przymierza.',
    },
    'What did God ask Abraham to count in the sky?': {
      q: 'Co Bóg poprosił Abrahama, aby policzył na niebie?',
      a: { 'Stars': 'Gwiazdy', 'Balloons': 'Baloniki', 'Airplanes': 'Samoloty' },
      note: 'Bóg kazał Abrahamowi spojrzeć w niebo i policzyć gwiazdy.',
    },
    'What was the name of Abraham and Sarah’s son?': {
      q: 'Jak miał na imię syn Abrahama i Sary?',
      a: { 'Isaac': 'Izaak', 'Moses': 'Mojżesz', 'David': 'Dawid' },
      note: 'Abraham nadał synowi, którego urodziła mu Sara, imię Izaak.',
    },
    'What did Joseph’s father give him to wear?': {
      q: 'Co tata podarował Józefowi do noszenia?',
      a: { 'A colorful coat': 'Kolorową szatę', 'A crown': 'Koronę', 'A suit of armor': 'Zbroję' },
      note: 'Izrael sprawił Józefowi piękną, wielobarwną szatę.',
    },
    'Where did Moses’ mother place his little basket?': {
      q: 'Gdzie mama Mojżesza położyła jego mały koszyczek?',
      a: { 'Among the reeds': 'Wśród trzcin', 'On a mountain': 'Na górze', 'In a tree': 'Na drzewie' },
      note: 'Włożyła maleństwo do koszyka i ukryła w sitowiu nad brzegiem rzeki.',
    },
    'What instrument did Miriam play?': {
      q: 'Na jakim instrumencie grała Miriam?',
      a: { 'A tambourine': 'Na bębenku', 'A trumpet': 'Na trąbce', 'A harp': 'Na harfie' },
      note: 'Miriam wzięła do ręki bębenek, a kobiety wyszły za nią z muzyką i tańcem.',
    },
    'What did the people call the food God gave them in the wilderness?': {
      q: 'Jak ludzie nazwali jedzenie, które Bóg dał im na pustyni?',
      a: { 'Manna': 'Manna', 'Pizza': 'Pizza', 'Popcorn': 'Popcorn' },
      note: 'Nazwali je manną, a smakowało jak placki z miodem.',
    },
    'Where did water come from when Moses struck it?': {
      q: 'Skąd popłynęła woda, gdy uderzył w to Mojżesz?',
      a: { 'A rock': 'Ze skały', 'A cloud': 'Z chmurki', 'A basket': 'Z koszyka' },
      note: 'Bóg kazał Mojżeszowi uderzyć w skałę, aby lud mógł się napić wody.',
    },
    'Which animal spoke to Balaam?': {
      q: 'Jakie zwierzę przemówiło do Balaama?',
      a: { 'A donkey': 'Oślica', 'A rabbit': 'Króliczek', 'A fish': 'Rybka' },
      note: 'Pan otworzył pyszczek oślicy i przemówiła do Balaama.',
    },
    'What did the priests blow near Jericho?': {
      q: 'W co dęli kapłani pod Jerychem?',
      a: { 'Trumpets': 'W trąby', 'Whistles': 'W gwizdki', 'Bubbles': 'W bańki mydlane' },
      note: 'Siedmiu kapłanów niosło siedem trąb przed arką.',
    },
    'What did Ruth pick up in the fields?': {
      q: 'Co Rut zbierała na polu?',
      a: { 'Grain': 'Kłosy zboża', 'Seashells': 'Muszelki', 'Flowers': 'Kwiatki' },
      note: 'Rut poprosiła Noemi, by mogła zbierać na polu pozostałe kłosy.',
    },
    'Who called young Samuel by name?': {
      q: 'Kto zawołał małego Samuela po imieniu?',
      a: { 'The Lord': 'Pan Bóg', 'Pharaoh': 'Faraon', 'A sailor': 'Marynarz' },
      note: 'Pan zawołał Samuela, a Samuel odpowiedział, że słucha.',
    },
    'Which instrument did David play for Saul?': {
      q: 'Na jakim instrumencie Dawid grał dla Saula?',
      a: { 'A harp': 'Na harfie', 'A drum': 'Na bębnie', 'A flute': 'Na flecie' },
      note: 'Dawid grał na harfie, a Saul doznawał ulgi i czuł się lepiej.',
    },
    'What animals did young David look after?': {
      q: 'Jakimi zwierzętami opiekował się młody Dawid?',
      a: { 'Sheep': 'Owieczkami', 'Camels': 'Wielbłądami', 'Dolphins': 'Delfinami' },
      note: 'Dawid wracał do Betlejem, aby paść owce swojego ojca.',
    },
    'What did Solomon ask God to help him do?': {
      q: 'W czym Salomon poprosił Boga o pomoc?',
      a: { 'Judge wisely': 'Mądrze sądzić', 'Run faster': 'Szybciej biegać', 'Become taller': 'Urosnąć wyżej' },
      note: 'Salomon poprosił o rozumne serce, aby sprawiedliwie sądzić lud.',
    },
    'Which birds brought Elijah food?': {
      q: 'Jakie ptaki przynosiły jedzenie Eliaszowi?',
      a: { 'Ravens': 'Kruki', 'Ducks': 'Kaczki', 'Peacocks': 'Pawie' },
      note: 'Kruki przynosiły Eliaszowi chleb i mięso rano oraz wieczorem.',
    },
    'What filled the widow’s borrowed jars?': {
      q: 'Co napełniło pożyczone naczynia wdowy?',
      a: { 'Oil': 'Oliwa', 'Sand': 'Piasek', 'Marbles': 'Kuleczki' },
      note: 'Wdowa nalewała oliwę, aż wszystkie pożyczone naczynia były pełne.',
    },
    'What did Daniel ask to eat?': {
      q: 'O jakie jedzenie poprosił Daniel?',
      a: { 'Vegetables': 'Warzywa', 'Candy': 'Cukierki', 'Ice cream': 'Lody' },
      note: 'Poprosili o warzywa do jedzenia i wodę do picia.',
    },
    'Who shut the lions’ mouths for Daniel?': {
      q: 'Kto zamknął paszcze lwom, by nie skrzywdziły Daniela?',
      a: { 'God’s angel': 'Anioł Boży', 'A zookeeper': 'Opiekun z zoo', 'A giant mouse': 'Wielka myszka' },
      note: 'Daniel powiedział, że Bóg posłał swojego anioła i zamknął paszcze lwom.',
    },
    'What swallowed Jonah?': {
      q: 'Co połknęło Jonasza?',
      a: { 'A great fish': 'Wielka ryba', 'A tiny frog': 'Mała żabka', 'A duck': 'Kaczka' },
      note: 'Pan zesłał wielką rybę, aby połknęła Jonasza.',
    },
    'Where was Jonah when he prayed to God?': {
      q: 'Gdzie był Jonasz, gdy modlił się do Boga?',
      a: { 'Inside the fish': 'W brzuchu ryby', 'In a palace': 'W pałacu', 'On a camel': 'Na wielbłądzie' },
      note: 'Jonasz modlił się do Pana z wnętrza ryby.',
    },
    'What did Nehemiah invite the people to rebuild?': {
      q: 'Co Nehemiasz zachęcił ludzi, aby odbudowali?',
      a: { 'Jerusalem’s wall': 'Mur Jerozolimy', 'An ark': 'Arkę', 'A lighthouse': 'Latarnię morską' },
      note: 'Nehemiasz wezwał lud do wspólnej odbudowy muru Jerozolimy.',
    },
    'What did the king make Esther?': {
      q: 'Kim król uczynił Esterę?',
      a: { 'Queen': 'Królową', 'A sailor': 'Marynarzem', 'A shepherd': 'Pasterzem' },
      note: 'Król włożył Esterze koronę na głowę i uczynił ją królową.',
    },
    'In Psalm 23, the Lord is called my what?': {
      q: 'Kim jest nazwany Pan Bóg w Psalmie 23?',
      a: { 'Shepherd': 'Pasterzem', 'Baker': 'Piekarzem', 'Builder': 'Budowniczym' },
      note: 'Psalm Dawida zaczyna się od słów: „Pan jest moim pasterzem”.',
    },
    'Which angel spoke to Mary?': {
      q: 'Który anioł przemówił do Maryi?',
      a: { 'Gabriel': 'Gabriel', 'Peter': 'Piotr', 'Noah': 'Noe' },
      note: 'Bóg posłał anioła Gabriela do Nazaretu, do młodej niewiasty imieniem Maryja.',
    },
    'What name did the angel tell Mary to give her baby?': {
      q: 'Jakie imię anioł kazał Maryi nadać jej synkowi?',
      a: { 'Jesus': 'Jezus', 'David': 'Dawid', 'Joseph': 'Józef' },
      note: 'Anioł powiedział Maryi, że urodzi syna i nada Mu imię Jezus.',
    },
    'Where was baby Jesus laid?': {
      q: 'Gdzie położono małego Jezusa?',
      a: { 'In a manger': 'W żłóbku', 'In a boat': 'W łódce', 'In a basket': 'W koszyku' },
      note: 'Maryja owinęła Jezusa w pieluszki i położyła Go w żłóbku.',
    },
    'Who were watching sheep near Bethlehem?': {
      q: 'Kto pilnował owiec w pobliżu Betlejem?',
      a: { 'Shepherds': 'Pasterze', 'Fishermen': 'Rybacy', 'Kings': 'Królowie' },
      note: 'Pasterze przebywali w polu i trzymali nocną straż nad swoim stadem.',
    },
    'What led the wise men toward Jesus?': {
      q: 'Co prowadziło Mędrców do Jezusa?',
      a: { 'A star': 'Gwiazda', 'A rainbow': 'Tęcza', 'A kite': 'Latawiec' },
      note: 'Gwiazda szła przed nimi aż nad miejsce, gdzie było Dziecię.',
    },
    'Which gift did the wise men bring?': {
      q: 'Jaki dar przynieśli Mędrcy?',
      a: { 'Gold': 'Złoto', 'A teddy bear': 'Pluszowego misia', 'A bicycle': 'Rowerek' },
      note: 'Mędrcy przynieśli w darze złoto, kadzidło i mirrę.',
    },
    'Which town did Jesus grow up in?': {
      q: 'W jakim mieście dorastał Jezus?',
      a: { 'Nazareth': 'W Nazarecie', 'Jericho': 'W Jerychu', 'Bethlehem': 'W Betlejem' },
      note: 'Jezus wychował się w Nazarecie.',
    },
    'How old was Jesus when his family visited Jerusalem for the feast?': {
      q: 'Ile lat miał Jezus, gdy poszedł z rodziną na święto do Jerozolimy?',
      a: { 'Twelve': 'Dwanaście', 'Two': 'Dwa', 'Twenty': 'Dwadzieścia' },
      note: 'Łukasz podaje, że Jezus miał wtedy dwanaście lat.',
    },
    'After Jesus was baptized, where did a voice come from?': {
      q: 'Skąd rozległ się głos po chrzcie Jezusa?',
      a: { 'The sky': 'Z nieba', 'A boat': 'Z łódki', 'A cave': 'Z jaskini' },
      note: 'Głos z nieba nazwał Jezusa swoim umiłowanym Synem.',
    },
    'What were Peter and Andrew doing when Jesus called them?': {
      q: 'Co robili Piotr i Andrzej, gdy zawołał ich Jezus?',
      a: { 'Fishing': 'Łowili ryby', 'Baking': 'Piekli chleb', 'Painting': 'Malowali' },
      note: 'Bracia zarzucali sieć do jeziora, ponieważ byli rybakami.',
    },
    'At Cana, what did Jesus turn water into?': {
      q: 'W co Jezus przemienił wodę w Kanie?',
      a: { 'Wine': 'W wino', 'Milk': 'W mleko', 'Honey': 'W miód' },
      note: 'Starosta weselny skosztował wody, która stała się winem.',
    },
    'What happened when Jesus told the storm to be still?': {
      q: 'Co się stało, gdy Jezus rozkazał burzy się uciszyć?',
      a: { 'It became calm': 'Zapadła cisza', 'It started snowing': 'Zaczął padać śnieg', 'A rainbow boat appeared': 'Przypłynęła tęczowa łódka' },
      note: 'Wiatr ustał i nastała głęboka cisza.',
    },
    'Who walked on the water toward Jesus?': {
      q: 'Kto szedł po wodzie w stronę Jezusa?',
      a: { 'Peter': 'Piotr', 'Noah': 'Noe', 'Solomon': 'Salomon' },
      note: 'Piotr wyszedł z łodzi i szedł po wodzie ku Jezusowi.',
    },
    'What food did a boy have before Jesus fed the crowd?': {
      q: 'Jakie jedzenie miał chłopiec, zanim Jezus nakarmił tłum?',
      a: { 'Bread and fish': 'Chleb i ryby', 'Cake and sweets': 'Ciasto i cukierki', 'Eggs and cheese': 'Jajka i ser' },
      note: 'Chłopiec miał pięć chlebów jęczmiennych i dwie ryby.',
    },
    'After five loaves fed a crowd, how many baskets were filled?': {
      q: 'Ile koszy napełniono po nakarmieniu tłumu pięcioma chlebami?',
      a: { 'Twelve': 'Dwanaście', 'Two': 'Dwa', 'One': 'Jeden' },
      note: 'Zebrano dwanaście koszy kawałków pozostałych z pięciu chlebów.',
    },
    'What did Zacchaeus climb to see Jesus?': {
      q: 'Na co wspiął się Zacheusz, żeby zobaczyć Jezusa?',
      a: { 'A tree': 'Na drzewo', 'A ladder': 'Na drabinę', 'A mountain': 'Na górę' },
      note: 'Zacheusz wspiął się na sykomorę, bo tamtędy miał przechodzić Jezus.',
    },
    'Who did Jesus say could come to him?': {
      q: 'Komu Jezus pozwolił przychodzić do siebie?',
      a: { 'Little children': 'Małym dzieciom', 'Only kings': 'Tylko królom', 'Only tall people': 'Tylko wysokim ludziom' },
      note: 'Jezus powiedział uczniom, aby pozwolili dzieciom przychodzić do Niego.',
    },
    'What did Jesus teach us to do for our enemies?': {
      q: 'Czego Jezus uczył nas wobec nieprzyjaciół?',
      a: { 'Love them': 'Kochać ich', 'Hide their shoes': 'Chować im buty', 'Call them names': 'Przezywać ich' },
      note: 'Jezus uczył, aby miłować nieprzyjaciół i modlić się za nich.',
    },
    'In Jesus’ story, where did a wise man build his house?': {
      q: 'Gdzie mądry człowiek zbudował swój dom w opowieści Jezusa?',
      a: { 'On rock': 'Na skale', 'On sand': 'Na piasku', 'On snow': 'Na śniegu' },
      note: 'Jezus porównał każdego, kto słucha Jego słów, do mądrego budowniczego na skale.',
    },
    'What tiny seed did Jesus compare God’s kingdom to?': {
      q: 'Do jakiego małego ziarenka Jezus porównał królestwo Boże?',
      a: { 'A mustard seed': 'Do ziarnka gorczycy', 'A pumpkin seed': 'Do pestki dyni', 'A coconut': 'Do orzecha kokosowego' },
      note: 'Jezus posłużył się ziarnkiem gorczycy, aby opisać królestwo Boże.',
    },
    'In Jesus’ story, what animal did the shepherd go to find?': {
      q: 'Jakiego zwierzęcia poszedł szukać pasterz w opowieści Jezusa?',
      a: { 'A lost sheep': 'Zagubionej owieczki', 'A lost camel': 'Zagubionego wielbłąda', 'A lost parrot': 'Zagubionej papugi' },
      note: 'Pasterz wyruszył na poszukiwanie owcy, która się zgubiła.',
    },
    'In Jesus’ story, what did a woman light to find her lost coin?': {
      q: 'Co zapaliła kobieta w opowieści Jezusa, aby znaleźć zgubioną monetę?',
      a: { 'A lamp': 'Lampę', 'A campfire': 'Ognisko', 'A birthday candle': 'Świeczkę urodzinową' },
      note: 'Zapaliła lampę, wymiotła dom i pilnie szukała.',
    },
    'Who helped the hurt traveler in Jesus’ story?': {
      q: 'Kto pomógł rannemu podróżnemu w opowieści Jezusa?',
      a: { 'A Samaritan': 'Samarytanin', 'A king': 'Król', 'A fisherman': 'Rybak' },
      note: 'Samarytanin wzruszył się głęboko i zaopiekował poszkodowanym.',
    },
    'What did Jesus ride into Jerusalem?': {
      q: 'Na jakim zwierzęciu Jezus wjechał do Jerozolimy?',
      a: { 'A young donkey': 'Na młodym osiołku', 'A horse': 'Na koniu', 'An elephant': 'Na słoniu' },
      note: 'Jezus znalazł młodego osiołka i usiadł na nim.',
    },
    'What did the crowd take to welcome Jesus?': {
      q: 'Co ludzie wzięli do rąk, aby powitać Jezusa?',
      a: { 'Palm branches': 'Gałązki palmowe', 'Umbrellas': 'Parasolki', 'Balloons': 'Baloniki' },
      note: 'Ludzie wzięli gałązki palmowe i wyszli Jezusowi na spotkanie.',
    },
    'What did Jesus wash for his disciples?': {
      q: 'Co Jezus umył swoim uczniom?',
      a: { 'Their feet': 'Ich nogi', 'Their hats': 'Ich czapki', 'Their boats': 'Ich łódki' },
      note: 'Jezus nalał wody do misy i umył uczniom nogi.',
    },
    'Who said, “My Lord and my God!” to Jesus?': {
      q: 'Kto powiedział do Jezusa: „Pan mój i Bóg mój!”?',
      a: { 'Thomas': 'Tomasz', 'Moses': 'Mojżesz', 'Noah': 'Noe' },
      note: 'Tomasz odpowiedział Jezusowi, nazywając Go swoim Panem i swoim Bogiem.',
    },
    'What did Jesus have ready by the sea for breakfast?': {
      q: 'Co Jezus przygotował na śniadanie nad jeziorem?',
      a: { 'Bread and fish': 'Chleb i rybę', 'Pancakes': 'Naleśniki', 'Porridge': 'Owsiankę' },
      note: 'Uczniowie zobaczyli żarzące się węgle, a na nich rybę oraz chleb.',
    },
    'Who sang and prayed in prison at midnight?': {
      q: 'Kto modlił się i śpiewał w więzieniu o północy?',
      a: { 'Paul and Silas': 'Paweł i Sylas', 'Peter and Andrew': 'Piotr i Andrzej', 'Moses and Aaron': 'Mojżesz i Aaron' },
      note: 'Paweł i Sylas modlili się i śpiewali hymny, a więźniowie im się przysłuchiwali.',
    },
    'Which of these is a fruit of the Spirit?': {
      q: 'Co z poniższych jest owocem Ducha?',
      a: { 'Kindness': 'Uprzejmość', 'Grumbling': 'Narzekanie', 'Boasting': 'Przechwalanie się' },
      note: 'Uprzejmość jest jednym z owoców Ducha wymienionych obok miłości i radości.',
    },
  },

  clues: {
    // ── Answers & Options (96 unique names & places) ──
    'Adam': 'Adam',
    'Noah': 'Noe',
    'Abraham': 'Abraham',
    'Moses': 'Mojżesz',
    'Eve': 'Ewa',
    'Sarah': 'Sara',
    'Ruth': 'Rut',
    'Miriam': 'Miriam',
    'Jonah': 'Jonasz',
    'Jacob': 'Jakub',
    'Joseph': 'Józef',
    'David': 'Dawid',
    'Rebekah': 'Rebeka',
    'Esther': 'Estera',
    'Isaac': 'Izaak',
    'Esau': 'Ezaw',
    'Joshua': 'Jozue',
    'Samuel': 'Samuel',
    'Joseph (Jacob’s son)': 'Józef (syn Jakuba)',
    'Daniel': 'Daniel',
    'Aaron': 'Aaron',
    'Deborah': 'Debora',
    'Caleb': 'Kaleb',
    'Gideon': 'Gedeon',
    'Solomon': 'Salomon',
    'Saul': 'Saul',
    'Elijah': 'Eliasz',
    'Mary (Jesus’ mother)': 'Maryja (Matka Jezusa)',
    'Elizabeth': 'Elżbieta',
    'Anna': 'Anna',
    'Martha': 'Marta',
    'Joseph (Mary’s husband)': 'Józef (mąż Maryi)',
    'Zechariah': 'Zachariasz',
    'Simeon': 'Symeon',
    'Peter': 'Piotr',
    'John the Baptist': 'Jan Chrzciciel',
    'Andrew': 'Andrzej',
    'Paul': 'Paweł',
    'Nicodemus': 'Nikodem',
    'Mary Magdalene': 'Maria Magdalena',
    'Matthew': 'Mateusz',
    'John': 'Jan',
    'Jesus': 'Jezus',
    'John (son of Zebedee)': 'Jan (syn Zebedeusza)',
    'James (son of Zebedee)': 'Jakub (syn Zebedeusza)',
    'Zacchaeus': 'Zacheusz',
    'Eden': 'Eden',
    'Canaan': 'Kanaan',
    'Moab': 'Moab',
    'Egypt': 'Egipt',
    'Mountains of Ararat': 'Góry Ararat',
    'Mount Sinai': 'Góra Synaj',
    'Mount Carmel': 'Góra Karmel',
    'Mount of Olives': 'Góra Oliwna',
    'Babel': 'Babel',
    'Jericho': 'Jerycho',
    'Nineveh': 'Niniwa',
    'Bethlehem': 'Betlejem',
    'Ur': 'Ur',
    'Haran': 'Charan',
    'Bethel': 'Betel',
    'Midian': 'Madian',
    'Shiloh': 'Szilo',
    'Nazareth': 'Nazaret',
    'Mount Tabor': 'Góra Tabor',
    'Jordan River': 'Rzeka Jordan',
    'Nile River': 'Rzeka Nil',
    'Euphrates River': 'Rzeka Eufrat',
    'Tigris River': 'Rzeka Tygrys',
    'Jerusalem': 'Jerozolima',
    'Capernaum': 'Kafarnaum',
    'Cana': 'Kana',
    'Mount Ararat': 'Góra Ararat',
    'Babylon': 'Babilon',
    'Bethany': 'Betania',
    'Emmaus': 'Emaus',
    'Sea of Galilee': 'Jezioro Galilejskie',
    'Dead Sea': 'Morze Martwe',
    'Red Sea': 'Morze Czerwone',
    'Mediterranean Sea': 'Morze Śródziemne',
    'Samaria': 'Samaria',
    'Galilee': 'Galilea',
    'Judea': 'Judea',
    'Cilicia': 'Cylicja',
    'Sychar': 'Sychar',
    'Damascus': 'Damaszek',
    'Tarsus': 'Tars',
    'Antioch': 'Antiochia',
    'Athens': 'Ateny',
    'Philippi': 'Filippi',
    'Corinth': 'Korynt',
    'Ephesus': 'Efez',
    'Patmos': 'Patmos',
    'Malta': 'Malta',
    'Cyprus': 'Cypr',
    'Crete': 'Kreta',

    // ── Person Mysteries (32 × 3 = 96 hints, "Kim jestem?") ──
    // Adam
    'God gave me work in a garden.': 'Bóg powierzył mi pracę w ogrodzie.',
    'I gave names to the animals.': 'Nadałem nazwy zwierzętom.',
    'God formed me from dust and breathed life into me.': 'Bóg ulepił mnie z prochu ziemi i tchnął we mnie życie.',
    // Eve
    'I lived beside the first man.': 'Żyłam u boku pierwszego człowieka.',
    'My son Seth was born after Abel.': 'Mój syn Set urodził się po Ablu.',
    'I was called the mother of all living.': 'Zostałam nazwana matką wszystkich żyjących.',
    // Noah
    'God told me to use wood and pitch for a huge project.': 'Bóg kazał mi użyć drewna i smoły do ogromnej budowy.',
    'I sent out a dove that returned with an olive leaf.': 'Wypuściłem gołębicę, która wróciła z listkiem oliwnym.',
    'My family and the animals entered the ark.': 'Moja rodzina oraz zwierzęta weszły ze mną do arki.',
    // Abraham
    'I left Haran when I was seventy-five.': 'Opuściłem Charan, mając siedemdziesiąt pięć lat.',
    'God told me to look up and count the stars.': 'Bóg kazał mi spojrzeć w niebo i policzyć gwiazdy.',
    'I was a hundred years old when my son Isaac was born.': 'Miałem sto lat, gdy urodził się mój syn Izaak.',
    // Sarah
    'I heard visitors speaking from the tent door.': 'Słyszałam rozmowę gości u wejścia do namiotu.',
    'I laughed when I heard I would have a son in old age.': 'Roześmiałam się, słysząc, że w starości urodzę syna.',
    'I was Isaac’s mother.': 'Byłam matką Izaaka.',
    // Isaac
    'I meditated in a field in the evening.': 'Wyszedłem wieczorem na pole, aby rozmyślać.',
    'Rebekah became my wife.': 'Rebeka została moją żoną.',
    'My parents were Abraham and Sarah.': 'Moimi rodzicami byli Abraham i Sara.',
    // Jacob
    'I held my twin brother’s heel when I was born.': 'Rodząc się, trzymałem za piętę mojego brata bliźniaka.',
    'I dreamed of angels going up and down a stairway.': 'Śniłem o aniołach wchodzących i schodzących po drabinie do nieba.',
    'God gave me the name Israel.': 'Bóg nadał mi imię Izrael.',
    // Joseph (Jacob’s son)
    'Pharaoh gave me his signet ring.': 'Faraon przekazał mi swój pierścień z pieczęcią.',
    'I stored so much grain that I stopped counting.': 'Zgromadziłem tyle zboża, że aż przestałem je liczyć.',
    'My father gave me a special colorful coat.': 'Mój ojciec podarował mi wyjątkową, wielobarwną szatę.',
    // Moses
    'I took off my sandals on holy ground.': 'Zdjąłem sandały, bo stałem na ziemi świętej.',
    'My sister watched my basket among the reeds.': 'Moja siostra obserwowała mój koszyk ukryty w sitowiu.',
    'God spoke to me from a burning bush.': 'Bóg przemówił do mnie z płonącego krzewu.',
    // Miriam
    'I was a prophetess.': 'Byłam prorokinią.',
    'The women followed me with tambourines and dancing.': 'Kobiety poszły za mną z bębenkami, tańcząc.',
    'I was Aaron’s sister and sang after the sea crossing.': 'Byłam siostrą Aarona i śpiewałam po przejściu przez morze.',
    // Joshua
    'I was Moses’ helper.': 'Byłem pomocnikiem Mojżesza.',
    'God told me to be strong and courageous.': 'Bóg nakazał mi być mocnym i odważnym.',
    'I led Israel when Jericho’s walls fell.': 'Prowadziłem Izraela, gdy runęły mury Jerycha.',
    // Ruth
    'I gathered grain in someone else’s field.': 'Zbierałam kłosy na cudzym polu.',
    'I chose to stay with Naomi.': 'Postanowiłam pozostać z Noemi.',
    'Boaz married me, and our son was Obed.': 'Poślubił mnie Booz, a naszym synem był Obed.',
    // Samuel
    'My mother brought me a little robe each year.': 'Moja matka przynosiła mi co roku małą szatkę.',
    'I helped Eli when I was a boy.': 'Jako chłopiec usługiwałem u boku Helego.',
    'I answered God, “Speak, for your servant hears.”': 'Odpowiedziałem Bogu: „Mów, bo sługa Twój słucha”.',
    // David
    'I played the harp for King Saul.': 'Grałem na harfie dla króla Saula.',
    'I chose five smooth stones from a brook.': 'Wybrałem z potoku pięć gładkich kamieni.',
    'I faced Goliath with a sling.': 'Stanąłem naprzeciw Goliata z procą w ręku.',
    // Solomon
    'God appeared to me in a dream.': 'Bóg ukazał mi się we śnie.',
    'I asked for an understanding heart to judge the people.': 'Poprosiłem o rozumne serce, aby sądzić lud.',
    'God chose me, David’s son, to build his house.': 'Bóg wybrał mnie, syna Dawida, abym zbudował dla Niego świątynię.',
    // Daniel
    'I asked for vegetables and water instead of royal food.': 'Poprosiłem o jarzyny i wodę zamiast potraw z królewskiego stołu.',
    'I prayed three times a day.': 'Modliłem się trzy razy dziennie.',
    'God’s angel shut the lions’ mouths when I was in their den.': 'Anioł Boży zamknął paszcze lwom, gdy byłem w ich jaskini.',
    // Mary (Jesus’ mother)
    'I visited a relative in the hill country.': 'Odwiedziłam krewną w okolicach górzystych.',
    'Gabriel told me I would have a son.': 'Gabriel powiedział mi, że urodzę syna.',
    'I laid baby Jesus in a manger.': 'Położyłam małego Jezusa w żłóbku.',
    // Joseph (Mary’s husband)
    'An angel guided me in a dream.': 'Anioł wskazywał mi drogę we śnie.',
    'I took my family to Egypt during the night.': 'W nocy zabrałem rodzinę do Egiptu.',
    'I took Mary as my wife and named her baby Jesus.': 'Wziąłem Maryję za żonę i nadałem Jej Dziecku imię Jezus.',
    // John the Baptist
    'My food included locusts and wild honey.': 'Żywiłem się szarańczą i miodem leśnym.',
    'I wore clothing made from camel’s hair.': 'Nosiłem odzienie z sierści wielbłądziej.',
    'I baptized Jesus in the Jordan.': 'Ochrzciłem Jezusa w Jordanie.',
    // Elizabeth
    'I was a descendant of Aaron.': 'Pochodziłam z rodu Aarona.',
    'My baby leaped when Mary greeted me.': 'Moje dzieciątko poruszyło się z radości, gdy pozdrowiła mnie Maryja.',
    'I said that my son should be named John.': 'Powiedziałam, że mój syn będzie miał na imię Jan.',
    // Zechariah
    'I served as a priest and was chosen to burn incense.': 'Służyłem jako kapłan i przypadło mi w udziale złożenie ofiary kadzenia.',
    'Gabriel told me I would be unable to speak for a time.': 'Gabriel zapowiedział, że przez pewien czas nie będę mógł mówić.',
    'I wrote “His name is John,” and then could speak again.': 'Napisałem: „Jan będzie mu na imię”, i zaraz odzyskałem mowę.',
    // Simeon
    'The Holy Spirit was upon me.': 'Spoczywał na mnie Duch Święty.',
    'I was promised I would see the Lord’s Christ before I died.': 'Obiecano mi, że nie umrę, dopóki nie ujrzę Mesjasza Pańskiego.',
    'I held baby Jesus in the temple and praised God.': 'Wziąłem małego Jezusa w objęcia w świątyni i błogosławiłem Boga.',
    // Anna
    'I was a prophetess from the tribe of Asher.': 'Byłam prorokinią z pokolenia Aszera.',
    'I worshiped with fasting and prayer night and day.': 'Służyłam Bogu postami i modlitwami dniem i nocą.',
    'I thanked God and spoke about baby Jesus to those waiting for redemption.': 'Wielbiłam Boga i mówiłam o małym Jezusie tym, którzy oczekiwali odkupienia.',
    // Peter
    'Jesus gave me the name Cephas.': 'Jezus nadał mi imię Kefas.',
    'I stepped out of a boat and walked toward Jesus.': 'Wyszedłem z łodzi i szedłem po wodzie w stronę Jezusa.',
    'I was a fisherman whose brother was Andrew.': 'Byłem rybakiem, a moim bratem był Andrzej.',
    // Andrew
    'I first heard John speak about Jesus.': 'Najpierw usłyszałem, jak Jan mówi o Jezusie.',
    'I told Jesus about a boy with five loaves and two fish.': 'Wskazałem Jezusowi chłopca z pięcioma chlebami i dwiema rybami.',
    'I brought my brother Simon to Jesus.': 'Przyprowadziłem mojego brata Szymona do Jezusa.',
    // Jesus
    'I calmed a storm by speaking to the wind and sea.': 'Uciszyłem burzę, przemawiając do wiatru i jeziora.',
    'I fed a large crowd with five loaves and two fish.': 'Nakarmiłem wielki tłum pięcioma chlebami i dwiema rybami.',
    'Mary wrapped me in cloths and laid me in a manger.': 'Maryja owinęła mnie w pieluszki i położyła w żłóbku.',
    // John (son of Zebedee)
    'Jesus called my brother and me “Sons of Thunder.”': 'Jezus nazwał mnie i mojego brata „Synami Gromu”.',
    'I was with Peter when a man unable to walk asked for help at the temple.': 'Byłem z Piotrem, gdy chromy człowiek prosił o pomoc przy świątyni.',
    'My brother was James, and our father was Zebedee.': 'Moim bratem był Jakub, a naszym ojcem Zebedeusz.',
    // Matthew
    'I was sitting at a tax office.': 'Siedziałem w komorze celnej.',
    'Jesus told me to follow him, and I got up.': 'Jezus powiedział mi: „Pójdź za Mną”, a ja wstałem i poszedłem.',
    'My name appears in the apostles’ list with the words “the tax collector.”': 'Na liście apostołów przy moim imieniu widnieje określenie „celnik”.',
    // Zacchaeus
    'I was wealthy and a chief tax collector.': 'Byłem bogaty i pełniłem funkcję zwierzchnika celników.',
    'I could not see past the crowd because I was short.': 'Nie mogłem zobaczyć przez tłum, bo byłem niskiego wzrostu.',
    'I climbed a sycamore tree to see Jesus.': 'Wspiąłem się na sykomorę, aby ujrzeć Jezusa.',
    // Martha
    'I welcomed Jesus into my home.': 'Przyjęłam Jezusa w swoim domu.',
    'I was busy with serving while my sister listened.': 'Krzątałam się koło posługiwania, gdy moja siostra słuchała.',
    'Jesus said my name twice and told me I was worried about many things.': 'Jezus wymienił moje imię dwa razy i powiedział, że troszczę się o wiele rzeczy.',
    // Mary Magdalene
    'I was among women who supported Jesus’ ministry.': 'Byłam wśród kobiet, które wspierały działalność Jezusa.',
    'I came to the tomb early while it was still dark.': 'Przyszłam do grobu wcześnie rano, gdy jeszcze było ciemno.',
    'I told the disciples, “I have seen the Lord!”': 'Oznajmiłam uczniom: „Widziałam Pana!”',
    // Paul
    'I was from Tarsus.': 'Pochodziłem z Tarsu.',
    'Ananias came to help me after I lost my sight.': 'Ananiasz przyszedł mi z pomocą, gdy straciłem wzrok.',
    'On the way to Damascus, I heard Jesus call me Saul.': 'W drodze do Damaszku usłyszałem, jak Jezus zawołał mnie po imieniu: Szaweł.',

    // ── Place Mysteries (32 × 3 = 96 hints, "Gdzie jestem?") ──
    // Eden
    'A river watered a garden here.': 'Rzeka nawadniała tutaj ogród.',
    'The tree of life was in the middle of its garden.': 'Pośrodku tutejszego ogrodu rosło drzewo życia.',
    'God planted the garden here and put the first man in it.': 'Bóg zasadził tutaj ogród i umieścił w nim pierwszego człowieka.',
    // Mountains of Ararat
    'A ship came to rest here.': 'Wielka łódź spoczęła w tym miejscu.',
    'This happened in the seventh month, on the seventeenth day.': 'Stało się to w siódmym miesiącu, siedemnastego dnia.',
    'Noah’s ark rested on these mountains after the flood.': 'Arka Noego osiadła na tych górach po potopie.',
    // Babel
    'Builders used bricks and tar here.': 'Budowniczowie używali tu cegieł i smoły.',
    'People planned a tower reaching toward the sky.': 'Ludzie zamierzali tu wznieść wieżę sięgającą nieba.',
    'God confused the builders’ language here.': 'Bóg pomieszał tutaj język budowniczych.',
    // Ur
    'Terah’s family set out from here.': 'Stąd wyruszyła w drogę rodzina Teracha.',
    'Their planned destination was Canaan.': 'Celem ich wędrówki miała być ziemia Kanaan.',
    'God brought Abram out of this city of the Chaldeans.': 'Bóg wyprowadził Abrama z tego miasta chaldejskiego.',
    // Canaan
    'Spies brought back a bunch of grapes from this land.': 'Zwiadowcy przynieśli z tej krainy wielką kiść winogron.',
    'Abram and Sarai entered this land after leaving Haran.': 'Abram i Saraj przybyli do tej ziemi po opuszczeniu Charanu.',
    'God promised this land to Abram’s descendants.': 'Bóg obiecał tę ziemię potomstwu Abrama.',
    // Bethel
    'Its earlier name was Luz.': 'Dawniej to miejsce nazywało się Luz.',
    'Jacob set up a stone pillar here.': 'Jakub postawił tutaj kamień jako stelę.',
    'Jacob named this place after dreaming of angels on a stairway.': 'Jakub nadał nazwę temu miejscu po śnie o aniołach na drabinie.',
    // Egypt
    'People traveled here to buy grain during a famine.': 'Ludzie przybywali tutaj, aby kupować zboże w czasie głodu.',
    'Joseph became a ruler in this land.': 'Józef został zarządcą całego tego kraju.',
    'Moses led the Israelites out of this land.': 'Mojżesz wyprowadził Izraelitów z tej ziemi.',
    // Midian
    'Moses stopped here after fleeing Pharaoh.': 'Mojżesz zatrzymał się tu po ucieczce przed faraonem.',
    'He helped a priest’s daughters water their flock here.': 'Pomógł tutaj córkom kapłana napoić ich trzodę.',
    'This was the land where Moses married Zipporah.': 'W tej krainie Mojżesz poślubił Seforę.',
    // Mount Sinai
    'Israel camped before this mountain.': 'Izrael rozbił obóz naprzeciw tej góry.',
    'There was thunder, lightning, and a thick cloud here.': 'Były tu grzmoty, błyskawice oraz gęsty obłok.',
    'God called Moses to the top of this mountain.': 'Bóg wezwał Mojżesza na szczyt tej góry.',
    // Jericho
    'Rahab hid two spies here.': 'Rachab ukryła tutaj dwóch zwiadowców.',
    'The people marched around this city.': 'Lud maszerował wokół tego miasta.',
    'Its wall fell when the people shouted.': 'Jego mury runęły, gdy lud wzniósł okrzyk.',
    // Jordan River
    'The Israelites crossed it on dry ground.': 'Izraelici przeszli przez nią po suchym dnie.',
    'Naaman washed in it seven times.': 'Naaman obmył się w niej siedem razy.',
    'John baptized Jesus in this river.': 'Jan ochrzcił Jezusa w tej rzece.',
    // Shiloh
    'Hannah’s family worshiped here each year.': 'Rodzina Anny przychodziła tu co roku oddawać cześć Bogu.',
    'The tent of meeting was set up here.': 'Ustawiono tutaj Namiot Spotkania.',
    'Hannah brought young Samuel here to Eli.': 'Anna przyprowadziła tu małego Samuela do Helego.',
    // Bethlehem
    'Naomi and Ruth arrived here at the start of the barley harvest.': 'Noemi i Rut przybyły tu na początku żniw jęczmienia.',
    'David’s father Jesse lived here.': 'Mieszkał tutaj Jesse, ojciec Dawida.',
    'Jesus was born here in Judea.': 'Tutaj, w Judei, narodził się Jezus.',
    // Jerusalem
    'David called its stronghold David’s city.': 'Dawid nazwał tutejszą twierdzę Miastem Dawidowym.',
    'Solomon built the temple here.': 'Salomon zbudował tutaj świątynię.',
    'The child Jesus stayed in this city and was found in the temple.': 'Dwunastoletni Jezus pozostał w tym mieście i odnaleziono Go w świątyni.',
    // Mount Carmel
    'King Ahab gathered the prophets here.': 'Król Achab zgromadził tutaj proroków.',
    'Elijah repaired an altar here.': 'Eliasz naprawił tutaj ołtarz.',
    'Fire from the Lord fell after Elijah prayed on this mountain.': 'Ogień od Pana spadł z nieba po modlitwie Eliasza na tej górze.',
    // Nineveh
    'It took three days to go through this great city.': 'Przejście przez to wielkie miasto zajmowało trzy dni.',
    'Its people believed God and put on sackcloth.': 'Jego mieszkańcy uwierzyli Bogu i przywdziali wory pokutne.',
    'Jonah was sent to preach to this great city.': 'Posłano tu Jonasza, aby głosił upomnienie temu wielkiemu miastu.',
    // Nazareth
    'Gabriel was sent to a city in Galilee.': 'Gabriel został posłany do tego miasta w Galilei.',
    'Mary and Joseph returned here after taking Jesus to the temple.': 'Maryja i Józef wrócili tutaj po przedstawieniu Jezusa w świątyni.',
    'Jesus grew up here and was called a Nazarene.': 'Jezus tutaj się wychował i dlatego nazwano Go Nazarejczykiem.',
    // Cana
    'A celebration here ran short of wine.': 'Podczas uroczystości zabrakło tutaj wina.',
    'There were six stone water jars here.': 'Stało tu sześć kamiennych stągwi na wodę.',
    'Jesus turned water into wine at a wedding here.': 'Jezus przemienił tu wodę w wino na weselu.',
    // Capernaum
    'Jesus lived here after leaving Nazareth.': 'Jezus zamieszkał tutaj po opuszczeniu Nazaretu.',
    'Four people brought a man unable to walk to Jesus here.': 'Czterech ludzi przyniosło tu do Jezusa sparaliżowanego człowieka.',
    'They lowered the man through a roof in this town.': 'W tym mieście spuścili chorego przez dach.',
    // Sea of Galilee
    'Jesus called fishermen beside this water.': 'Nad tymi wodami Jezus powołał rybaków.',
    'A storm terrified the disciples on this lake.': 'Burza na tym jeziorze przeraziła uczniów.',
    'Simon and Andrew were fishing here when Jesus called them.': 'Szymon i Andrzej łowili tutaj ryby, gdy Jezus ich powołał.',
    // Bethany
    'This village was near Jerusalem.': 'Ta wioska leżała blisko Jerozolimy.',
    'Martha and Mary lived here.': 'Mieszkały tutaj Marta i Maria.',
    'Jesus called Lazarus out of his tomb here.': 'Jezus wywołał tutaj Łazarza z grobu.',
    // Samaria
    'Jesus traveled through this region.': 'Jezus przechodził przez tę krainę.',
    'Many people here believed after a woman spoke about Jesus.': 'Wielu mieszkańców uwierzyło tu dzięki świadectwu kobiety o Jezusie.',
    'Philip preached about Christ in a city of this region.': 'Filip głosił Chrystusa w jednym z miast tej krainy.',
    // Sychar
    'It was near land Jacob gave to Joseph.': 'Leżało blisko pola, które Jakub dał Józefowi.',
    'Jacob’s well was here.': 'Znajdowała się tutaj studnia Jakuba.',
    'Jesus spoke with a Samaritan woman at its well.': 'Przy tutejszej studni Jezus rozmawiał z Samarytanką.',
    // Emmaus
    'Two travelers headed to this village from Jerusalem.': 'Dwaj podróżni szli do tej wsi z Jerozolimy.',
    'Jesus walked with them, but they did not recognize him.': 'Jezus szedł z nimi, ale oczy ich nie mogły Go rozpoznać.',
    'They recognized Jesus here when he broke bread.': 'Rozpoznali tu Jezusa przy łamaniu chleba.',
    // Damascus
    'A disciple named Ananias lived here.': 'Mieszkał tutaj uczeń imieniem Ananiasz.',
    'A street called Straight was in this city.': 'W tym mieście znajdowała się ulica zwana Prostą.',
    'Saul was traveling here when a light flashed around him.': 'Szaweł zmierzał do tego miasta, gdy olśniła go światłość z nieba.',
    // Antioch
    'Barnabas brought Saul here to teach.': 'Barnaba przyprowadził tu Szawła, aby wspólnie nauczali.',
    'The church here sent out Barnabas and Saul.': 'Tutejszy Kościół wyprawił w drogę Barnabę i Szawła.',
    'The disciples were first called Christians here.': 'Tutaj po raz pierwszy nazwano uczniów chrześcijanami.',
    // Tarsus
    'Barnabas went here to look for Saul.': 'Barnaba udał się tutaj, aby odszukać Szawła.',
    'Paul described it as a city in Cilicia.': 'Paweł opisał je jako znane miasto w Cylicji.',
    'Paul said he was born in this city.': 'Paweł powiedział, że urodził się w tym mieście.',
    // Philippi
    'Paul met Lydia near a river outside this city.': 'Nad rzeką za bramą tego miasta Paweł spotkał Lidię.',
    'Paul and Silas prayed and sang in a prison here.': 'Paweł i Sylas modlili się tu i śpiewali w więzieniu.',
    'An earthquake opened the prison doors here.': 'Trzęsienie ziemi otworzyło tutaj drzwi więzienia.',
    // Athens
    'Paul saw many idols in this city.': 'Paweł zobaczył w tym mieście mnóstwo posągów bożków.',
    'He found an altar marked “To an unknown god.”': 'Znalazł tu ołtarz z napisem: „Nieznanemu Bogu”.',
    'He spoke at the Areopagus in this city.': 'Przemawiał na Areopagu w tym mieście.',
    // Corinth
    'Paul stayed here with Aquila and Priscilla.': 'Paweł zatrzymał się tutaj u Akwili i Pryscylli.',
    'He worked with them as a tentmaker.': 'Pracował z nimi przy wyrobie namiotów.',
    'Paul left Athens and came to this city.': 'Po opuszczeniu Aten Paweł przybył do tego miasta.',
    // Patmos
    'John was on this island because of God’s word.': 'Jan przebywał na tej wyspie z powodu Słowa Bożego.',
    'John heard a voice like a trumpet while he was here.': 'Jan usłyszał tutaj głos potężny jak dźwięk trąby.',
    'John was told here to write to seven churches.': 'Tutaj polecono Janowi napisać do siedmiu Kościołów.',
    // Malta
    'The people welcomed shipwreck survivors around a fire.': 'Mieszkańcy przyjęli tu rozbitków wokół rozpalonego ogniska.',
    'Publius showed Paul and his companions hospitality here.': 'Publiusz gościnnie przyjął tutaj Pawła i jego towarzyszy.',
    'Paul shook a viper into a fire here and was unharmed.': 'Paweł strząsnął tu żmiję w ogień i nic mu się nie stało.',
  },
};
