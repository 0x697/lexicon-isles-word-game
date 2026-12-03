// Lexicon Isles word bank: 192 words with a clue each, in 12 categories.
// Every trial draws from this one bank, so an island's word is always clued, never bare.
// Format: [WORD, clue, category]
export const WORDS = [
  // Animals
  ["TIGER", "Striped big cat that hunts alone", "Animals"],
  ["EAGLE", "Bird of prey with a hooked beak", "Animals"],
  ["DOLPHIN", "Clever sea mammal that clicks and whistles", "Animals"],
  ["PENGUIN", "Flightless bird that waddles on ice", "Animals"],
  ["GIRAFFE", "Tallest land animal, eats leaves up high", "Animals"],
  ["OCTOPUS", "Eight-armed sea creature that squirts ink", "Animals"],
  ["BADGER", "Striped burrower with a fierce reputation", "Animals"],
  ["FALCON", "Fastest bird, dives at 300 km/h", "Animals"],
  ["BEAVER", "Dam-building rodent with a flat tail", "Animals"],
  ["JAGUAR", "Spotted jungle cat of the Americas", "Animals"],
  ["KOALA", "Sleepy tree-dweller that eats eucalyptus", "Animals"],
  ["OTTER", "Playful river mammal that slides on its belly", "Animals"],
  ["RAVEN", "Black bird said to be clever as a fox", "Animals"],
  ["WALRUS", "Tusked Arctic pinniped that hauls out on ice", "Animals"],
  ["ZEBRA", "Striped horse of the African savanna", "Animals"],
  ["COYOTE", "Cunning wild dog of the desert", "Animals"],
  // Food
  ["BANANA", "Yellow fruit monkeys love to peel", "Food"],
  ["CHERRY", "Small red stone fruit on a stem", "Food"],
  ["HONEY", "Sweet gold made by bees", "Food"],
  ["PIZZA", "Flatbread topped with cheese and tomato", "Food"],
  ["NOODLE", "Long thin pasta you slurp", "Food"],
  ["CARROT", "Orange root rabbits famously crunch", "Food"],
  ["CHEESE", "Aged milk curd, from cheddar to brie", "Food"],
  ["MUFFIN", "Small domed cake baked in a cup", "Food"],
  ["GINGER", "Spicy root that warms a curry", "Food"],
  ["WALNUT", "Brain-shaped nut with a hard shell", "Food"],
  ["POPCORN", "Kernel that bursts open when heated", "Food"],
  ["PICKLE", "Cucumber kept in salty vinegar", "Food"],
  ["BISCUIT", "Crisp little baked cake for tea", "Food"],
  ["AVOCADO", "Green fruit with a giant stone inside", "Food"],
  ["SAFFRON", "Costliest spice, red threads from a flower", "Food"],
  ["TURMERIC", "Golden spice that stains everything yellow", "Food"],
  // Nature
  ["FOREST", "Many trees standing close together", "Nature"],
  ["RIVER", "Water that flows to the sea", "Nature"],
  ["VOLCANO", "Mountain that erupts with lava", "Nature"],
  ["MEADOW", "Grassy field full of wildflowers", "Nature"],
  ["GLACIER", "Slow river of ice down a mountain", "Nature"],
  ["DESERT", "Dry sandy place with little rain", "Nature"],
  ["WATERFALL", "River that tumbles off a cliff", "Nature"],
  ["RAINBOW", "Arc of colours after the rain", "Nature"],
  ["THUNDER", "The loud rumble after lightning", "Nature"],
  ["SEASHELL", "A creature's old home, washed up on sand", "Nature"],
  ["CORAL", "Tiny animals that build reefs", "Nature"],
  ["PETAL", "One coloured leaf of a flower", "Nature"],
  ["STORM", "Wild wind and rain together", "Nature"],
  ["HARVEST", "Gathering crops when they are ripe", "Nature"],
  ["BLOSSOM", "A tree's flowers in spring", "Nature"],
  ["LAGOON", "Shallow sea water ringed by land", "Nature"],
  // Science
  ["ATOM", "Smallest piece of an element", "Science"],
  ["GRAVITY", "The pull that keeps us on the ground", "Science"],
  ["MAGNET", "Metal that pulls iron toward it", "Science"],
  ["OXYGEN", "Gas we breathe in to stay alive", "Science"],
  ["PLANET", "A world that orbits a star", "Science"],
  ["ROCKET", "Vehicle that blasts into space", "Science"],
  ["FOSSIL", "Stone shape of a creature long dead", "Science"],
  ["NEUTRON", "Neutral particle in an atom's heart", "Science"],
  ["VACCINE", "Shot that teaches your body to fight", "Science"],
  ["TELESCOPE", "Tube that brings far stars near", "Science"],
  ["MICROSCOPE", "Lens that makes tiny things huge", "Science"],
  ["ECLIPSE", "When one body hides another in the sky", "Science"],
  ["QUANTUM", "Physics of the very, very small", "Science"],
  ["VOLTAGE", "Electric push measured in volts", "Science"],
  ["GENOME", "The full instruction book of a living thing", "Science"],
  ["CRYSTAL", "Mineral with a repeating pattern", "Science"],
  // Travel
  ["AIRPORT", "Where planes land and take off", "Travel"],
  ["PASSPORT", "Booklet that lets you cross borders", "Travel"],
  ["JOURNEY", "A long trip from one place to another", "Travel"],
  ["HARBOUR", "Sheltered water where ships rest", "Travel"],
  ["BRIDGE", "Structure that spans a river or gap", "Travel"],
  ["CASTLE", "Stone fortress of kings and knights", "Travel"],
  ["MARKET", "Place of stalls selling food and goods", "Travel"],
  ["VILLAGE", "Small settlement smaller than a town", "Travel"],
  ["TICKET", "Slip that buys you a ride or a seat", "Travel"],
  ["LUGGAGE", "Bags you carry on a trip", "Travel"],
  ["ISLAND", "Land with water all around it", "Travel"],
  ["TRAIL", "A path through wild country", "Travel"],
  ["HOSTEL", "Cheap shared lodging for travellers", "Travel"],
  ["FERRY", "Boat that carries people across water", "Travel"],
  ["BORDER", "Line where one country ends", "Travel"],
  ["COMPASS", "Needle that always finds north", "Travel"],
  // Home
  ["KITCHEN", "Room where meals are cooked", "Home"],
  ["GARDEN", "Patch of ground for plants", "Home"],
  ["LANTERN", "Portable light in a cage of glass", "Home"],
  ["CURTAIN", "Cloth that hangs over a window", "Home"],
  ["CHIMNEY", "Smoke's way out of a house", "Home"],
  ["ATTIC", "Storage space under the roof", "Home"],
  ["BASEMENT", "Rooms below the ground floor", "Home"],
  ["BALCONY", "Platform outside an upper window", "Home"],
  ["CARPET", "Soft floor covering underfoot", "Home"],
  ["MIRROR", "Glass that shows your reflection", "Home"],
  ["CANDLE", "Wax stick with a flame", "Home"],
  ["PILLOW", "Soft cushion for your head", "Home"],
  ["STAIRCASE", "Steps that climb between floors", "Home"],
  ["FIREPLACE", "Hearth where a fire burns indoors", "Home"],
  ["DOORBELL", "Button that rings when guests arrive", "Home"],
  ["WARDROBE", "Tall cupboard for clothes", "Home"],
  // Body
  ["FINGER", "One of the five on your hand", "Body"],
  ["SHOULDER", "Joint where your arm meets your body", "Body"],
  ["EYEBROW", "Hair that shades your eye", "Body"],
  ["THROAT", "Passage for food and air", "Body"],
  ["KNUCKLE", "Joint of a finger, it can crack", "Body"],
  ["ELBOW", "Bend in the middle of your arm", "Body"],
  ["ANKLE", "Joint between foot and leg", "Body"],
  ["WHISPER", "Speaking so softly only one can hear", "Body"],
  ["LAUGHTER", "The sound of joy bursting out", "Body"],
  ["MEMORY", "What your mind keeps of the past", "Body"],
  ["DREAM", "A story your mind tells while you sleep", "Body"],
  ["HICCUP", "A sudden gulp of air that will not stop", "Body"],
  ["YAWN", "A wide sleepy breath", "Body"],
  ["BLINK", "A quick shut of the eyelids", "Body"],
  ["SMILE", "A curve of the lips that says happy", "Body"],
  ["COURAGE", "Doing the brave thing while afraid", "Body"],
  // School
  ["PENCIL", "Wooden stick that writes in grey", "School"],
  ["LIBRARY", "Building full of books to borrow", "School"],
  ["TEACHER", "Person who helps you learn", "School"],
  ["LESSON", "One class, one thing learned", "School"],
  ["ALPHABET", "All the letters, A to Z", "School"],
  ["HISTORY", "The story of what happened before", "School"],
  ["GEOGRAPHY", "Study of lands, seas and maps", "School"],
  ["MATHEMATICS", "Numbers, shapes and their rules", "School"],
  ["NOTEBOOK", "Pages bound for writing notes", "School"],
  ["BACKPACK", "Bag carried on the shoulders", "School"],
  ["EXAM", "A test of what you know", "School"],
  ["GRADUATE", "Finish school and earn a degree", "School"],
  ["SPELLING", "Writing words letter by letter, right", "School"],
  ["QUESTION", "A sentence that asks for an answer", "School"],
  ["ANSWER", "What a question is waiting for", "School"],
  ["KNOWLEDGE", "What learning leaves behind", "School"],
  // Music
  ["GUITAR", "Six-string instrument you strum", "Music"],
  ["MELODY", "A tune you can hum", "Music"],
  ["RHYTHM", "The beat that makes you move", "Music"],
  ["VIOLIN", "Instrument played with a bow", "Music"],
  ["TRUMPET", "Brass horn with three valves", "Music"],
  ["DRUMMER", "One who keeps the beat on drums", "Music"],
  ["CHORUS", "Part of a song everyone sings along to", "Music"],
  ["PIANO", "Instrument of black and white keys", "Music"],
  ["CONCERT", "Live music before a crowd", "Music"],
  ["HARMONY", "Notes that sound sweet together", "Music"],
  ["BANJO", "Round-bodied twanging instrument", "Music"],
  ["WHISTLE", "A tune made with lips alone", "Music"],
  ["ORCHESTRA", "Many instruments playing as one", "Music"],
  ["FESTIVAL", "Days of music, food and crowds", "Music"],
  ["LULLABY", "Soft song to send a child to sleep", "Music"],
  ["ENCORE", "One more song, cried for by the crowd", "Music"],
  // Sport
  ["MARATHON", "Race of 42 kilometres on foot", "Sport"],
  ["SWIMMER", "One who races through water", "Sport"],
  ["GOALKEEPER", "Last line of defence in football", "Sport"],
  ["TOURNAMENT", "Many matches to crown one winner", "Sport"],
  ["CHAMPION", "The one who wins it all", "Sport"],
  ["SPRINTER", "Runner over a short, fast distance", "Sport"],
  ["GYMNAST", "Athlete of flips and balance", "Sport"],
  ["ARCHER", "One who shoots arrows at a target", "Sport"],
  ["CYCLIST", "Racer on two wheels", "Sport"],
  ["WRESTLER", "Grappler in a ring", "Sport"],
  ["UMPIRE", "Judge who calls the plays", "Sport"],
  ["STADIUM", "Big arena where crowds watch sport", "Sport"],
  ["TROPHY", "Cup given to the winner", "Sport"],
  ["VICTORY", "Winning, at last", "Sport"],
  ["TEAMWORK", "Many players acting as one", "Sport"],
  ["ENDURANCE", "Keeping going when the body says stop", "Sport"],
  // Space
  ["NEBULA", "Cloud of gas where stars are born", "Space"],
  ["ASTEROID", "Rock that wanders between planets", "Space"],
  ["COMET", "Icy traveller with a glowing tail", "Space"],
  ["GALAXY", "A vast island of stars", "Space"],
  ["METEOR", "A shooting star burning up", "Space"],
  ["SATURN", "Ringed planet, sixth from the Sun", "Space"],
  ["JUPITER", "Largest planet in our solar system", "Space"],
  ["ASTRONAUT", "Traveller beyond Earth's sky", "Space"],
  ["SPACESHIP", "Craft that sails between worlds", "Space"],
  ["PULSAR", "Rapidly spinning star that beams radio waves", "Space"],
  ["UNIVERSE", "Everything there is, everywhere", "Space"],
  ["QUASAR", "Bright heart of a distant young galaxy", "Space"],
  ["ORBIT", "The path a planet travels around a star", "Space"],
  ["LUNAR", "To do with the Moon", "Space"],
  ["COSMONAUT", "Russian name for a space traveller", "Space"],
  ["STARLIGHT", "Light that left a star long ago", "Space"],
  // Work
  ["BUILDER", "One who raises houses and bridges", "Work"],
  ["FARMER", "One who grows food from the land", "Work"],
  ["DOCTOR", "One who heals the sick", "Work"],
  ["PILOT", "One who flies a plane", "Work"],
  ["BAKER", "One who rises before dawn for bread", "Work"],
  ["ARTIST", "One who makes beauty from nothing", "Work"],
  ["WRITER", "One who puts stories into words", "Work"],
  ["CAPTAIN", "Leader of a ship or a team", "Work"],
  ["TEACHER", "Person who helps you learn", "Work"],
  ["ENGINEER", "One who designs what gets built", "Work"],
  ["GARDENER", "One who tends growing things", "Work"],
  ["LIBRARIAN", "Keeper of the books and their order", "Work"],
  ["SAILOR", "One who works the sea", "Work"],
  ["CHEF", "Master of the kitchen", "Work"],
  ["JOURNALIST", "One who chases the news", "Work"],
  ["INVENTOR", "One who dreams up what never was", "Work"],
];

