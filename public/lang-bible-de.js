// German translations for Bible Trivia (TRIVIA, FAMILY_TRIVIA, FUN_TRIVIA, KIDS_TRIVIA) and Bible Clue Race (BIBLE_CLUES).

const books = {
  'Genesis': '1. Mose',
  'Exodus': '2. Mose',
  'Numbers': '4. Mose',
  'Joshua': 'Josua',
  'Judges': 'Richter',
  'Ruth': 'Rut',
  '1 Samuel': '1. Samuel',
  '2 Samuel': '2. Samuel',
  '1 Kings': '1. Könige',
  '2 Kings': '2. Könige',
  '2 Chronicles': '2. Chronik',
  'Nehemiah': 'Nehemia',
  'Esther': 'Ester',
  'Psalms': 'Psalm',
  'Proverbs': 'Sprüche',
  'Isaiah': 'Jesaja',
  'Hosea': 'Hosea',
  'Jonah': 'Jona',
  'Micah': 'Micha',
  'Matthew': 'Matthäus',
  'Mark': 'Markus',
  'Luke': 'Lukas',
  'John': 'Johannes',
  'Acts': 'Apostelgeschichte',
  '1 Corinthians': '1. Korinther',
  'Galatians': 'Galater',
  'Philippians': 'Philipper',
  'James': 'Jakobus',
  'Jude': 'Judas',
  'Revelation': 'Offenbarung',
  'Daniel': 'Daniel',
};

