// ==========================================================
// SHARED VOCABULARY BANK FOR ALL STUDY QUEST GAMES
// Change ACTIVE_VOCAB_UNIT below to switch units across all games!
// ==========================================================

const ACTIVE_VOCAB_UNIT = "unit2_lessons6_7";

const VOCAB_BANK = {

  // --------------------------------------------------------
  // COMBINED: UNIT 2, LESSONS 6 & 7 (ALL 20 WORDS)
  // --------------------------------------------------------
  "unit2_lessons6_7": {
    title: "Unit 2 (Lessons 6 & 7): Life, Humans & Nature",
    subtitle: "20 Words: Roots (homo, anima, anthropo, bio) + Plants & Animals",
    questions: [
      // --- LESSON 7: PLANTS & ANIMALS (10 Words - Definitions & Context) ---
      {
        q: "A place where bees and beehives are kept:",
        ans: "apiary",
        dist: ["terrarium", "habitat", "burrow"],
        hint: "Someone allergic to bee stings would stay far away from this."
      },
      {
        q: "Living in or connected with trees (from Latin 'arbor' meaning tree):",
        ans: "arboreal",
        dist: ["amphibious", "carnivorous", "homogeneous"],
        hint: "Describes monkeys, squirrels, and tree frogs."
      },
      {
        q: "The scientific study of plants (from Greek 'botanikos'):",
        ans: "botany",
        dist: ["zoology", "biology", "anthropology"],
        hint: "If you love studying flowers, trees, and crops, study _____."
      },
      {
        q: "To dig a hole or tunnel in the ground for shelter; to hide or nestle:",
        ans: "burrow",
        dist: ["cultivate", "reap", "habitat"],
        hint: "Rabbits and woodchucks do this in the ground."
      },
      {
        q: "Meat-eating; feeding on the flesh of other animals (from 'carn-' + 'vorare'):",
        ans: "carnivorous",
        dist: ["arboreal", "amphibious", "humane"],
        hint: "Lions, wolves, and sharks are _____ animals."
      },
      {
        q: "To prepare land and raise, nurture, or grow crops and plants:",
        ans: "cultivate",
        dist: ["reap", "burrow", "terrarium"],
        hint: "Farmers first _____ their crops before harvesting them."
      },
      {
        q: "The natural dwelling place, environment, or home of an animal or plant:",
        ans: "habitat",
        dist: ["apiary", "terrarium", "burrow"],
        hint: "From Latin 'habitare' meaning to dwell."
      },
      {
        q: "To cut and gather a crop; to obtain, harvest, or acquire:",
        ans: "reap",
        dist: ["cultivate", "burrow", "zoology"],
        hint: "Another word for harvest."
      },
      {
        q: "A glass-enclosed container or place for keeping plants and small animals indoors:",
        ans: "terrarium",
        dist: ["apiary", "habitat", "botany"],
        hint: "People sometimes keep ferns and small lizards in a _____."
      },
      {
        q: "The scientific study of animals and animal life:",
        ans: "zoology",
        dist: ["botany", "anthropology", "biology"],
        hint: "Think of a 'zoo' + 'logy' (study of)."
      },

      // --- LESSON 6: WORD ROOTS (10 Words - Definitions & Etymology) ---
      {
        q: "Able to live both on land and in water ('amphi' + 'bio'):",
        ans: "amphibious",
        dist: ["arboreal", "animated", "carnivorous"],
        hint: "Frogs and salamanders are _____ creatures."
      },
      {
        q: "The science or study of human beings, their origins, and cultures ('anthropos' + 'logy'):",
        ans: "anthropology",
        dist: ["biology", "zoology", "philanthropy"],
        hint: "The scientific study of humanity."
      },
      {
        q: "Full of life, energy, or excitement; lively (from 'animare'):",
        ans: "animated",
        dist: ["unanimous", "humane", "homogeneous"],
        hint: "Gesturing wildly and speaking loudly in an _____ conversation."
      },
      {
        q: "A medicine or substance that fights or destroys harmful bacteria ('anti' + 'bio'):",
        ans: "antibiotic",
        dist: ["biology", "botany", "amphibious"],
        hint: "Used as an ointment on a cut to prevent infection."
      },
      {
        q: "The science or study of all living things ('bio' + 'logy'):",
        ans: "biology",
        dist: ["botany", "zoology", "anthropology"],
        hint: "Combines 'bio' (life) + 'logy' (science of)."
      },
      {
        q: "The killing of one human being by another ('homo' + 'cida'):",
        ans: "homicide",
        dist: ["homogeneous", "humane", "philanthropy"],
        hint: "Combines 'homo' (man) + 'cida' (to kill)."
      },
      {
        q: "Of the same kind; alike or uniform throughout ('homo' + 'genos'):",
        ans: "homogeneous",
        dist: ["unanimous", "humane", "animated"],
        hint: "Combines 'homo' (same) + 'genos' (kind)."
      },
      {
        q: "Showing kindness, compassion, or mercy toward people or animals (from 'humanus'):",
        ans: "humane",
        dist: ["unanimous", "homogeneous", "carnivorous"],
        hint: "Treating animals and people with gentle compassion."
      },
      {
        q: "Active effort to promote human welfare; charity or generosity ('philos' + 'anthropos'):",
        ans: "philanthropy",
        dist: ["anthropology", "biology", "unanimous"],
        hint: "Loving humanity and giving to help others."
      },
      {
        q: "Fully in agreement; sharing the exact same opinion or mind ('unus' + 'animus'):",
        ans: "unanimous",
        dist: ["homogeneous", "animated", "humane"],
        hint: "Everyone thinking with 'one mind'."
      },

      // --- BONUS MIXED CONTEXT & ROOT CHECKS (6 Questions) ---
      {
        q: "Complete: 'A beekeeper often spends many hours in the _____ tending to the bees.'",
        ans: "apiary",
        dist: ["terrarium", "habitat", "burrow"],
        hint: "A place where beehives are kept."
      },
      {
        q: "Complete: 'Farmers first _____ their crops and then _____ the harvest.'",
        ans: "cultivate / reap",
        dist: ["reap / cultivate", "burrow / reap", "cultivate / burrow"],
        hint: "You grow (cultivate) first, then harvest (reap)."
      },
      {
        q: "Complete: 'Rabbits _____ in the ground for shelter from _____ animals.'",
        ans: "burrow / carnivorous",
        dist: ["cultivate / arboreal", "reap / amphibious", "burrow / arboreal"],
        hint: "Dig for shelter from meat-eating predators."
      },
      {
        q: "Which word comes from 'philos' (loving) + 'anthropos' (human being)?",
        ans: "philanthropy",
        dist: ["anthropology", "humane", "zoology"],
        hint: "Charity and love for humanity."
      },
      {
        q: "Which word comes from 'unus' (one) + 'animus' (mind)?",
        ans: "unanimous",
        dist: ["animated", "homogeneous", "humane"],
        hint: "Total agreement."
      },
      {
        q: "If you like plants, study _____; if you like animals, study _____.",
        ans: "botany / zoology",
        dist: ["zoology / botany", "biology / anthropology", "botany / anthropology"],
        hint: "Plants first, animals second."
      }
    ]
  },

  // --------------------------------------------------------
  // ARCHIVED: UNIT 5 SPEAK & WRITE ROOTS (dic/dict, scrib/script, graph/gram)
  // --------------------------------------------------------
  "unit5_roots": {
    title: "Unit 5: Speak & Write Roots",
    subtitle: "Roots: dic/dict, scrib/script, graph/gram",
    questions: [
      { q: "What does the Latin root 'dic / dict' mean?", ans: "Speak / Say", dist: ["Write / Draw", "Hear / Listen", "Around"], hint: "Seen in dictate, contradict, and edict." },
      { q: "What does the Latin root 'scrib / script' mean?", ans: "Write", dist: ["Speak", "Send", "Middle"], hint: "Seen in inscription, transcript, and prescription." },
      { q: "What does the Greek root 'graph / gram' mean?", ans: "Write / Draw", dist: ["Speak / Say", "Rule / Command", "Circle"], hint: "Seen in autobiography, telegram, calligraphy, and graphic." },
      { q: "To speak or say words aloud for someone else to write down:", ans: "dictate", dist: ["contradict", "edict", "transcript"], hint: "A teacher might _____ a spelling test." },
      { q: "To say the opposite of what someone else said; to disagree:", ans: "contradict", dist: ["dictate", "edict", "graphic"], hint: "Contains 'contra' (against) + 'dict' (say)." },
      { q: "An official order or command that is required and forced by a ruler:", ans: "edict", dist: ["telegram", "prescription", "calligraphy"], hint: "The opposite of optional or voluntary." },
      { q: "A nonfiction, self-written story of a person's own life:", ans: "autobiography", dist: ["transcript", "inscription", "telegram"], hint: "'Auto' (self) + 'bio' (life) + 'graph' (write)." },
      { q: "A message sent over a wire (before e-mail existed):", ans: "telegram", dist: ["transcript", "edict", "calligraphy"], hint: "'Tele' (far) + 'gram' (written message)." },
      { q: "Fancy, decorative handwriting:", ans: "calligraphy", dist: ["graphic", "inscription", "autobiography"], hint: "Often used on fancy invitations and awards." },
      { q: "Giving a very vivid, clear, and detailed description:", ans: "graphic", dist: ["edict", "contradict", "telegram"], hint: "The opposite of vague or unclear." },
      { q: "Words etched or engraved into a hard surface like stone or metal:", ans: "inscription", dist: ["prescription", "transcript", "calligraphy"], hint: "Found on trophies, monuments, and rings." },
      { q: "An official written record of what was spoken or of school grades:", ans: "transcript", dist: ["inscription", "prescription", "telegram"], hint: "Written record, not audio or verbal." },
      { q: "Written directions from a doctor for medicine:", ans: "prescription", dist: ["inscription", "transcript", "edict"], hint: "You take this to a pharmacy." }
    ]
  }
};

function getActiveVocabData() {
  const urlParams = new URLSearchParams(window.location.search);
  const requestedUnit = urlParams.get('unit');
  if (requestedUnit && VOCAB_BANK[requestedUnit]) {
    return VOCAB_BANK[requestedUnit];
  }
  return VOCAB_BANK[ACTIVE_VOCAB_UNIT];
}
