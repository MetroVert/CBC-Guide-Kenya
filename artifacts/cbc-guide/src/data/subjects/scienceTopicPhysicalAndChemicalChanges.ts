import type { InteractiveLearningModule } from "../../types/subject";

export const physicalAndChemicalChangesModule: InteractiveLearningModule = {
  lessonTitle: "Physical and Chemical Changes: States and Reactions",
  introduction:
    "Matter can change in appearance or become a new substance. This lesson helps you distinguish physical and chemical changes, describe changes of state, and identify useful and harmful changes in everyday life.",
  lessonGoals: [
    "Describe the particle arrangement in solids, liquids and gases",
    "Explain melting, boiling, freezing and condensation",
    "Distinguish physical changes from chemical changes",
    "Give examples of reversible and irreversible changes",
    "Describe useful and harmful changes in the environment",
  ],
  lessonSections: [
    {
      heading: "Particles in the three states",
      paragraphs: [
        "Matter is made of tiny particles. In a solid they are packed closely and vibrate in fixed positions. In a liquid they are close together but can move past one another. In a gas they are far apart and move freely.",
        "Heating usually gives particles more energy. Cooling removes energy. Changes of state do not make a new substance.",
        "Melting changes a solid to a liquid, freezing changes a liquid to a solid, boiling changes a liquid to a gas throughout the liquid, evaporation changes a liquid to a gas from its surface, and condensation changes a gas to a liquid.",
      ],
      examples: [
        {
          prompt: "Name the change of state when ice is heated until it becomes liquid water.",
          steps: ["Ice is solid water.", "Liquid water is formed.", "The change is melting."],
          answer: "Melting",
        },
      ],
    },
    {
      heading: "Physical changes",
      paragraphs: [
        "A physical change changes the form or state of a substance but not its chemical identity. Cutting paper, dissolving sugar in water and melting ice are physical changes.",
        "Many physical changes are reversible. Ice can melt and the water can freeze again. However, some physical changes, such as tearing paper, are difficult or impossible to reverse.",
      ],
      examples: [
        {
          prompt: "Is dissolving salt in water a physical or chemical change?",
          steps: ["The salt spreads through the water.", "No new substance is formed.", "The salt can be recovered by evaporating the water."],
          answer: "It is a physical change.",
        },
      ],
    },
    {
      heading: "Chemical changes",
      paragraphs: [
        "A chemical change produces one or more new substances. It may involve a colour change, gas production, a temperature change, or formation of a solid.",
        "Rusting, burning, digestion and cooking are chemical changes. Many chemical changes are difficult to reverse.",
      ],
      examples: [
        {
          prompt: "A brown piece of iron is left in damp air and forms reddish-brown rust. Is this a chemical change?",
          steps: ["A new substance, rust, forms.", "The change is not reversed by melting or freezing.", "It is a chemical change."],
          answer: "Yes. Rusting is a chemical change.",
        },
      ],
    },
  ],
  curriculumSource: {
    title: "Kenya Institute of Curriculum Development (KICD)",
    label: "Integrated Science Grade 8 Curriculum Design (revised April 2024)",
    url: "https://kicd.ac.ke/wp-content/uploads/2024/06/Integrated-Science-Grade-8-Design-Formatted-April-2024.pdf",
    note: "This lesson follows sub-strand 1.2 Physical and Chemical Changes of the KICD design. Explanations and questions were written for this site.",
  },
  worksheet: {
    title: "Physical and Chemical Changes — Practice Worksheet",
    instructions: "Answer each question and use the evidence provided to support your answer.",
    questions: [
      { prompt: "Name the three states of matter.", answer: "Solid, liquid and gas", explanation: "These states differ in particle arrangement and movement." },
      { prompt: "What is melting?", answer: "A change from solid to liquid.", explanation: "It occurs when a solid gains enough heat." },
      { prompt: "Is melting ice a physical or chemical change?", answer: "A physical change.", explanation: "Only the state changes; the substance is still water." },
      { prompt: "State two signs that a chemical change may have occurred.", answer: "Possible signs include a new colour, gas bubbles, heat or light, or formation of a new solid.", explanation: "A sign suggests a change, but evidence should be considered carefully." },
      { prompt: "Explain why burning wood is a chemical change.", answer: "Burning forms new substances such as ash and gases.", explanation: "The original wood cannot be recovered easily." },
      { prompt: "Name the change when steam becomes liquid water.", answer: "Condensation", explanation: "Condensation changes gas to liquid." },
      { prompt: "Is sugar dissolving in water a chemical change?", answer: "No. It is a physical change.", explanation: "The sugar particles spread through the water and can be recovered." },
      { prompt: "Give one useful chemical change and one harmful chemical change.", answer: "Useful: cooking food or making medicine. Harmful: rusting or pollution from burning fuel.", explanation: "Effects depend on whether the change benefits or harms people and the environment." },
    ],
  },
  quizzes: [
    {
      id: "physical-and-chemical-changes",
      title: "Physical and Chemical Changes Quiz",
      description: "Particles, changes of state and evidence of chemical reactions.",
      questions: [
        { prompt: "In which state are particles closest together?", options: ["Solid", "Liquid", "Gas", "Vacuum"], correctAnswer: 0, feedback: "Particles in a solid are packed closely." },
        { prompt: "Which change turns a liquid into a gas?", options: ["Freezing", "Boiling", "Melting", "Condensation"], correctAnswer: 1, feedback: "Boiling changes a liquid to a gas." },
        { prompt: "Which is a chemical change?", options: ["Ice melting", "Paper being cut", "Iron rusting", "Salt dissolving"], correctAnswer: 2, feedback: "Rusting forms a new substance." },
        { prompt: "What happens during condensation?", options: ["Gas becomes liquid", "Solid becomes gas", "Liquid becomes solid", "Solid becomes liquid"], correctAnswer: 0, feedback: "Condensation changes a gas into a liquid." },
        { prompt: "Which change is usually reversible?", options: ["Burning wood", "Cooking an egg", "Melting ice", "Rusting iron"], correctAnswer: 2, feedback: "The water can be frozen again." },
        { prompt: "Which statement describes a physical change?", options: ["A new substance forms", "The substance's state or form changes", "Gas is always produced", "The change is always permanent"], correctAnswer: 1, feedback: "A physical change does not change chemical identity." },
        { prompt: "What evidence supports a chemical change?", options: ["A new substance forms", "Only shape changes", "Particles move closer", "A solid is broken"], correctAnswer: 0, feedback: "New substances are the key evidence." },
        { prompt: "Evaporation happens from where?", options: ["Only at the bottom", "Only at the surface", "Only inside a solid", "Only after freezing"], correctAnswer: 1, feedback: "Evaporation occurs from a liquid's surface." },
      ],
    },
  ],
};