const trivia = {
  // --- Christmas Bible Trivia (content.js: TRIVIA, 150 items) ---
  "Which town was Jesus born in?": {
    q: "In welcher Stadt wurde Jesus geboren?",
    a: { "Bethlehem": "Betlehem", "Nazareth": "Nazaret", "Jerusalem": "Jerusalem", "Capernaum": "Kapernaum" },
  },
  "Which angel told Mary she would have a son?": {
    q: "Welcher Engel sagte Maria, dass sie einen Sohn bekommen würde?",
    a: { "Gabriel": "Gabriel", "Michael": "Michael", "Raphael": "Rafael", "The Bible does not name him": "Die Bibel nennt keinen Namen" },
  },
  "How many wise men does the Bible say there were?": {
    q: "Wie viele Weise aus dem Morgenland erwähnt die Bibel?",
    a: { "It does not say": "Das steht nicht in der Bibel", "Three": "Drei", "Two": "Zwei", "Twelve": "Zwölf" },
    note: "Matthäus nennt in Vers 11 drei Geschenke, aber keine Anzahl der Besucher.",
  },
  "What gifts did the wise men bring?": {
    q: "Welche Geschenke brachten die Weisen mit?",
    a: {
      "Gold, frankincense and myrrh": "Gold, Weihrauch und Myrrhe",
      "Gold, silver and bronze": "Gold, Silber und Bronze",
      "Gold, linen and spices": "Gold, Leinen und Gewürze",
      "Silver, oil and incense": "Silber, Öl und Räucherwerk",
    },
  },
  "What did Mary lay the newborn Jesus in?": {
    q: "Wohinein legte Maria das neugeborene Jesuskind?",
    a: { "A manger": "In eine Krippe", "A basket": "In einen Korb", "A cradle": "In eine Wiege", "Her cloak": "In ihren Mantel" },
  },
  "What animal does the Bible say Mary rode to Bethlehem?": {
    q: "Auf welchem Tier ritt Maria laut der Bibel nach Betlehem?",
    a: { "It does not mention one": "Es wird kein Tier erwähnt", "A donkey": "Auf einem Esel", "A camel": "Auf einem Kamel", "A horse": "Auf einem Pferd" },
    note: "Lukas beschreibt die Reise, ohne ein Reittier zu nennen.",
  },
  "What were the shepherds doing when the angel appeared?": {
    q: "Was taten die Hirten, als der Engel erschien?",
    a: {
      "Watching their flocks at night": "Sie hüteten nachts ihre Herde",
      "Sleeping": "Sie schliefen",
      "Eating supper": "Sie aßen zu Abend",
      "Walking to Bethlehem": "Sie gingen nach Betlehem",
    },
  },
  "Who was king of Judea when Jesus was born?": {
    q: "Wer war König von Judäa, als Jesus geboren wurde?",
    a: { "Herod": "Herodes", "David": "David", "Pontius Pilate": "Pontius Pilatus", "Solomon": "Salomo" },
  },
  "Who issued the decree for a census in Luke 2?": {
    q: "Wer ordnete in Lukas 2 die Volkszählung an?",
    a: { "Caesar Augustus": "Kaiser Augustus", "King Herod": "König Herodes", "Quirinius": "Quirinius", "Pontius Pilate": "Pontius Pilatus" },
    note: "Quirinius war zu dieser Zeit Statthalter von Syrien.",
  },
  "What was Joseph's trade?": {
    q: "Welchen Beruf hatte Josef?",
    a: { "Carpenter": "Zimmermann", "Fisherman": "Fischer", "Shepherd": "Hirte", "Tax collector": "Zöllner" },
  },
  "Where did the family flee to escape Herod?": {
    q: "Wohin floh die Familie vor Herodes?",
    a: { "Egypt": "Ägypten", "Syria": "Syrien", "Rome": "Rom", "Greece": "Griechenland" },
  },
  "What does the name Immanuel mean?": {
    q: "Was bedeutet der Name Immanuel?",
    a: { "God with us": "Gott mit uns", "Prince of Peace": "Friedefürst", "Light of the world": "Licht der Welt", "Son of David": "Sohn Davids" },
  },
  "In Matthew, how did an angel tell Joseph about the baby?": {
    q: "Wie sprach der Engel bei Matthäus mit Josef über das Kind?",
    a: { "In a dream": "In einem Traum", "From a burning bush": "Aus einem brennenden Dornbusch", "At the temple": "Im Tempel", "On the road": "Unterwegs auf der Straße" },
  },
  "Who was Elizabeth's son?": {
    q: "Wer war Elisabets Sohn?",
    a: { "John the Baptist": "Johannes der Täufer", "James": "Jakobus", "Peter": "Petrus", "Samuel": "Samuel" },
  },
  "What happened to Zechariah when he doubted the angel?": {
    q: "Was geschah mit Zacharias, als er an den Worten des Engels zweifelte?",
    a: { "He could not speak": "Er konnte nicht mehr sprechen", "He went blind": "Er wurde blind", "He fell asleep": "Er schlief ein", "He could not walk": "Er konnte nicht mehr gehen" },
  },
  "What did Elizabeth's unborn baby do when Mary said hello?": {
    q: "Was tat Elisabets ungeborenes Kind, als Maria sie begrüßte?",
    a: { "Leaped": "Es hüpfte", "Fell asleep": "Es schlief ein", "Hiccupped": "Es bekam Schluckauf", "The Bible does not say": "Das steht nicht in der Bibel" },
  },
  "Who was Mary engaged to when she was expecting Jesus?": {
    q: "Mit wem war Maria verlobt, als sie Jesus erwartete?",
    a: { "Joseph": "Josef", "Zechariah": "Zacharias", "Simeon": "Simeon", "Andrew": "Andreas" },
  },
  "Which prophet said a ruler would come from Bethlehem?": {
    q: "Welcher Prophet sagte voraus, dass ein Herrscher aus Betlehem kommen würde?",
    a: { "Micah": "Micha", "Isaiah": "Jesaja", "Jeremiah": "Jeremia", "Daniel": "Daniel" },
  },
  "Which prophet wrote \"For to us a child is born\"?": {
    q: "Welcher Prophet schrieb: „Denn uns ist ein Kind geboren“?",
    a: { "Isaiah": "Jesaja", "Micah": "Micha", "Ezekiel": "Hesekiel", "Jeremiah": "Jeremia" },
  },
  "Which city did the wise men go to first to ask where the king was?": {
    q: "In welche Stadt gingen die Weisen zuerst, um nach dem neuen König zu fragen?",
    a: { "Jerusalem": "Jerusalem", "Nazareth": "Nazaret", "Jericho": "Jericho", "Damascus": "Damaskus" },
  },
  "In Matthew, where was Jesus when the wise men found him?": {
    q: "Wo war Jesus laut Matthäus, als die Weisen ihn fanden?",
    a: { "In a house": "In einem Haus", "In a manger": "In einer Krippe", "In the temple": "Im Tempel", "In a field": "Auf einem Feld" },
    note: "Matthäus beschreibt, dass die Besucher in ein Haus gingen.",
  },
  "How were the wise men warned not to go back to Herod?": {
    q: "Wie wurden die Weisen gewarnt, nicht zu Herodes zurückzukehren?",
    a: { "In a dream": "In einem Traum", "By the star": "Durch den Stern", "By Joseph": "Durch Josef", "By a shepherd": "Durch einen Hirten" },
  },
  "What sign did the angel tell the shepherds to look for?": {
    q: "Nach welchem Zeichen sollten die Hirten laut dem Engel suchen?",
    a: {
      "A baby lying in a manger": "Nach einem Kind in einer Krippe",
      "A star over a stable": "Nach einem Stern über einem Stall",
      "A white dove": "Nach einer weißen Taube",
      "Three kings": "Nach drei Königen",
    },
  },
  "What did the shepherds do after they saw Jesus?": {
    q: "Was taten die Hirten, nachdem sie Jesus gesehen hatten?",
    a: {
      "Told people about it": "Sie erzählten den Menschen davon",
      "Kept it a secret": "Sie behielten es für sich",
      "Reported to Herod": "Sie meldeten es Herodes",
      "Gave him a lamb": "Sie schenkten ihm ein Lamm",
    },
  },
  "How many days after he was born was Jesus given his name?": {
    q: "Wie viele Tage nach seiner Geburt bekam Jesus seinen Namen?",
    a: { "Eight": "Acht", "One": "Einen", "Three": "Drei", "Forty": "Vierzig" },
  },
  "Which offering does Luke mention when Jesus was taken to the temple?": {
    q: "Welches Opfer erwähnt Lukas, als Jesus in den Tempel gebracht wurde?",
    a: { "Two doves or pigeons": "Zwei Turteltauben oder junge Tauben", "A lamb": "Ein Lamm", "A goat": "Eine Ziege", "Gold coins": "Goldmünzen" },
  },
  "Who was promised he would see the Messiah before he died?": {
    q: "Wem war versprochen worden, dass er vor seinem Tod den Messias sehen würde?",
    a: { "Simeon": "Simeon", "Zechariah": "Zacharias", "Nicodemus": "Nikodemus", "Joseph": "Josef" },
  },
  "Which elderly prophetess met baby Jesus at the temple?": {
    q: "Welche hochbetagte Prophetin begegnete dem Jesuskind im Tempel?",
    a: { "Anna": "Hanna", "Deborah": "Debora", "Ruth": "Rut", "Elizabeth": "Elisabet" },
  },
  "Who does Luke leave out of his account of the birth in Bethlehem?": {
    q: "Wen erwähnt Lukas in seinem Bericht über die Geburt in Betlehem gar nicht?",
    a: { "An innkeeper": "Einen Wirt", "Mary": "Maria", "Joseph": "Josef", "Shepherds": "Hirten" },
    note: "Lukas erwähnt die Herberge, beschreibt aber keinen Wirt.",
  },
  "Bethlehem was known as the city of which king?": {
    q: "Als Stadt welches Königs war Betlehem bekannt?",
    a: { "David": "David", "Solomon": "Salomo", "Saul": "Saul", "Herod": "Herodes" },
  },
  "Why did Joseph have to go to Bethlehem for the census?": {
    q: "Warum musste Josef für die Volkszählung nach Betlehem reisen?",
    a: {
      "He was descended from David": "Er stammte aus dem Haus Davids",
      "He was looking for work": "Er suchte dort Arbeit",
      "He was hiding from Herod": "Er versteckte sich vor Herodes",
      "Mary was born there": "Maria war dort geboren",
    },
  },
  "Which town did Mary live in when the angel visited her?": {
    q: "In welcher Stadt lebte Maria, als der Engel sie besuchte?",
    a: { "Nazareth": "Nazaret", "Bethlehem": "Betlehem", "Cana": "Kana", "Jericho": "Jericho" },
  },
  "What did Joseph plan to do when he learned Mary was pregnant?": {
    q: "Was wollte Josef tun, als er erfuhr, dass Maria schwanger war?",
    a: {
      "End the engagement quietly": "Die Verlobung heimlich lösen",
      "Move to Egypt": "Nach Ägypten ziehen",
      "Tell the king": "Es dem König melden",
      "Ask Zechariah what to do": "Zacharias um Rat fragen",
    },
  },
  "As Mary begins her song of praise, who does she call her Savior?": {
    q: "Wen nennt Maria zu Beginn ihres Loblieds ihren Retter?",
    a: { "God": "Gott", "An angel": "Einen Engel", "A king": "Einen König", "A priest": "Einen Priester" },
  },
  "How long did Mary stay with Elizabeth?": {
    q: "Wie lange blieb Maria bei Elisabet?",
    a: { "About three months": "Etwa drei Monate", "One week": "Eine Woche", "Nine months": "Neun Monate", "A year": "Ein Jahr" },
  },
  "Finish what the angels said: \"Glory to God in the...\"": {
    q: "Vervollständige den Ruf der Engel: „Ehre sei Gott in der …“",
    a: { "Highest": "Höhe", "City": "Stadt", "Temple": "Tempelhalle", "Beginning": "Frühe" },
  },
  "What was the first thing the angel told the shepherds?": {
    q: "Was sagte der Engel als Erstes zu den Hirten?",
    a: { "Do not be afraid": "Fürchtet euch nicht", "Follow the star": "Folgt dem Stern", "Go to Jerusalem": "Geht nach Jerusalem", "Bring your sheep": "Bringt eure Schafe mit" },
  },
  "Which direction did the wise men come from?": {
    q: "Aus welcher Himmelsrichtung kamen die Weisen?",
    a: { "The east": "Aus dem Osten", "The west": "Aus dem Westen", "The north": "Aus dem Norden", "The south": "Aus dem Süden" },
  },
  "Who is listed as the father of Isaac in Matthew’s family tree?": {
    q: "Wer steht in Matthäus’ Stammbaum als Vater von Isaak?",
    a: { "Abraham": "Abraham", "Adam": "Adam", "Noah": "Noah", "Moses": "Mose" },
  },
  "What was Zechariah's job?": {
    q: "Was war Zacharias von Beruf?",
    a: { "Priest": "Priester", "Carpenter": "Zimmermann", "Fisherman": "Fischer", "Soldier": "Soldat" },
  },
  "How did Zechariah tell everyone his son's name?": {
    q: "Wie teilte Zacharias allen den Namen seines Sohnes mit?",
    a: {
      "He wrote it on a tablet": "Er schrieb ihn auf eine Tafel",
      "He whispered it": "Er flüsterte ihn",
      "He sang it": "Er sang ihn",
      "He sent a messenger": "Er schickte einen Boten",
    },
  },
  "Where did the family settle after they came back from Egypt?": {
    q: "Wo ließ sich die Familie nach ihrer Rückkehr aus Ägypten nieder?",
    a: { "Nazareth": "Nazaret", "Bethlehem": "Betlehem", "Jerusalem": "Jerusalem", "Capernaum": "Kapernaum" },
  },
  "What date does the Bible give for Jesus' birth?": {
    q: "Welches Datum nennt die Bibel für die Geburt Jesu?",
    a: { "It does not give one": "Sie nennt kein Datum", "December 25": "Den 25. Dezember", "January 6": "Den 6. Januar", "The first day of Passover": "Den ersten Tag des Passafests" },
    note: "Lukas beschreibt die Geburt, ohne ein Kalenderdatum zu nennen.",
  },
  "What are the first words of John's Gospel?": {
    q: "Wie lauten die ersten Worte im Johannesevangelium?",
    a: { "In the beginning": "Im Anfang", "In those days": "In jenen Tagen", "Once in Bethlehem": "Einst in Betlehem", "Glory to God": "Ehre sei Gott" },
  },
  "What did Herod tell the wise men he wanted to do?": {
    q: "Was behauptete Herodes gegenüber den Weisen, tun zu wollen?",
    a: {
      "To worship him": "Ihn anbeten",
      "To crown him": "Ihn krönen",
      "To count him in the census": "Ihn bei der Volkszählung erfassen",
      "To give him gold": "Ihm Gold schenken",
    },
    note: "Herodes sagte, er wolle das Kind anbeten, doch der Engel warnte Josef vor der Gefahr.",
  },
  "How far along was Elizabeth when Gabriel visited Mary?": {
    q: "Im wievielten Monat war Elisabet schwanger, als Gabriel Maria besuchte?",
    a: { "Six months": "Im sechsten Monat", "One month": "Im ersten Monat", "Three months": "Im dritten Monat", "Nine months": "Im neunten Monat" },
  },
  "What did Mary do with everything the shepherds told her?": {
    q: "Was tat Maria mit allem, was die Hirten erzählten?",
    a: {
      "Pondered it in her heart": "Sie bewegte es in ihrem Herzen",
      "Wrote it down": "Sie schrieb es auf",
      "Told Herod": "Sie erzählte es Herodes",
      "Sang about it": "Sie sang ein Lied darüber",
    },
  },
  "Which relative of Mary was also expecting a baby?": {
    q: "Welche Verwandte von Maria erwartete ebenfalls ein Kind?",
    a: { "Elizabeth": "Elisabet", "Anna": "Hanna", "Martha": "Marta", "Naomi": "Noomi" },
  },
  "Where was Zechariah when an angel appeared to him?": {
    q: "Wo war Zacharias, als ihm ein Engel erschien?",
    a: { "In the temple": "Im Tempel", "At home in bed": "Zu Hause im Bett", "In a field": "Auf einem Feld", "On a mountain": "Auf einem Berg" },
  },
  "What was Zechariah's task in the temple the day he saw the angel?": {
    q: "Welche Aufgabe hatte Zacharias im Tempel an dem Tag, als er den Engel sah?",
    a: {
      "Burning incense": "Das Räucheropfer darbringen",
      "Leading the singing": "Den Gesang leiten",
      "Guarding the door": "Die Tür bewachen",
      "Reading a scroll": "Aus einer Schriftrolle vorlesen",
    },
  },
  "What did the angel say John the Baptist must not drink?": {
    q: "Was durfte Johannes der Täufer laut dem Engel nicht trinken?",
    a: { "Wine": "Wein", "Milk": "Milch", "Well water": "Brunnenwasser", "Honey water": "Honigwasser" },
  },
  "Which Old Testament prophet did the angel compare John the Baptist to?": {
    q: "Mit welchem Propheten aus dem Alten Testament verglich der Engel Johannes den Täufer?",
    a: { "Elijah": "Elija", "Moses": "Mose", "Jonah": "Jona", "Samuel": "Samuel" },
  },
  "Where did Gabriel tell Zechariah that he stands?": {
    q: "Wo steht Gabriel nach seinen eigenen Worten an Zacharias?",
    a: {
      "In the presence of God": "Vor Gott",
      "At the gates of Eden": "An den Toren von Eden",
      "On the temple roof": "Auf dem Dach des Tempels",
      "Beside the Jordan": "Am Ufer des Jordan",
    },
  },
  "What did Gabriel call Mary when he greeted her?": {
    q: "Wie nannte Gabriel Maria bei seiner Begrüßung?",
    a: { "Highly favoured": "Begnadete", "Queen of heaven": "Himmelskönigin", "Daughter of Eve": "Tochter Evas", "Little one": "Kleine" },
  },
  "Whose throne did Gabriel say Jesus would be given?": {
    q: "Wessen Thron würde Gott laut Gabriel Jesus geben?",
    a: { "David's": "Davids Thron", "Solomon's": "Salomos Thron", "Caesar's": "Des Kaisers Thron", "Herod's": "Herodes’ Thron" },
  },
  "How long did Gabriel say Jesus' kingdom would last?": {
    q: "Wie lange wird Jesu Königreich laut Gabriel bestehen?",
    a: { "Forever": "Für immer", "A thousand years": "Tausend Jahre", "Forty years": "Vierzig Jahre", "Seventy years": "Siebzig Jahre" },
  },
  "What did Mary ask Gabriel?": {
    q: "Was fragte Maria den Engel Gabriel?",
    a: {
      "How it could happen": "Wie das geschehen solle",
      "What his name was": "Wie der Engel heiße",
      "What to tell Joseph": "Was sie Josef sagen solle",
      "When to leave Nazareth": "Wann sie Nazaret verlassen solle",
    },
  },
  "What did Mary call herself when she accepted the news?": {
    q: "Wie nannte Maria sich selbst, als sie die Botschaft annahm?",
    a: {
      "The Lord's servant": "Die Magd des Herrn",
      "The least in Nazareth": "Die Geringste in Nazaret",
      "A daughter of kings": "Eine Königstochter",
      "A humble shepherd": "Eine einfache Hirtin",
    },
  },
  "How did Gabriel describe what God had promised?": {
    q: "Wie bekräftigte Gabriel das, was Gott versprochen hatte?",
    a: {
      "Nothing God says is impossible": "Für Gott ist nichts unmöglich",
      "It could only happen in winter": "Es kann nur im Winter geschehen",
      "It would require a king": "Dazu braucht es einen König",
      "It would have to wait": "Es muss noch lange warten",
    },
  },
  "What kind of country did Mary travel through to visit Elizabeth?": {
    q: "In welche Gegend reiste Maria, um Elisabet zu besuchen?",
    a: { "Hill country": "Ins Bergland", "Desert": "In die Wüste", "Coastline": "An die Küste", "Marshland": "Ins Sumpfland" },
  },
  "What was Elizabeth filled with when she heard Mary's greeting?": {
    q: "Womit wurde Elisabet erfüllt, als sie Marias Gruß hörte?",
    a: { "The Holy Spirit": "Mit dem Heiligen Geist", "Fear": "Mit Furcht", "Sorrow": "Mit Traurigkeit", "Doubt": "Mit Zweifel" },
  },
  "What did the neighbours want to name Elizabeth's baby?": {
    q: "Wie wollten die Nachbarn Elisabets Baby nennen?",
    a: { "Zechariah, after his father": "Zacharias, nach seinem Vater", "Abraham": "Abraham", "David": "David", "Samuel": "Samuel" },
  },
  "Why did people object to the name John?": {
    q: "Warum wandten die Leute etwas gegen den Namen Johannes ein?",
    a: {
      "No relative had that name": "Keiner aus der Verwandtschaft hieß so",
      "It was a Roman name": "Es war ein römischer Name",
      "It belonged to a king": "Es war der Name eines Königs",
      "It was too short": "Er war zu kurz",
    },
  },
  "When did Zechariah get his voice back?": {
    q: "Wann bekam Zacharias seine Stimme zurück?",
    a: {
      "After he wrote his son's name": "Nachdem er den Namen seines Sohnes aufgeschrieben hatte",
      "When he left the temple": "Als er den Tempel verließ",
      "When Mary visited": "Als Maria zu Besuch kam",
      "When he saw a star": "Als er einen Stern sah",
    },
  },
  "Where did John the Baptist live before he began preaching?": {
    q: "Wo lebte Johannes der Täufer, bevor er öffentlich auftrat?",
    a: { "In the wilderness": "In der Wüste", "In Jerusalem": "In Jerusalem", "In Nazareth": "In Nazaret", "In Egypt": "In Ägypten" },
  },
  "Whose descendant was Elizabeth?": {
    q: "Von wem stammte Elisabet ab?",
    a: { "Aaron": "Von Aaron", "Benjamin": "Von Benjamin", "Esau": "Von Esau", "Saul": "Von Saul" },
  },
  "Why did Zechariah find the angel's news hard to believe?": {
    q: "Warum fiel es Zacharias schwer, die Botschaft des Engels zu glauben?",
    a: {
      "He and Elizabeth were old": "Er und Elisabet waren schon alt",
      "He already had ten children": "Er hatte schon zehn Kinder",
      "He was not married": "Er war nicht verheiratet",
      "He thought it was a dream": "Er hielt es für einen Traum",
    },
  },
  "Who did Luke address his Gospel to?": {
    q: "An wen richtete Lukas sein Evangelium?",
    a: { "Theophilus": "An Theophilus", "Timothy": "An Timotheus", "Titus": "An Titus", "Philemon": "An Philemon" },
  },
  "In Mary's song, what does God do for the hungry?": {
    q: "Was tut Gott in Marias Loblied für die Hungrigen?",
    a: {
      "Fills them with good things": "Er füllt sie mit Gütern",
      "Leads them to Egypt": "Er führt sie nach Ägypten",
      "Gives them gold": "Er gibt ihnen Gold",
      "Sends them quail": "Er schickt ihnen Wachteln",
    },
  },
  "In Mary's song, who does God bring down from their thrones?": {
    q: "Wen stürzt Gott in Marias Loblied vom Thron?",
    a: { "Princes": "Mächtige und Herrscher", "The shepherds": "Die Hirten", "The prophets": "Die Propheten", "The poor": "Die Armen" },
  },
  "How long did Elizabeth keep to herself after she became pregnant?": {
    q: "Wie lange lebte Elisabet zurückgezogen, nachdem sie schwanger geworden war?",
    a: { "Five months": "Fünf Monate", "Five days": "Fünf Tage", "One year": "Ein Jahr", "Two weeks": "Zwei Wochen" },
  },
  "Which governor of Syria does Luke mention with the census?": {
    q: "Welchen Statthalter von Syrien erwähnt Lukas bei der Volkszählung?",
    a: { "Quirinius": "Quirinius", "Pontius Pilate": "Pontius Pilatus", "Felix": "Felix", "Festus": "Festus" },
  },
  "What did Mary wrap the newborn Jesus in?": {
    q: "Worin wickelte Maria das neugeborene Jesuskind?",
    a: { "Strips of cloth": "In Windeln", "A wool blanket": "In eine Wolldecke", "Joseph's cloak": "In Josefs Mantel", "A lambskin": "In ein Lammfell" },
  },
  "Why was Jesus laid in a manger?": {
    q: "Warum wurde Jesus in eine Krippe gelegt?",
    a: {
      "There was no room for them": "Weil in der Herberge kein Platz für sie war",
      "It was the custom": "Weil das damals Brauch war",
      "The shepherds suggested it": "Weil die Hirten es vorschlugen",
      "An angel told them to": "Weil ein Engel es ihnen auftrug",
    },
  },
  "What shone around the shepherds?": {
    q: "Was leuchtete um die Hirten herum auf?",
    a: { "The glory of the Lord": "Die Herrlichkeit des Herrn", "The full moon": "Der Vollmond", "A ring of fire": "Ein Feuerring", "The morning sun": "Die Morgensonne" },
  },
  "Who did the angel say the good news was for?": {
    q: "Für wen war die gute Nachricht laut dem Engel bestimmt?",
    a: { "All people": "Für das ganze Volk", "Only kings": "Nur für Könige", "Only shepherds": "Nur für Hirten", "Only Bethlehem": "Nur für Betlehem" },
  },
  "How did the shepherds feel when the angel appeared?": {
    q: "Wie fühlten sich die Hirten, als der Engel erschien?",
    a: { "Terrified": "Sie fürchteten sich sehr", "Bored": "Gelangweilt", "Sleepy": "Schläfrig", "Angry": "Verärgert" },
  },
  "Who did the angel tell the shepherds had been born?": {
    q: "Wer war laut dem Engel für die Hirten geboren worden?",
    a: { "A Saviour": "Ein Retter", "A soldier": "Ein Soldat", "A high priest": "Ein Hohepriester", "A shepherd": "Ein Hirte" },
  },
  "Who suddenly joined the angel in the shepherds' field?": {
    q: "Wer kam auf dem Feld der Hirten plötzlich zu dem Engel dazu?",
    a: {
      "A great company of angels": "Eine große Schar von Engeln",
      "Three kings": "Drei Könige",
      "Moses and Elijah": "Mose und Elija",
      "Mary and Joseph": "Maria und Josef",
    },
  },
  "Where did the shepherds decide to go when the angels left?": {
    q: "Wohin beschlossen die Hirten zu gehen, als die Engel fort waren?",
    a: { "Bethlehem": "Nach Betlehem", "Jerusalem": "Nach Jerusalem", "Nazareth": "Nach Nazaret", "Back to sleep": "Wieder schlafen" },
  },
  "How did the shepherds travel to Bethlehem?": {
    q: "Wie machten sich die Hirten auf den Weg nach Betlehem?",
    a: { "In a hurry": "Sie eilten dorthin", "By boat": "Mit einem Boot", "On camels": "Auf Kamelen", "After three days": "Erst nach drei Tagen" },
  },
  "How did people react to the shepherds' story?": {
    q: "Wie reagierten die Menschen auf das, was die Hirten erzählten?",
    a: { "They were amazed": "Sie staunten", "They laughed": "Sie lachten", "They were angry": "Sie wurden wütend", "They fell asleep": "Sie schliefen ein" },
  },
  "What were the shepherds doing as they went back?": {
    q: "Was taten die Hirten auf dem Rückweg?",
    a: { "Praising God": "Sie lobten und priesen Gott", "Arguing": "Sie stritten miteinander", "Counting sheep": "Sie zählten Schafe", "Looking for the star": "Sie suchten den Stern" },
  },
  "Who gave Jesus his name before he was conceived?": {
    q: "Wer nannte den Namen Jesus schon, bevor Maria schwanger wurde?",
    a: { "The angel": "Der Engel", "Joseph's father": "Josefs Vater", "The wise men": "Die Weisen", "Simeon": "Simeon" },
  },
  "Where did Mary and Joseph take Jesus to present him to the Lord?": {
    q: "Wohin brachten Maria und Josef Jesus, um ihn vor den Herrn zu stellen?",
    a: { "Jerusalem": "Nach Jerusalem", "Nazareth": "Nach Nazaret", "Jericho": "Nach Jericho", "Hebron": "Nach Hebron" },
  },
  "What did Simeon do when he saw baby Jesus?": {
    q: "Was tat Simeon, als er das Jesuskind sah?",
    a: {
      "Took him in his arms": "Er nahm es in seine Arme",
      "Gave him a coin": "Er gab ihm eine Münze",
      "Blew a trumpet": "Er blies in eine Trompete",
      "Ran to tell Herod": "Er lief los, um es Herodes zu sagen",
    },
  },
  "Simeon called Jesus a light for whom?": {
    q: "Für wen nannte Simeon Jesus ein Licht?",
    a: { "The Gentiles": "Für die Heiden (alle Völker)", "The Romans": "Nur für die Römer", "The priests": "Nur für die Priester", "The shepherds": "Nur für die Hirten" },
  },
  "What did Simeon tell Mary would pierce her soul?": {
    q: "Was würde laut Simeon Marias Seele durchdringen?",
    a: { "A sword": "Ein Schwert", "An arrow": "Ein Pfeil", "A thorn": "Ein Dorn", "A nail": "Ein Nagel" },
  },
  "Which number does Luke mention when describing Anna’s widowhood?": {
    q: "Welche Zahl nennt Lukas, als er Hannas Leben als Witwe beschreibt?",
    a: { "Eighty-four": "Vierundachtzig", "Forty": "Vierzig", "Sixty-six": "Sechsundsechzig", "One hundred": "Hundert" },
  },
  "Which tribe was Anna from?": {
    q: "Aus welchem Stamm Israels kam die Prophetin Hanna?",
    a: { "Asher": "Ascher", "Judah": "Juda", "Levi": "Levi", "Dan": "Dan" },
  },
  "What did Anna do night and day at the temple?": {
    q: "Was tat Hanna Tag und Nacht im Tempel?",
    a: {
      "Fasted and prayed": "Sie fastete und betete",
      "Sewed robes": "Sie nähte Gewänder",
      "Sold doves": "Sie verkaufte Tauben",
      "Swept the floors": "Sie fegte die Böden",
    },
  },
  "Which feast did Mary and Joseph go to Jerusalem for every year?": {
    q: "Zu welchem Fest reisten Maria und Josef jedes Jahr nach Jerusalem?",
    a: { "Passover": "Zum Passafest", "Pentecost": "Zu Pfingsten", "Tabernacles": "Zum Laubhüttenfest", "Purim": "Zum Purimfest" },
  },
  "How old was Jesus when his parents lost track of him in Jerusalem?": {
    q: "Wie alt war Jesus, als seine Eltern ihn in Jerusalem vermissten?",
    a: { "Twelve": "Zwölf", "Seven": "Sieben", "Three": "Drei", "Eighteen": "Achtzehn" },
  },
  "How many days did it take to find the boy Jesus?": {
    q: "Nach wie vielen Tagen fanden sie den jungen Jesus wieder?",
    a: { "Three": "Nach drei Tagen", "One": "Nach einem Tag", "Seven": "Nach sieben Tagen", "Ten": "Nach zehn Tagen" },
  },
  "Where did Mary and Joseph find the boy Jesus?": {
    q: "Wo fanden Maria und Josef den jungen Jesus?",
    a: { "In the temple": "Im Tempel", "At the market": "Auf dem Markt", "By the river": "Am Fluss", "With the shepherds": "Bei den Hirten" },
  },
  "What was the boy Jesus doing when they found him?": {
    q: "Was tat der junge Jesus, als sie ihn fanden?",
    a: {
      "Listening and asking questions": "Er hörte zu und stellte Fragen",
      "Playing with friends": "Er spielte mit Freunden",
      "Sleeping": "Er schlief",
      "Helping a carpenter": "Er half einem Zimmermann",
    },
  },
  "Luke says Jesus grew in stature and in what?": {
    q: "Laut Lukas nahm Jesus zu an Alter und woran noch?",
    a: { "Wisdom": "An Weisheit", "Wealth": "An Reichtum", "Silence": "An Stille", "Fame": "An Ruhm" },
  },
  "Who was Joseph's father, according to Matthew?": {
    q: "Wer war laut Matthäus der Vater von Josef?",
    a: { "Jacob": "Jakob", "Isaac": "Isaak", "Reuben": "Ruben", "Zechariah": "Zacharias" },
  },
  "Who does Matthew name as the mother of Obed?": {
    q: "Wen nennt Matthäus als Mutter von Obed?",
    a: { "Ruth": "Rut", "Esther": "Ester", "Deborah": "Debora", "Naomi": "Noomi" },
  },
  "Who comes right after King David in Matthew's family tree?": {
    q: "Wer folgt in Matthäus’ Stammbaum direkt auf König David?",
    a: { "Solomon": "Salomo", "Saul": "Saul", "Hezekiah": "Hiskija", "Ahab": "Ahab" },
  },
  "Matthew counts how many generations from Abraham to David?": {
    q: "Wie viele Generationen zählt Matthäus von Abraham bis David?",
    a: { "Fourteen": "Vierzehn", "Seven": "Sieben", "Ten": "Zehn", "Forty": "Vierzig" },
  },
  "How does Matthew describe Joseph's character?": {
    q: "Wie beschreibt Matthäus den Charakter von Josef?",
    a: { "Just": "Gerecht", "Rich": "Reich", "Stubborn": "Stur", "Famous": "Berühmt" },
  },
  "What did the angel tell Joseph not to be afraid to do?": {
    q: "Wovor sollte Josef laut dem Engel keine Scheu haben?",
    a: {
      "Take Mary as his wife": "Maria als seine Frau zu sich zu nehmen",
      "Speak to Herod": "Mit Herodes zu sprechen",
      "Leave Nazareth": "Nazaret zu verlassen",
      "Go to the temple": "In den Tempel zu gehen",
    },
  },
  "What did the angel say Jesus would save his people from?": {
    q: "Wovon würde Jesus sein Volk laut dem Engel retten?",
    a: { "Their sins": "Von ihren Sünden", "The Romans": "Von den Römern", "Famine": "Vor einer Hungersnot", "King Herod": "Vor König Herodes" },
  },
  "What did Joseph do when he woke from his dream?": {
    q: "Was tat Josef, als er aus seinem Traum erwachte?",
    a: {
      "What the angel had told him": "Er tat, was der Engel ihm aufgetragen hatte",
      "Went back to sleep": "Er schlief wieder ein",
      "Ran to the temple": "Er lief zum Tempel",
      "Wrote it down": "Er schrieb es auf",
    },
  },
  "Which prophet wrote about a child called Immanuel?": {
    q: "Welcher Prophet schrieb über ein Kind namens Immanuel?",
    a: { "Isaiah": "Jesaja", "Micah": "Micha", "Hosea": "Hosea", "Malachi": "Maleachi" },
  },
  "What did the wise men see that made them set out?": {
    q: "Was sahen die Weisen, sodass sie sich auf den Weg machten?",
    a: { "A star": "Einen Stern", "An angel": "Einen Engel", "A rainbow": "Einen Regenbogen", "A burning bush": "Einen brennenden Dornbusch" },
  },
  "What title did the wise men use for the child they were looking for?": {
    q: "Welchen Titel verwendeten die Weisen für das Kind, das sie suchten?",
    a: { "King of the Jews": "König der Juden", "Prince of Peace": "Friedefürst", "Son of Man": "Menschensohn", "Lamb of God": "Lamm Gottes" },
  },
  "How did Herod react to the wise men's news?": {
    q: "Wie reagierte Herodes auf die Nachricht der Weisen?",
    a: { "He was troubled": "Er erschrak sehr", "He celebrated": "Er feierte ein Fest", "He laughed": "Er lachte", "He ignored it": "Er beachtete sie nicht" },
  },
  "Who did Herod ask where the Messiah would be born?": {
    q: "Wen fragte Herodes, wo der Messias geboren werden sollte?",
    a: {
      "Chief priests and scribes": "Die Hohenpriester und Schriftgelehrten",
      "His generals": "Seine Heerführer",
      "The shepherds": "Die Hirten",
      "Joseph": "Josef",
    },
  },
  "What did Herod want the wise men to tell him in private?": {
    q: "Was wollte Herodes von den Weisen heimlich genau erfahren?",
    a: {
      "When the star had appeared": "Wann der Stern erschienen war",
      "How much gold they had": "Wie viel Gold sie dabeihatten",
      "Who had sent them": "Wer sie geschickt hatte",
      "How they got past the guards": "Wie sie an den Wachen vorbeikamen",
    },
  },
  "What did the star do when it reached the child?": {
    q: "Was tat der Stern, als er den Ort des Kindes erreichte?",
    a: {
      "Stopped over the place": "Er blieb über dem Ort stehen",
      "Fell to earth": "Er fiel auf die Erde",
      "Turned red": "Er färbte sich rot",
      "Split in two": "Er teilte sich in zwei Hälften",
    },
  },
  "How did the wise men feel when they saw the star again?": {
    q: "Wie fühlten sich die Weisen, als sie den Stern wiedersahen?",
    a: { "Overjoyed": "Sie waren überglücklich", "Afraid": "Ängstlich", "Confused": "Verwirrt", "Disappointed": "Enttäuscht" },
  },
  "What did the wise men do before they opened their gifts?": {
    q: "Was taten die Weisen, bevor sie ihre Geschenke öffneten?",
    a: {
      "Bowed down and worshipped": "Sie fielen nieder und huldigten ihm",
      "Asked for a room": "Sie fragten nach einem Zimmer",
      "Lit a fire": "Sie zündeten ein Feuer an",
      "Sang a hymn": "Sie sangen ein Lied",
    },
  },
  "How did the wise men go home?": {
    q: "Wie kehrten die Weisen in ihr Land zurück?",
    a: {
      "By a different route": "Auf einem anderen Weg",
      "By ship": "Mit dem Schiff",
      "With the shepherds": "Zusammen mit den Hirten",
      "Through Jerusalem": "Wieder über Jerusalem",
    },
  },
  "When did Joseph set out for Egypt?": {
    q: "Zu welcher Tageszeit brach Josef nach Ägypten auf?",
    a: { "At night": "In der Nacht", "At noon": "Am Mittag", "On the Sabbath": "Am Sabbat", "After the harvest": "Nach der Ernte" },
  },
  "How long did the family stay in Egypt?": {
    q: "Wie lange blieb die Familie in Ägypten?",
    a: { "Until Herod died": "Bis zum Tod von Herodes", "Forty days": "Vierzig Tage", "Seven years": "Sieben Jahre", "Until Jesus was twelve": "Bis Jesus zwölf Jahre alt war" },
  },
  "Which prophet does \"Out of Egypt I called my son\" come from?": {
    q: "Von welchem Propheten stammt das Wort „Aus Ägypten habe ich meinen Sohn gerufen“?",
    a: { "Hosea": "Hosea", "Joel": "Joel", "Amos": "Amos", "Jonah": "Jona" },
  },
  "How did Joseph learn it was safe to leave Egypt?": {
    q: "Woher wusste Josef, dass er Ägypten wieder sicher verlassen konnte?",
    a: {
      "An angel told him in a dream": "Ein Engel sagte es ihm im Traum",
      "A trader brought news": "Ein Händler brachte die Nachricht",
      "He got a letter": "Er erhielt einen Brief",
      "He saw the star again": "Er sah den Stern wieder",
    },
  },
  "Which son of Herod was ruling Judea when Joseph came back?": {
    q: "Welcher Sohn des Herodes herrschte über Judäa, als Josef zurückkehrte?",
    a: { "Archelaus": "Archelaus", "Antipas": "Antipas", "Philip": "Philippus", "Agrippa": "Agrippa" },
  },
  "Which region is Nazareth in?": {
    q: "In welcher Landschaft liegt Nazaret?",
    a: { "Galilee": "Galiläa", "Judea": "Judäa", "Samaria": "Samaria", "Syria": "Syrien" },
  },
  "What did Matthew say Jesus would be called because of his home town?": {
    q: "Wie sollte Jesus laut Matthäus wegen seines Heimatortes genannt werden?",
    a: { "A Nazarene": "Ein Nazarener", "A Samaritan": "Ein Samariter", "A Judean": "Ein Judäer", "A Levite": "Ein Levit" },
  },
  "Which name goes with Bethlehem in Micah's prophecy?": {
    q: "Welcher Beiname steht in Michas Prophezeiung bei Betlehem?",
    a: { "Ephrathah": "Efrata", "Shiloh": "Schilo", "Zion": "Zion", "Gilead": "Gilead" },
  },
  "Which of these titles is in Isaiah 9:6?": {
    q: "Welcher dieser Titel steht in Jesaja 9,6?",
    a: { "Prince of Peace": "Friedefürst", "King of Kings": "König der Könige", "Lion of Judah": "Löwe von Juda", "Morning Star": "Morgenstern" },
  },
  "Isaiah wrote that people walking in darkness have seen a great what?": {
    q: "Was sieht laut Jesaja das Volk, das im Finstern wandelt?",
    a: { "Light": "Ein großes Licht", "Star": "Einen großen Stern", "King": "Einen großen König", "Fire": "Ein großes Feuer" },
  },
  "Isaiah wrote about a new shoot from the stump of whom?": {
    q: "Aus wessen Baumstumpf wächst laut Jesaja ein neuer Zweig hervor?",
    a: { "Jesse": "Isai", "Jacob": "Jakob", "Joseph": "Josef", "Levi": "Levi" },
  },
  "Who was King David's father?": {
    q: "Wer war der Vater von König David?",
    a: { "Jesse": "Isai", "Saul": "Saul", "Samuel": "Samuel", "Boaz": "Boas" },
  },
  "Who said \"a star will come out of Jacob\"?": {
    q: "Wer sprach: „Es wird ein Stern aus Jakob aufgehen“?",
    a: { "Balaam": "Bileam", "Moses": "Mose", "Elijah": "Elija", "Joshua": "Josua" },
  },
  "Who received an explanation of a vision from Gabriel?": {
    q: "Wem erklärte der Engel Gabriel eine Vision?",
    a: { "Daniel": "Daniel", "Jonah": "Jona", "Amos": "Amos", "Joel": "Joel" },
  },
  "Which wife of Jacob was buried on the way to Bethlehem?": {
    q: "Welche Frau Jakobs wurde auf dem Weg nach Betlehem begraben?",
    a: { "Rachel": "Rahel", "Leah": "Lea", "Bilhah": "Bilha", "Zilpah": "Silpa" },
  },
  "Which future king was anointed in Bethlehem?": {
    q: "Welcher zukünftige König wurde in Betlehem gesalbt?",
    a: { "David": "David", "Solomon": "Salomo", "Josiah": "Joschija", "Hezekiah": "Hiskija" },
  },
  "Which prophet went to Bethlehem to anoint David?": {
    q: "Welcher Prophet ging nach Betlehem, um David zu salben?",
    a: { "Samuel": "Samuel", "Nathan": "Natan", "Elijah": "Elija", "Elisha": "Elischa" },
  },
  "Who came to Bethlehem with her mother-in-law Naomi?": {
    q: "Wer kam mit ihrer Schwiegermutter Noomi nach Betlehem?",
    a: { "Ruth": "Rut", "Esther": "Ester", "Deborah": "Debora", "Hannah": "Hanna" },
  },
  "Who married Ruth and became the father of her son?": {
    q: "Wer heiratete Rut und wurde der Vater ihres Sohnes?",
    a: { "Boaz": "Boas", "Obed": "Obed", "Jesse": "Isai", "Elimelech": "Elimelech" },
  },
  "What did young David look after in Bethlehem?": {
    q: "Worauf passte der junge David in Betlehem auf?",
    a: { "His father's sheep": "Auf die Schafe seines Vaters", "A vineyard": "Auf einen Weinberg", "Fishing nets": "Auf Fischnetze", "The king's horses": "Auf die Pferde des Königs" },
  },
  "Finish John's line: \"And the Word became...\"": {
    q: "Vervollständige den Satz bei Johannes: „Und das Wort wurde …“",
    a: { "Flesh": "Fleisch", "Fire": "Feuer", "Law": "Gesetz", "Song": "Gesang" },
  },
  "John says God loved the world so much that he gave what?": {
    q: "Was gab Gott laut Johannes, weil er die Welt so sehr liebte?",
    a: { "His only Son": "Seinen einzigen Sohn", "The ten commandments": "Die Zehn Gebote", "A new temple": "Einen neuen Tempel", "A rainbow": "Einen Regenbogen" },
  },
  "Who asked if anything good could come out of Nazareth?": {
    q: "Wer fragte, ob aus Nazaret etwas Gutes kommen könne?",
    a: { "Nathanael": "Nathanael", "Thomas": "Thomas", "Peter": "Petrus", "Judas": "Judas" },
  },
  "Which town was Jesus brought up in?": {
    q: "In welcher Stadt wuchs Jesus auf?",
    a: { "Nazareth": "Nazaret", "Bethlehem": "Betlehem", "Jerusalem": "Jerusalem", "Cana": "Kana" },
  },
  "About how old was Jesus when he began his ministry?": {
    q: "Etwa wie alt war Jesus, als er sein öffentliches Wirken begann?",
    a: { "Thirty": "Etwa dreißig Jahre", "Twenty": "Etwa zwanzig Jahre", "Forty": "Etwa vierzig Jahre", "Fifty": "Etwa fünfzig Jahre" },
  },
  "Who baptized Jesus?": {
    q: "Wer taufte Jesus?",
    a: { "John the Baptist": "Johannes der Täufer", "Peter": "Petrus", "Zechariah": "Zacharias", "Andrew": "Andreas" },
  },
  "What did John the Baptist eat in the wilderness?": {
    q: "Was aß Johannes der Täufer in der Wüste?",
    a: { "Locusts and wild honey": "Heuschrecken und wilden Honig", "Bread and fish": "Brot und Fisch", "Figs and olives": "Feigen und Oliven", "Manna": "Manna" },
  },
  "What were John the Baptist's clothes made of?": {
    q: "Woraus bestand die Kleidung von Johannes dem Täufer?",
    a: { "Camel's hair": "Aus Kamelhaar", "Linen": "Aus Leinen", "Sheepskin": "Aus Schaffell", "Palm leaves": "Aus Palmblättern" },
  },
  "Which river was Jesus baptized in?": {
    q: "In welchem Fluss wurde Jesus getauft?",
    a: { "The Jordan": "Im Jordan", "The Nile": "Im Nil", "The Euphrates": "Im Euphrat", "The Tigris": "Im Tigris" },
  },
  "At Jesus' baptism, the Spirit came down like what?": {
    q: "Wie wer oder was kam der Geist Gottes bei Jesu Taufe herab?",
    a: { "A dove": "Wie eine Taube", "A flame": "Wie eine Flamme", "An eagle": "Wie ein Adler", "A cloud": "Wie eine Wolke" },
  },
  "Which of these does Matthew name as one of Jesus' brothers?": {
    q: "Wen nennt Matthäus als einen der Brüder Jesu?",
    a: { "James": "Jakobus", "Andrew": "Andreas", "Philip": "Philippus", "Stephen": "Stephanus" },
  },
  "Where did Jesus turn water into wine?": {
    q: "Wo verwandelte Jesus Wasser in Wein?",
    a: { "Cana": "In Kana", "Nazareth": "In Nazaret", "Bethlehem": "In Betlehem", "Jericho": "In Jericho" },
  },
  "At the wedding in Cana, who told the servants to do whatever Jesus said?": {
    q: "Wer sagte den Dienern auf der Hochzeit zu Kana, sie sollten alles tun, was Jesus sagt?",
    a: { "His mother": "Seine Mutter", "The groom": "Der Bräutigam", "Peter": "Petrus", "The host": "Der Gastgeber" },
  },
  "Which archangel is named in the book of Jude?": {
    q: "Welcher Erzengel wird im Judasbrief beim Namen genannt?",
    a: { "Michael": "Michael", "Gabriel": "Gabriel", "Uriel": "Uriel", "Raphael": "Rafael" },
  },
  "Which gift of the wise men comes first in Matthew's list?": {
    q: "Welches Geschenk der Weisen nennt Matthäus als Erstes?",
    a: { "Gold": "Gold", "Frankincense": "Weihrauch", "Myrrh": "Myrrhe", "Silver": "Silber" },
  },

  // --- Family Bible Trivia (bible-family.js: FAMILY_TRIVIA, 100 items) ---
  "What did God call the dry land in Genesis?": {
    q: "Wie nannte Gott das trockene Land am Anfang der Bibel?",
    a: { "Earth": "Erde", "Heaven": "Himmel", "Sea": "Meer", "Night": "Nacht" },
  },
  "What did God make along with the two great lights in Genesis?": {
    q: "Was schuf Gott zusammen mit den zwei großen Lichtern?",
    a: { "The stars": "Die Sterne", "A pillar of smoke": "Eine Rauchsäule", "The ark": "Die Arche", "A burning bush": "Einen brennenden Dornbusch" },
  },
  "What job did God give Adam in the garden?": {
    q: "Welche Aufgabe gab Gott Adam im Garten?",
    a: { "Tend and keep it": "Ihn bebauen und bewahren", "Build a tower": "Einen Turm bauen", "Make a boat": "Ein Boot zimmern", "Count the stars": "Die Sterne zählen" },
  },
  "What did Adam give names to?": {
    q: "Wem gab Adam Namen?",
    a: { "Animals and birds": "Den Tieren und Vögeln", "Rivers and mountains": "Den Flüssen und Bergen", "The sun and moon": "Der Sonne und dem Mond", "Cities and villages": "Den Städten und Dörfern" },
  },
  "What material did Noah use to waterproof the ark?": {
    q: "Womit machte Noah die Arche wasserdicht?",
    a: { "Pitch": "Mit Pech", "Clay": "Mit Lehm", "Sand": "Mit Sand", "Wool": "Mit Wolle" },
  },
  "How many of his sons went into the ark with Noah?": {
    q: "Wie viele Söhne Noahs gingen mit ihm in die Arche?",
    a: { "Three": "Drei", "Two": "Zwei", "Four": "Vier", "Seven": "Sieben" },
  },
  "Which bird brought Noah a fresh olive leaf?": {
    q: "Welcher Vogel brachte Noah ein frisches Olivenblatt?",
    a: { "A dove": "Eine Taube", "A raven": "Ein Rabe", "A sparrow": "Ein Spatz", "An eagle": "Ein Adler" },
  },
  "How old was Noah when the flood came?": {
    q: "Wie alt war Noah, als die Sintflut kam?",
    a: { "600 years old": "600 Jahre alt", "60 years old": "60 Jahre alt", "100 years old": "100 Jahre alt", "300 years old": "300 Jahre alt" },
  },
  "What sign did God put in the clouds after the flood?": {
    q: "Welches Zeichen setzte Gott nach der Flut in die Wolken?",
    a: { "A rainbow": "Einen Regenbogen", "A ladder": "Eine Leiter", "A golden crown": "Eine goldene Krone", "A shining sword": "Ein leuchtendes Schwert" },
  },
  "What were the builders of Babel trying to make very tall?": {
    q: "Was wollten die Bauleute in Babel besonders hoch bauen?",
    a: { "A tower": "Einen Turm", "A ship": "Ein Schiff", "A wall": "Eine Mauer", "An altar": "Einen Altar" },
  },
  "What did God ask Abram to count as a picture of his descendants?": {
    q: "Was sollte Abram als Bild für seine Nachkommen zählen?",
    a: { "The stars": "Die Sterne", "His sheep": "Seine Schafe", "The trees": "Die Bäume", "The hills": "Die Hügel" },
  },
  "What new name did God give Abram?": {
    q: "Welchen neuen Namen gab Gott Abram?",
    a: { "Abraham": "Abraham", "Israel": "Israel", "Isaac": "Isaak", "Joseph": "Josef" },
  },
  "What did Sarah do when she heard she would have a son?": {
    q: "Was tat Sara, als sie hörte, dass sie einen Sohn bekommen sollte?",
    a: { "Laughed to herself": "Sie lachte still in sich hinein", "Clapped her hands": "Sie klatschte in die Hände", "Played a harp": "Sie spielte Harfe", "Ran to a well": "Sie lief zu einem Brunnen" },
  },
  "What name did Abraham give Sarah's son?": {
    q: "Welchen Namen gab Abraham dem Sohn Saras?",
    a: { "Isaac": "Isaak", "Ishmael": "Ismael", "Esau": "Esau", "Jacob": "Jakob" },
  },
  "What did Rebekah offer to water for Abraham's servant?": {
    q: "Welche Tiere bot Rebekka dem Knecht Abrahams an zu tränken?",
    a: { "His camels": "Seine Kamele", "His sheep": "Seine Schafe", "His goats": "Seine Ziegen", "His horses": "Seine Pferde" },
  },
  "What did Esau sell in exchange for bread and lentil stew?": {
    q: "Was verkaufte Esau für Brot und ein Linsengericht?",
    a: { "His birthright": "Sein Erstgeburtsrecht", "His bow": "Seinen Bogen", "His tent": "Sein Zelt", "His sandals": "Seine Sandalen" },
  },
  "What did Jacob see stretching from earth to heaven in a dream?": {
    q: "Was sah Jakob im Traum von der Erde bis zum Himmel reichen?",
    a: { "A stairway or ladder": "Eine Himmelsleiter", "A vine": "Einen Weinstock", "A rainbow": "Einen Regenbogen", "A tower": "Einen Turm" },
  },
  "How many years did Jacob first serve for Rachel?": {
    q: "Wie viele Jahre diente Jakob zuerst um Rahel?",
    a: { "Seven years": "Sieben Jahre", "Seven days": "Sieben Tage", "One year": "Ein Jahr", "Forty years": "Vierzig Jahre" },
  },
  "What new name was Jacob given?": {
    q: "Welchen neuen Namen bekam Jakob?",
    a: { "Israel": "Israel", "Abraham": "Abraham", "Joshua": "Josua", "Benjamin": "Benjamin" },
  },
  "In Joseph's dream, what did his brothers' sheaves do?": {
    q: "Was taten die Garben seiner Brüder in Josefs Traum?",
    a: { "Bowed to his sheaf": "Sie verneigten sich vor seiner Garbe", "Turned into trees": "Sie wurden zu Bäumen", "Floated on water": "Sie schwammen auf dem Wasser", "Caught fire": "Sie fingen Feuer" },
  },
  "What job did Joseph have in Pharaoh's plan for the famine?": {
    q: "Welche Aufgabe hatte Josef im Plan des Pharao für die Hungersnot?",
    a: {
      "Store food during good years": "In den guten Jahren Vorräte sammeln",
      "Build more ships": "Mehr Schiffe bauen",
      "Plant olive groves": "Olivenhaine anlegen",
      "Dig a new river": "Einen neuen Fluss graben",
    },
  },
  "What did Joseph put in Benjamin's sack?": {
    q: "Was ließ Josef in Benjamins Sack legen?",
    a: { "His silver cup": "Seinen silbernen Becher", "A golden crown": "Eine goldene Krone", "A scroll": "Eine Schriftrolle", "His ring": "Seinen Ring" },
  },
  "What did Moses' mother make into a floating basket?": {
    q: "Woraus flocht Moses Mutter ein schwimmendes Körbchen?",
    a: { "Papyrus reeds": "Aus Papyrusschilf", "Cedar wood": "Aus Zedernholz", "Wool cloth": "Aus Wollstoff", "Clay bricks": "Aus Lehmziegeln" },
  },
  "Who found Moses' basket by the river?": {
    q: "Wer fand Moses Körbchen am Fluss?",
    a: { "Pharaoh's daughter": "Die Tochter des Pharao", "Miriam": "Mirjam", "Aaron": "Aaron", "Jethro": "Jitro" },
  },
  "What was unusual about the bush Moses saw?": {
    q: "Was war das Besondere an dem Dornbusch, den Mose sah?",
    a: {
      "It burned without being consumed": "Er brannte, ohne zu verbrennen",
      "It grew silver leaves": "An ihm wuchsen silberne Blätter",
      "It floated in the air": "Er schwebte in der Luft",
      "It sang a song": "Er sang ein Lied",
    },
  },
  "What did God tell Moses to take off at the burning bush?": {
    q: "Was sollte Mose am brennenden Dornbusch ausziehen?",
    a: { "His sandals": "Seine Sandalen", "His cloak": "Seinen Mantel", "His belt": "Seinen Gürtel", "His turban": "Seinen Turban" },
  },
  "What instrument did Miriam play after crossing the sea?": {
    q: "Welches Instrument spielte Mirjam nach dem Zug durch das Meer?",
    a: { "A tambourine": "Ein Tamburin", "A harp": "Eine Harfe", "A trumpet": "Eine Trompete", "A flute": "Eine Flöte" },
  },
  "What did the Israelites call the bread from heaven?": {
    q: "Wie nannten die Israeliten das Brot vom Himmel?",
    a: { "Manna": "Manna", "Grapes": "Trauben", "Lentils": "Linsen", "Figs": "Feigen" },
  },
  "How many days each week could the Israelites gather manna?": {
    q: "An wie vielen Tagen pro Woche konnten die Israeliten Manna sammeln?",
    a: { "Six": "An sechs Tagen", "Five": "An fünf Tagen", "Seven": "An sieben Tagen", "One": "An einem Tag" },
  },
  "What did God give Moses on two stone tablets?": {
    q: "Was gab Gott Mose auf zwei Steintafeln?",
    a: { "The Ten Commandments": "Die Zehn Gebote", "A map of Egypt": "Eine Karte von Ägypten", "A list of kings": "Eine Liste von Königen", "A song for Miriam": "Ein Lied für Mirjam" },
  },
  "What fruit did the spies carry on a pole between two men?": {
    q: "Welche Frucht trugen zwei Kundschafter zusammen an einer Stange?",
    a: { "A cluster of grapes": "Eine große Weintraube", "A bunch of bananas": "Eine Staude Bananen", "A basket of olives": "Einen Korb Oliven", "A branch of figs": "Einen Zweig mit Feigen" },
  },
  "Who took over leadership after Moses?": {
    q: "Wer übernahm nach Mose die Führung des Volkes?",
    a: { "Joshua": "Josua", "Caleb": "Kaleb", "Gideon": "Gideon", "Samuel": "Samuel" },
  },
  "What did Rahab tie in her window as a sign?": {
    q: "Was band Rahab als Zeichen an ihr Fenster?",
    a: { "A scarlet cord": "Eine rote Schnur", "A white cloth": "Ein weißes Tuch", "A golden ribbon": "Ein goldenes Band", "A green branch": "Einen grünen Zweig" },
  },
  "How many times did the people march around Jericho on the seventh day?": {
    q: "Wie oft zog das Volk am siebten Tag um Jericho herum?",
    a: { "Seven": "Siebenmal", "One": "Einmal", "Three": "Dreimal", "Twelve": "Zwölfmal" },
  },
  "What did Gideon ask to be wet while the ground stayed dry?": {
    q: "Was sollte auf Gideons Bitte hin nass sein, während der Boden trocken blieb?",
    a: { "A wool fleece": "Ein Wollvlies", "His cloak": "Sein Mantel", "A stone": "Ein Stein", "A basket": "Ein Korb" },
  },
  "How many men were left in Gideon's army after the drinking test?": {
    q: "Wie viele Männer blieben nach der Probe am Wasser in Gideons Heer übrig?",
    a: { "300": "300", "30": "30", "3,000": "3.000", "30,000": "30.000" },
  },
  "What unusual items did Gideon's men carry with their trumpets?": {
    q: "Welche ungewöhnlichen Dinge trugen Gideons Männer außer ihren Hörnern?",
    a: {
      "Empty jars with torches inside": "Leere Krüge mit Fackeln darin",
      "Baskets of fish": "Körbe voller Fische",
      "Bowls of flour": "Schüsseln mit Mehl",
      "Strings of bells": "Schnüre mit Glöckchen",
    },
  },
  "Where was young Samuel lying when God called him?": {
    q: "Wo schlief der junge Samuel, als Gott ihn rief?",
    a: { "In the Lord's temple": "Im Heiligtum des Herrn", "In a boat": "In einem Boot", "Under an oak tree": "Unter einer Eiche", "On a city wall": "Auf einer Stadtmauer" },
  },
  "What did David pick up from the brook before facing Goliath?": {
    q: "Was suchte sich David aus dem Bach, bevor er Goliat gegenübertrat?",
    a: { "Five smooth stones": "Fünf glatte Steine", "Seven reeds": "Sieben Schilfrohre", "Three sticks": "Drei Stöcke", "Twelve shells": "Zwölf Muscheln" },
  },
  "What did Samuel's mother bring him each year?": {
    q: "Was brachte Samuels Mutter ihm jedes Jahr mit?",
    a: { "A little robe": "Ein kleines Obergewand", "A bronze shield": "Einen Bronzeschild", "A basket of figs": "Einen Korb Feigen", "A new harp": "Eine neue Harfe" },
  },
  "What did Solomon ask God for to help him lead?": {
    q: "Worum bat Salomo Gott, um das Volk gut regieren zu können?",
    a: { "An understanding heart": "Um ein verständiges Herz", "More horses": "Um mehr Pferde", "A bigger palace": "Um einen größeren Palast", "A longer crown": "Um eine höhere Krone" },
  },
  "Beside which brook did Elijah stay before visiting the widow?": {
    q: "An welchem Bach hielt sich Elija auf, bevor er zur Witwe ging?",
    a: { "Cherith": "Am Bach Krit", "Kidron": "Am Bach Kidron", "Jabbok": "Am Jabbok", "Arnon": "Am Arnon" },
  },
  "What did the widow's flour and oil do during the famine?": {
    q: "Was geschah während der Hungersnot mit dem Mehl und Öl der Witwe?",
    a: {
      "They did not run out": "Sie gingen nicht aus",
      "They turned into honey": "Sie verwandelten sich in Honig",
      "They filled the sea": "Sie füllten das Meer",
      "They disappeared at once": "Sie verschwanden sofort",
    },
  },
  "What happened to the borrowed axe head when Elisha threw a stick into the water?": {
    q: "Was geschah mit dem geliehenen Axtkopf, als Elischa ein Holzstück ins Wasser warf?",
    a: { "It floated": "Er schwamm oben", "It turned to gold": "Er wurde zu Gold", "It split in two": "Er zerbrach in zwei Teile", "It sank deeper": "Er sank noch tiefer" },
  },
  "How many times did Naaman wash in the Jordan?": {
    q: "Wie oft tauchte Naaman im Jordan unter?",
    a: { "Seven": "Siebenmal", "Three": "Dreimal", "Ten": "Zehnmal", "Twelve": "Zwölfmal" },
  },
  "What did Daniel ask to eat instead of the king's food?": {
    q: "Was wollte Daniel anstelle der Speisen des Königs essen und trinken?",
    a: { "Vegetables and water": "Gemüse und Wasser", "Bread and honey": "Brot und Honig", "Fish and milk": "Fisch und Milch", "Meat and wine": "Fleisch und Wein" },
  },
  "How often did Daniel pray each day in Daniel 6?": {
    q: "Wie oft betete Daniel in Daniel 6 jeden Tag?",
    a: { "Three times": "Dreimal", "Once": "Einmal", "Seven times": "Siebenmal", "Twelve times": "Zwölfmal" },
  },
  "How many people did the king see walking in the fiery furnace?": {
    q: "Wie viele Männer sah der König im Feuerofen umhergehen?",
    a: { "Four": "Vier", "Two": "Zwei", "Three": "Drei", "Seven": "Sieben" },
  },
  "Which city did God first tell Jonah to go to?": {
    q: "In welche Stadt sollte Jona im Auftrag Gottes gehen?",
    a: { "Nineveh": "Nach Ninive", "Jerusalem": "Nach Jerusalem", "Damascus": "Nach Damaskus", "Bethlehem": "Nach Betlehem" },
  },
  "What grew over Jonah to give him shade?": {
    q: "Was wuchs über Jona empor, um ihm Schatten zu spenden?",
    a: { "A vine": "Eine Staude", "A stone roof": "Ein Steindach", "A cedar house": "Ein Zedernhaus", "A tent": "Ein Zelt" },
  },
  "Where did Jesus tell the crowd to sit before he shared the five loaves?": {
    q: "Wohin sollten sich die Menschen setzen, bevor Jesus die fünf Brote austeilte?",
    a: { "On the grass": "Ins Gras", "Inside the temple": "In den Tempel", "On boats": "In Boote", "In a palace": "In einen Palast" },
  },
  "How many loaves did the boy have before Jesus fed the crowd?": {
    q: "Wie viele Brote hatte der Junge dabei, bevor Jesus die Menge speiste?",
    a: { "Five": "Fünf", "Two": "Zwei", "Seven": "Sieben", "Twelve": "Zwölf" },
  },
  "What kind of loaves did the boy bring?": {
    q: "Aus welchem Getreide waren die Brote des Jungen gebacken?",
    a: { "Barley loaves": "Gerstenbrote", "Wheat loaves": "Weizenbrote", "Rye loaves": "Roggenbrote", "Rice loaves": "Reisbrote" },
  },
  "What was Jesus doing in the boat when the storm came?": {
    q: "Was tat Jesus im Boot, als der Sturm losbrach?",
    a: { "Sleeping": "Er schlief", "Cooking": "Er kochte", "Mending a net": "Er flickte ein Netz", "Reading a scroll": "Er las eine Schriftrolle" },
  },
  "What did Jesus say to the storm?": {
    q: "Was sagte Jesus zum Sturm?",
    a: { "Peace, be still": "Schweig, sei still!", "Row harder": "Rudert kräftiger!", "Build a bigger boat": "Baut ein größeres Boot!", "Wait until morning": "Wartet bis zum Morgen!" },
  },
  "Which disciple began walking on the water toward Jesus?": {
    q: "Welcher Jünger ging auf dem Wasser auf Jesus zu?",
    a: { "Peter": "Petrus", "John": "Johannes", "Thomas": "Thomas", "Philip": "Philippus" },
  },
  "What did Jesus do for the children brought to him in Mark 10?": {
    q: "Was tat Jesus in Markus 10 für die Kinder, die zu ihm gebracht wurden?",
    a: {
      "Took them in his arms and blessed them": "Er schloss sie in die Arme und segnete sie",
      "Sent them to find a coin": "Er schickte sie los, eine Münze zu suchen",
      "Asked them to count fish": "Er ließ sie Fische zählen",
      "Told them to climb a tree": "Er sagte ihnen, sie sollten auf einen Baum klettern",
    },
  },
  "How much did Zacchaeus promise to repay anyone he had cheated?": {
    q: "Wie viel versprach Zachäus jedem zurückzugeben, den er betrogen hatte?",
    a: { "Four times as much": "Das Vierfache", "Twice as much": "Das Doppelte", "Exactly the same amount": "Genau denselben Betrag", "Ten times as much": "Das Zehnfache" },
  },
  "Why did Zacchaeus climb a tree?": {
    q: "Warum kletterte Zachäus auf einen Baum?",
    a: {
      "He was short and could not see over the crowd": "Er war klein und konnte über die Menge nicht hinwegsehen",
      "He was picking fruit": "Er wollte Früchte pflücken",
      "He was hiding from birds": "Er versteckte sich vor Vögeln",
      "He wanted to build a house": "Er wollte ein Baumhaus bauen",
    },
  },
  "What did Zacchaeus promise to give to the poor?": {
    q: "Was versprach Zachäus den Armen zu geben?",
    a: { "Half his possessions": "Die Hälfte seines Besitzes", "One loaf": "Ein Brot", "A fishing boat": "Ein Fischerboot", "A single coin": "Eine einzige Münze" },
  },
  "How many people carried the man on a mat to Jesus in Mark 2?": {
    q: "Wie viele Männer trugen den Gelähmten auf seiner Matte in Markus 2 zu Jesus?",
    a: { "Four": "Vier", "Two": "Zwei", "Seven": "Sieben", "Twelve": "Zwölf" },
  },
  "What did Jesus tell the healed man to pick up?": {
    q: "Was sollte der geheilte Mann laut Jesus aufheben und mitnehmen?",
    a: { "His mat": "Seine Matte", "A basket": "Einen Korb", "A net": "Ein Netz", "A water jar": "Einen Wasserkrug" },
  },
  "How many healed men returned to thank Jesus in Luke 17?": {
    q: "Wie viele der Geheilten kehrten in Lukas 17 um, um Jesus zu danken?",
    a: { "One": "Einer", "Two": "Zwei", "Five": "Fünf", "Ten": "Zehn" },
  },
  "What did the father give his returning son in Jesus' parable?": {
    q: "Was ließ der Vater seinem heimgekehrten Sohn im Gleichnis Jesu bringen?",
    a: {
      "A robe, a ring and sandals": "Ein Festgewand, einen Ring und Schuhe",
      "A fishing net": "Ein Fischnetz",
      "A walking stick": "Einen Wanderstab",
      "A bag of seed": "Einen Sack Saatgut",
    },
  },
  "What job was the lost son doing before he came home?": {
    q: "Welche Arbeit musste der verlorene Sohn verrichten, bevor er nach Hause zurückkehrte?",
    a: { "Feeding pigs": "Schweine hüten", "Keeping sheep": "Schafe weiden", "Planting olives": "Oliven pflanzen", "Building boats": "Boote bauen" },
  },
  "How many sheep did the shepherd leave to look for the lost one?": {
    q: "Wie viele Schafe ließ der Hirte zurück, um das eine verlorene zu suchen?",
    a: { "Ninety-nine": "Neunundneunzig", "Nine": "Neun", "Forty": "Vierzig", "Twelve": "Zwölf" },
  },
  "What did the woman use to search for her lost coin?": {
    q: "Was benutzte die Frau, um ihre verlorene Münze zu suchen?",
    a: { "A lamp": "Eine Lampe", "A fishing net": "Ein Fischnetz", "A telescope": "Ein Fernrohr", "A ladder": "Eine Leiter" },
  },
  "What did the good Samaritan pour on the injured man's wounds?": {
    q: "Was goss der barmherzige Samariter auf die Wunden des Verletzten?",
    a: { "Oil and wine": "Öl und Wein", "Milk and honey": "Milch und Honig", "Water and salt": "Wasser und Salz", "Flour and oil": "Mehl und Öl" },
  },
  "What did Martha's sister Mary do while Jesus visited?": {
    q: "Was tat Martas Schwester Maria, während Jesus zu Besuch war?",
    a: {
      "Sat at his feet and listened": "Sie saß zu seinen Füßen und hörte zu",
      "Climbed a tree": "Sie kletterte auf einen Baum",
      "Went fishing": "Sie ging fischen",
      "Slept in a boat": "Sie schlief in einem Boot",
    },
  },
  "Who came to speak with Jesus at night in John 3?": {
    q: "Wer kam in Johannes 3 bei Nacht zu Jesus, um mit ihm zu sprechen?",
    a: { "Nicodemus": "Nikodemus", "Zacchaeus": "Zachäus", "Cornelius": "Kornelius", "Barnabas": "Barnabas" },
  },
  "What did Jesus ask the Samaritan woman to give him?": {
    q: "Worum bat Jesus die samaritische Frau am Brunnen?",
    a: { "A drink": "Um Wasser zum Trinken", "A loaf of bread": "Um ein Brot", "A coin": "Um eine Münze", "A place to sleep": "Um einen Schlafplatz" },
  },
  "Where did Jesus tell the man to wash after putting mud on his eyes?": {
    q: "Wo sollte sich der Blinde waschen, nachdem Jesus Brei auf seine Augen gestrichen hatte?",
    a: { "The pool of Siloam": "Im Teich Siloah", "The Jordan River": "Im Jordan", "The Sea of Galilee": "Im See Genezareth", "The pool of Bethesda": "Im Teich Betesda" },
  },
  "How many days had Lazarus been in the tomb when Jesus arrived?": {
    q: "Wie viele Tage lag Lazarus schon im Grab, als Jesus ankam?",
    a: { "Four": "Vier Tage", "One": "Einen Tag", "Two": "Zwei Tage", "Seven": "Sieben Tage" },
  },
  "Which follower said he would not believe unless he saw the nail marks?": {
    q: "Welcher Jünger sagte, er wolle erst glauben, wenn er die Male der Nägel sehe?",
    a: { "Thomas": "Thomas", "Andrew": "Andreas", "Philip": "Philippus", "Matthew": "Matthäus" },
  },
  "Which side of the boat did Jesus tell the disciples to cast their net on?": {
    q: "Auf welcher Seite des Bootes sollten die Jünger laut Jesus ihr Netz auswerfen?",
    a: { "The right side": "Auf der rechten Seite", "The left side": "Auf der linken Seite", "The front": "Vorne am Bug", "The back": "Hinten am Heck" },
  },
  "How many fish were in the disciples' large catch in John 21?": {
    q: "Wie viele große Fische fingen die Jünger in Johannes 21?",
    a: { "153": "153", "12": "12", "70": "70", "100": "100" },
  },
  "Which disciple ran to the tomb with Peter?": {
    q: "Welcher Jünger lief zusammen mit Petrus zum Grab?",
    a: { "The disciple Jesus loved": "Der Jünger, den Jesus liebte", "Matthew": "Matthäus", "Thomas": "Thomas", "Philip": "Philippus" },
  },
  "Who sat at the tax booth when Jesus called him in Matthew 9?": {
    q: "Wer saß am Zollhaus, als Jesus ihn in Matthäus 9 berief?",
    a: { "Matthew": "Matthäus", "Andrew": "Andreas", "Thomas": "Thomas", "James": "Jakobus" },
  },
  "What was Andrew's brother's name?": {
    q: "Wie hieß der Bruder von Andreas?",
    a: { "Simon Peter": "Simon Petrus", "James": "Jakobus", "Philip": "Philippus", "Thomas": "Thomas" },
  },
  "In Jesus' parable, where did the wise man build his house?": {
    q: "Worauf baute der kluge Mann in Jesu Gleichnis sein Haus?",
    a: { "On rock": "Auf Felsen", "On sand": "Auf Sand", "In a tree": "In einen Baum", "On a boat": "Auf ein Boot" },
  },
  "In Jesus' parable, which tiny seed grew into a large garden plant?": {
    q: "Welches winzige Samenkorn wuchs in Jesu Gleichnis zu einer großen Pflanze heran?",
    a: { "A mustard seed": "Ein Senfkorn", "A grape seed": "Ein Traubenkern", "An olive stone": "Ein Olivenkern", "A fig seed": "Ein Feigenkern" },
  },
  "What did Jesus compare the kingdom to in dough?": {
    q: "Womit im Teig verglich Jesus das Himmelreich?",
    a: { "Yeast": "Mit Sauerteig", "Salt": "Mit Salz", "Oil": "Mit Öl", "Water": "Mit Wasser" },
  },
  "What did Jesus tell his followers to be toward their enemies?": {
    q: "Wie sollen Jesu Nachfolger ihren Feinden begegnen?",
    a: { "Loving": "Liebevoll", "Silent": "Schweigend", "Boastful": "Prahlerisch", "Jealous": "Eifersüchtig" },
  },
  "What did Jesus do before giving the loaves to the crowd?": {
    q: "Was tat Jesus, bevor er die Brote an die Menge austeilte?",
    a: { "Gave thanks": "Er dankte Gott", "Sold them": "Er verkaufte sie", "Hid them": "Er versteckte sie", "Counted coins": "Er zählte Münzen" },
  },
  "What appeared above the disciples at Pentecost?": {
    q: "Was erschien an Pfingsten über den Jüngern?",
    a: { "Tongues like fire": "Zungen wie von Feuer", "A rainbow": "Ein Regenbogen", "An olive branch": "Ein Olivenzweig", "A cloud of dust": "Eine Staubwolke" },
  },
  "How many people joined the believers on the day described in Acts 2?": {
    q: "Wie viele Menschen kamen am Pfingsttag in Apostelgeschichte 2 zur Gemeinde hinzu?",
    a: { "About 3,000": "Etwa 3.000", "About 30": "Etwa 30", "About 300": "Etwa 300", "About 12,000": "Etwa 12.000" },
  },
  "What did the first believers share with one another?": {
    q: "Was teilten die ersten Christen miteinander?",
    a: { "Their possessions": "Ihren gesamten Besitz", "Only their names": "Nur ihre Namen", "Only their sandals": "Nur ihre Sandalen", "Only their tools": "Nur ihr Werkzeug" },
  },
  "What did Dorcas make for others?": {
    q: "Was nähte Dorkas für andere Menschen?",
    a: { "Coats and garments": "Hemden und Gewänder", "Fishing boats": "Fischerboote", "Clay jars": "Tonkrüge", "Trumpets": "Trompeten" },
  },
  "What was Cornelius' job?": {
    q: "Was war Kornelius von Beruf?",
    a: { "A centurion": "Ein römischer Hauptmann", "A tentmaker": "Ein Zeltmacher", "A fisherman": "Ein Fischer", "A farmer": "Ein Bauer" },
  },
  "Who met an Ethiopian traveler reading Isaiah?": {
    q: "Wer begegnete einem Reisenden aus Äthiopien, der im Buch Jesaja las?",
    a: { "Philip": "Philippus", "Peter": "Petrus", "Barnabas": "Barnabas", "Silas": "Silas" },
  },
  "Who was singing hymns with Paul in prison?": {
    q: "Wer sang mit Paulus im Gefängnis Loblieder?",
    a: { "Silas": "Silas", "Peter": "Petrus", "Philip": "Philippus", "Stephen": "Stephanus" },
  },
  "What did Lydia sell?": {
    q: "Womit handelte Lydia?",
    a: { "Purple cloth": "Mit Purpurstoffen", "Fish": "Mit Fisch", "Pottery": "Mit Töpferwaren", "Spices": "Mit Gewürzen" },
  },
  "What job did Paul share with Aquila and Priscilla?": {
    q: "Welches Handwerk übte Paulus gemeinsam mit Aquila und Priszilla aus?",
    a: { "Tentmaking": "Zeltmacher", "Carpentry": "Zimmermann", "Fishing": "Fischer", "Shepherding": "Schafhirte" },
  },
  "Who fell asleep while Paul spoke for a long time?": {
    q: "Wer schlief ein, während Paulus lange redete?",
    a: { "Eutychus": "Eutychus", "Timothy": "Timotheus", "Titus": "Titus", "Silas": "Silas" },
  },
  "What did Paul and the others use to reach land after the ship broke apart?": {
    q: "Womit retteten sich Paulus und die anderen ans Ufer, als das Schiff zerbrach?",
    a: {
      "Planks and pieces of the ship": "Auf Brettern und Schiffsteilen",
      "Chariots": "Auf Streitwagen",
      "Fishing baskets": "In Fischkörben",
      "Stone steps": "Über Steinstufen",
    },
  },
  "Which island welcomed Paul after the shipwreck?": {
    q: "Auf welcher Insel wurden Paulus und die Schiffbrüchigen freundlich aufgenommen?",
    a: { "Malta": "Malta", "Crete": "Kreta", "Cyprus": "Zypern", "Patmos": "Patmos" },
  },
  "What did Paul say love is at the start of 1 Corinthians 13:4?": {
    q: "Wie beschreibt Paulus die Liebe zu Beginn von 1. Korinther 13,4?",
    a: { "Patient and kind": "Geduldig und freundlich", "Loud and proud": "Laut und stolz", "Quick to anger": "Schnell zornig", "Always boastful": "Immer prahlerisch" },
  },
  "Which is listed among the fruit of the Spirit?": {
    q: "Was gehört zur Frucht des Heiligen Geistes?",
    a: { "Kindness": "Freundlichkeit", "Jealousy": "Eifersucht", "Boasting": "Prahlerei", "Quarreling": "Streit" },
  },
  "What does James say people should be quick to do?": {
    q: "Wozu soll jeder Mensch laut dem Jakobusbrief schnell bereit sein?",
    a: { "Listen": "Zum Zuhören", "Speak": "Zum Reden", "Become angry": "Zum Zorn", "Boast": "Zum Prahlen" },
  },
  "What does Philippians tell believers to do always in the Lord?": {
    q: "Wozu ruft der Philipperbrief die Glaubenden auf – allezeit im Herrn?",
    a: { "Rejoice": "Sich freuen", "Worry": "Sich sorgen", "Argue": "Streiten", "Complain": "Klagen" },
  },

  // --- Playful / Fun Bible Trivia (bible-fun.js: FUN_TRIVIA, 40 items) ---
  "Balaam had an unexpected conversation with which animal?": {
    q: "Mit welchem Tier führte Bileam ein völlig unerwartetes Gespräch?",
    a: {
      "His donkey": "Mit seiner Eselin",
      "A polite giraffe": "Mit einer höflichen Giraffe",
      "A gossiping goldfish": "Mit einem tratschenden Goldfisch",
      "A singing camel": "Mit einem singenden Kamel",
    },
    note: "Der Herr öffnete der Eselin den Mund, und sie sprach mit Bileam.",
  },
  "During one of the plagues, what hopped into Egyptian ovens?": {
    q: "Was hüpfte während einer der Plagen sogar in die ägyptischen Backöfen?",
    a: {
      "Frogs": "Frösche",
      "Tiny bakers": "Winzige Bäcker",
      "Chocolate rabbits": "Schokoladenhasen",
      "Rubber ducks": "Quietscheentchen",
    },
    note: "Im Bibeltext werden Frösche in Häusern, Schlafzimmern, Backöfen und Backtrögen genannt.",
  },
  "Esau was so hungry that he traded his birthright for what meal?": {
    q: "Für welches Essen tauschte der hungrige Esau sein Erstgeburtsrecht ein?",
    a: {
      "Bread and lentil stew": "Für Brot und Linseneintopf",
      "A mountain of pancakes": "Für einen Berg Pfannkuchen",
      "A giant birthday cake": "Für eine riesige Geburtstagstorte",
      "A cheese sandwich with wings": "Für ein Käsebrot mit Flügeln",
    },
    note: "Jakob gab Esau nach ihrer Abmachung Brot und ein Linsengericht.",
  },
  "How did Jacob describe his brother Esau’s skin?": {
    q: "Wie beschrieb Jakob die Haut seines Bruders Esau?",
    a: {
      "Hairy": "Behaart",
      "Covered in polka dots": "Voller bunter Tupfen",
      "Bright blue": "Leuchtend blau",
      "Made of feathers": "Aus lauter Federn",
    },
    note: "Jakob nannte Esau behaart und sich selbst glatt.",
  },
  "In the baker’s dream, where were the birds helping themselves to food?": {
    q: "Woraus bedienten sich die Vögel im Traum des obersten Bäckers?",
    a: {
      "A basket on his head": "Aus einem Korb auf seinem Kopf",
      "A tiny bird restaurant": "In einem winzigen Vogelrestaurant",
      "A refrigerator in a tree": "Aus einem Kühlschrank im Baum",
      "A royal lunchbox on wheels": "Aus einer königlichen Brotdose auf Rädern",
    },
    note: "Der Bäcker träumte, dass Vögel das Gebäck aus dem obersten Korb auf seinem Kopf fraßen.",
  },
  "Gideon squeezed his wet fleece and filled what?": {
    q: "Was füllte Gideon, als er das nasse Wollvlies auswrang?",
    a: {
      "A bowl with water": "Eine Schale voll Wasser",
      "A swimming pool with lemonade": "Ein Schwimmbecken voll Limonade",
      "A bucket with popcorn": "Einen Eimer voll Popcorn",
      "A teapot with feathers": "Eine Teekanne voll Federn",
    },
    note: "Der Tau aus dem Vlies füllte eine ganze Schale mit Wasser, als Gideon es ausdrückte.",
  },
  "Gideon’s water test compared some drinkers to which animal?": {
    q: "Mit welchem Tier wurden manche Männer bei Gideons Trinkprobe am Wasser verglichen?",
    a: {
      "A dog": "Mit einem Hund",
      "A tap-dancing elephant": "Mit einem stepptanzenden Elefanten",
      "A hiccupping penguin": "Mit einem Pinguin mit Schluckauf",
      "A surfing rabbit": "Mit einem surfenden Kaninchen",
    },
    note: "Die Bibel vergleicht das Auflecken des Wassers mit der Art, wie ein Hund trinkt.",
  },
  "Which birds delivered Elijah’s breakfast and dinner?": {
    q: "Welche Vögel lieferten Elija morgens und abends sein Essen?",
    a: {
      "Ravens": "Raben",
      "Penguins with trays": "Pinguine mit Tabletts",
      "Flamingos in aprons": "Flamingos mit Schürzen",
      "Parrots on scooters": "Papageien auf Rollern",
    },
    note: "Raben brachten ihm morgens und abends Brot und Fleisch.",
  },
  "Elijah woke up to an angel and which ready-made snack?": {
    q: "Welche fertige Stärkung fand Elija neben sich, als der Engel ihn weckte?",
    a: {
      "A baked cake and water": "Frisch gebackenes Fladenbrot und Wasser",
      "A pizza and milkshake": "Pizza und Milchshake",
      "A bag of jelly beans": "Eine Tüte Gummibärchen",
      "A tower of ice cream": "Einen riesigen Eisbecher",
    },
    note: "Elija fand an seinem Kopfende ein auf heißen Steinen gebackenes Brot und einen Krug Wasser.",
  },
  "What borrowed tool part did Elisha make float?": {
    q: "Welches geliehene Werkzeugteil ließ Elischa auf dem Wasser schwimmen?",
    a: {
      "An iron axe head": "Einen eisernen Axtkopf",
      "A rubber hammer": "Einen Gummihammer",
      "A wooden screwdriver": "Einen hölzernen Schraubenzieher",
      "A giant paper clip": "Eine riesige Büroklammer",
    },
    note: "Als das Eisen ins Wasser gefallen war, brachte Elischa den Axtkopf zum Schwimmen.",
  },
  "Jonah’s unusual three-night accommodation was inside what?": {
    q: "Worin befand sich Jonas ungewöhnliches Quartier für drei Tage und drei Nächte?",
    a: {
      "A huge fish": "Im Bauch eines großen Fisches",
      "A submarine hotel": "In einem U-Boot-Hotel",
      "A giant teapot": "In einer riesigen Teekanne",
      "A floating cupboard": "In einem schwimmenden Kleiderschrank",
    },
    note: "Im Bibeltext heißt es, dass ein großer Fisch Jona verschlang; eine genaue Art wird nicht genannt.",
  },
  "What tiny creature chewed the plant that shaded Jonah?": {
    q: "Welches kleine Tier nagte die Pflanze an, die Jona Schatten gab?",
    a: {
      "A worm": "Ein Wurm",
      "A miniature lawnmower": "Ein Mini-Rasenmäher",
      "A hungry toy robot": "Ein hungriger Spielzeugroboter",
      "A caterpillar with scissors": "Eine Raupe mit Bastelschere",
    },
    note: "Gott schickte einen Wurm, der die Staude stach, sodass sie verdorrte.",
  },
  "Proverbs sends a lazy person to study which tiny worker?": {
    q: "Welches fleißige kleine Tier soll sich der Faule laut Buch der Sprüche zum Vorbild nehmen?",
    a: {
      "An ant": "Eine Ameise",
      "A butterfly accountant": "Einen Schmetterling mit Taschenrechner",
      "A beetle in a necktie": "Einen Käfer mit Krawatte",
      "A snail with a stopwatch": "Eine Schnecke mit Stoppuhr",
    },
    note: "Die Ameise sammelt ihren Vorrat, auch ohne Aufseher oder Antreiber.",
  },
  "In Proverbs, a lazy person turning in bed is compared to what?": {
    q: "Womit vergleicht das Buch der Sprüche einen Faulen, der sich im Bett hin und her wälzt?",
    a: {
      "A door turning on hinges": "Mit einer Tür, die sich in den Angeln dreht",
      "A spinning pizza": "Mit einer fliegenden Pizza",
      "A dancing wardrobe": "Mit einem tanzenden Kleiderschrank",
      "A runaway wheelbarrow": "Mit einer führerlosen Schubkarre",
    },
    note: "Der Vers vergleicht eine Tür in ihren Angeln mit dem Faulen auf seinem Bett.",
  },
  "What wild excuse does a lazy person give for staying indoors in Proverbs?": {
    q: "Welche abenteuerliche Ausrede hat der Faule in den Sprüchen, um nicht nach draußen zu gehen?",
    a: {
      "There is a lion outside": "„Draußen ist ein Löwe!“",
      "The pavement is made of jelly": "„Die Straße besteht aus Wackelpudding!“",
      "My shoes turned into ducks": "„Meine Schuhe wurden zu Enten!“",
      "The clouds stole my socks": "„Die Wolken haben meine Socken geklaut!“",
    },
    note: "Der Faule behauptet, draußen auf der Straße lauere ein Löwe.",
  },
  "Where was Saul hiding when the people were looking for him?": {
    q: "Wo versteckte sich Saul, als das ganze Volk ihn suchte?",
    a: {
      "Among the baggage": "Zwischen dem Gepäck",
      "Inside a giant sandwich": "In einem riesigen Sandwich",
      "Behind a dancing camel": "Hinter einem tanzenden Kamel",
      "In a royal laundry basket": "Im königlichen Wäschekorb",
    },
    note: "Als Saul unauffindbar war, sagte der Herr, er habe sich beim Gepäck versteckt.",
  },
  "What did David do with Saul’s armor after trying to move in it?": {
    q: "Was tat David mit Sauls schwerer Rüstung, nachdem er ein paar Schritte darin versucht hatte?",
    a: {
      "Took it off": "Er zog sie wieder aus",
      "Added roller skates": "Er schnallte Rollschuhe darunter",
      "Painted it pink": "Er malte sie rosa an",
      "Asked for a matching handbag": "Er fragte nach einer passenden Handtasche",
    },
    note: "David sagte, er sei eine solche Ausrüstung nicht gewohnt, und legte sie wieder ab.",
  },
  "Solomon’s ships brought treasure and which animals?": {
    q: "Welche Tiere brachten Salomos Schiffe zusammen mit kostbaren Schätzen mit?",
    a: {
      "Apes and peacocks": "Affen und Pfauen",
      "Polar bears in sunglasses": "Eisbären mit Sonnenbrille",
      "Hamsters with crowns": "Hamster mit Kronen",
      "Ducks wearing boots": "Enten in Gummistiefeln",
    },
    note: "Die Ladungsliste nennt Gold, Silber, Elfenbein, Affen und Pfauen.",
  },
  "What did manna taste like, according to Exodus?": {
    q: "Wonach schmeckte das Manna laut dem 2. Buch Mose?",
    a: {
      "Wafers with honey": "Wie Honigkuchen",
      "A pepperoni pizza": "Wie Salami-Pizza",
      "Bubble-gum ice cream": "Wie Kaugummi-Eis",
      "Extra-salty popcorn": "Wie extra salziges Popcorn",
    },
    note: "Der Vers beschreibt Manna als weiß und im Geschmack wie Fladen mit Honig.",
  },
  "What wriggly problem appeared in manna kept overnight against Moses’ instructions?": {
    q: "Welches krabbelige Problem entstand, als manche gegen Moses Anweisung Manna bis zum Morgen aufhoben?",
    a: {
      "Worms": "Würmer",
      "Tiny dancing noodles": "Kleine tanzende Nudeln",
      "Wind-up snakes": "Aufziehschlangen",
      "Glowing spaghetti": "Leuchtende Spaghetti",
    },
    note: "Im Manna, das bis zum nächsten Morgen aufbewahrt wurde, wuchsen Würmer und es roch übel.",
  },
  "Jesus told Peter to look in a fish’s mouth for what surprising item?": {
    q: "Welchen überraschenden Fund sollte Petrus laut Jesus im Maul eines Fisches machen?",
    a: {
      "A coin": "Eine Münze",
      "A toothbrush": "Eine Zahnbürste",
      "A tiny crown": "Eine winzige Krone",
      "A library card": "Einen Büchereiausweis",
    },
    note: "Jesus sagte, im Maul des ersten gefangenen Fisches sei eine Münze für die Tempelsteuer.",
  },
  "In Jesus’ picture about judging others, what enormous thing is in someone’s own eye?": {
    q: "Welcher riesige Gegenstand steckt in Jesu Bildwort übers Verurteilen im eigenen Auge?",
    a: {
      "A wooden beam": "Ein Holzbalken",
      "A beach umbrella": "Ein Sonnenschirm",
      "A whole palm tree": "Eine ganze Palme",
      "A sofa cushion": "Ein Sofakissen",
    },
    note: "Jesus stellte den kleinen Splitter im Auge des anderen dem Balken im eigenen Auge gegenüber.",
  },
  "Jesus described people straining out a gnat but swallowing what?": {
    q: "Was verschlucken laut Jesus Leute, die zwar eine winzige Mücke aussieben?",
    a: {
      "A camel": "Ein Kamel",
      "A double-decker bus": "Einen Doppeldeckerbus",
      "A marching band": "Eine ganze Blaskapelle",
      "A birthday balloon": "Einen Luftballon",
    },
    note: "Mit diesem anschaulichen Bild zeigte Jesus, wie man über Kleinigkeiten das Wichtigste übersehen kann.",
  },
  "When the door was too crowded, how did friends get a man on a mat to Jesus?": {
    q: "Wie brachten Freunde den Mann auf der Matte zu Jesus, als vor der Tür kein Durchkommen war?",
    a: {
      "Lowered him through the roof": "Sie ließen ihn durch das Dach hinab",
      "Booked a flying carpet": "Sie buchten einen fliegenden Teppich",
      "Sent him down a slide": "Sie schickten ihn über eine Rutsche",
      "Ordered a giant elevator": "Sie bestellten einen Riesenaufzug",
    },
    note: "Sie deckten das Dach ab und ließen die Matte mit dem Gelähmten hinunter.",
  },
  "In the storm, Jesus was sleeping on what at the back of the boat?": {
    q: "Worauf schlief Jesus während des Sturms hinten im Boot?",
    a: {
      "A cushion": "Auf einem Kissen",
      "An inflatable flamingo": "Auf einem aufblasbaren Flamingo",
      "A pile of teddy bears": "Auf einem Berg Teddybären",
      "A waterproof trampoline": "Auf einem wasserfesten Trampolin",
    },
    note: "Markus berichtet, dass Jesus im Heck des Bootes auf einem Kissen schlief.",
  },
  "After Jesus fed the crowd, how many baskets of leftovers needed carrying?": {
    q: "Wie viele Körbe voller Reste wurden eingesammelt, nachdem Jesus die Volksmenge gespeist hatte?",
    a: {
      "Twelve": "Zwölf Körbe",
      "One enormous lunchbox": "Eine gigantische Pausenbrotdose",
      "A hundred shopping carts": "Hundert Einkaufswagen",
      "Zero crumbs at all": "Kein einziger Krümel",
    },
    note: "Sie sammelten zwölf Körbe voll Brotstücke und Fischreste ein.",
  },
  "Zacchaeus wanted a better view of Jesus. What did he climb?": {
    q: "Worauf kletterte Zachäus, um Jesus besser sehen zu können?",
    a: {
      "A sycamore tree": "Auf einen Maulbeerfeigenbaum",
      "A stack of pancakes": "Auf einen Stapel Pfannkuchen",
      "A giraffe’s neck": "Auf den Hals einer Giraffe",
      "A giant step ladder": "Auf eine riesige Trittleiter",
    },
    note: "Er lief voraus und stieg auf einen Maulbeerfeigenbaum, um Jesus zu sehen.",
  },
  "In Jesus’ story about a lost coin, what housework helped the search?": {
    q: "Welche Hausarbeit half in Jesu Geschichte bei der Suche nach der verlorenen Münze?",
    a: {
      "Sweeping the house": "Das Haus fegen",
      "Polishing the ceiling": "Die Zimmerdecke polieren",
      "Vacuuming the garden": "Den Garten staubsaugen",
      "Ironing the curtains": "Die Vorhänge bügeln",
    },
    note: "Die Frau zündete eine Lampe an, fegte das Haus und suchte sorgfältig.",
  },
  "The hungry son in Jesus’ story wished he could eat what?": {
    q: "Womit hätte der hungrige Sohn in Jesu Gleichnis am liebsten seinen Magen gefüllt?",
    a: {
      "The pods the pigs ate": "Mit den Schoten, die die Schweine fraßen",
      "A cloud made of candy": "Mit einer Wolke aus Zuckerwatte",
      "A golden sandwich": "Mit einem goldenen Sandwich",
      "A basket of moon cheese": "Mit einem Korb Mondkäse",
    },
    note: "Er wäre froh gewesen, sich an den Schoten satt zu essen, die die Schweine bekamen.",
  },
  "What happened to the fishing net when Simon followed Jesus’ instruction?": {
    q: "Was geschah mit dem Fischnetz, als Simon Jesu Anweisung befolgte?",
    a: {
      "It began breaking from the catch": "Es begann vor lauter Fischen zu reißen",
      "It turned into a hammock": "Es verwandelte sich in eine Hängematte",
      "It caught a rubber duck army": "Es fing eine Armee Quietscheentchen",
      "It grew a pair of wings": "Ihm wuchsen zwei Flügel",
    },
    note: "Sie fingen so viele Fische, dass ihre Netze zu reißen begannen.",
  },
  "At the wedding, how many stone water pots were waiting to be filled?": {
    q: "Wie viele steinerne Wasserkrüge standen bei der Hochzeit zu Kana zum Füllen bereit?",
    a: {
      "Six": "Sechs",
      "A thousand tiny teacups": "Tausend winzige Teetassen",
      "One giant bathtub": "Eine riesige Badewanne",
      "Two inflatable pools": "Zwei Planschbecken",
    },
    note: "Johannes nennt sechs steinerne Wasserkrüge, die die Diener bis zum Rand füllten.",
  },
  "What did the boy have for lunch before Jesus fed the crowd?": {
    q: "Was hatte der Junge als Proviant dabei, bevor Jesus die große Menge satt machte?",
    a: {
      "Five barley loaves and two fish": "Fünf Gerstenbrote und zwei Fische",
      "A suitcase of sandwiches": "Einen Koffer voller belegter Brote",
      "Three pizzas and a milkshake": "Drei Pizzen und einen Milchshake",
      "A picnic basket of jelly beans": "Einen Picknickkorb voller Gummibärchen",
    },
    note: "Andreas wies auf einen Jungen hin, der fünf Gerstenbrote und zwei Fische hatte.",
  },
  "Jesus wrapped a towel around himself before doing what?": {
    q: "Was tat Jesus, nachdem er sich ein Tuch umgebunden hatte?",
    a: {
      "Washing the disciples’ feet": "Er wusch den Jüngern die Füße",
      "Entering a swimming race": "Er startete bei einem Schwimmwettbewerb",
      "Building a blanket fort": "Er baute eine Deckenburg",
      "Opening a shoe shop": "Er eröffnete ein Schuhgeschäft",
    },
    note: "Jesus wusch den Jüngern die Füße und trocknete sie mit dem Tuch ab.",
  },
  "What was waiting on the charcoal fire when the disciples reached shore?": {
    q: "Was lag schon auf dem Kohlenfeuer bereit, als die Jünger ans Ufer kamen?",
    a: {
      "Fish and bread": "Fisch und Brot",
      "A marshmallow mountain": "Ein Berg Marshmallows",
      "A sizzling pizza": "Eine brutzelnde Pizza",
      "A giant birthday cake": "Eine riesige Geburtstagstorte",
    },
    note: "Am Ufer sahen sie ein Kohlenfeuer und darauf Fisch sowie Brot.",
  },
  "Before recognizing Jesus, Mary thought she was talking to whom?": {
    q: "Mit wem glaubte Maria am Grab zu sprechen, bevor sie Jesus erkannte?",
    a: {
      "The gardener": "Mit dem Gärtner",
      "A pizza delivery driver": "Mit einem Pizzaboten",
      "A traveling magician": "Mit einem reisenden Zauberer",
      "A lost tour guide": "Mit einem verirrten Stadtführer",
    },
    note: "Maria dachte zunächst, der Mann vor ihr sei der Gärtner.",
  },
  "Rhoda was so excited Peter was outside that she forgot to do what?": {
    q: "Was vergaß Rhode vor lauter Freude, als Petrus draußen vor dem Haus stand?",
    a: {
      "Open the gate": "Das Tor zu öffnen",
      "Ring the dinner bell": "Die Essensglocke zu läuten",
      "Put on a party hat": "Einen Partyhut aufzusetzen",
      "Offer him a cookie": "Ihm einen Keks anzubieten",
    },
    note: "Als Rhode Petrus’ Stimme erkannte, lief sie vor Freude ins Haus, ohne erst das Tor aufzumachen.",
  },
  "How did Saul’s disciples lower him through the city wall at night?": {
    q: "Worin ließen die Jünger Saulus nachts an der Stadtmauer hinunter?",
    a: {
      "In a basket": "In einem Korb",
      "In a giant teacup": "In einer riesigen Teetasse",
      "On a flying sofa": "Auf einem fliegenden Sofa",
      "In a laundry-powered elevator": "Mit einem Wäscheleinen-Aufzug",
    },
    note: "Die Jünger ließen ihn bei Nacht in einem Korb die Mauer hinab.",
  },
  "The upstairs gathering where Paul spoke had plenty of what?": {
    q: "Wovon gab es reichlich im Obergemach, in dem Paulus sprach?",
    a: {
      "Lights": "Viele Lampen",
      "Disco balls": "Discokugeln",
      "Glow-in-the-dark slippers": "Leuchtende Hausschuhe",
      "Birthday candles on cakes": "Geburtstagskerzen auf Torten",
    },
    note: "In der Apostelgeschichte steht, dass es im Obergemach, wo sie versammelt waren, viele Lampen gab.",
  },
  "A viper latched onto Paul’s hand. What did he do?": {
    q: "Was tat Paulus, als sich eine Giftschlange an seiner Hand festbiss?",
    a: {
      "Shook it off into the fire": "Er schüttelte sie ins Feuer ab",
      "Knitted it a tiny scarf": "Er strickte ihr einen Minischal",
      "Asked it to fetch a stick": "Er warf ihr ein Stöckchen",
      "Gave it a name tag": "Er klebte ihr ein Namensschild auf",
    },
    note: "Paulus schüttelte das Tier einfach ins Feuer, und ihm geschah nichts.",
  },
  "How did Philip catch up with the man reading Isaiah?": {
    q: "Wie holte Philippus den Wagen des Mannes ein, der im Buch Jesaja las?",
    a: {
      "He ran to him": "Er lief zu Fuß hin",
      "He rode a rocket-powered donkey": "Er ritt auf einem Raketen-Esel",
      "He took a shortcut by submarine": "Er nahm eine Abkürzung per U-Boot",
      "He called a taxi camel": "Er rief ein Taxi-Kamel",
    },
    note: "Philippus lief zum Wagen hin und hörte ihn den Propheten Jesaja lesen.",
  },

  // --- Kids Bible Trivia (bible-kids.js: KIDS_TRIVIA, 60 items) ---
  "Who made the heavens and the earth?": {
    q: "Wer hat den Himmel und die Erde gemacht?",
    a: { "God": "Gott", "Noah": "Noah", "A king": "Ein König" },
    note: "Die Bibel beginnt damit, dass Gott den Himmel und die Erde erschafft.",
  },
  "What did God call the light?": {
    q: "Wie nannte Gott das Licht?",
    a: { "Day": "Tag", "Winter": "Winter", "Rain": "Regen" },
    note: "Gott nannte das Licht Tag und die Dunkelheit Nacht.",
  },
  "What did God put in the sky besides the sun and moon?": {
    q: "Was setzte Gott außer Sonne und Mond noch an den Himmel?",
    a: { "Stars": "Sterne", "Chairs": "Stühle", "Boats": "Boote" },
    note: "Gott machte die zwei großen Lichter und dazu auch die Sterne.",
  },
  "What did God tell the birds to do?": {
    q: "Was sollten die Vögel nach Gottes Wort tun?",
    a: { "Fly above the earth": "Über der Erde fliegen", "Build a boat": "Ein Boot bauen", "Bake bread": "Brot backen" },
    note: "Gott schuf die Vögel, damit sie am Himmel über der Erde fliegen.",
  },
  "What did God tell Noah to build?": {
    q: "Was sollte Noah für Gott bauen?",
    a: { "An ark": "Eine Arche", "A tower": "Einen Turm", "A palace": "Einen Palast" },
    note: "Eine Arche ist ein großes Schiff. Gott sagte Noah, er solle sie aus Holz bauen.",
  },
  "Which bird brought Noah an olive leaf?": {
    q: "Welcher Vogel brachte Noah ein Olivenblatt?",
    a: { "A dove": "Eine Taube", "An owl": "Eine Eule", "A chicken": "Ein Huhn" },
    note: "Am Abend kam die Taube mit einem frischen Olivenblatt zu Noah zurück.",
  },
  "What colorful sign did God put in the clouds?": {
    q: "Welches bunte Zeichen setzte Gott in die Wolken?",
    a: { "A rainbow": "Einen Regenbogen", "A kite": "Einen Drachen", "A flag": "Eine Fahne" },
    note: "Gott setzte seinen Regenbogen als Zeichen für sein Versprechen in die Wolken.",
  },
  "What did God ask Abraham to count in the sky?": {
    q: "Was sollte Abraham am Himmel zählen?",
    a: { "Stars": "Sterne", "Balloons": "Luftballons", "Airplanes": "Flugzeuge" },
    note: "Gott sagte zu Abraham: Schau zum Himmel hinauf und zähle die Sterne!",
  },
  "What was the name of Abraham and Sarah’s son?": {
    q: "Wie hieß der Sohn von Abraham und Sara?",
    a: { "Isaac": "Isaak", "Moses": "Mose", "David": "David" },
    note: "Abraham nannte den Sohn, den Sara bekam, Isaak.",
  },
  "What did Joseph’s father give him to wear?": {
    q: "Was schenkte Josefs Vater ihm zum Anziehen?",
    a: { "A colorful coat": "Einen bunten Mantel", "A crown": "Eine Krone", "A suit of armor": "Eine Ritterrüstung" },
    note: "Sein Vater ließ für Josef ein schönes buntes Gewand machen.",
  },
  "Where did Moses’ mother place his little basket?": {
    q: "Wohin legte Moses Mutter sein kleines Körbchen?",
    a: { "Among the reeds": "Zwischen das Schilf am Fluss", "On a mountain": "Auf einen Berg", "In a tree": "Auf einen Baum" },
    note: "Sie legte das Baby in ein Körbchen und setzte es ins Schilf am Flussufer.",
  },
  "What instrument did Miriam play?": {
    q: "Welches Musikinstrument spielte Mirjam?",
    a: { "A tambourine": "Ein Tamburin", "A trumpet": "Eine Trompete", "A harp": "Eine Harfe" },
    note: "Mirjam nahm ein Tamburin, und die Frauen tanzten und sangen mit ihr.",
  },
  "What did the people call the food God gave them in the wilderness?": {
    q: "Wie nannten die Menschen das Essen, das Gott ihnen in der Wüste gab?",
    a: { "Manna": "Manna", "Pizza": "Pizza", "Popcorn": "Popcorn" },
    note: "Sie nannten es Manna, und es schmeckte süß wie Honigkuchen.",
  },
  "Where did water come from when Moses struck it?": {
    q: "Woraus kam frisches Wasser, als Mose mit dem Stab darauf schlug?",
    a: { "A rock": "Aus einem Felsen", "A cloud": "Aus einer Wolke", "A basket": "Aus einem Korb" },
    note: "Gott sagte Mose, er solle auf den Felsen schlagen, damit das Volk trinken konnte.",
  },
  "Which animal spoke to Balaam?": {
    q: "Welches Tier sprach mit Bileam?",
    a: { "A donkey": "Ein Esel", "A rabbit": "Ein Hase", "A fish": "Ein Fisch" },
    note: "Gott öffnete der Eselin den Mund, sodass sie mit Bileam sprach.",
  },
  "What did the priests blow near Jericho?": {
    q: "Worauf bliesen die Priester vor der Stadt Jericho?",
    a: { "Trumpets": "Auf Hörnern", "Whistles": "Auf Trillerpfeifen", "Bubbles": "Seifenblasen" },
    note: "Sieben Priester trugen sieben Hörner (Posaunen) und bliesen hinein.",
  },
  "What did Ruth pick up in the fields?": {
    q: "Was sammelte Rut auf dem Feld auf?",
    a: { "Grain": "Getreideähren", "Seashells": "Muscheln", "Flowers": "Blumen" },
    note: "Rut bat Noomi, auf dem Feld übrig gebliebene Ähren aufsammeln zu dürfen.",
  },
  "Who called young Samuel by name?": {
    q: "Wer rief den jungen Samuel in der Nacht beim Namen?",
    a: { "The Lord": "Gott, der Herr", "Pharaoh": "Der Pharao", "A sailor": "Ein Matrose" },
    note: "Der Herr rief Samuel, und Samuel antwortete, dass er zuhört.",
  },
  "Which instrument did David play for Saul?": {
    q: "Welches Instrument spielte David für König Saul?",
    a: { "A harp": "Eine Harfe", "A drum": "Eine Trommel", "A flute": "Eine Flöte" },
    note: "David spielte auf der Harfe, und Saul ging es wieder besser.",
  },
  "What animals did young David look after?": {
    q: "Auf welche Tiere passte der junge David auf?",
    a: { "Sheep": "Schafe", "Camels": "Kamele", "Dolphins": "Delfine" },
    note: "David hütete in Betlehem die Schafe seines Vaters.",
  },
  "What did Solomon ask God to help him do?": {
    q: "Wobei sollte Gott dem König Salomo helfen?",
    a: { "Judge wisely": "Klug und gerecht entscheiden", "Run faster": "Schneller rennen", "Become taller": "Größer wachsen" },
    note: "Salomo bat Gott um ein weises, hörendes Herz für sein Volk.",
  },
  "Which birds brought Elijah food?": {
    q: "Welche Vögel brachten Elija etwas zu essen?",
    a: { "Ravens": "Raben", "Ducks": "Enten", "Peacocks": "Pfauen" },
    note: "Raben brachten Elija morgens und abends Brot und Fleisch.",
  },
  "What filled the widow’s borrowed jars?": {
    q: "Womit füllten sich die geliehenen Krüge der Witwe?",
    a: { "Oil": "Mit Öl", "Sand": "Mit Sand", "Marbles": "Mit Murmeln" },
    note: "Die Witwe goss so lange Öl ein, bis alle geliehenen Gefäße voll waren.",
  },
  "What did Daniel ask to eat?": {
    q: "Was wollte Daniel am Königshof essen?",
    a: { "Vegetables": "Gemüse", "Candy": "Bonbons", "Ice cream": "Eiscreme" },
    note: "Daniel und seine Freunde baten um Gemüse zum Essen und Wasser zum Trinken.",
  },
  "Who shut the lions’ mouths for Daniel?": {
    q: "Wer hielt den Löwen bei Daniel das Maul zu?",
    a: { "God’s angel": "Gottes Engel", "A zookeeper": "Ein Tierpfleger", "A giant mouse": "Eine Riesenmaus" },
    note: "Daniel erzählte, dass Gott seinen Engel geschickt und den Löwen den Rachen verschlossen hatte.",
  },
  "What swallowed Jonah?": {
    q: "Wer verschluckte Jona im Meer?",
    a: { "A great fish": "Ein großer Fisch", "A tiny frog": "Ein kleiner Frosch", "A duck": "Eine Ente" },
    note: "Gott schickte einen großen Fisch, der Jona verschluckte.",
  },
  "Where was Jonah when he prayed to God?": {
    q: "Wo war Jona, als er zu Gott betete?",
    a: { "Inside the fish": "Im Bauch des Fisches", "In a palace": "In einem Palast", "On a camel": "Auf einem Kamel" },
    note: "Jona betete aus dem Bauch des Fisches zum Herrn.",
  },
  "What did Nehemiah invite the people to rebuild?": {
    q: "Was baute Nehemia gemeinsam mit dem Volk wieder auf?",
    a: { "Jerusalem’s wall": "Die Stadtmauer von Jerusalem", "An ark": "Eine Arche", "A lighthouse": "Einen Leuchtturm" },
    note: "Nehemia ermutigte die Menschen, die Mauer von Jerusalem wieder aufzubauen.",
  },
  "What did the king make Esther?": {
    q: "Wozu machte der König Ester?",
    a: { "Queen": "Zur Königin", "A sailor": "Zur Seefahrerin", "A shepherd": "Zur Hirtin" },
    note: "Der König setzte Ester die Krone auf und machte sie zur Königin.",
  },
  "In Psalm 23, the Lord is called my what?": {
    q: "Wie wird Gott, der Herr, in Psalm 23 genannt?",
    a: { "Shepherd": "Mein Hirte", "Baker": "Mein Bäcker", "Builder": "Mein Baumeister" },
    note: "Davids bekannter Psalm beginnt mit den Worten: „Der Herr ist mein Hirte.“",
  },
  "Which angel spoke to Mary?": {
    q: "Welcher Engel sprach mit Maria?",
    a: { "Gabriel": "Gabriel", "Peter": "Petrus", "Noah": "Noah" },
    note: "Gott sandte den Engel Gabriel nach Nazaret zu Maria.",
  },
  "What name did the angel tell Mary to give her baby?": {
    q: "Welchen Namen sollte Maria ihrem Baby laut dem Engel geben?",
    a: { "Jesus": "Jesus", "David": "David", "Joseph": "Josef" },
    note: "Der Engel sagte Maria, dass sie einen Sohn bekommen und ihn Jesus nennen solle.",
  },
  "Where was baby Jesus laid?": {
    q: "Wohinein wurde das Baby Jesus gelegt?",
    a: { "In a manger": "In eine Futterkrippe", "In a boat": "In ein Boot", "In a basket": "In einen Korb" },
    note: "Eine Krippe ist ein Futtertrog. Maria wickelte Jesus in Windeln und legte ihn hinein.",
  },
  "Who were watching sheep near Bethlehem?": {
    q: "Wer passte bei Betlehem nachts auf die Schafe auf?",
    a: { "Shepherds": "Hirten", "Fishermen": "Fischer", "Kings": "Könige" },
    note: "Die Hirten waren nachts draußen auf dem Feld und hüteten ihre Herde.",
  },
  "What led the wise men toward Jesus?": {
    q: "Was zeigte den Weisen den Weg zu Jesus?",
    a: { "A star": "Ein Stern", "A rainbow": "Ein Regenbogen", "A kite": "Ein Drachen" },
    note: "Der Stern zog vor ihnen her bis zu dem Ort, wo das Kind war.",
  },
  "Which gift did the wise men bring?": {
    q: "Welches Geschenk brachten die Weisen für Jesus mit?",
    a: { "Gold": "Gold", "A teddy bear": "Einen Teddybären", "A bicycle": "Ein Fahrrad" },
    note: "Die Weisen brachten Gold, Weihrauch und Myrrhe.",
  },
  "Which town did Jesus grow up in?": {
    q: "In welcher Stadt ist Jesus aufgewachsen?",
    a: { "Nazareth": "In Nazaret", "Jericho": "In Jericho", "Bethlehem": "In Betlehem" },
    note: "Jesus wuchs in Nazaret auf.",
  },
  "How old was Jesus when his family visited Jerusalem for the feast?": {
    q: "Wie alt war Jesus, als er mit seinen Eltern zum Fest nach Jerusalem ging?",
    a: { "Twelve": "Zwölf Jahre", "Two": "Zwei Jahre", "Twenty": "Zwanzig Jahre" },
    note: "Lukas berichtet, dass Jesus bei diesem Besuch zwölf Jahre alt war.",
  },
  "After Jesus was baptized, where did a voice come from?": {
    q: "Woher kam die Stimme, nachdem Jesus getauft worden war?",
    a: { "The sky": "Vom Himmel", "A boat": "Aus einem Boot", "A cave": "Aus einer Höhle" },
    note: "Eine Stimme vom Himmel nannte Jesus seinen geliebten Sohn.",
  },
  "What were Peter and Andrew doing when Jesus called them?": {
    q: "Was machten Petrus und Andreas gerade, als Jesus sie rief?",
    a: { "Fishing": "Sie fischten", "Baking": "Sie backten Brot", "Painting": "Sie malten" },
    note: "Die beiden Brüder warfen gerade ein Netz in den See, denn sie waren Fischer.",
  },
  "At Cana, what did Jesus turn water into?": {
    q: "Worin verwandelte Jesus bei der Hochzeit in Kana das Wasser?",
    a: { "Wine": "In Wein", "Milk": "In Milch", "Honey": "In Honig" },
    note: "Der Speisemeister kostete das Wasser, das zu gutem Wein geworden war.",
  },
  "What happened when Jesus told the storm to be still?": {
    q: "Was passierte, als Jesus dem Sturm befahl, still zu sein?",
    a: { "It became calm": "Es wurde ganz ruhig", "It started snowing": "Es fing an zu schneien", "A rainbow boat appeared": "Ein Regenbogenboot erschien" },
    note: "Der Wind legte sich und es trat eine große Stille ein.",
  },
  "Who walked on the water toward Jesus?": {
    q: "Wer lief auf dem Wasser zu Jesus hin?",
    a: { "Peter": "Petrus", "Noah": "Noah", "Solomon": "Salomo" },
    note: "Petrus stieg aus dem Boot und ging auf dem Wasser auf Jesus zu.",
  },
  "What food did a boy have before Jesus fed the crowd?": {
    q: "Welches Essen hatte ein Junge dabei, bevor Jesus alle satt machte?",
    a: { "Bread and fish": "Brot und Fisch", "Cake and sweets": "Kuchen und Bonbons", "Eggs and cheese": "Eier und Käse" },
    note: "Der Junge hatte fünf Gerstenbrote und zwei Fische.",
  },
  "After five loaves fed a crowd, how many baskets were filled?": {
    q: "Wie viele Körbe wurden nach dem Essen mit den Resten gefüllt?",
    a: { "Twelve": "Zwölf", "Two": "Zwei", "One": "Einer" },
    note: "Sie füllten zwölf Körbe mit den übrig gebliebenen Stücken der fünf Brote.",
  },
  "What did Zacchaeus climb to see Jesus?": {
    q: "Worauf kletterte Zachäus, um Jesus zu sehen?",
    a: { "A tree": "Auf einen Baum", "A ladder": "Auf eine Leiter", "A mountain": "Auf einen Berg" },
    note: "Zachäus stieg auf einen Maulbeerfeigenbaum, weil Jesus dort vorbeikam.",
  },
  "Who did Jesus say could come to him?": {
    q: "Wer durfte laut Jesus zu ihm kommen?",
    a: { "Little children": "Die Kinder", "Only kings": "Nur Könige", "Only tall people": "Nur große Erwachsene" },
    note: "Jesus sagte zu den Jüngern: Lasst die Kinder zu mir kommen!",
  },
  "What did Jesus teach us to do for our enemies?": {
    q: "Wie sollen wir nach Jesu Worten sogar unsere Feinde behandeln?",
    a: { "Love them": "Sie lieben", "Hide their shoes": "Ihre Schuhe verstecken", "Call them names": "Sie beschimpfen" },
    note: "Jesus lehrte die Menschen, ihre Feinde zu lieben und für sie zu beten.",
  },
  "In Jesus’ story, where did a wise man build his house?": {
    q: "Worauf baute der kluge Mann in Jesu Geschichte sein Haus?",
    a: { "On rock": "Auf Felsen", "On sand": "Auf Sand", "On snow": "Auf Schnee" },
    note: "Wer auf Jesu Worte hört und danach handelt, gleicht einem klugen Baumeister auf festem Fels.",
  },
  "What tiny seed did Jesus compare God’s kingdom to?": {
    q: "Mit welchem winzigen Samenkorn verglich Jesus das Reich Gottes?",
    a: { "A mustard seed": "Mit einem Senfkorn", "A pumpkin seed": "Mit einem Kürbiskern", "A coconut": "Mit einer Kokosnuss" },
    note: "Jesus beschrieb Gottes Reich mit einem kleinen Senfkorn, das ganz groß wächst.",
  },
  "In Jesus’ story, what animal did the shepherd go to find?": {
    q: "Welches Tier suchte der Hirte in Jesu Geschichte?",
    a: { "A lost sheep": "Ein verlorenes Schaf", "A lost camel": "Ein verlorenes Kamel", "A lost parrot": "Einen verlorenen Papagei" },
    note: "Der gute Hirte ging los, bis er das verlorene Schaf wiederfand.",
  },
  "In Jesus’ story, what did a woman light to find her lost coin?": {
    q: "Was zündete die Frau in Jesu Geschichte an, um ihre verlorene Münze zu finden?",
    a: { "A lamp": "Eine Lampe", "A campfire": "Ein Lagerfeuer", "A birthday candle": "Eine Geburtstagskerze" },
    note: "Sie zündete eine Lampe an, fegte das Haus und suchte überall gründlich.",
  },
  "Who helped the hurt traveler in Jesus’ story?": {
    q: "Wer half dem verletzten Mann in Jesu bekannter Geschichte?",
    a: { "A Samaritan": "Ein Samariter", "A king": "Ein König", "A fisherman": "Ein Fischer" },
    note: "Der Samariter hatte Mitleid und kümmerte sich liebevoll um den Verletzten.",
  },
  "What did Jesus ride into Jerusalem?": {
    q: "Auf welchem Tier ritt Jesus nach Jerusalem hinein?",
    a: { "A young donkey": "Auf einem jungen Esel", "A horse": "Auf einem Pferd", "An elephant": "Auf einem Elefanten" },
    note: "Jesus fand einen jungen Esel und ritt auf ihm in die Stadt.",
  },
  "What did the crowd take to welcome Jesus?": {
    q: "Was hielten die Menschen in den Händen, um Jesus zu begrüßen?",
    a: { "Palm branches": "Palmzweige", "Umbrellas": "Regenschirme", "Balloons": "Luftballons" },
    note: "Die Leute nahmen Palmzweige und zogen Jesus jubelnd entgegen.",
  },
  "What did Jesus wash for his disciples?": {
    q: "Was wusch Jesus seinen Jüngern?",
    a: { "Their feet": "Ihre Füße", "Their hats": "Ihre Hüte", "Their boats": "Ihre Boote" },
    note: "Jesus goss Wasser in eine Schüssel und wusch seinen Jüngern die Füße.",
  },
  "Who said, “My Lord and my God!” to Jesus?": {
    q: "Wer sagte zu Jesus: „Mein Herr und mein Gott!“?",
    a: { "Thomas": "Thomas", "Moses": "Mose", "Noah": "Noah" },
    note: "Thomas antwortete dem auferstandenen Jesus: „Mein Herr und mein Gott!“",
  },
  "What did Jesus have ready by the sea for breakfast?": {
    q: "Was hielt Jesus am Ufer des Sees zum Frühstück bereit?",
    a: { "Bread and fish": "Brot und Fisch", "Pancakes": "Pfannkuchen", "Porridge": "Haferbrei" },
    note: "Die Jünger sahen am Ufer ein Kohlenfeuer mit Fisch darauf und Brot.",
  },
  "Who sang and prayed in prison at midnight?": {
    q: "Wer betete und sang um Mitternacht im Gefängnis?",
    a: { "Paul and Silas": "Paulus und Silas", "Peter and Andrew": "Petrus und Andreas", "Moses and Aaron": "Mose und Aaron" },
    note: "Paulus und Silas beteten und sangen Loblieder, und die Mitgefangenen hörten ihnen zu.",
  },
  "Which of these is a fruit of the Spirit?": {
    q: "Was davon ist eine Frucht des Heiligen Geistes?",
    a: { "Kindness": "Freundlichkeit", "Grumbling": "Meckern", "Boasting": "Angeben" },
    note: "Freundlichkeit gehört zusammen mit Liebe und Freude zur Frucht des Geistes.",
  },
};