// Word ladders: five-word chains, each step changes exactly one letter.
// Islands that run the Ladder trial use these chains in rotation.
export const LADDERS = [
  ["COLD", "CORD", "CARD", "WARD", "WARM"],
  ["FISH", "WISH", "WISE", "WIRE", "FIRE"],
  ["HEAD", "HEAL", "HEEL", "FEEL", "FEET"],
  ["LION", "BEAR", "BEAN", "BEEN", "SEEN", "SEEK"],
  ["BOOK", "BOOM", "ROOM", "ROAM", "FOAM"],
  ["SAND", "HAND", "HARD", "HARE", "HIRE"],
  ["MOON", "NOON", "NOSE", "ROSE", "RISE"],
  ["CAKE", "LAKE", "LIKE", "LINE", "LION"],
  ["STAR", "STAY", "STAG", "SNAG", "SANG"],
  ["BIRD", "BARD", "BARN", "BURN", "TURN"],
];

/** Every word a ladder rung may hold: the bank plus all ladder-chain words. */
export const LADDER_WORDS = new Set(LADDERS.flat());
// of four words rhymes with the prompt; the other three come from other groups.
export const RHYME_GROUPS = [
  ["LIGHT", "NIGHT", "FLIGHT", "BRIGHT", "RIGHT"],
  ["CAT", "HAT", "BAT", "RAT", "MAT"],
  ["SEA", "TREE", "FREE", "BEE", "KEY"],
  ["MOON", "SPOON", "TUNE", "NOON", "BALLOON"],
  ["CAKE", "LAKE", "SNAKE", "TAKE", "WAKE"],
  ["STAR", "FAR", "CAR", "JAR", "GUITAR"],
  ["FISH", "WISH", "DISH", "SWISH", "FINISH"],
  ["BALL", "CALL", "FALL", "WALL", "TALL"],
  ["RAIN", "TRAIN", "PLAIN", "CHAIN", "BRAIN"],
  ["BOOK", "LOOK", "COOK", "HOOK", "SHOOK"],
  ["SUN", "RUN", "FUN", "BUN", "STUN"],
  ["ROSE", "NOSE", "CHOSE", "POSE", "CLOSE"],
];

