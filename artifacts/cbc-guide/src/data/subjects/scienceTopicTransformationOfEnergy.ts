import type { InteractiveLearningModule } from "../../types/subject";

export const transformationOfEnergyModule: InteractiveLearningModule = {
  lessonTitle: "Transformation of Energy",
  introduction:
    "Energy changes from one form to another in machines, nature and the human body. This lesson identifies forms and sources of energy and describes useful transformations and safety measures.",
  lessonGoals: [
    "Identify forms and sources of energy",
    "Describe energy transformations",
    "Explain conservation of energy",
    "Identify useful devices that transform energy",
    "Describe safe use of energy sources",
  ],
  lessonSections: [
    {
      heading: "Forms and sources of energy",
      paragraphs: [
        "Energy exists in forms such as chemical, heat, light, electrical, kinetic, potential and sound energy.",
        "Sources include the Sun, food, batteries, fuel, wind and moving water. A source provides energy that can be stored or transformed.",
      ],
    },
    {
      heading: "Energy transformations",
      paragraphs: [
        "Energy can change form but is not created or destroyed. This is the law of conservation of energy.",
        "In a battery torch, chemical energy in the battery becomes electrical energy, then light and heat energy.",
        "In a solar panel, light energy becomes electrical energy. In a hydroelectric plant, moving water turns turbines, changing kinetic energy to electrical energy.",
        "A motor changes electrical energy to kinetic energy. A generator changes kinetic energy to electrical energy.",
      ],
      examples: [
        {
          prompt: "A student switches on a radio powered by batteries.",
          steps: ["The battery stores chemical energy.", "A circuit changes it to electrical energy.", "The radio produces sound and some heat."],
          answer: "Chemical → electrical → sound and heat",
        },
      ],
    },
    {
      heading: "Safety",
      paragraphs: [
        "Do not touch exposed wires or damaged electrical equipment. Keep electrical devices away from water and use only correctly rated power sources.",
        "Fuel, candles and stoves can cause burns or fire. Use them under adult supervision and in well-ventilated places.",
      ],
    },
  ],
  curriculumSource: {
    title: "Kenya Institute of Curriculum Development (KICD)",
    label: "Integrated Science Grade 8 Curriculum Design (revised April 2024)",
    url: "https://kicd.ac.ke/wp-content/uploads/2024/06/Integrated-Science-Grade-8-Design-Formatted-April-2024.pdf",
    note: "This lesson follows sub-strand 3.1 Transformation of Energy of the KICD design.",
  },
  worksheet: {
    title: "Transformation of Energy — Practice Worksheet",
    instructions: "State the starting form and final form of energy for each device.",
    questions: [
      { prompt: "Name three forms of energy.", answer: "Possible answers: heat, light, sound, chemical, electrical, kinetic or potential.", explanation: "Energy has many forms." },
      { prompt: "What energy transformation occurs in a battery torch?", answer: "Chemical → electrical → light and heat.", explanation: "The battery supplies chemical energy." },
      { prompt: "What transformation occurs in a solar panel?", answer: "Light energy → electrical energy.", explanation: "The panel converts sunlight directly to electricity." },
      { prompt: "State the law of conservation of energy.", answer: "Energy cannot be created or destroyed; it can only be transformed or transferred.", explanation: "The total amount remains constant." },
      { prompt: "What energy does a moving object have?", answer: "Kinetic energy.", explanation: "Kinetic energy is energy of movement." },
      { prompt: "What transformation occurs in a hydroelectric turbine?", answer: "Kinetic energy of water → kinetic energy of turbine → electrical energy.", explanation: "The generator produces electricity." },
      { prompt: "Name one electrical safety precaution.", answer: "Do not touch exposed wires or damaged devices.", explanation: "Electric shock can be fatal." },
      { prompt: "Why should fuel-burning devices be ventilated?", answer: "To prevent dangerous gases building up.", explanation: "Combustion needs oxygen and can produce harmful gases." },
    ],
  },
  quizzes: [
    {
      id: "transformation-of-energy",
      title: "Transformation of Energy Quiz",
      description: "Forms, sources and energy transformations.",
      questions: [
        { prompt: "What form of energy is stored in food?", options: ["Chemical", "Sound", "Light", "Nuclear"], correctAnswer: 0, feedback: "Food stores chemical energy." },
        { prompt: "A battery torch changes:", options: ["Chemical to light", "Heat to sound", "Light to chemical", "Kinetic to nuclear"], correctAnswer: 0, feedback: "Chemical energy becomes electrical energy, then light." },
        { prompt: "A generator changes:", options: ["Electrical to kinetic", "Kinetic to electrical", "Light to heat", "Sound to chemical"], correctAnswer: 1, feedback: "Generators convert kinetic energy to electricity." },
        { prompt: "A solar panel mainly changes:", options: ["Light to electrical", "Heat to sound", "Chemical to light", "Kinetic to chemical"], correctAnswer: 0, feedback: "Solar panels convert light to electrical energy." },
        { prompt: "Energy can be:", options: ["Created from nothing", "Destroyed completely", "Transformed from one form to another", "Removed from the universe"], correctAnswer: 2, feedback: "Energy is conserved and can change form." },
        { prompt: "A moving car has:", options: ["Kinetic energy", "No energy", "Only light energy", "Only chemical energy"], correctAnswer: 0, feedback: "Movement is associated with kinetic energy." },
        { prompt: "Which is unsafe near exposed electricity?", options: ["Keeping dry", "Using an adult", "Touching wet wires", "Switching off"], correctAnswer: 2, feedback: "Never touch wires or damaged electrical devices." },
        { prompt: "In a hydroelectric system, moving water mainly supplies:", options: ["Kinetic energy", "Chemical energy", "Sound energy", "Solar energy"], correctAnswer: 0, feedback: "The moving water has kinetic energy." },
      ],
    },
  ],
};