const clues = {
  // --- People & Places (answers and options) ---
  "Adam": "Adam",
  "Noah": "Noah",
  "Abraham": "Abraham",
  "Moses": "Mose",
  "Eve": "Eva",
  "Sarah": "Sara",
  "Ruth": "Rut",
  "Miriam": "Mirjam",
  "Jonah": "Jona",
  "Jacob": "Jakob",
  "Joseph": "Josef",
  "David": "David",
  "Rebekah": "Rebekka",
  "Esther": "Ester",
  "Isaac": "Isaak",
  "Esau": "Esau",
  "Joshua": "Josua",
  "Samuel": "Samuel",
  "Joseph (Jacob’s son)": "Josef (Jakobs Sohn)",
  "Daniel": "Daniel",
  "Aaron": "Aaron",
  "Deborah": "Debora",
  "Caleb": "Kaleb",
  "Gideon": "Gideon",
  "Solomon": "Salomo",
  "Saul": "Saul",
  "Elijah": "Elija",
  "Mary (Jesus’ mother)": "Maria (Jesu Mutter)",
  "Elizabeth": "Elisabet",
  "Anna": "Hanna",
  "Martha": "Marta",
  "Joseph (Mary’s husband)": "Josef (Marias Mann)",
  "Zechariah": "Zacharias",
  "Simeon": "Simeon",
  "Peter": "Petrus",
  "John the Baptist": "Johannes der Täufer",
  "Andrew": "Andreas",
  "Paul": "Paulus",
  "Nicodemus": "Nikodemus",
  "Mary Magdalene": "Maria Magdalena",
  "Matthew": "Matthäus",
  "John": "Johannes",
  "Jesus": "Jesus",
  "John (son of Zebedee)": "Johannes (Sohn des Zebedäus)",
  "James (son of Zebedee)": "Jakobus (Sohn des Zebedäus)",
  "Zacchaeus": "Zachäus",
  "Eden": "Eden",
  "Canaan": "Kanaan",
  "Moab": "Moab",
  "Egypt": "Ägypten",
  "Mountains of Ararat": "Gebirge Ararat",
  "Mount Sinai": "Berg Sinai",
  "Mount Carmel": "Berg Karmel",
  "Mount of Olives": "Ölberg",
  "Babel": "Babel",
  "Jericho": "Jericho",
  "Nineveh": "Ninive",
  "Bethlehem": "Betlehem",
  "Ur": "Ur",
  "Haran": "Haran",
  "Bethel": "Bethel",
  "Midian": "Midian",
  "Shiloh": "Schilo",
  "Nazareth": "Nazaret",
  "Mount Tabor": "Berg Tabor",
  "Jordan River": "Jordan",
  "Nile River": "Nil",
  "Euphrates River": "Euphrat",
  "Tigris River": "Tigris",
  "Jerusalem": "Jerusalem",
  "Capernaum": "Kapernaum",
  "Cana": "Kana",
  "Mount Ararat": "Berg Ararat",
  "Babylon": "Babylon",
  "Bethany": "Betanien",
  "Emmaus": "Emmaus",
  "Sea of Galilee": "See Genezareth",
  "Dead Sea": "Totes Meer",
  "Red Sea": "Rotes Meer",
  "Mediterranean Sea": "Mittelmeer",
  "Samaria": "Samaria",
  "Galilee": "Galiläa",
  "Judea": "Judäa",
  "Cilicia": "Zilizien",
  "Sychar": "Sychar",
  "Damascus": "Damaskus",
  "Tarsus": "Tarsus",
  "Antioch": "Antiochia",
  "Athens": "Athen",
  "Philippi": "Philippi",
  "Corinth": "Korinth",
  "Ephesus": "Ephesus",
  "Patmos": "Patmos",
  "Malta": "Malta",
  "Cyprus": "Zypern",
  "Crete": "Kreta",

  // --- Hints: 32 Person Mysteries ("Who am I?" / "Wer bin ich?") ---
  // 1. Adam
  "God gave me work in a garden.": "Gott gab mir eine Aufgabe in einem Garten.",
  "I gave names to the animals.": "Ich gab den Tieren ihre Namen.",
  "God formed me from dust and breathed life into me.": "Gott formte mich aus Staub vom Erdboden und hauchte mir Lebensatem ein.",

  // 2. Eve
  "I lived beside the first man.": "Ich lebte an der Seite des ersten Menschen.",
  "My son Seth was born after Abel.": "Nach Abel brachte ich meinen Sohn Set zur Welt.",
  "I was called the mother of all living.": "Ich wurde die Mutter aller Lebenden genannt.",

  // 3. Noah
  "God told me to use wood and pitch for a huge project.": "Gott trug mir auf, für ein riesiges Bauwerk Holz und Pech zu verwenden.",
  "I sent out a dove that returned with an olive leaf.": "Ich ließ eine Taube fliegen, die mit einem Olivenblatt zurückkam.",
  "My family and the animals entered the ark.": "Meine Familie und die Tiere gingen mit mir in die Arche.",

  // 4. Abraham
  "I left Haran when I was seventy-five.": "Im Alter von fünfundsiebzig Jahren zog ich aus Haran fort.",
  "God told me to look up and count the stars.": "Gott forderte mich auf, zum Himmel zu blicken und die Sterne zu zählen.",
  "I was a hundred years old when my son Isaac was born.": "Ich war hundert Jahre alt, als mein Sohn Isaak geboren wurde.",

  // 5. Sarah
  "I heard visitors speaking from the tent door.": "Am Zelteingang hörte ich mit an, was unsere Besucher sagten.",
  "I laughed when I heard I would have a son in old age.": "Ich lachte in mich hinein, als ich hörte, dass ich im hohen Alter noch einen Sohn bekommen sollte.",
  "I was Isaac’s mother.": "Ich war Isaaks Mutter.",

  // 6. Isaac
  "I meditated in a field in the evening.": "Am Abend ging ich hinaus aufs Feld, um nachzudenken und zu beten.",
  "Rebekah became my wife.": "Rebekka wurde meine Frau.",
  "My parents were Abraham and Sarah.": "Meine Eltern waren Abraham und Sara.",

  // 7. Jacob
  "I held my twin brother’s heel when I was born.": "Bei meiner Geburt hielt ich die Ferse meines Zwillingsbruders fest.",
  "I dreamed of angels going up and down a stairway.": "Ich träumte von Engeln, die auf einer Himmelsleiter auf- und niederstiegen.",
  "God gave me the name Israel.": "Gott gab mir den Namen Israel.",

  // 8. Joseph (Jacob’s son)
  "Pharaoh gave me his signet ring.": "Der Pharao steckte mir seinen Siegelring an die Hand.",
  "I stored so much grain that I stopped counting.": "Ich sammelte so viel Getreide, dass man es nicht mehr zählen konnte.",
  "My father gave me a special colorful coat.": "Mein Vater schenkte mir ein besonderes buntes Gewand.",

  // 9. Moses
  "I took off my sandals on holy ground.": "Ich zog meine Sandalen aus, weil ich auf heiligem Boden stand.",
  "My sister watched my basket among the reeds.": "Meine Schwester behütete mein Körbchen im Schilf.",
  "God spoke to me from a burning bush.": "Gott sprach aus einem brennenden Dornbusch zu mir.",

  // 10. Miriam
  "I was a prophetess.": "Ich war eine Prophetin.",
  "The women followed me with tambourines and dancing.": "Die Frauen folgten mir mit Tamburinen im Reigentanz.",
  "I was Aaron’s sister and sang after the sea crossing.": "Ich war Aarons Schwester und sang nach der Rettung am Meer.",

  // 11. Joshua
  "I was Moses’ helper.": "Ich war der Helfer und Diener von Mose.",
  "God told me to be strong and courageous.": "Gott sprach mir zu, stark und mutig zu sein.",
  "I led Israel when Jericho’s walls fell.": "Ich führte Israel an, als die Mauern von Jericho einstürzten.",

  // 12. Ruth
  "I gathered grain in someone else’s field.": "Ich sammelte auf einem fremden Feld Ähren auf.",
  "I chose to stay with Naomi.": "Ich entschied mich, fest bei Noomi zu bleiben.",
  "Boaz married me, and our son was Obed.": "Boas heiratete mich, und unser Sohn hieß Obed.",

  // 13. Samuel
  "My mother brought me a little robe each year.": "Meine Mutter brachte mir jedes Jahr ein kleines Obergewand mit.",
  "I helped Eli when I was a boy.": "Schon als Junge diente ich bei Eli.",
  "I answered God, “Speak, for your servant hears.”": "Ich antwortete Gott: „Rede, denn dein Diener hört.“",

  // 14. David
  "I played the harp for King Saul.": "Ich spielte auf der Harfe für König Saul.",
  "I chose five smooth stones from a brook.": "Ich suchte mir fünf glatte Steine aus einem Bach.",
  "I faced Goliath with a sling.": "Ich trat Goliat mit einer Schleuder entgegen.",

  // 15. Solomon
  "God appeared to me in a dream.": "Gott erschien mir nachts in einem Traum.",
  "I asked for an understanding heart to judge the people.": "Ich bat um ein hörendes, verständiges Herz, um das Volk gerecht zu regieren.",
  "God chose me, David’s son, to build his house.": "Gott erwählte mich, Davids Sohn, um seinen Tempel zu bauen.",

  // 16. Daniel
  "I asked for vegetables and water instead of royal food.": "Ich bat um Gemüse und Wasser anstelle der königlichen Speisen.",
  "I prayed three times a day.": "Ich betete dreimal am Tag zu meinem Gott.",
  "God’s angel shut the lions’ mouths when I was in their den.": "Gottes Engel verschloss den Löwen den Rachen, als ich in der Löwengrube war.",

  // 17. Mary (Jesus’ mother)
  "I visited a relative in the hill country.": "Ich besuchte eine Verwandte im Bergland.",
  "Gabriel told me I would have a son.": "Der Engel Gabriel kündigte mir an, dass ich einen Sohn bekommen würde.",
  "I laid baby Jesus in a manger.": "Ich legte das neugeborene Jesuskind in eine Krippe.",

  // 18. Joseph (Mary’s husband)
  "An angel guided me in a dream.": "Ein Engel wies mir im Traum den Weg.",
  "I took my family to Egypt during the night.": "Ich brach noch in der Nacht mit meiner Familie nach Ägypten auf.",
  "I took Mary as my wife and named her baby Jesus.": "Ich nahm Maria als meine Frau zu mir und gab ihrem Kind den Namen Jesus.",

  // 19. John the Baptist
  "My food included locusts and wild honey.": "Ich ernährte mich von Heuschrecken und wildem Honig.",
  "I wore clothing made from camel’s hair.": "Ich trug ein Gewand aus Kamelhaar.",
  "I baptized Jesus in the Jordan.": "Ich taufte Jesus im Jordan.",

  // 20. Elizabeth
  "I was a descendant of Aaron.": "Ich war eine Nachkommin Aarons.",
  "My baby leaped when Mary greeted me.": "Mein Kind hüpfte vor Freude in meinem Bauch, als Maria mich begrüßte.",
  "I said that my son should be named John.": "Ich erklärte, dass mein Sohn Johannes heißen soll.",

  // 21. Zechariah
  "I served as a priest and was chosen to burn incense.": "Ich diente als Priester und wurde durchs Los bestimmt, das Räucheropfer darzubringen.",
  "Gabriel told me I would be unable to speak for a time.": "Gabriel sagte mir, dass ich eine Zeit lang stumm bleiben würde.",
  "I wrote “His name is John,” and then could speak again.": "Ich schrieb: „Johannes ist sein Name“, und sofort konnte ich wieder reden.",

  // 22. Simeon
  "The Holy Spirit was upon me.": "Der Heilige Geist ruhte auf mir.",
  "I was promised I would see the Lord’s Christ before I died.": "Mir war versprochen worden, dass ich vor meinem Tod den Messias des Herrn sehen würde.",
  "I held baby Jesus in the temple and praised God.": "Ich nahm das Jesuskind im Tempel in meine Arme und lobte Gott.",

  // 23. Anna
  "I was a prophetess from the tribe of Asher.": "Ich war eine Prophetin aus dem Stamm Ascher.",
  "I worshiped with fasting and prayer night and day.": "Ich diente Gott Tag und Nacht im Tempel mit Fasten und Beten.",
  "I thanked God and spoke about baby Jesus to those waiting for redemption.": "Ich pries Gott und sprach über das Jesuskind zu allen, die auf Erlösung warteten.",

  // 24. Peter
  "Jesus gave me the name Cephas.": "Jesus gab mir den Beinamen Kephas.",
  "I stepped out of a boat and walked toward Jesus.": "Ich stieg aus dem Boot aufs Wasser und ging auf Jesus zu.",
  "I was a fisherman whose brother was Andrew.": "Ich war ein Fischer, und mein Bruder hieß Andreas.",

  // 25. Andrew
  "I first heard John speak about Jesus.": "Ich hörte zuerst Johannes den Täufer über Jesus sprechen.",
  "I told Jesus about a boy with five loaves and two fish.": "Ich machte Jesus auf einen Jungen mit fünf Broten und zwei Fischen aufmerksam.",
  "I brought my brother Simon to Jesus.": "Ich führte meinen Bruder Simon zu Jesus.",

  // 26. Jesus
  "I calmed a storm by speaking to the wind and sea.": "Ich stillte einen Sturm, indem ich dem Wind und dem See gebot.",
  "I fed a large crowd with five loaves and two fish.": "Ich machte mit fünf Broten und zwei Fischen eine große Volksmenge satt.",
  "Mary wrapped me in cloths and laid me in a manger.": "Maria wickelte mich in Windeln und legte mich in eine Krippe.",

  // 27. John (son of Zebedee)
  "Jesus called my brother and me “Sons of Thunder.”": "Jesus gab meinem Bruder und mir den Beinamen „Donnersöhne“.",
  "I was with Peter when a man unable to walk asked for help at the temple.": "Ich war mit Petrus zusammen, als ein Gelähmter am Tempeltor um eine Gabe bat.",
  "My brother was James, and our father was Zebedee.": "Mein Bruder war Jakobus, und unser Vater hieß Zebedäus.",

  // 28. Matthew
  "I was sitting at a tax office.": "Ich saß am Zollhaus bei meiner Arbeit.",
  "Jesus told me to follow him, and I got up.": "Jesus sagte zu mir: „Folge mir nach!“, und ich stand auf.",
  "My name appears in the apostles’ list with the words “the tax collector.”": "In der Liste der Apostel steht bei meinem Namen der Zusatz „der Zöllner“.",

  // 29. Zacchaeus
  "I was wealthy and a chief tax collector.": "Ich war wohlhabend und ein oberster Zöllner.",
  "I could not see past the crowd because I was short.": "Weil ich klein war, konnte ich wegen der Menschenmenge nichts sehen.",
  "I climbed a sycamore tree to see Jesus.": "Ich kletterte auf einen Maulbeerfeigenbaum, um Jesus zu sehen.",

  // 30. Martha
  "I welcomed Jesus into my home.": "Ich nahm Jesus gastfreundlich in mein Haus auf.",
  "I was busy with serving while my sister listened.": "Ich machte mir viel Mühe mit dem Bewirten, während meine Schwester zuhörte.",
  "Jesus said my name twice and told me I was worried about many things.": "Jesus rief meinen Namen zweimal und sagte, dass ich mir um vieles Sorgen mache.",

  // 31. Mary Magdalene
  "I was among women who supported Jesus’ ministry.": "Ich gehörte zu den Frauen, die Jesus und seine Jünger unterstützten.",
  "I came to the tomb early while it was still dark.": "Ich kam früh am Morgen zum Grab, als es noch dunkel war.",
  "I told the disciples, “I have seen the Lord!”": "Ich verkündete den Jüngern: „Ich habe den Herrn gesehen!“",

  // 32. Paul
  "I was from Tarsus.": "Ich stammte aus der Stadt Tarsus.",
  "Ananias came to help me after I lost my sight.": "Hananias kam zu mir, um mir zu helfen, nachdem ich mein Augenlicht verloren hatte.",
  "On the way to Damascus, I heard Jesus call me Saul.": "Auf dem Weg nach Damaskus hörte ich, wie Jesus mich „Saulus“ rief.",

  // --- Hints: 32 Place Mysteries ("Where am I?" / "Wo bin ich?") ---
  // 33. Eden
  "A river watered a garden here.": "Hier bewässerte ein Strom den Garten.",
  "The tree of life was in the middle of its garden.": "Mitten im Garten stand hier der Baum des Lebens.",
  "God planted the garden here and put the first man in it.": "Gott legte hier einen Garten an und setzte den ersten Menschen hinein.",

  // 34. Mountains of Ararat
  "A ship came to rest here.": "Hier kam ein großes Schiff zur Ruhe.",
  "This happened in the seventh month, on the seventeenth day.": "Das geschah im siebten Monat, am siebzehnten Tag.",
  "Noah’s ark rested on these mountains after the flood.": "Auf diesem Gebirge setzte Noahs Arche nach der Sintflut auf.",

  // 35. Babel
  "Builders used bricks and tar here.": "Hier verwendeten die Bauleute Ziegel als Steine und Erdpech als Mörtel.",
  "People planned a tower reaching toward the sky.": "Hier wollten die Menschen einen Turm bauen, dessen Spitze bis in den Himmel reicht.",
  "God confused the builders’ language here.": "Hier verwirrte Gott die Sprache der Bauleute.",

  // 36. Ur
  "Terah’s family set out from here.": "Von hier brach die Familie Terachs auf.",
  "Their planned destination was Canaan.": "Ihr geplantes Reiseziel war das Land Kanaan.",
  "God brought Abram out of this city of the Chaldeans.": "Aus dieser Stadt der Chaldäer führte Gott Abram heraus.",

  // 37. Canaan
  "Spies brought back a bunch of grapes from this land.": "Aus diesem Land brachten Kundschafter eine riesige Weintraube zurück.",
  "Abram and Sarai entered this land after leaving Haran.": "In dieses Land zogen Abram und Sarai, nachdem sie Haran verlassen hatten.",
  "God promised this land to Abram’s descendants.": "Dieses Land versprach Gott den Nachkommen Abrams.",

  // 38. Bethel
  "Its earlier name was Luz.": "Früher hieß dieser Ort Lus.",
  "Jacob set up a stone pillar here.": "Hier stellte Jakob einen Stein als Gedenkstein auf.",
  "Jacob named this place after dreaming of angels on a stairway.": "Jakob gab diesem Ort seinen Namen, nachdem er hier von Engeln auf der Himmelsleiter geträumt hatte.",

  // 39. Egypt
  "People traveled here to buy grain during a famine.": "Während einer Hungersnot reisten Menschen hierher, um Getreide zu kaufen.",
  "Joseph became a ruler in this land.": "In diesem Land wurde Josef zum mächtigen Verwalter erhoben.",
  "Moses led the Israelites out of this land.": "Aus diesem Land führte Mose die Israeliten heraus.",

  // 40. Midian
  "Moses stopped here after fleeing Pharaoh.": "Hier ließ sich Mose nieder, nachdem er vor dem Pharao geflohen war.",
  "He helped a priest’s daughters water their flock here.": "Hier half er den Töchtern eines Priesters, ihre Herde zu tränken.",
  "This was the land where Moses married Zipporah.": "In diesem Land heiratete Mose Zippora.",

  // 41. Mount Sinai
  "Israel camped before this mountain.": "Vor diesem Berg schlug das Volk Israel sein Lager auf.",
  "There was thunder, lightning, and a thick cloud here.": "Hier gab es Donner, Blitze und eine dichte Wolke.",
  "God called Moses to the top of this mountain.": "Auf den Gipfel dieses Berges rief Gott Mose hinauf.",

  // 42. Jericho
  "Rahab hid two spies here.": "Hier versteckte Rahab zwei Kundschafter.",
  "The people marched around this city.": "Um diese Stadt zog das Volk Israel mehrmals herum.",
  "Its wall fell when the people shouted.": "Ihre Stadtmauer stürzte ein, als das Volk laut rief.",

  // 43. Jordan River
  "The Israelites crossed it on dry ground.": "Die Israeliten durchquerten diesen Fluss trockenen Fußes.",
  "Naaman washed in it seven times.": "Naaman tauchte hier siebenmal im Wasser unter.",
  "John baptized Jesus in this river.": "In diesem Fluss taufte Johannes Jesus.",

  // 44. Shiloh
  "Hannah’s family worshiped here each year.": "Hierher zog Hannas Familie jedes Jahr, um Gott anzubeten.",
  "The tent of meeting was set up here.": "Hier wurde das Zelt der Begegnung aufgestellt.",
  "Hannah brought young Samuel here to Eli.": "Hierher brachte Hanna den kleinen Samuel zum Priester Eli.",

  // 45. Bethlehem
  "Naomi and Ruth arrived here at the start of the barley harvest.": "Hier kamen Noomi und Rut zu Beginn der Gerstenernte an.",
  "David’s father Jesse lived here.": "Hier wohnte Davids Vater Isai.",
  "Jesus was born here in Judea.": "Hier in Judäa wurde Jesus geboren.",

  // 46. Jerusalem
  "David called its stronghold David’s city.": "David nannte die Burg hier „Stadt Davids“.",
  "Solomon built the temple here.": "Hier baute König Salomo den Tempel.",
  "The child Jesus stayed in this city and was found in the temple.": "In dieser Stadt blieb der zwölfjährige Jesus zurück und wurde im Tempel gefunden.",

  // 47. Mount Carmel
  "King Ahab gathered the prophets here.": "Hier ließ König Ahab die Propheten versammeln.",
  "Elijah repaired an altar here.": "Hier baute Elija einen zerstörten Altar des Herrn wieder auf.",
  "Fire from the Lord fell after Elijah prayed on this mountain.": "Auf diesem Berg fiel nach Elijas Gebet Feuer vom Herrn herab.",

  // 48. Nineveh
  "It took three days to go through this great city.": "Man brauchte drei Tage, um diese riesige Stadt zu durchqueren.",
  "Its people believed God and put on sackcloth.": "Die Menschen hier glaubten Gott, kehrten um und zogen Trauergewänder an.",
  "Jonah was sent to preach to this great city.": "In diese große Stadt wurde Jona gesandt, um zu predigen.",

  // 49. Nazareth
  "Gabriel was sent to a city in Galilee.": "In diese Stadt in Galiläa wurde der Engel Gabriel gesandt.",
  "Mary and Joseph returned here after taking Jesus to the temple.": "Hierher kehrten Maria und Josef zurück, nachdem sie Jesus im Tempel dargestellt hatten.",
  "Jesus grew up here and was called a Nazarene.": "Hier wuchs Jesus auf und wurde deshalb Nazarener genannt.",

  // 50. Cana
  "A celebration here ran short of wine.": "Bei einem Fest ging hier der Wein aus.",
  "There were six stone water jars here.": "Hier standen sechs steinerne Wasserkrüge.",
  "Jesus turned water into wine at a wedding here.": "Hier verwandelte Jesus auf einer Hochzeit Wasser in Wein.",

  // 51. Capernaum
  "Jesus lived here after leaving Nazareth.": "Hier wohnte Jesus, nachdem er Nazaret verlassen hatte.",
  "Four people brought a man unable to walk to Jesus here.": "Hier brachten vier Männer einen Gelähmten zu Jesus.",
  "They lowered the man through a roof in this town.": "In dieser Stadt ließen sie den Mann auf seiner Matte durch das Dach hinab.",

  // 52. Sea of Galilee
  "Jesus called fishermen beside this water.": "Am Ufer dieses Gewässers berief Jesus Fischer in seine Nachfolge.",
  "A storm terrified the disciples on this lake.": "Auf diesem See versetzte ein heftiger Sturm die Jünger in Angst.",
  "Simon and Andrew were fishing here when Jesus called them.": "Hier fischten Simon und Andreas, als Jesus sie rief.",

  // 53. Bethany
  "This village was near Jerusalem.": "Dieses Dorf lag ganz in der Nähe von Jerusalem.",
  "Martha and Mary lived here.": "Hier lebten die Schwestern Marta und Maria.",
  "Jesus called Lazarus out of his tomb here.": "Hier rief Jesus Lazarus aus dem Grab heraus.",

  // 54. Samaria
  "Jesus traveled through this region.": "Durch dieses Gebiet zog Jesus auf seiner Reise.",
  "Many people here believed after a woman spoke about Jesus.": "Viele Menschen kamen hier zum Glauben, nachdem eine Frau von Jesus erzählt hatte.",
  "Philip preached about Christ in a city of this region.": "In einer Stadt dieser Gegend verkündete Philippus Christus.",

  // 55. Sychar
  "It was near land Jacob gave to Joseph.": "Dieser Ort lag nahe bei dem Feld, das Jakob seinem Sohn Josef gegeben hatte.",
  "Jacob’s well was here.": "Hier befand sich der Jakobsbrunnen.",
  "Jesus spoke with a Samaritan woman at its well.": "Am Brunnen dieser Stadt sprach Jesus mit einer samaritischen Frau.",

  // 56. Emmaus
  "Two travelers headed to this village from Jerusalem.": "Zwei Jünger wanderten von Jerusalem aus in dieses Dorf.",
  "Jesus walked with them, but they did not recognize him.": "Jesus ging mit ihnen, doch sie erkannten ihn zunächst nicht.",
  "They recognized Jesus here when he broke bread.": "Hier erkannten sie Jesus, als er mit ihnen das Brot brach.",

  // 57. Damascus
  "A disciple named Ananias lived here.": "Hier wohnte ein Jünger namens Hananias.",
  "A street called Straight was in this city.": "In dieser Stadt gab es eine Straße, die „die Gerade“ hieß.",
  "Saul was traveling here when a light flashed around him.": "Hierher war Saulus unterwegs, als ihn plötzlich ein helles Licht vom Himmel umstrahlte.",

  // 58. Antioch
  "Barnabas brought Saul here to teach.": "Hierher holte Barnabas Saulus, um gemeinsam die Gemeinde zu lehren.",
  "The church here sent out Barnabas and Saul.": "Die Gemeinde an diesem Ort sandte Barnabas und Saulus aus.",
  "The disciples were first called Christians here.": "Hier wurden die Jünger zum ersten Mal „Christen“ genannt.",

  // 59. Tarsus
  "Barnabas went here to look for Saul.": "Hierher reiste Barnabas, um Saulus zu suchen.",
  "Paul described it as a city in Cilicia.": "Paulus beschrieb diesen Ort als eine bedeutende Stadt in Zilizien.",
  "Paul said he was born in this city.": "Paulus sagte, dass er in dieser Stadt geboren wurde.",

  // 60. Philippi
  "Paul met Lydia near a river outside this city.": "Am Fluss vor dieser Stadt begegnete Paulus der Purpurhändlerin Lydia.",
  "Paul and Silas prayed and sang in a prison here.": "Hier beteten und sangen Paulus und Silas um Mitternacht im Gefängnis.",
  "An earthquake opened the prison doors here.": "Hier ließ ein Erdbeben alle Gefängnistüren aufspringen.",

  // 61. Athens
  "Paul saw many idols in this city.": "In dieser Stadt sah Paulus unzählige Götterbilder.",
  "He found an altar marked “To an unknown god.”": "Hier entdeckte er einen Altar mit der Aufschrift: „Einem unbekannten Gott“.",
  "He spoke at the Areopagus in this city.": "In dieser Stadt hielt Paulus seine Rede auf dem Areopag.",

  // 62. Corinth
  "Paul stayed here with Aquila and Priscilla.": "Hier wohnte Paulus bei Aquila und Priszilla.",
  "He worked with them as a tentmaker.": "Hier arbeitete er mit ihnen zusammen als Zeltmacher.",
  "Paul left Athens and came to this city.": "In diese Stadt kam Paulus, nachdem er Athen verlassen hatte.",

  // 63. Patmos
  "John was on this island because of God’s word.": "Auf dieser Insel befand sich Johannes um des Wortes Gottes willen.",
  "John heard a voice like a trumpet while he was here.": "Hier hörte Johannes hinter sich eine mächtige Stimme wie eine Posaune.",
  "John was told here to write to seven churches.": "Hier erhielt Johannes den Auftrag, an sieben Gemeinden zu schreiben.",

  // 64. Malta
  "The people welcomed shipwreck survivors around a fire.": "Hier empfingen die Bewohner die Schiffbrüchigen freundlich an einem wärmenden Feuer.",
  "Publius showed Paul and his companions hospitality here.": "Hier nahm Publius Paulus und seine Begleiter gastfreundlich auf.",
  "Paul shook a viper into a fire here and was unharmed.": "Hier schüttelte Paulus eine Giftschlange ins Feuer ab und blieb unverletzt.",
};

export const BIBLE_CONTENT = { books, trivia, clues };
