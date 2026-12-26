// Three progressively clearer clues. Each reference directly supports its matching clue.
// Verified against the World English Bible at https://ebible.org/engwebp/.
// The game shuffles the choices before presenting them.
export const BIBLE_CLUES = [
  {
    "kind": "person",
    "answer": "Adam",
    "options": [
      "Adam",
      "Noah",
      "Abraham",
      "Moses"
    ],
    "hints": [
      "God gave me work in a garden.",
      "I gave names to the animals.",
      "God formed me from dust and breathed life into me."
    ],
    "refs": [
      "Genesis 2:15",
      "Genesis 2:19-20",
      "Genesis 2:7"
    ]
  },
  {
    "kind": "person",
    "answer": "Eve",
    "options": [
      "Eve",
      "Sarah",
      "Ruth",
      "Miriam"
    ],
    "hints": [
      "I lived beside the first man.",
      "My son Seth was born after Abel.",
      "I was called the mother of all living."
    ],
    "refs": [
      "Genesis 2:22-23",
      "Genesis 4:25",
      "Genesis 3:20"
    ]
  },
  {
    "kind": "person",
    "answer": "Noah",
    "options": [
      "Noah",
      "Moses",
      "Jonah",
      "Abraham"
    ],
    "hints": [
      "God told me to use wood and pitch for a huge project.",
      "I sent out a dove that returned with an olive leaf.",
      "My family and the animals entered the ark."
    ],
    "refs": [
      "Genesis 6:13-14",
      "Genesis 8:10-11",
      "Genesis 7:7-9"
    ]
  },
  {
    "kind": "person",
    "answer": "Abraham",
    "options": [
      "Abraham",
      "Jacob",
      "Joseph",
      "David"
    ],
    "hints": [
      "I left Haran when I was seventy-five.",
      "God told me to look up and count the stars.",
      "I was a hundred years old when my son Isaac was born."
    ],
    "refs": [
      "Genesis 12:4",
      "Genesis 15:5-6",
      "Genesis 21:3-5"
    ]
  },
  {
    "kind": "person",
    "answer": "Sarah",
    "options": [
      "Sarah",
      "Rebekah",
      "Miriam",
      "Esther"
    ],
    "hints": [
      "I heard visitors speaking from the tent door.",
      "I laughed when I heard I would have a son in old age.",
      "I was Isaac’s mother."
    ],
    "refs": [
      "Genesis 18:10",
      "Genesis 18:11-12",
      "Genesis 21:2-3"
    ]
  },
  {
    "kind": "person",
    "answer": "Isaac",
    "options": [
      "Isaac",
      "Jacob",
      "Esau",
      "Joseph"
    ],
    "hints": [
      "I meditated in a field in the evening.",
      "Rebekah became my wife.",
      "My parents were Abraham and Sarah."
    ],
    "refs": [
      "Genesis 24:63",
      "Genesis 24:67",
      "Genesis 21:2-3"
    ]
  },
  {
    "kind": "person",
    "answer": "Jacob",
    "options": [
      "Jacob",
      "Joseph",
      "Joshua",
      "Samuel"
    ],
    "hints": [
      "I held my twin brother’s heel when I was born.",
      "I dreamed of angels going up and down a stairway.",
      "God gave me the name Israel."
    ],
    "refs": [
      "Genesis 25:25-26",
      "Genesis 28:10-12",
      "Genesis 32:28"
    ]
  },
  {
    "kind": "person",
    "answer": "Joseph (Jacob’s son)",
    "options": [
      "Joseph (Jacob’s son)",
      "Daniel",
      "Moses",
      "Joshua"
    ],
    "hints": [
      "Pharaoh gave me his signet ring.",
      "I stored so much grain that I stopped counting.",
      "My father gave me a special colorful coat."
    ],
    "refs": [
      "Genesis 41:41-42",
      "Genesis 41:49",
      "Genesis 37:3"
    ]
  },
  {
    "kind": "person",
    "answer": "Moses",
    "options": [
      "Moses",
      "Aaron",
      "Joshua",
      "Samuel"
    ],
    "hints": [
      "I took off my sandals on holy ground.",
      "My sister watched my basket among the reeds.",
      "God spoke to me from a burning bush."
    ],
    "refs": [
      "Exodus 3:4-5",
      "Exodus 2:3-4",
      "Exodus 3:2-4"
    ]
  },
  {
    "kind": "person",
    "answer": "Miriam",
    "options": [
      "Miriam",
      "Deborah",
      "Ruth",
      "Esther"
    ],
    "hints": [
      "I was a prophetess.",
      "The women followed me with tambourines and dancing.",
      "I was Aaron’s sister and sang after the sea crossing."
    ],
    "refs": [
      "Exodus 15:20",
      "Exodus 15:20",
      "Exodus 15:20-21"
    ]
  },
  {
    "kind": "person",
    "answer": "Joshua",
    "options": [
      "Joshua",
      "Caleb",
      "Moses",
      "Gideon"
    ],
    "hints": [
      "I was Moses’ helper.",
      "God told me to be strong and courageous.",
      "I led Israel when Jericho’s walls fell."
    ],
    "refs": [
      "Exodus 24:13",
      "Joshua 1:6-9",
      "Joshua 6:16-20"
    ]
  },
  {
    "kind": "person",
    "answer": "Ruth",
    "options": [
      "Ruth",
      "Esther",
      "Sarah",
      "Deborah"
    ],
    "hints": [
      "I gathered grain in someone else’s field.",
      "I chose to stay with Naomi.",
      "Boaz married me, and our son was Obed."
    ],
    "refs": [
      "Ruth 2:2-3",
      "Ruth 1:16",
      "Ruth 4:13-17"
    ]
  },
  {
    "kind": "person",
    "answer": "Samuel",
    "options": [
      "Samuel",
      "David",
      "Solomon",
      "Daniel"
    ],
    "hints": [
      "My mother brought me a little robe each year.",
      "I helped Eli when I was a boy.",
      "I answered God, “Speak, for your servant hears.”"
    ],
    "refs": [
      "1 Samuel 2:18-19",
      "1 Samuel 3:1",
      "1 Samuel 3:10"
    ]
  },
  {
    "kind": "person",
    "answer": "David",
    "options": [
      "David",
      "Saul",
      "Solomon",
      "Gideon"
    ],
    "hints": [
      "I played the harp for King Saul.",
      "I chose five smooth stones from a brook.",
      "I faced Goliath with a sling."
    ],
    "refs": [
      "1 Samuel 16:23",
      "1 Samuel 17:40",
      "1 Samuel 17:49-50"
    ]
  },
  {
    "kind": "person",
    "answer": "Solomon",
    "options": [
      "Solomon",
      "Saul",
      "David",
      "Daniel"
    ],
    "hints": [
      "God appeared to me in a dream.",
      "I asked for an understanding heart to judge the people.",
      "God chose me, David’s son, to build his house."
    ],
    "refs": [
      "1 Kings 3:5",
      "1 Kings 3:9",
      "1 Kings 5:5"
    ]
  },
  {
    "kind": "person",
    "answer": "Daniel",
    "options": [
      "Daniel",
      "Joseph (Jacob’s son)",
      "Jonah",
      "Elijah"
    ],
    "hints": [
      "I asked for vegetables and water instead of royal food.",
      "I prayed three times a day.",
      "God’s angel shut the lions’ mouths when I was in their den."
    ],
    "refs": [
      "Daniel 1:11-12",
      "Daniel 6:10",
      "Daniel 6:21-22"
    ]
  },
  {
    "kind": "person",
    "answer": "Mary (Jesus’ mother)",
    "options": [
      "Mary (Jesus’ mother)",
      "Elizabeth",
      "Anna",
      "Martha"
    ],
    "hints": [
      "I visited a relative in the hill country.",
      "Gabriel told me I would have a son.",
      "I laid baby Jesus in a manger."
    ],
    "refs": [
      "Luke 1:39-40",
      "Luke 1:26-31",
      "Luke 2:6-7"
    ]
  },
  {
    "kind": "person",
    "answer": "Joseph (Mary’s husband)",
    "options": [
      "Joseph (Mary’s husband)",
      "Zechariah",
      "Simeon",
      "Peter"
    ],
    "hints": [
      "An angel guided me in a dream.",
      "I took my family to Egypt during the night.",
      "I took Mary as my wife and named her baby Jesus."
    ],
    "refs": [
      "Matthew 1:20",
      "Matthew 2:13-14",
      "Matthew 1:24-25"
    ]
  },
  {
    "kind": "person",
    "answer": "John the Baptist",
    "options": [
      "John the Baptist",
      "Peter",
      "Andrew",
      "Paul"
    ],
    "hints": [
      "My food included locusts and wild honey.",
      "I wore clothing made from camel’s hair.",
      "I baptized Jesus in the Jordan."
    ],
    "refs": [
      "Matthew 3:4",
      "Matthew 3:4",
      "Matthew 3:13-17"
    ]
  },
  {
    "kind": "person",
    "answer": "Elizabeth",
    "options": [
      "Elizabeth",
      "Mary (Jesus’ mother)",
      "Anna",
      "Martha"
    ],
    "hints": [
      "I was a descendant of Aaron.",
      "My baby leaped when Mary greeted me.",
      "I said that my son should be named John."
    ],
    "refs": [
      "Luke 1:5",
      "Luke 1:41-44",
      "Luke 1:57-60"
    ]
  },
  {
    "kind": "person",
    "answer": "Zechariah",
    "options": [
      "Zechariah",
      "Simeon",
      "Joseph (Mary’s husband)",
      "Andrew"
    ],
    "hints": [
      "I served as a priest and was chosen to burn incense.",
      "Gabriel told me I would be unable to speak for a time.",
      "I wrote “His name is John,” and then could speak again."
    ],
    "refs": [
      "Luke 1:8-9",
      "Luke 1:19-20",
      "Luke 1:63-64"
    ]
  },
  {
    "kind": "person",
    "answer": "Simeon",
    "options": [
      "Simeon",
      "Zechariah",
      "Nicodemus",
      "Peter"
    ],
    "hints": [
      "The Holy Spirit was upon me.",
      "I was promised I would see the Lord’s Christ before I died.",
      "I held baby Jesus in the temple and praised God."
    ],
    "refs": [
      "Luke 2:25",
      "Luke 2:26",
      "Luke 2:27-28"
    ]
  },
  {
    "kind": "person",
    "answer": "Anna",
    "options": [
      "Anna",
      "Elizabeth",
      "Martha",
      "Mary Magdalene"
    ],
    "hints": [
      "I was a prophetess from the tribe of Asher.",
      "I worshiped with fasting and prayer night and day.",
      "I thanked God and spoke about baby Jesus to those waiting for redemption."
    ],
    "refs": [
      "Luke 2:36",
      "Luke 2:37",
      "Luke 2:38"
    ]
  },
  {
    "kind": "person",
    "answer": "Peter",
    "options": [
      "Peter",
      "Andrew",
      "Matthew",
      "Paul"
    ],
    "hints": [
      "Jesus gave me the name Cephas.",
      "I stepped out of a boat and walked toward Jesus.",
      "I was a fisherman whose brother was Andrew."
    ],
    "refs": [
      "John 1:42",
      "Matthew 14:28-29",
      "Matthew 4:18"
    ]
  },
  {
    "kind": "person",
    "answer": "Andrew",
    "options": [
      "Andrew",
      "Peter",
      "John",
      "Matthew"
    ],
    "hints": [
      "I first heard John speak about Jesus.",
      "I told Jesus about a boy with five loaves and two fish.",
      "I brought my brother Simon to Jesus."
    ],
    "refs": [
      "John 1:35-40",
      "John 6:8-9",
      "John 1:40-42"
    ]
  },
  {
    "kind": "person",
    "answer": "Jesus",
    "options": [
      "Jesus",
      "Moses",
      "Elijah",
      "John the Baptist"
    ],
    "hints": [
      "I calmed a storm by speaking to the wind and sea.",
      "I fed a large crowd with five loaves and two fish.",
      "Mary wrapped me in cloths and laid me in a manger."
    ],
    "refs": [
      "Mark 4:39",
      "Matthew 14:17-21",
      "Luke 2:7"
    ]
  },
  {
    "kind": "person",
    "answer": "John (son of Zebedee)",
    "options": [
      "John (son of Zebedee)",
      "James (son of Zebedee)",
      "Peter",
      "Andrew"
    ],
    "hints": [
      "Jesus called my brother and me “Sons of Thunder.”",
      "I was with Peter when a man unable to walk asked for help at the temple.",
      "My brother was James, and our father was Zebedee."
    ],
    "refs": [
      "Mark 3:17",
      "Acts 3:1-3",
      "Matthew 4:21"
    ]
  },
  {
    "kind": "person",
    "answer": "Matthew",
    "options": [
      "Matthew",
      "Zacchaeus",
      "Peter",
      "Andrew"
    ],
    "hints": [
      "I was sitting at a tax office.",
      "Jesus told me to follow him, and I got up.",
      "My name appears in the apostles’ list with the words “the tax collector.”"
    ],
    "refs": [
      "Matthew 9:9",
      "Matthew 9:9",
      "Matthew 10:3"
    ]
  },
  {
    "kind": "person",
    "answer": "Zacchaeus",
    "options": [
      "Zacchaeus",
      "Matthew",
      "Nicodemus",
      "Paul"
    ],
    "hints": [
      "I was wealthy and a chief tax collector.",
      "I could not see past the crowd because I was short.",
      "I climbed a sycamore tree to see Jesus."
    ],
    "refs": [
      "Luke 19:2",
      "Luke 19:3",
      "Luke 19:4-5"
    ]
  },
  {
    "kind": "person",
    "answer": "Martha",
    "options": [
      "Martha",
      "Mary Magdalene",
      "Elizabeth",
      "Anna"
    ],
    "hints": [
      "I welcomed Jesus into my home.",
      "I was busy with serving while my sister listened.",
      "Jesus said my name twice and told me I was worried about many things."
    ],
    "refs": [
      "Luke 10:38",
      "Luke 10:39-40",
      "Luke 10:41"
    ]
  },
  {
    "kind": "person",
    "answer": "Mary Magdalene",
    "options": [
      "Mary Magdalene",
      "Martha",
      "Elizabeth",
      "Anna"
    ],
    "hints": [
      "I was among women who supported Jesus’ ministry.",
      "I came to the tomb early while it was still dark.",
      "I told the disciples, “I have seen the Lord!”"
    ],
    "refs": [
      "Luke 8:1-3",
      "John 20:1",
      "John 20:18"
    ]
  },
  {
    "kind": "person",
    "answer": "Paul",
    "options": [
      "Paul",
      "Peter",
      "John (son of Zebedee)",
      "Andrew"
    ],
    "hints": [
      "I was from Tarsus.",
      "Ananias came to help me after I lost my sight.",
      "On the way to Damascus, I heard Jesus call me Saul."
    ],
    "refs": [
      "Acts 22:3",
      "Acts 9:17-18",
      "Acts 9:3-5"
    ]
  },
  {
    "kind": "place",
    "answer": "Eden",
    "options": [
      "Eden",
      "Canaan",
      "Moab",
      "Egypt"
    ],
    "hints": [
      "A river watered a garden here.",
      "The tree of life was in the middle of its garden.",
      "God planted the garden here and put the first man in it."
    ],
    "refs": [
      "Genesis 2:10",
      "Genesis 2:9",
      "Genesis 2:8"
    ]
  },
  {
    "kind": "place",
    "answer": "Mountains of Ararat",
    "options": [
      "Mountains of Ararat",
      "Mount Sinai",
      "Mount Carmel",
      "Mount of Olives"
    ],
    "hints": [
      "A ship came to rest here.",
      "This happened in the seventh month, on the seventeenth day.",
      "Noah’s ark rested on these mountains after the flood."
    ],
    "refs": [
      "Genesis 8:4",
      "Genesis 8:4",
      "Genesis 8:1-4"
    ]
  },
  {
    "kind": "place",
    "answer": "Babel",
    "options": [
      "Babel",
      "Jericho",
      "Nineveh",
      "Bethlehem"
    ],
    "hints": [
      "Builders used bricks and tar here.",
      "People planned a tower reaching toward the sky.",
      "God confused the builders’ language here."
    ],
    "refs": [
      "Genesis 11:3",
      "Genesis 11:4",
      "Genesis 11:7-9"
    ]
  },
  {
    "kind": "place",
    "answer": "Ur",
    "options": [
      "Ur",
      "Haran",
      "Bethel",
      "Jericho"
    ],
    "hints": [
      "Terah’s family set out from here.",
      "Their planned destination was Canaan.",
      "God brought Abram out of this city of the Chaldeans."
    ],
    "refs": [
      "Genesis 11:31",
      "Genesis 11:31",
      "Genesis 15:7"
    ]
  },
  {
    "kind": "place",
    "answer": "Canaan",
    "options": [
      "Canaan",
      "Egypt",
      "Moab",
      "Midian"
    ],
    "hints": [
      "Spies brought back a bunch of grapes from this land.",
      "Abram and Sarai entered this land after leaving Haran.",
      "God promised this land to Abram’s descendants."
    ],
    "refs": [
      "Numbers 13:17-24",
      "Genesis 12:5",
      "Genesis 12:5-7"
    ]
  },
  {
    "kind": "place",
    "answer": "Bethel",
    "options": [
      "Bethel",
      "Shiloh",
      "Jericho",
      "Nazareth"
    ],
    "hints": [
      "Its earlier name was Luz.",
      "Jacob set up a stone pillar here.",
      "Jacob named this place after dreaming of angels on a stairway."
    ],
    "refs": [
      "Genesis 28:19",
      "Genesis 28:18-19",
      "Genesis 28:12-19"
    ]
  },
  {
    "kind": "place",
    "answer": "Egypt",
    "options": [
      "Egypt",
      "Canaan",
      "Moab",
      "Midian"
    ],
    "hints": [
      "People traveled here to buy grain during a famine.",
      "Joseph became a ruler in this land.",
      "Moses led the Israelites out of this land."
    ],
    "refs": [
      "Genesis 42:1-3",
      "Genesis 41:41-43",
      "Exodus 12:31-42"
    ]
  },
  {
    "kind": "place",
    "answer": "Midian",
    "options": [
      "Midian",
      "Egypt",
      "Canaan",
      "Moab"
    ],
    "hints": [
      "Moses stopped here after fleeing Pharaoh.",
      "He helped a priest’s daughters water their flock here.",
      "This was the land where Moses married Zipporah."
    ],
    "refs": [
      "Exodus 2:15",
      "Exodus 2:16-17",
      "Exodus 2:15-21"
    ]
  },
  {
    "kind": "place",
    "answer": "Mount Sinai",
    "options": [
      "Mount Sinai",
      "Mount Carmel",
      "Mount of Olives",
      "Mount Tabor"
    ],
    "hints": [
      "Israel camped before this mountain.",
      "There was thunder, lightning, and a thick cloud here.",
      "God called Moses to the top of this mountain."
    ],
    "refs": [
      "Exodus 19:1-2",
      "Exodus 19:16-18",
      "Exodus 19:20"
    ]
  },
  {
    "kind": "place",
    "answer": "Jericho",
    "options": [
      "Jericho",
      "Nineveh",
      "Bethlehem",
      "Nazareth"
    ],
    "hints": [
      "Rahab hid two spies here.",
      "The people marched around this city.",
      "Its wall fell when the people shouted."
    ],
    "refs": [
      "Joshua 2:1-6",
      "Joshua 6:3-4",
      "Joshua 6:20"
    ]
  },
  {
    "kind": "place",
    "answer": "Jordan River",
    "options": [
      "Jordan River",
      "Nile River",
      "Euphrates River",
      "Tigris River"
    ],
    "hints": [
      "The Israelites crossed it on dry ground.",
      "Naaman washed in it seven times.",
      "John baptized Jesus in this river."
    ],
    "refs": [
      "Joshua 3:14-17",
      "2 Kings 5:14",
      "Matthew 3:13-17"
    ]
  },
  {
    "kind": "place",
    "answer": "Shiloh",
    "options": [
      "Shiloh",
      "Bethel",
      "Jerusalem",
      "Bethlehem"
    ],
    "hints": [
      "Hannah’s family worshiped here each year.",
      "The tent of meeting was set up here.",
      "Hannah brought young Samuel here to Eli."
    ],
    "refs": [
      "1 Samuel 1:3",
      "Joshua 18:1",
      "1 Samuel 1:24-28"
    ]
  },
  {
    "kind": "place",
    "answer": "Bethlehem",
    "options": [
      "Bethlehem",
      "Nazareth",
      "Capernaum",
      "Jericho"
    ],
    "hints": [
      "Naomi and Ruth arrived here at the start of the barley harvest.",
      "David’s father Jesse lived here.",
      "Jesus was born here in Judea."
    ],
    "refs": [
      "Ruth 1:22",
      "1 Samuel 16:1",
      "Matthew 2:1"
    ]
  },
  {
    "kind": "place",
    "answer": "Jerusalem",
    "options": [
      "Jerusalem",
      "Bethlehem",
      "Nazareth",
      "Cana"
    ],
    "hints": [
      "David called its stronghold David’s city.",
      "Solomon built the temple here.",
      "The child Jesus stayed in this city and was found in the temple."
    ],
    "refs": [
      "2 Samuel 5:6-9",
      "2 Chronicles 3:1",
      "Luke 2:43-46"
    ]
  },
  {
    "kind": "place",
    "answer": "Mount Carmel",
    "options": [
      "Mount Carmel",
      "Mount Sinai",
      "Mount of Olives",
      "Mount Ararat"
    ],
    "hints": [
      "King Ahab gathered the prophets here.",
      "Elijah repaired an altar here.",
      "Fire from the Lord fell after Elijah prayed on this mountain."
    ],
    "refs": [
      "1 Kings 18:19-20",
      "1 Kings 18:30",
      "1 Kings 18:36-38"
    ]
  },
  {
    "kind": "place",
    "answer": "Nineveh",
    "options": [
      "Nineveh",
      "Jericho",
      "Babylon",
      "Bethlehem"
    ],
    "hints": [
      "It took three days to go through this great city.",
      "Its people believed God and put on sackcloth.",
      "Jonah was sent to preach to this great city."
    ],
    "refs": [
      "Jonah 3:3",
      "Jonah 3:5",
      "Jonah 3:1-3"
    ]
  },
  {
    "kind": "place",
    "answer": "Nazareth",
    "options": [
      "Nazareth",
      "Bethlehem",
      "Jericho",
      "Bethany"
    ],
    "hints": [
      "Gabriel was sent to a city in Galilee.",
      "Mary and Joseph returned here after taking Jesus to the temple.",
      "Jesus grew up here and was called a Nazarene."
    ],
    "refs": [
      "Luke 1:26",
      "Luke 2:39",
      "Matthew 2:23"
    ]
  },
  {
    "kind": "place",
    "answer": "Cana",
    "options": [
      "Cana",
      "Nazareth",
      "Capernaum",
      "Bethany"
    ],
    "hints": [
      "A celebration here ran short of wine.",
      "There were six stone water jars here.",
      "Jesus turned water into wine at a wedding here."
    ],
    "refs": [
      "John 2:1-3",
      "John 2:6",
      "John 2:9-11"
    ]
  },
  {
    "kind": "place",
    "answer": "Capernaum",
    "options": [
      "Capernaum",
      "Nazareth",
      "Bethany",
      "Emmaus"
    ],
    "hints": [
      "Jesus lived here after leaving Nazareth.",
      "Four people brought a man unable to walk to Jesus here.",
      "They lowered the man through a roof in this town."
    ],
    "refs": [
      "Matthew 4:13",
      "Mark 2:1-3",
      "Mark 2:1-4"
    ]
  },
  {
    "kind": "place",
    "answer": "Sea of Galilee",
    "options": [
      "Sea of Galilee",
      "Dead Sea",
      "Red Sea",
      "Mediterranean Sea"
    ],
    "hints": [
      "Jesus called fishermen beside this water.",
      "A storm terrified the disciples on this lake.",
      "Simon and Andrew were fishing here when Jesus called them."
    ],
    "refs": [
      "Matthew 4:18-19",
      "Matthew 8:23-27",
      "Matthew 4:18"
    ]
  },
  {
    "kind": "place",
    "answer": "Bethany",
    "options": [
      "Bethany",
      "Bethlehem",
      "Cana",
      "Emmaus"
    ],
    "hints": [
      "This village was near Jerusalem.",
      "Martha and Mary lived here.",
      "Jesus called Lazarus out of his tomb here."
    ],
    "refs": [
      "John 11:18",
      "John 11:1",
      "John 11:17-44"
    ]
  },
  {
    "kind": "place",
    "answer": "Samaria",
    "options": [
      "Samaria",
      "Galilee",
      "Judea",
      "Cilicia"
    ],
    "hints": [
      "Jesus traveled through this region.",
      "Many people here believed after a woman spoke about Jesus.",
      "Philip preached about Christ in a city of this region."
    ],
    "refs": [
      "John 4:3-4",
      "John 4:39",
      "Acts 8:5-8"
    ]
  },
  {
    "kind": "place",
    "answer": "Sychar",
    "options": [
      "Sychar",
      "Cana",
      "Emmaus",
      "Bethany"
    ],
    "hints": [
      "It was near land Jacob gave to Joseph.",
      "Jacob’s well was here.",
      "Jesus spoke with a Samaritan woman at its well."
    ],
    "refs": [
      "John 4:5",
      "John 4:5-6",
      "John 4:5-9"
    ]
  },
  {
    "kind": "place",
    "answer": "Emmaus",
    "options": [
      "Emmaus",
      "Bethany",
      "Cana",
      "Nazareth"
    ],
    "hints": [
      "Two travelers headed to this village from Jerusalem.",
      "Jesus walked with them, but they did not recognize him.",
      "They recognized Jesus here when he broke bread."
    ],
    "refs": [
      "Luke 24:13",
      "Luke 24:15-16",
      "Luke 24:28-31"
    ]
  },
  {
    "kind": "place",
    "answer": "Damascus",
    "options": [
      "Damascus",
      "Tarsus",
      "Antioch",
      "Athens"
    ],
    "hints": [
      "A disciple named Ananias lived here.",
      "A street called Straight was in this city.",
      "Saul was traveling here when a light flashed around him."
    ],
    "refs": [
      "Acts 9:10",
      "Acts 9:11",
      "Acts 9:3"
    ]
  },
  {
    "kind": "place",
    "answer": "Antioch",
    "options": [
      "Antioch",
      "Tarsus",
      "Philippi",
      "Athens"
    ],
    "hints": [
      "Barnabas brought Saul here to teach.",
      "The church here sent out Barnabas and Saul.",
      "The disciples were first called Christians here."
    ],
    "refs": [
      "Acts 11:25-26",
      "Acts 13:1-3",
      "Acts 11:26"
    ]
  },
  {
    "kind": "place",
    "answer": "Tarsus",
    "options": [
      "Tarsus",
      "Damascus",
      "Antioch",
      "Athens"
    ],
    "hints": [
      "Barnabas went here to look for Saul.",
      "Paul described it as a city in Cilicia.",
      "Paul said he was born in this city."
    ],
    "refs": [
      "Acts 11:25",
      "Acts 21:39",
      "Acts 22:3"
    ]
  },
  {
    "kind": "place",
    "answer": "Philippi",
    "options": [
      "Philippi",
      "Corinth",
      "Athens",
      "Ephesus"
    ],
    "hints": [
      "Paul met Lydia near a river outside this city.",
      "Paul and Silas prayed and sang in a prison here.",
      "An earthquake opened the prison doors here."
    ],
    "refs": [
      "Acts 16:12-15",
      "Acts 16:25",
      "Acts 16:26"
    ]
  },
  {
    "kind": "place",
    "answer": "Athens",
    "options": [
      "Athens",
      "Corinth",
      "Philippi",
      "Tarsus"
    ],
    "hints": [
      "Paul saw many idols in this city.",
      "He found an altar marked “To an unknown god.”",
      "He spoke at the Areopagus in this city."
    ],
    "refs": [
      "Acts 17:16",
      "Acts 17:23",
      "Acts 17:19-22"
    ]
  },
  {
    "kind": "place",
    "answer": "Corinth",
    "options": [
      "Corinth",
      "Athens",
      "Philippi",
      "Damascus"
    ],
    "hints": [
      "Paul stayed here with Aquila and Priscilla.",
      "He worked with them as a tentmaker.",
      "Paul left Athens and came to this city."
    ],
    "refs": [
      "Acts 18:1-3",
      "Acts 18:3",
      "Acts 18:1"
    ]
  },
  {
    "kind": "place",
    "answer": "Patmos",
    "options": [
      "Patmos",
      "Malta",
      "Cyprus",
      "Crete"
    ],
    "hints": [
      "John was on this island because of God’s word.",
      "John heard a voice like a trumpet while he was here.",
      "John was told here to write to seven churches."
    ],
    "refs": [
      "Revelation 1:9",
      "Revelation 1:9-10",
      "Revelation 1:9-11"
    ]
  },
  {
    "kind": "place",
    "answer": "Malta",
    "options": [
      "Malta",
      "Patmos",
      "Cyprus",
      "Crete"
    ],
    "hints": [
      "The people welcomed shipwreck survivors around a fire.",
      "Publius showed Paul and his companions hospitality here.",
      "Paul shook a viper into a fire here and was unharmed."
    ],
    "refs": [
      "Acts 28:1-2",
      "Acts 28:7",
      "Acts 28:3-5"
    ]
  }
];
