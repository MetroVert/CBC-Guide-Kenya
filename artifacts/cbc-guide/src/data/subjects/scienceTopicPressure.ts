import type { InteractiveLearningModule } from "../../types/subject";

export const pressureModule: InteractiveLearningModule = {
  lessonTitle: "Pressure: In Solids, Liquids and Everyday Life",
  introduction:
    "Pressure explains why a sharp knife cuts, why dams have thick walls and how hydraulic systems work. This lesson introduces pressure in solids and liquids and its applications.",
  lessonGoals: [
    "Define pressure",
    "Calculate pressure using force and area",
    "Explain pressure in liquids",
    "Describe Pascal's principle",
    "Apply pressure ideas to everyday situations",
  ],
  lessonSections: [
    {
      heading: "Pressure in solids",
      paragraphs: [
        "Pressure is force acting normally on a surface per unit area.",
        "Pressure = force ÷ area.",
        "The SI unit is the pascal (Pa). One pascal is one newton per square metre.",
        "A large force over a small area produces high pressure. This is why nails and knives have sharp ends.",
      ],
      examples: [
        {
          prompt: "A force of 60 N acts on an area of 0.02 m². Calculate the pressure.",
          steps: ["Pressure = force ÷ area.", "Pressure = 60 ÷ 0.02.", "The result is 3000 Pa."],
          answer: "3000 Pa",
        },
      ],
    },
    {
      heading: "Pressure in liquids",
      paragraphs: [
        "Pressure in a liquid increases with depth and acts in all directions.",
        "It also depends on the density of the liquid. A denser liquid produces greater pressure at the same depth.",
        "Dams are wider and stronger at the base because liquid pressure is greater at greater depth.",
      ],
    },
    {
      heading: "Applications",
      paragraphs: [
        "Pascal's principle states that pressure applied to an enclosed incompressible liquid is transmitted through the liquid.",
        "Hydraulic brakes and lifts use this principle. A small force on a small piston can create a larger force on a larger piston.",
        "A large tyre area spreads the weight of a vehicle and reduces pressure on soft ground.",
      ],
    },
  ],
  curriculumSource: {
    title: "Kenya Institute of Curriculum Development (KICD)",
    label: "Integrated Science Grade 8 Curriculum Design (revised April 2024)",
    url: "https://kicd.ac.ke/wp-content/uploads/2024/06/Integrated-Science-Grade-8-Design-Formatted-April-2024.pdf",
    note: "This lesson follows sub-strand 3.2 Pressure of the KICD design.",
  },
  worksheet: {
    title: "Pressure — Practice Worksheet",
    instructions: "Show the formula, substitution and unit in every calculation.",
    questions: [
      { prompt: "Define pressure.", answer: "Force acting normally per unit area.", explanation: "Pressure describes how concentrated a force is." },
      { prompt: "Write the pressure formula.", answer: "Pressure = force ÷ area.", explanation: "Use area in square metres." },
      { prompt: "A 40 N force acts on 0.02 m². Find the pressure.", answer: "2000 Pa.", explanation: "40 ÷ 0.02 = 2000." },
      { prompt: "What happens to liquid pressure as depth increases?", answer: "It increases.", explanation: "The weight of liquid above increases." },
      { prompt: "Why are dam walls thicker at the bottom?", answer: "Water pressure is greater at greater depth.", explanation: "The base must resist larger pressure." },
      { prompt: "Why does a sharp knife cut easily?", answer: "Its small area concentrates force and produces high pressure.", explanation: "The same force gives higher pressure on a smaller area." },
      { prompt: "State Pascal's principle.", answer: "Pressure applied to an enclosed liquid is transmitted through the liquid.", explanation: "This allows hydraulic systems to work." },
      { prompt: "Give one application of hydraulic pressure.", answer: "Hydraulic brakes or a hydraulic lift.", explanation: "They multiply force through linked pistons." },
    ],
  },
  quizzes: [
    {
      id: "pressure",
      title: "Pressure Quiz",
      description: "Pressure calculations, liquid pressure and applications.",
      questions: [
        { prompt: "Pressure is:", options: ["Force ÷ area", "Force × area", "Area ÷ force", "Mass × area"], correctAnswer: 0, feedback: "Pressure equals force divided by area." },
        { prompt: "The SI unit of pressure is:", options: ["Pascal", "Newton", "Metre", "Kilogram"], correctAnswer: 0, feedback: "Pressure is measured in pascals." },
        { prompt: "A smaller area with the same force gives:", options: ["Less pressure", "Greater pressure", "No pressure", "Lower force"], correctAnswer: 1, feedback: "Pressure increases as area decreases." },
        { prompt: "Liquid pressure increases with:", options: ["Depth", "Height above the liquid", "Smaller density", "Less liquid"], correctAnswer: 0, feedback: "Pressure increases with depth." },
        { prompt: "Why are dam walls thicker at the base?", options: ["Liquid pressure is greater there", "The top holds more water", "Air pressure is greater", "To reduce pressure"], correctAnswer: 0, feedback: "Pressure is greatest at greater depth." },
        { prompt: "Pascal's principle applies to:", options: ["Enclosed liquids", "Solid stones", "Open air only", "Light waves"], correctAnswer: 0, feedback: "Pressure in an enclosed liquid is transmitted." },
        { prompt: "Which uses hydraulic pressure?", options: ["Car brake system", "Barometer only", "Thermometer", "Microscope"], correctAnswer: 0, feedback: "Hydraulic brakes transmit pressure through fluid." },
        { prompt: "A 100 N force over 2 m² produces:", options: ["50 Pa", "200 Pa", "100 Pa", "0.02 Pa"], correctAnswer: 0, feedback: "100 ÷ 2 = 50 Pa." },
      ],
    },
  ],
};
