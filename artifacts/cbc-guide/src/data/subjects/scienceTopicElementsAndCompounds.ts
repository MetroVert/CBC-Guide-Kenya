import type { InteractiveLearningModule } from "../../types/subject";

// Sub-strand 1.1 Elements and Compounds (Strand 1.0 Mixtures, Elements and
// Compounds) of the KICD Grade 8 Integrated Science design. Explanations,
// examples and questions are original.
export const elementsAndCompoundsModule: InteractiveLearningModule = {
  lessonTitle: "Elements and Compounds: Atoms, Symbols and Word Equations",
  introduction:
    "Everything around us is made of matter, and all matter is built from a small number of basic ingredients. In this lesson you will learn how atoms, elements, molecules and compounds are related, write the symbols of common elements, show reactions with word equations, and see how common elements are used in society.",
  lessonGoals: [
    "Explain how an atom, an element, a molecule and a compound are related",
    "Write the symbols of common elements",
    "Write word equations for reactions that form compounds",
    "Identify the elements in simple compounds",
    "Describe the uses of common elements and read the information on packaging labels",
  ],
  lessonSections: [
    {
      heading: "Atoms, elements, molecules and compounds",
      paragraphs: [
        "An atom is the tiny building block of matter. It is far too small to see, even with an ordinary microscope.",
        "An element is a pure substance made of only one kind of atom. Gold, iron, oxygen and carbon are elements. Gold is made only of gold atoms, and iron only of iron atoms.",
        "A molecule is two or more atoms joined together. Some molecules contain atoms of the same element: oxygen gas is made of molecules with two oxygen atoms joined together. Other molecules contain atoms of different elements: a water molecule has two hydrogen atoms and one oxygen atom.",
        "A compound is a pure substance made of two or more different elements that are chemically joined together. Water is a compound of hydrogen and oxygen. Carbon dioxide is a compound of carbon and oxygen. A compound has properties that are different from the elements it is made from: hydrogen and oxygen are gases, but water is a liquid.",
        "Common mistake: thinking a mixture and a compound are the same. In a mixture the substances are only mixed and are not chemically joined. In a compound the elements are chemically joined, and they cannot be separated easily.",
      ],
      examples: [
        {
          prompt:
            "Say whether each substance is an element or a compound: (a) gold, (b) water, (c) carbon dioxide, (d) oxygen gas.",
          steps: [
            "(a) Gold has only gold atoms, so it is an element.",
            "(b) Water is made of hydrogen and oxygen joined together, so it is a compound.",
            "(c) Carbon dioxide is made of carbon and oxygen joined together, so it is a compound.",
            "(d) Oxygen gas is made of oxygen atoms only (in pairs), so it is an element.",
          ],
          answer: "(a) element   (b) compound   (c) compound   (d) element",
        },
      ],
    },
    {
      heading: "Symbols of common elements",
      paragraphs: [
        "Scientists all over the world use symbols to write the names of elements quickly. A symbol has one capital letter, or a capital letter followed by a small letter, such as C or Cl.",
        "Some symbols come from the first letters of the English name: oxygen (O), carbon (C), hydrogen (H), nitrogen (N), aluminium (Al), chlorine (Cl). Others come from the old Latin names: iron (Fe), copper (Cu), silver (Ag), gold (Au), sodium (Na), mercury (Hg) and lead (Pb).",
        "Common mistake: writing a symbol with the wrong capital or small letter. Co (cobalt, an element) is not the same as CO (carbon monoxide, a compound of carbon and oxygen), and Cl (chlorine) is not CI.",
      ],
      examples: [
        {
          prompt: "Write the symbols for (a) sodium, (b) copper, (c) aluminium, (d) mercury.",
          steps: [
            "(a) Sodium comes from the Latin name natrium: Na.",
            "(b) Copper comes from the Latin name cuprum: Cu.",
            "(c) Aluminium: Al.",
            "(d) Mercury comes from the Latin name hydrargyrum: Hg.",
          ],
          answer: "(a) Na   (b) Cu   (c) Al   (d) Hg",
        },
        {
          prompt: "Write the names of the elements with the symbols Fe, Au, Pb and Cl.",
          steps: ["Fe is iron.", "Au is gold.", "Pb is lead.", "Cl is chlorine."],
          answer: "Iron, gold, lead and chlorine",
        },
      ],
    },
    {
      heading: "Finding the elements in a compound",
      paragraphs: [
        "The name of a compound often tells you which elements it contains. A name ending in -ide shows that the compound has two elements. Sodium chloride has sodium and chlorine. Copper oxide has copper and oxygen. Aluminium oxide has aluminium and oxygen.",
        "Carbon dioxide also has two elements, carbon and oxygen. The “di” in dioxide shows that there are two oxygen atoms for each carbon atom. Water is an exception because we use its common name. It has the two elements hydrogen and oxygen.",
      ],
      examples: [
        {
          prompt: "Name the two elements in each compound: sodium chloride, copper oxide and water.",
          steps: [
            "Sodium chloride: sodium and chlorine.",
            "Copper oxide: copper and oxygen.",
            "Water: hydrogen and oxygen.",
          ],
          answer: "Sodium and chlorine; copper and oxygen; hydrogen and oxygen",
        },
      ],
    },
    {
      heading: "Word equations",
      paragraphs: [
        "A word equation shows a chemical reaction in words. The substances that react together are the reactants, written on the left. The new substance that forms is the product, written on the right. An arrow (→) means “forms” or “produces”.",
        "reactant + reactant → product",
        "These are the word equations to learn for elements forming compounds: sodium + chlorine → sodium chloride; hydrogen + oxygen → water; carbon + oxygen → carbon dioxide; copper + oxygen → copper oxide; aluminium + oxygen → aluminium oxide.",
        "Common mistake: writing the compound on the left. The compound that forms is the product, so it goes after the arrow.",
      ],
      examples: [
        {
          prompt: "Write a word equation for carbon burning in oxygen.",
          steps: [
            "The reactants are carbon and oxygen.",
            "The product is carbon dioxide.",
            "Write: carbon + oxygen → carbon dioxide.",
          ],
          answer: "carbon + oxygen → carbon dioxide",
        },
        {
          prompt: "Write a word equation for aluminium reacting with oxygen.",
          steps: ["The reactants are aluminium and oxygen.", "The product is aluminium oxide."],
          answer: "aluminium + oxygen → aluminium oxide",
        },
        {
          prompt: "What are the reactants and the product in: sodium + chlorine → sodium chloride?",
          steps: [
            "Reactants (left of the arrow): sodium and chlorine.",
            "Product (right of the arrow): sodium chloride, which is table salt.",
          ],
          answer: "Reactants: sodium and chlorine. Product: sodium chloride",
        },
      ],
    },
    {
      heading: "Uses of common elements",
      paragraphs: [
        "Gold and silver are shiny and do not rust easily, so they are used in jewellery and for medals. Copper is a very good conductor of electricity, so it is used in electrical wires. Iron is strong and is used in construction, often as steel, in bridges, nails and roofing sheets. Aluminium is light and strong, and is used in cooking pots and in the bodies of aircraft.",
        "Some elements are minerals that our bodies need as nutrients. Iron helps to make healthy blood, and sodium is found in salt, which helps our bodies work. Chlorine is used to make drinking water safe, and carbon is found in charcoal and in pencil “lead”.",
        "Safety: mercury and lead are poisonous. Mercury was used in some old thermometers, and lead in some paints and batteries. Handle them only with great care and ask an adult for help. Never touch spilt mercury.",
        "Financial literacy: some elements, such as gold and silver, are valuable because they are rare. Think about how the price of an item can depend on what it is made of.",
      ],
      examples: [
        {
          prompt:
            "Match each use with the best element: (a) electrical wires, (b) a gold medal, (c) the frame of a bridge, (d) a light cooking pot.",
          steps: [
            "(a) Copper conducts electricity well.",
            "(b) A gold medal is made of gold, a shiny, valuable element.",
            "(c) Iron (as steel) is strong, so it is used in construction.",
            "(d) Aluminium is light and strong.",
          ],
          answer: "(a) copper   (b) gold   (c) iron   (d) aluminium",
        },
      ],
    },
    {
      heading: "Reading information on labels",
      paragraphs: [
        "Packets, tins and bottles list their ingredients on the label. Reading labels helps you know what a product contains. A packet of table salt may say sodium chloride, and many foods list nutrients such as iron or sodium.",
        "Think about it: collect some empty, clean packets and bottles at home, and make a list of the elements and compounds on their labels. Do not taste or open unknown containers.",
      ],
      examples: [
        {
          prompt:
            "A packet of table salt says “sodium chloride”. Which two elements is the salt made of, and what is the word equation for forming it?",
          steps: [
            "Sodium chloride contains sodium and chlorine.",
            "Word equation: sodium + chlorine → sodium chloride.",
          ],
          answer: "Sodium and chlorine; sodium + chlorine → sodium chloride",
        },
      ],
    },
  ],
  curriculumSource: {
    title: "Kenya Institute of Curriculum Development (KICD)",
    label: "Integrated Science Grade 8 Curriculum Design (revised April 2024)",
    url: "https://kicd.ac.ke/wp-content/uploads/2024/06/Integrated-Science-Grade-8-Design-Formatted-April-2024.pdf",
    note: "This lesson follows sub-strand 1.1 Elements and Compounds of the KICD design. The explanations, examples and questions were written for this site and are not an official KICD publication. Do any practical activity only with an adult's guidance.",
  },
  worksheet: {
    title: "Elements and Compounds — Practice Worksheet",
    instructions:
      "Answer in full sentences where a question asks you to explain. Check your symbols carefully, then check your work with the answer key.",
    questions: [
      {
        prompt: "Explain the difference between an element and a compound.",
        answer:
          "An element is made of only one kind of atom. A compound is made of two or more different elements chemically joined together.",
        explanation: "Iron is an element. Water is a compound of hydrogen and oxygen.",
      },
      {
        prompt: "Say whether each is an element or a compound: (a) iron, (b) water, (c) carbon dioxide, (d) gold.",
        answer: "(a) element   (b) compound   (c) compound   (d) element",
        explanation: "Iron and gold have only one kind of atom. Water and carbon dioxide each contain two elements joined together.",
      },
      {
        prompt: "Write the symbols for oxygen, carbon, hydrogen and nitrogen.",
        answer: "O, C, H and N",
        explanation: "These symbols use the first letter of the English name.",
      },
      {
        prompt: "Write the symbols for sodium, copper, silver and mercury.",
        answer: "Na, Cu, Ag and Hg",
        explanation: "These come from the Latin names natrium, cuprum, argentum and hydrargyrum.",
      },
      {
        prompt: "Write the names of the elements with the symbols Fe, Au, Al and Pb.",
        answer: "Iron, gold, aluminium and lead",
        explanation: "Fe is iron, Au is gold, Al is aluminium, and Pb is lead.",
      },
      {
        prompt: "Write a word equation for carbon burning in oxygen.",
        answer: "carbon + oxygen → carbon dioxide",
        explanation: "Carbon and oxygen are the reactants. Carbon dioxide is the product.",
      },
      {
        prompt: "Write a word equation for hydrogen reacting with oxygen.",
        answer: "hydrogen + oxygen → water",
        explanation: "The product is water, a compound of hydrogen and oxygen.",
      },
      {
        prompt: "Name the elements in (a) sodium chloride and (b) copper oxide.",
        answer: "(a) sodium and chlorine   (b) copper and oxygen",
        explanation: "Names that end in -ide show a compound of two elements, which the name tells you.",
      },
      {
        prompt: "Give two reasons why copper is used for electrical wires.",
        answer: "It is a very good conductor of electricity, and it can be shaped easily into wires.",
        explanation: "Electricity passes through copper easily, and copper can be drawn out into long thin wires.",
      },
      {
        prompt: "Mercury was used in some old thermometers. Why must a broken one be handled with great care?",
        answer: "Mercury is poisonous.",
        explanation: "Never touch spilt mercury. Keep other people away and ask an adult for help.",
      },
    ],
  },
  quizzes: [
    {
      id: "elements-and-compounds",
      title: "Elements and Compounds Quiz",
      description: "Atoms, elements, compounds, symbols, word equations and uses of elements.",
      questions: [
        {
          prompt: "What is the symbol for sodium?",
          options: ["Na", "So", "S", "N"],
          correctAnswer: 0,
          feedback: "Sodium has the symbol Na, from its Latin name natrium.",
        },
        {
          prompt: "What is the symbol for iron?",
          options: ["Fe", "Ir", "I", "In"],
          correctAnswer: 0,
          feedback: "Iron has the symbol Fe, from its Latin name ferrum.",
        },
        {
          prompt: "What do we call the tiny building block that makes up an element?",
          options: ["An atom", "A compound", "A mixture", "A product"],
          correctAnswer: 0,
          feedback: "An element is made of one kind of atom.",
        },
        {
          prompt: "Which of these is a compound?",
          options: ["Water", "Oxygen", "Gold", "Iron"],
          correctAnswer: 0,
          feedback: "Water is made of hydrogen and oxygen joined together. The others are elements.",
        },
        {
          prompt: "Which word equation is correct?",
          options: [
            "sodium + chlorine → sodium chloride",
            "sodium chloride → sodium + water",
            "chlorine → sodium chloride + sodium",
            "sodium chloride + chlorine → sodium",
          ],
          correctAnswer: 0,
          feedback: "The reactants go on the left and the compound that forms goes on the right.",
        },
        {
          prompt: "Which elements are in carbon dioxide?",
          options: ["Carbon and oxygen", "Carbon and hydrogen", "Oxygen and hydrogen", "Carbon only"],
          correctAnswer: 0,
          feedback: "Carbon dioxide is a compound of carbon and oxygen.",
        },
        {
          prompt: "What is copper commonly used for?",
          options: ["Electrical wires", "Drinking water treatment", "Pencil lead", "Making food salty"],
          correctAnswer: 0,
          feedback: "Copper is a good conductor of electricity.",
        },
        {
          prompt: "What does a molecule of oxygen gas contain?",
          options: [
            "Two oxygen atoms joined together",
            "One oxygen atom and one hydrogen atom",
            "Two different elements",
            "A mixture of gases",
          ],
          correctAnswer: 0,
          feedback: "Oxygen gas is an element. Its molecules contain two oxygen atoms joined together.",
        },
      ],
    },
  ],
};