// Achievements: 12 badges the stats panel shows.
export const ACHIEVEMENTS = [
  ["first-word", "First Word", "Solve your first island", "🌱"],
  ["five-streak", "On Fire", "Reach a 5-island win streak", "🔥"],
  ["ten-islands", "Explorer", "Complete 10 islands", "🗺️"],
  ["all-anagram", "Anagram Ace", "Solve every Anagram Reef island", "🧩"],
  ["perfect-three", "Perfect Trio", "Earn 3 stars on 3 islands", "⭐"],
  ["gem-hoard", "Gem Hoard", "Hold 50 gems at once", "💎"],
  ["daily-hero", "Daily Hero", "Beat the daily challenge", "📅"],
  ["no-mistake", "Flawless", "Solve an island with zero mistakes", "💯"],
  ["region-two", "Reef Breaker", "Unlock the Reef region", "🪸"],
  ["region-four", "Summit Seeker", "Unlock the Summit region", "🏔️"],
  ["half-map", "Half the Map", "Complete 12 islands", "🧭"],
  ["word-master", "Word Master", "Solve 24 islands and finish the map", "👑"],
];

// The six trials, in the order the islands cycle through them.
export const TRIALS = [
  { id: "anagram", name: "Anagram Reef", icon: "🧩", blurb: "Unscramble the letters into the hidden word." },
  { id: "ladder", name: "Ladder Climb", icon: "🪜", blurb: "Climb rung by rung: change one letter at a time." },
  { id: "clue", name: "Clue Cove", icon: "🔍", blurb: "Read the clue, build the word from the letter bank." },
  { id: "wordfall", name: "Wordfall", icon: "🌧️", blurb: "Catch falling letters in order before time runs out." },
  { id: "rhyme", name: "Rhyme Rush", icon: "🎵", blurb: "Five rounds: pick the word that rhymes, fast." },
  { id: "cipher", name: "Cipher Bay", icon: "🔐", blurb: "Decode the shifted word and type what it says." },
];

export const REGIONS = [
  { name: "The Shore", sub: "Islands 1–6 · gentle tides", need: 0 },
  { name: "The Reef", sub: "Islands 7–12 · sharper words", need: 9 },
  { name: "The Cliffs", sub: "Islands 13–18 · long words", need: 18 },
  { name: "The Summit", sub: "Islands 19–24 · the hardest", need: 27 },
];

export const ISLAND_COUNT = 24;
export const CATEGORIES = [...new Set(WORDS.map((w) => w[2]))];

/** Deterministic pick: island n always plays the same word and trial. */
export function islandWord(n) {
  const index = (n * 37 + 11) % WORDS.length;
  return WORDS[index];
}
export function islandTrial(n) {
  return TRIALS[(n - 1) % TRIALS.length];
}
export function islandRegion(n) {
  return Math.floor((n - 1) / 6);
}
export function islandLadder(n) {
  return LADDERS[(n - 1) % LADDERS.length];
}
/** The daily challenge island, seeded by the calendar date. */
export function dailyIsland(date = new Date()) {
  const seed = date.getFullYear() * 372 + (date.getMonth() + 1) * 31 + date.getDate();
  return (seed % ISLAND_COUNT) + 1;
}
