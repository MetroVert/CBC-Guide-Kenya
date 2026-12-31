import type { InteractiveLearningModule } from "../../types/subject";

export const movementOfMaterialsModule: InteractiveLearningModule = {
  lessonTitle: "Movement of Materials in and out of the Cell",
  introduction:
    "Cells exchange substances with their surroundings. This lesson explains diffusion and osmosis and relates them to transport in living organisms.",
  lessonGoals: [
    "Define diffusion",
    "Define osmosis",
    "Describe factors that affect diffusion",
    "Explain the role of diffusion and osmosis in living things",
    "Carry out safe simple demonstrations",
  ],
  lessonSections: [
    {
      heading: "Diffusion",
      paragraphs: [
        "Diffusion is the net movement of particles from a region of higher concentration to a region of lower concentration.",
        "Diffusion is faster when the concentration difference is greater, the temperature is higher, the particles are smaller and the diffusion distance is shorter.",
        "In the lungs, oxygen diffuses from air sacs into the blood and carbon dioxide diffuses in the opposite direction.",
      ],
      examples: [
        {
          prompt: "Why does perfume smell spread across a room?",
          steps: ["Perfume particles are concentrated near the bottle.", "They move and spread through the air.", "Particles diffuse from high to low concentration."],
          answer: "Because perfume particles diffuse through the air.",
        },
      ],
    },
    {
      heading: "Osmosis",
      paragraphs: [
        "Osmosis is the net movement of water molecules through a partially permeable membrane.",
        "Water moves from a dilute solution to a concentrated solution. The cell membrane is partially permeable.",
        "Osmosis occurs in living cells. In a plant, water enters root cells and helps maintain firmness.",
      ],
    },
    {
      heading: "Plant cells and osmosis",
      paragraphs: [
        "In water, a plant cell may take in water by osmosis. The vacuole expands and the cell wall prevents bursting.",
        "In a concentrated salt or sugar solution, water leaves the cell. The cytoplasm pulls away from the cell wall, a process called plasmolysis.",
      ],
    },
  ],
  curriculumSource: {
    title: "Kenya Institute of Curriculum Development (KICD)",
    label: "Integrated Science Grade 8 Curriculum Design (revised April 2024)",
    url: "https://kicd.ac.ke/wp-content/uploads/2024/06/Integrated-Science-Grade-8-Design-Formatted-April-2024.pdf",
    note: "This lesson follows sub-strand 2.2 Movement of Materials in and out of the Cell of the KICD design.",
  },
  worksheet: {
    title: "Movement of Materials — Practice Worksheet",
    instructions: "Use scientific terms carefully and explain the direction of movement.",
    questions: [
      { prompt: "Define diffusion.", answer: "The net movement of particles from high concentration to low concentration.", explanation: "Particles continue moving but there is a net movement." },
      { prompt: "Define osmosis.", answer: "The net movement of water through a partially permeable membrane.", explanation: "Water moves from a dilute to a concentrated solution." },
      { prompt: "Name two factors that affect diffusion.", answer: "Temperature and concentration difference.", explanation: "Distance and particle size also affect diffusion." },
      { prompt: "What membrane is needed for osmosis?", answer: "A partially permeable membrane.", explanation: "It allows water but not all dissolved particles through." },
      { prompt: "What happens to plant cells in pure water?", answer: "They take in water and become firm.", explanation: "Water enters by osmosis." },
      { prompt: "What happens to plant cells in concentrated salt solution?", answer: "Water leaves them and they may become plasmolysed.", explanation: "The outside solution is more concentrated." },
      { prompt: "How does oxygen move into blood in the lungs?", answer: "It diffuses from the air sacs into the blood.", explanation: "There is a higher oxygen concentration in the air sacs." },
      { prompt: "Give one role of diffusion in plants.", answer: "Gas exchange in leaves.", explanation: "Carbon dioxide and oxygen diffuse through the leaf." },
    ],
  },
  quizzes: [
    {
      id: "movement-of-materials",
      title: "Movement of Materials Quiz",
      description: "Diffusion, osmosis and movement through membranes.",
      questions: [
        { prompt: "Diffusion is movement from:", options: ["Low to high concentration", "High to low concentration", "Solid to nucleus", "Membrane to water"], correctAnswer: 1, feedback: "Diffusion is net movement down a concentration gradient." },
        { prompt: "Osmosis specifically involves:", options: ["Water", "Proteins", "Starch", "Air"], correctAnswer: 0, feedback: "Osmosis is the movement of water through a partially permeable membrane." },
        { prompt: "A partially permeable membrane:", options: ["Allows all particles through", "Allows only water through", "Allows some particles through", "Allows no particles through"], correctAnswer: 2, feedback: "It permits certain particles, especially water, to pass." },
        { prompt: "Diffusion occurs faster when:", options: ["Temperature is higher", "Temperature is lower", "Distance is longer", "No concentration difference exists"], correctAnswer: 0, feedback: "Higher temperature gives particles more kinetic energy." },
        { prompt: "Water enters plant root cells mainly by:", options: ["Osmosis", "Digestion", "Photosynthesis", "Respiration"], correctAnswer: 0, feedback: "Water moves into roots by osmosis." },
        { prompt: "A plant placed in concentrated salt solution may:", options: ["Become firm", "Lose water", "Gain minerals rapidly", "Produce roots"], correctAnswer: 1, feedback: "Water leaves the cells by osmosis." },
        { prompt: "Which is an example of diffusion?", options: ["Perfume spreading in a room", "Water entering a membrane", "A plant growing", "A leaf absorbing light"], correctAnswer: 0, feedback: "Perfume particles spread from high to low concentration." },
        { prompt: "What happens to a plant cell as it gains water?", options: ["It shrinks", "It becomes firm", "It bursts easily", "It loses its cell wall"], correctAnswer: 1, feedback: "The cell wall prevents bursting and the cell becomes firm." },
      ],
    },
  ],
};
