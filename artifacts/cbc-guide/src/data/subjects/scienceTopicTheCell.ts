import type { InteractiveLearningModule } from "../../types/subject";

export const theCellModule: InteractiveLearningModule = {
  lessonTitle: "The Cell: Structure, Functions and Magnification",
  introduction:
    "Cells are the basic units of living things. This lesson introduces plant and animal cells, their common structures, the use of a light microscope and how magnification is calculated.",
  lessonGoals: [
    "State that the cell is the basic unit of life",
    "Identify structures in plant and animal cells",
    "Describe the functions of the nucleus, cytoplasm and cell membrane",
    "Compare plant and animal cells",
    "Calculate magnification using an eyepiece and objective lens",
  ],
  lessonSections: [
    {
      heading: "What is a cell?",
      paragraphs: [
        "A cell is the smallest unit that can carry out the basic activities of life. Organisms may consist of one cell or many cells.",
        "A light microscope magnifies a specimen so that structures too small to see with the unaided eye can be observed.",
      ],
    },
    {
      heading: "Parts of an animal cell",
      paragraphs: [
        "The cell membrane is a thin covering that controls movement of materials into and out of the cell.",
        "The cytoplasm is a jelly-like substance where many cell activities occur.",
        "The nucleus contains genetic material and controls the cell's activities.",
        "Animal cells may also contain small vacuoles, mitochondria and other structures.",
      ],
    },
    {
      heading: "Parts of a plant cell",
      paragraphs: [
        "Plant cells have a cell membrane and cytoplasm, nucleus and mitochondria like animal cells.",
        "They also have a cellulose cell wall outside the membrane. The wall gives support and a regular shape.",
        "Chloroplasts contain chlorophyll, which traps light energy for photosynthesis.",
        "A large permanent vacuole stores cell sap and helps keep the cell firm.",
      ],
    },
    {
      heading: "Microscopy and magnification",
      paragraphs: [
        "Total magnification = eyepiece magnification × objective lens magnification.",
        "When preparing a wet mount, place the specimen flat in a drop of water or stain, add a coverslip carefully to avoid trapping air bubbles, and clean the microscope after use.",
      ],
      examples: [
        {
          prompt: "A microscope has an eyepiece marked ×10 and an objective marked ×40. Calculate the total magnification.",
          steps: ["Multiply 10 by 40.", "10 × 40 = 400."],
          answer: "×400",
        },
      ],
    },
  ],
  curriculumSource: {
    title: "Kenya Institute of Curriculum Development (KICD)",
    label: "Integrated Science Grade 8 Curriculum Design (revised April 2024)",
    url: "https://kicd.ac.ke/wp-content/uploads/2024/06/Integrated-Science-Grade-8-Design-Formatted-April-2024.pdf",
    note: "This lesson follows sub-strand 2.1 The Cell of the KICD design. Explanations and questions were written for this site.",
  },
  worksheet: {
    title: "The Cell — Practice Worksheet",
    instructions: "Answer in full sentences and show your magnification calculations.",
    questions: [
      { prompt: "What is a cell?", answer: "The basic unit of a living organism.", explanation: "A cell carries out the basic activities of life." },
      { prompt: "Name the structure that controls movement into and out of a cell.", answer: "The cell membrane.", explanation: "It is selectively permeable." },
      { prompt: "Name two structures found in both plant and animal cells.", answer: "Possible answers: nucleus, cytoplasm, cell membrane and mitochondria.", explanation: "These are common cell structures." },
      { prompt: "Give one function of the nucleus.", answer: "It controls cell activities and contains genetic material.", explanation: "The nucleus directs the cell." },
      { prompt: "Name two structures found only in many plant cells.", answer: "Cell wall and chloroplasts.", explanation: "Plant cells may also have a large permanent vacuole." },
      { prompt: "Calculate magnification if the eyepiece is ×10 and objective is ×20.", answer: "×200", explanation: "10 × 20 = 200." },
      { prompt: "What is the function of chloroplasts?", answer: "They carry out photosynthesis.", explanation: "Chlorophyll traps light energy." },
      { prompt: "Why are cells stained when viewed under a microscope?", answer: "Stain makes structures easier to see.", explanation: "Transparent structures may otherwise be difficult to distinguish." },
    ],
  },
  quizzes: [
    {
      id: "the-cell",
      title: "The Cell Quiz",
      description: "Cell structures, functions and microscope magnification.",
      questions: [
        { prompt: "What is the basic unit of life?", options: ["Atom", "Cell", "Tissue", "Organ"], correctAnswer: 1, feedback: "The cell is the basic unit of living organisms." },
        { prompt: "Which structure controls what enters and leaves a cell?", options: ["Cell wall", "Cell membrane", "Nucleus", "Vacuole"], correctAnswer: 1, feedback: "The cell membrane controls movement." },
        { prompt: "Which structure contains the cell's genetic material?", options: ["Nucleus", "Cytoplasm", "Cell wall", "Chloroplast"], correctAnswer: 0, feedback: "The nucleus contains genetic material." },
        { prompt: "Where does most cell activity occur?", options: ["Cytoplasm", "Cell wall", "Nucleus", "Large vacuole"], correctAnswer: 0, feedback: "The cytoplasm is where many reactions occur." },
        { prompt: "Which structure is found outside the membrane in a plant cell?", options: ["Cell wall", "Chlorophyll", "Mitochondrion", "Nucleolus"], correctAnswer: 0, feedback: "The cellulose cell wall gives support." },
        { prompt: "Which structure traps light for photosynthesis?", options: ["Vacuole", "Chloroplast", "Nucleus", "Cell membrane"], correctAnswer: 1, feedback: "Chloroplasts contain chlorophyll." },
        { prompt: "An ×10 eyepiece and ×40 objective give?", options: ["×50", "×400", "×4", "×140"], correctAnswer: 1, feedback: "Multiply 10 by 40." },
        { prompt: "Which is a plant-cell feature not normally in an animal cell?", options: ["Nucleus", "Cytoplasm", "Large permanent vacuole", "Cell membrane"], correctAnswer: 2, feedback: "Plant cells often have a large permanent vacuole." },
      ],
    },
  ],
};
