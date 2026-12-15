 // ==========================================================
// SHARED VOCABULARY BANK FOR ALL STUDY QUEST GAMES
// Change ACTIVE_VOCAB_UNIT below to switch units across all games!
// ==========================================================

const ACTIVE_VOCAB_UNIT = "unit6_roots";

const VOCAB_BANK = {

  // --------------------------------------------------------
  // UNIT 6: GREEK & LATIN ROOTS (loc, chron, temp) — VOCAB + SPELLING
  // --------------------------------------------------------
  "unit6_roots": {
    title: "Unit 6: Time & Place Roots",
    subtitle: "Roots: loc (place), chron (time), temp (time)",
    questions: [
      // --- PART 1: ROOT MEANINGS (3 Questions) ---
      {
        q: "What does the Latin root 'loc' mean?",
        ans: "place",
        dist: ["time", "speak", "write"],
        hint: "Seen in local, location, allocate, and dislocate."
      },
      {
        q: "What does the Greek root 'chron' mean?",
        ans: "time",
        dist: ["place", "life", "circle"],
        hint: "Seen in chronological, chronicle, chronically, and chronograph."
      },
      {
        q: "What does the Latin root 'temp' mean?",
        ans: "time",
        dist: ["place", "mind", "human"],
        hint: "Seen in temporary and contemporary."
      },

      // --- PART 2: DEFINITIONS (10 Questions) ---
      {
        q: "To put out of place; to force a bone out of its normal joint or position:",
        ans: "dislocate",
        dist: ["allocate", "chronicle", "temporary"],
        hint: "'dis-' (apart/away) + 'loc' (place)."
      },
      {
        q: "To set apart or distribute money, time, or resources for a specific purpose:",
        ans: "allocate",
        dist: ["dislocate", "local", "chronograph"],
        hint: "The school will _____ extra funds for the new science lab."
      },
      {
        q: "Belonging to or relating to a particular nearby area or neighborhood:",
        ans: "local",
        dist: ["temporary", "contemporary", "chronological"],
        hint: "We shopped at the _____ farmers market down the street."
      },
      {
        q: "A particular place, spot, or position:",
        ans: "location",
        dist: ["chronicle", "chronograph", "allocate"],
        hint: "The GPS pinpointed our exact _____ on the map."
      },
      {
        q: "Arranged in the order of time from earliest to latest:",
        ans: "chronological",
        dist: ["contemporary", "temporary", "chronically"],
        hint: "A timeline lists historical events in _____ order."
      },
      {
        q: "Happening constantly, repeatedly, or over a long period of time:",
        ans: "chronically",
        dist: ["chronological", "temporarily", "locally"],
        hint: "He was _____ late to homeroom every single morning."
      },
      {
        q: "A written historical record of events in the order they happened:",
        ans: "chronicle",
        dist: ["chronograph", "location", "contemporary"],
        hint: "The explorer kept a daily _____ of the voyage."
      },
      {
        q: "A specialized watch or instrument that measures and records exact intervals of time:",
        ans: "chronograph",
        dist: ["chronicle", "location", "allocate"],
        hint: "'chron' (time) + 'graph' (write/record) — like a precision stopwatch."
      },
      {
        q: "Living, occurring, or belonging to the same time period; modern or current:",
        ans: "contemporary",
        dist: ["temporary", "chronological", "local"],
        hint: "'con-' (with/together) + 'temp' (time)."
      },
      {
        q: "Lasting for only a limited period of time; not permanent:",
        ans: "temporary",
        dist: ["contemporary", "chronically", "local"],
        hint: "The road detour is only _____ until the bridge is repaired."
      },

      // --- PART 3: SENTENCE CONTEXT (5 Questions) ---
      {
        q: "Complete: 'After falling off his skateboard, Marcus managed to _____ his shoulder.'",
        ans: "dislocate",
        dist: ["allocate", "chronicle", "location"],
        hint: "Means to force a bone out of its normal place."
      },
      {
        q: "Complete: 'The coach used a precision _____ to time each sprinter to the hundredth of a second.'",
        ans: "chronograph",
        dist: ["chronicle", "location", "temporary"],
        hint: "An instrument that measures exact time."
      },
      {
        q: "Complete: 'Our class built a museum exhibit featuring _____ artists who are painting today.'",
        ans: "contemporary",
        dist: ["temporary", "chronological", "local"],
        hint: "Means modern or living in the same time period."
      },
      {
        q: "Complete: 'Please organize your biography notes in _____ order, starting from birth.'",
        ans: "chronological",
        dist: ["chronically", "temporary", "contemporary"],
        hint: "Arranged in time order."
      },
      {
        q: "Complete: 'The city council voted to _____ $50,000 toward rebuilding the community park.'",
        ans: "allocate",
        dist: ["dislocate", "chronicle", "local"],
        hint: "Means to set apart or distribute resources."
      },

      // --- PART 4: SPELLING TRAPS (6 Questions) ---
      {
        q: "Choose the CORRECT spelling:",
        ans: "contemporary",
        dist: ["contemperary", "contemporery", "contemparary"],
        hint: "Remember: con + temp + OR + ary."
      },
      {
        q: "Choose the CORRECT spelling:",
        ans: "chronicle",
        dist: ["chronoicle", "cronicle", "chronical"],
        hint: "No extra 'o' after 'chron' — ends in -icle."
      },
      {
        q: "Choose the CORRECT spelling:",
        ans: "chronograph",
        dist: ["chronoghraph", "cronograph", "chronograf"],
        hint: "Just 'chrono' + 'graph' (no 'h' after the 'g')."
      },
      {
        q: "Choose the CORRECT spelling:",
        ans: "temporary",
        dist: ["temprerairy", "temperary", "tempurary"],
        hint: "Remember: temp + OR + ary."
      },
      {
        q: "Choose the CORRECT spelling:",
        ans: "chronically",
        dist: ["chronicaly", "cronically", "chronocially"],
        hint: "chronic + al + ly (two l's!)."
      },
      {
        q: "Choose the CORRECT spelling:",
        ans: "allocate",
        dist: ["alocate", "alloccate", "allokate"],
        hint: "Two l's, one c: al-lo-cate."
      }
    ]
  },

  // --------------------------------------------------------
  // ARCHIVED: UNIT 2, LESSONS 6 & 7 (ALL 20 WORDS)
  // --------------------------------------------------------
  "unit2_lessons6_7": {
    title: "Unit 2 (Lessons 6 & 7): Life, Humans & Nature",
    subtitle: "20 Words: Roots (homo, anima, anthropo, bio) + Plants & Animals",
    questions: [
      { q: "A place where bees and beehives are kept:", ans: "apiary", dist: ["terrarium", "habitat", "burrow"], hint: "Someone allergic to bee stings would stay far away from this." },
      { q: "Living in or connected with trees (from Latin 'arbor' meaning tree):", ans: "arboreal", dist: ["amphibious", "carnivorous", "homogeneous"], hint: "Describes monkeys, squirrels, and tree frogs." },
      { q: "The scientific study of plants (from Greek 'botanikos'):", ans: "botany", dist: ["zoology", "biology", "anthropology"], hint: "If you love studying flowers, trees, and crops, study _____." },
      { q: "To dig a hole or tunnel in the ground for shelter; to hide or nestle:", ans: "burrow", dist: ["cultivate", "reap", "habitat"], hint: "Rabbits and woodchucks do this in the ground." },
      { q: "Meat-eating; feeding on the flesh of other animals (from 'carn-' + 'vorare'):", ans: "carnivorous", dist: ["arboreal", "amphibious", "humane"], hint: "Lions, wolves, and sharks are _____ animals." },
      { q: "To prepare land and raise, nurture, or grow crops and plants:", ans: "cultivate", dist: ["reap", "burrow", "terrarium"], hint: "Farmers first _____ their crops before harvesting them." },
      { q: "The natural dwelling place, environment, or home of an animal or plant:", ans: "habitat", dist: ["apiary", "terrarium", "burrow"], hint: "From Latin 'habitare' meaning to dwell." },
      { q: "To cut and gather a crop; to obtain, harvest, or acquire:", ans: "reap", dist: ["cultivate", "burrow", "zoology"], hint: "Another word for harvest." },
      { q: "A glass-enclosed container or place for keeping plants and small animals indoors:", ans: "terrarium", dist: ["apiary", "habitat", "botany"], hint: "People sometimes keep ferns and small lizards in a _____." },
      { q: "The scientific study of animals and animal life:", ans: "zoology", dist: ["botany", "anthropology", "biology"], hint: "Think of a 'zoo' + 'logy' (study of)." },
      { q: "Able to live both on land and in water ('amphi' + 'bio'):", ans: "amphibious", dist: ["arboreal", "animated", "carnivorous"], hint: "Frogs and salamanders are _____ creatures." },
      { q: "The science or study of human beings, their origins, and cultures ('anthropos' + 'logy'):", ans: "anthropology", dist: ["biology", "zoology", "philanthropy"], hint: "The scientific study of humanity." },
      { q: "Full of life, energy, or excitement; lively (from 'animare'):", ans: "animated", dist: ["unanimous", "humane", "homogeneous"], hint: "Gesturing wildly and speaking loudly in an _____ conversation." },
      { q: "A medicine or substance that fights or destroys harmful bacteria ('anti' + 'bio'):", ans: "antibiotic", dist: ["biology", "botany", "amphibious"], hint: "Used as an ointment on a cut to prevent infection." },
      { q: "The science or study of all living things ('bio' + 'logy'):", ans: "biology", dist: ["botany", "zoology", "anthropology"], hint: "Combines 'bio' (life) + 'logy' (science of)." },
      { q: "The killing of one human being by another ('homo' + 'cida'):", ans: "homicide", dist: ["homogeneous", "humane", "philanthropy"], hint: "Combines 'homo' (man) + 'cida' (to kill)." },
      { q: "Of the same kind; alike or uniform throughout ('homo' + 'genos'):", ans: "homogeneous", dist: ["unanimous", "humane", "animated"], hint: "Combines 'homo' (same) + 'genos' (kind)." },
      { q: "Showing kindness, compassion, or mercy toward people or animals (from 'humanus'):", ans: "humane", dist: ["unanimous", "homogeneous", "carnivorous"], hint: "Treating animals and people with gentle compassion." },
      { q: "Active effort to promote human welfare; charity or generosity ('philos' + 'anthropos'):", ans: "philanthropy", dist: ["anthropology", "biology", "unanimous"], hint: "Loving humanity and giving to help others." },
      { q: "Fully in agreement; sharing the exact same opinion or mind ('unus' + 'animus'):", ans: "unanimous", dist: ["homogeneous", "animated", "humane"], hint: "Everyone thinking with 'one mind'." }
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
