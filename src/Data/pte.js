export const CONTACT = {
  whatsappNumber: "8801626618090", // international format, no + or spaces
  whatsappDisplay: "01626618090",
  email: "mehedievo@gmail.com",
};

export const TRAINER = {
  name: "Mehedi Hasan Evo",
  title: "Pearson Certified PTE Trainer",
  score: 84,
  maxScore: 90,
};

export const SKILL_COLORS = {
  Speaking: "var(--accent)",
  Writing: "#f59e0b",
  Reading: "#0ea5e9",
  Listening: "#a855f7",
};

export const ONE_TO_ONE = {
  id: "one",
  name: "1-to-1 Session",
  title: "1-to-1 PTE Academic Sessions",
  badge: "Personal coaching · limited slots",
  tagline:
    "Stop guessing why your score is stuck. Get focused, personal coaching built around your weak question types.",
  feeLabel: "Session fee",
  fee: 2000,
  unit: "per session · 2 hours each",
  perks: [
    {
      title: "100% personal attention",
      text: "The full 2 hours are built around you, not a group.",
    },
    {
      title: "Your weak areas only",
      text: "We work on the question types that are costing you marks.",
    },
    {
      title: "Honest feedback",
      text: "Clear, direct feedback on exactly where you are going wrong.",
    },
  ],
  tasks: [
    "Describe Image",
    "Re-tell Lecture",
    "Summarize Group Discussion",
    "Respond to a Situation",
    "Summarize Written Text",
    "Write Essay",
    "Summarize Spoken Text",
    "Read Aloud",
    "Repeat Sentence",
    "Write from Dictation",
    "Reading & Listening tasks",
  ],
  steps: [
    "Tell me your target score and weak areas",
    "Focused practice on the question types you choose",
    "Strategies, tips and tricks you can use in the real test",
  ],
};

export const COURSE = {
  id: "course",
  name: "Full Course",
  title: "PTE Academic Preparation Course",
  badge: "New batch · now enrolling",
  tagline:
    "Structured live classes, ALFA portal performance tracking and personal mock test feedback.",
  feeLabel: "Course fee",
  fee: 6500,
  oldFee: 8500,
  unit: "offer price · limited seats",
  classes: 12,
  weeks: 4,
  schedule: "Every Sunday, Tuesday & Thursday",
  time: "10:00 AM – 12:00 PM",
  perks: [
    {
      title: "12 focused classes",
      text: "Every question type covered, with solve classes for Speaking, Writing, Reading and Listening.",
    },
    {
      title: "ALFA portal monitoring",
      text: "Your performance is tracked throughout and mistakes are corrected as they happen.",
    },
    {
      title: "Up to 5 counselling sessions",
      text: "Mock test improvement sessions after your tests are personally evaluated.",
    },
  ],
  days: [
    {
      day: 1,
      skill: "Speaking",
      topic:
        "Orientation, Read Aloud, Repeat Sentence & Write from Dictation",
    },
    { day: 2, skill: "Speaking", topic: "Describe Image" },
    {
      day: 3,
      skill: "Speaking",
      topic: "Re-tell Lecture & Summarize Spoken Text",
    },
    {
      day: 4,
      skill: "Speaking",
      topic:
        "Summarize Group Discussion, Respond to a Situation & Answer Short Question",
    },
    { day: 5, skill: "Speaking", topic: "Speaking Solve Class" },
    {
      day: 6,
      skill: "Writing",
      topic: "Summarize Written Text & Write Essay",
    },
    { day: 7, skill: "Writing", topic: "Writing Solve Class" },
    {
      day: 8,
      skill: "Reading",
      topic:
        "Fill in the Blanks (Dropdown & Drag and Drop), Re-order Paragraphs & MCQ",
    },
    { day: 9, skill: "Reading", topic: "Reading Solve Class" },
    {
      day: 10,
      skill: "Listening",
      topic: "Fill in the Blanks (Type In), Highlight Incorrect Words & MCQ",
    },
    {
      day: 11,
      skill: "Listening",
      topic: "Highlight Correct Summary & Select Missing Word",
    },
    {
      day: 12,
      skill: "Listening",
      topic: "Listening Solve Class & Full Test Solve",
    },
  ],
  support: {
    title: "Monitored. Evaluated. Improved.",
  },
  structure: [
    {
      part: "Speaking & Writing",
      time: "approx. 76–84 min",
      tasks:
        "Read Aloud · Repeat Sentence · Describe Image · Re-tell Lecture · Answer Short Question · Summarize Group Discussion · Respond to a Situation · Summarize Written Text · Write Essay",
    },
    {
      part: "Reading",
      time: "approx. 29–30 min",
      tasks:
        "Fill in the Blanks (Dropdown) · Multiple Choice, Multiple Answers · Re-order Paragraphs · Fill in the Blanks (Drag and Drop) · Multiple Choice, Single Answer",
    },
    {
      part: "Listening",
      time: "approx. 30–43 min",
      tasks:
        "Summarize Spoken Text · Multiple Choice, Multiple Answers · Fill in the Blanks (Type In) · Highlight Correct Summary · Multiple Choice, Single Answer · Select Missing Word · Highlight Incorrect Words · Write from Dictation",
    },
  ],
};

export const formatTaka = (n) => n.toLocaleString("en-US");

export const waLink = (plan) =>
  `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(
    plan === "one"
      ? "Hi Mehedi, I'd like to book a 1-to-1 PTE session."
      : "Hi Mehedi, I'd like to join the PTE Academic Preparation Course.",
  )}`;