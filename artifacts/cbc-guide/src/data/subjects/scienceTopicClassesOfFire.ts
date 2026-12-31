import type { InteractiveLearningModule } from "../../types/subject";

export const classesOfFireModule: InteractiveLearningModule = {
  lessonTitle: "Classes of Fire: Causes, Control and Safety",
  introduction:
    "Fire can protect and harm us. This lesson explains the fire triangle, common causes and classes of fire, suitable control methods, and safe emergency actions.",
  lessonGoals: [
    "Identify oxygen, fuel and heat as the components of the fire triangle",
    "Classify common fires",
    "Choose a safe method to control a fire",
    "Describe fire safety equipment",
    "Explain why water or the wrong extinguisher can be dangerous",
  ],
  lessonSections: [
    {
      heading: "The fire triangle",
      paragraphs: [
        "Fire needs fuel, heat and oxygen. Fuel is the material that burns, heat raises the fuel to its ignition temperature, and oxygen supports burning.",
        "Removing one side of the fire triangle stops or prevents a fire. Cooling removes heat, covering a fire removes oxygen, and removing nearby fuel can stop it spreading.",
      ],
    },
    {
      heading: "Classes of fire",
      paragraphs: [
        "Class A fires involve ordinary combustible solids such as wood and paper.",
        "Class B fires involve flammable liquids or gases such as petrol or cooking oil.",
        "Class C fires involve electrical equipment. The electricity should be switched off safely before the fire is controlled.",
        "A cooking-oil fire is especially dangerous when water is used. Water can sink below hot oil, change to steam rapidly and spread burning oil.",
      ],
    },
    {
      heading: "Fire control and safety",
      paragraphs: [
        "A fire extinguisher is selected for the class of fire. Water extinguishers cool Class A fires. Foam or dry powder may control some liquid and electrical fires, while carbon dioxide is suitable for some electrical fires.",
        "Never fight a fire if it is spreading, producing thick smoke, or blocking your exit. Raise the alarm, leave the area and call emergency services.",
        "If someone's clothes catch fire, stop them from running, instruct them to drop and roll, and use a blanket or fire-resistant cover. Do not pour water on a person with a deep burn.",
      ],
      examples: [
        {
          prompt: "A small grease fire starts in a pan. What should you do?",
          steps: ["Do not carry the pan or throw water on it.", "Turn off the heat only if it is safe.", "Cover the pan with a metal lid or use an approved extinguisher."],
          answer: "Switch off the heat and cover the pan, if safe.",
        },
      ],
    },
  ],
  curriculumSource: {
    title: "Kenya Institute of Curriculum Development (KICD)",
    label: "Integrated Science Grade 8 Curriculum Design (revised April 2024)",
    url: "https://kicd.ac.ke/wp-content/uploads/2024/06/Integrated-Science-Grade-8-Design-Formatted-April-2024.pdf",
    note: "This lesson follows sub-strand 1.3 Classes of Fire of the KICD design. It is educational content, not a substitute for professional fire-safety training.",
  },
  worksheet: {
    title: "Classes of Fire — Practice Worksheet",
    instructions: "Choose safe answers. Fire control should be done only under supervision.",
    questions: [
      { prompt: "Name the three sides of the fire triangle.", answer: "Fuel, heat and oxygen.", explanation: "Removing any one side prevents or stops a fire." },
      { prompt: "What fuel causes a Class A fire?", answer: "Ordinary combustible solids such as wood or paper.", explanation: "Class A fires involve solids." },
      { prompt: "Why is water dangerous on burning cooking oil?", answer: "Water can sink below hot oil and rapidly become steam, spreading the burning oil.", explanation: "It can cause serious splashes and spread the fire." },
      { prompt: "What should be done before extinguishing an electrical fire?", answer: "Switch off or isolate the electrical supply if this can be done safely.", explanation: "This removes the electrical hazard." },
      { prompt: "Give one way of removing heat from a fire.", answer: "Use a suitable extinguisher or cool it with water for a suitable fuel type.", explanation: "Cooling lowers the temperature below ignition." },
      { prompt: "What should you do if a fire blocks your exit?", answer: "Raise the alarm and leave by another safe route.", explanation: "Never enter or move through smoke." },
      { prompt: "How should a burning petrol fire be controlled?", answer: "Use a suitable foam or dry-powder extinguisher and keep away from flames.", explanation: "Never use water on most petrol fires." },
      { prompt: "What does 'stop, drop and roll' help to do?", answer: "It helps smother flames when a person's clothes are burning.", explanation: "Rolling limits the supply of oxygen." },
    ],
  },
  quizzes: [
    {
      id: "classes-of-fire",
      title: "Classes of Fire Quiz",
      description: "The fire triangle, fire classes and emergency safety.",
      questions: [
        { prompt: "Which is not one part of the fire triangle?", options: ["Fuel", "Heat", "Oxygen", "Smoke"], correctAnswer: 3, feedback: "The triangle is fuel, heat and oxygen." },
        { prompt: "Wood and paper fires are usually which class?", options: ["Class A", "Class B", "Class C", "Class D"], correctAnswer: 0, feedback: "Class A covers ordinary combustible solids." },
        { prompt: "Why should water not be used on burning petrol?", options: ["Petrol is too cold", "Water may spread it", "It makes petrol disappear", "It removes oxygen"], correctAnswer: 1, feedback: "Water can spread burning petrol." },
        { prompt: "What is the safest first action for a spreading fire?", options: ["Take a video", "Raise the alarm and evacuate", "Open windows", "Move through smoke"], correctAnswer: 1, feedback: "Safety and evacuation come first." },
        { prompt: "Covering a small pan fire mainly removes which side of the triangle?", options: ["Fuel", "Heat", "Oxygen", "Smoke"], correctAnswer: 2, feedback: "The lid prevents oxygen reaching the fire." },
        { prompt: "Which extinguisher information should you check?", options: ["Its colour only", "The class of fire it is suitable for", "Its age only", "The room temperature"], correctAnswer: 1, feedback: "The wrong extinguisher can worsen a fire." },
        { prompt: "If someone's clothes catch fire, what should they do?", options: ["Run outside", "Stop, drop and roll", "Pour petrol on them", "Stand still"], correctAnswer: 1, feedback: "Stop, drop and roll can help smother flames." },
        { prompt: "Before fighting an electrical fire, what should be done if safe?", options: ["Add water", "Switch off the electricity", "Touch the wires", "Use a fan"], correctAnswer: 1, feedback: "Isolate the electrical supply." },
      ],
    },
  ],
};
