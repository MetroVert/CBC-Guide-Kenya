import type { InteractiveLearningModule } from "../../types/subject";

// Sub-strand 4.3 Scale Drawing (Strand 4.0 Geometry) of the KICD Grade 8
// Mathematics design: scale lengths, converting between actual and scale
// lengths, linear scales in statement and ratio form, and making scale
// drawings. Explanations, examples, the diagram and questions are original.

const classroomPlan = { svg: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 336 238\" width=\"336\" height=\"238\" font-family=\"Inter, system-ui, sans-serif\" font-size=\"13\" fill=\"#1f2937\"><rect x=\"50\" y=\"40\" width=\"176\" height=\"132\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"3\"/><line x1=\"72\" y1=\"172\" x2=\"94\" y2=\"172\" stroke=\"#ffffff\" stroke-width=\"5\" stroke-linecap=\"round\"/><path d=\"M72,172 A22,22 0 0 1 94,150\" fill=\"none\" stroke=\"#94a3b8\" stroke-width=\"1.2\" stroke-dasharray=\"4 3\"/><line x1=\"94\" y1=\"40\" x2=\"138\" y2=\"40\" stroke=\"#16a34a\" stroke-width=\"5\" stroke-linecap=\"round\"/><line x1=\"160\" y1=\"40\" x2=\"204\" y2=\"40\" stroke=\"#16a34a\" stroke-width=\"5\" stroke-linecap=\"round\"/><text x=\"138.0\" y=\"110.0\" text-anchor=\"middle\" fill=\"#475569\" font-size=\"12\">classroom</text><text x=\"83.0\" y=\"188\" text-anchor=\"middle\" fill=\"#475569\" font-size=\"11\">door</text><text x=\"116\" y=\"32\" text-anchor=\"middle\" fill=\"#16a34a\" font-size=\"11\">window</text><text x=\"182\" y=\"32\" text-anchor=\"middle\" fill=\"#16a34a\" font-size=\"11\">window</text><line x1=\"50\" y1=\"206\" x2=\"226\" y2=\"206\" stroke=\"#1f2937\" stroke-width=\"1.2\" stroke-linecap=\"round\"/><line x1=\"50\" y1=\"201\" x2=\"50\" y2=\"211\" stroke=\"#1f2937\" stroke-width=\"1.2\" stroke-linecap=\"round\"/><line x1=\"226\" y1=\"201\" x2=\"226\" y2=\"211\" stroke=\"#1f2937\" stroke-width=\"1.2\" stroke-linecap=\"round\"/><text x=\"138.0\" y=\"224\" text-anchor=\"middle\" fill=\"#1f2937\" font-size=\"12\" font-weight=\"600\">16 cm on paper (8 m in real life)</text><line x1=\"28\" y1=\"40\" x2=\"28\" y2=\"172\" stroke=\"#1f2937\" stroke-width=\"1.2\" stroke-linecap=\"round\"/><line x1=\"23\" y1=\"40\" x2=\"33\" y2=\"40\" stroke=\"#1f2937\" stroke-width=\"1.2\" stroke-linecap=\"round\"/><line x1=\"23\" y1=\"172\" x2=\"33\" y2=\"172\" stroke=\"#1f2937\" stroke-width=\"1.2\" stroke-linecap=\"round\"/><text x=\"16\" y=\"106.0\" text-anchor=\"middle\" fill=\"#1f2937\" font-size=\"12\" font-weight=\"600\" transform=\"rotate(-90 16 106.0)\">12 cm (6 m)</text><text x=\"280\" y=\"60\" text-anchor=\"middle\" fill=\"#2563eb\" font-size=\"13\" font-weight=\"700\">Scale 1 : 50</text></svg>", alt: "A plan of a classroom 8 metres by 6 metres drawn to the scale 1 to 50. On paper it measures 16 centimetres by 12 centimetres. A door is marked on the bottom wall and two windows on the top wall." };

export const scaleDrawingModule: InteractiveLearningModule = {
  lessonTitle: "Scale Drawing: Scales, Conversions and Making Drawings",
  introduction:
    "Maps, house plans and model cars all show something real at a different size. A scale drawing keeps the shape exactly the same and changes every length by the same amount. In this lesson you will read and write scales, change between actual lengths and scale lengths, and make your own scale drawings.",
  lessonGoals: [
    "Represent lengths to a given scale",
    "Write and interpret linear scales in statement form and in ratio form",
    "Convert between actual length and scale length",
    "Convert a scale from statement form to ratio form and back",
    "Make a scale drawing and use scales on maps",
  ],
  lessonSections: [
    {
      heading: "What is a scale?",
      paragraphs: [
        "A scale tells you how a length on a drawing compares with the real length. Every length in a scale drawing is changed by the same amount, so the drawing has exactly the same shape as the real thing.",
        "A linear scale can be written in two ways. Statement form uses words: “1 cm represents 5 m”. Ratio form uses a ratio of drawing length to real length in the same units: 1 : 500.",
        "To change from statement form to ratio form, write both lengths in the same unit (usually cm) and drop the units. To change back, read the second number as centimetres and change it to a more useful unit.",
        "Useful facts: 1 m = 100 cm and 1 km = 100,000 cm.",
        "Common mistake: leaving different units in a ratio. “1 cm represents 5 m” is not 1 : 5. Change 5 m to 500 cm first, which gives 1 : 500.",
      ],
      examples: [
        {
          prompt: "Write the scale “1 cm represents 5 m” in ratio form.",
          steps: ["5 m = 5 × 100 = 500 cm.", "So 1 cm represents 500 cm, and the ratio is 1 : 500."],
          answer: "1 : 500",
        },
        {
          prompt: "Write the scale “2 cm to 1 km” in ratio form.",
          steps: [
            "1 km = 100,000 cm.",
            "The ratio is 2 : 100,000.",
            "Divide both parts by 2: 1 : 50,000.",
          ],
          answer: "1 : 50,000",
        },
        {
          prompt: "Write the ratio scale 1 : 25,000 in statement form.",
          steps: [
            "1 cm represents 25,000 cm.",
            "25,000 cm ÷ 100 = 250 m.",
          ],
          answer: "1 cm represents 250 m",
        },
      ],
    },
    {
      heading: "Changing actual length to scale length",
      paragraphs: [
        "To find a length on the drawing, divide the actual length by the scale. Make sure the units match first.",
        "Scale length = actual length ÷ scale number (when the scale is written as 1 : n and both lengths are in the same units).",
        "Common mistake: multiplying instead of dividing. A real building is much bigger than its drawing, so the drawing length must be smaller than the real length.",
      ],
      examples: [
        {
          prompt:
            "A hall is 14 m long. How long is it on a drawing with the scale 1 cm represents 2 m?",
          steps: ["14 ÷ 2 = 7."],
          answer: "7 cm",
        },
        {
          prompt: "A table is 3.5 m long. How long is it on a drawing with the scale 1 : 50?",
          steps: ["3.5 m = 350 cm.", "350 ÷ 50 = 7."],
          answer: "7 cm",
        },
      ],
    },
    {
      heading: "Changing scale length to actual length",
      paragraphs: [
        "To find the real length, multiply the length on the drawing by the scale. Then change the answer into a sensible unit, such as metres or kilometres.",
        "Common mistake: forgetting to change centimetres into metres or kilometres at the end, so the answer is left as a very large number of centimetres.",
      ],
      examples: [
        {
          prompt:
            "Two towns are 6.5 cm apart on a map with the scale 1 : 20,000. What is the real distance?",
          steps: [
            "6.5 × 20,000 = 130,000 cm.",
            "130,000 ÷ 100,000 = 1.3 km.",
          ],
          answer: "1.3 km",
        },
        {
          prompt:
            "A line on a plan measures 8.4 cm. The scale is 1 cm represents 5 m. What is the real length?",
          steps: ["8.4 × 5 = 42 m."],
          answer: "42 m",
        },
        {
          prompt: "A wall measures 2.4 cm on a plan drawn to a scale of 1 : 500. What is its real length?",
          steps: ["2.4 × 500 = 1,200 cm.", "1,200 ÷ 100 = 12 m."],
          answer: "12 m",
        },
      ],
    },
    {
      heading: "Making a scale drawing",
      paragraphs: [
        "To make a scale drawing: (1) measure the real lengths, (2) choose a scale so the drawing fits your paper and is easy to calculate with, (3) convert every real length to a scale length, (4) draw with a sharp pencil and ruler, and (5) label the drawing and write the scale beside it.",
        "Good scales are easy to divide by, such as 1 : 10, 1 : 20, 1 : 50, 1 : 100 or 1 cm represents 1 m. An A4 page is about 21 cm by 29.7 cm, so leave a margin.",
        "Common mistake: drawing some lengths to scale but not others, or forgetting to write the scale. A drawing without its scale cannot be used to find real lengths.",
      ],
      examples: [
        {
          prompt:
            "A classroom is 8 m long and 6 m wide. It has a door 1 m wide and two windows each 2 m wide. Choose a scale and work out the lengths you would draw on an A4 page.",
          steps: [
            "Try 1 : 50. Then 1 cm on paper stands for 50 cm = 0.5 m.",
            "Length: 8 m = 800 cm, and 800 ÷ 50 = 16 cm. Width: 6 m = 600 cm, and 600 ÷ 50 = 12 cm.",
            "Door: 100 ÷ 50 = 2 cm. Each window: 200 ÷ 50 = 4 cm.",
            "16 cm by 12 cm fits on an A4 page.",
          ],
          answer: "Scale 1 : 50: the room is 16 cm by 12 cm, the door 2 cm and each window 4 cm",
          figure: classroomPlan,
        },
      ],
    },
    {
      heading: "Scales on maps",
      paragraphs: [
        "A map is a scale drawing of a place. Its scale is written near the edge, as a ratio such as 1 : 50,000 or as a statement such as “1 cm represents 2 km”.",
        "Measure the distance on the map with a ruler, then multiply by the scale to find the real distance. Digital maps change their scale when you zoom in and out. When you zoom in, each centimetre on the screen stands for a smaller real distance.",
      ],
      examples: [
        {
          prompt:
            "The distance between two trading centres is 7.2 cm on a map with the scale 1 : 250,000. Find the real distance in kilometres.",
          steps: [
            "7.2 × 250,000 = 1,800,000 cm.",
            "1,800,000 ÷ 100,000 = 18 km.",
          ],
          answer: "18 km",
        },
      ],
    },
    {
      heading: "Scale drawing in real life",
      paragraphs: [
        "Builders and engineers work from scale drawings called plans. Model makers build small copies of cars, ships and buildings. Technical drawing in Pre-Technical Studies uses the same ideas.",
        "Think about it: measure your desk or your exercise book and make a scale drawing of it. Then compare your drawing with a friend's and check that each length uses the same scale. Take care when using sharp tools.",
      ],
      examples: [
        {
          prompt: "A model car is made to the scale 1 : 24. The real car is 4.8 m long. How long is the model?",
          steps: ["4.8 m = 480 cm.", "480 ÷ 24 = 20."],
          answer: "20 cm",
        },
      ],
    },
  ],
  curriculumSource: {
    title: "Kenya Institute of Curriculum Development (KICD)",
    label: "Mathematics Grade 8 Curriculum Design (revised April 2024)",
    url: "https://kicd.ac.ke/wp-content/uploads/2024/06/Mathematics-Grade-8-Design-Formatted-April-2024.pdf",
    note: "This lesson follows sub-strand 4.3 Scale Drawing of the KICD design. The explanations, examples, diagram and questions were written for this site and are not an official KICD publication. For the drawing tasks you need a ruler and a sharp pencil.",
  },
  worksheet: {
    title: "Scale Drawing — Practice Worksheet",
    instructions:
      "Change all lengths to the same unit before you write a ratio. Show your steps, then check your work with the answer key.",
    questions: [
      {
        prompt: "Write the scale “1 cm represents 5 m” as a ratio.",
        answer: "1 : 500",
        explanation: "5 m = 500 cm, so the ratio is 1 : 500.",
      },
      {
        prompt: "Write the scale “2 cm to 1 km” as a ratio.",
        answer: "1 : 50,000",
        explanation: "1 km = 100,000 cm. 2 : 100,000 simplifies to 1 : 50,000.",
      },
      {
        prompt: "Write the scale 1 : 200 in statement form.",
        answer: "1 cm represents 2 m",
        explanation: "200 cm = 2 m, so 1 cm represents 2 m.",
      },
      {
        prompt: "Write the scale 1 : 25,000 in statement form.",
        answer: "1 cm represents 250 m",
        explanation: "25,000 cm ÷ 100 = 250 m.",
      },
      {
        prompt:
          "A field is 14 m long. How long is it on a drawing with the scale 1 cm represents 2 m?",
        answer: "7 cm",
        explanation: "14 ÷ 2 = 7 cm.",
      },
      {
        prompt: "A table is 3.5 m long. How long is it on a drawing with the scale 1 : 50?",
        answer: "7 cm",
        explanation: "3.5 m = 350 cm, and 350 ÷ 50 = 7 cm.",
      },
      {
        prompt:
          "Two places are 6.5 cm apart on a map with the scale 1 : 20,000. Find the real distance in kilometres.",
        answer: "1.3 km",
        explanation: "6.5 × 20,000 = 130,000 cm, and 130,000 ÷ 100,000 = 1.3 km.",
      },
      {
        prompt:
          "A line measures 8.4 cm on a plan drawn to the scale 1 cm represents 5 m. What is the real length?",
        answer: "42 m",
        explanation: "8.4 × 5 = 42 m.",
      },
      {
        prompt:
          "A rectangular plot is 60 m by 40 m. What are its dimensions on a drawing with the scale 1 cm represents 10 m?",
        answer: "6 cm by 4 cm",
        explanation: "60 ÷ 10 = 6 cm and 40 ÷ 10 = 4 cm.",
      },
      {
        prompt:
          "A room is 9 m by 6 m. Choose a scale that fits on an A4 page (21 cm by 29.7 cm) and give the drawing dimensions.",
        answer: "For example, 1 : 50 gives 18 cm by 12 cm",
        explanation:
          "9 m = 900 cm, and 900 ÷ 50 = 18 cm. 6 m = 600 cm, and 600 ÷ 50 = 12 cm. Both fit on A4. Other sensible scales also work.",
      },
    ],
  },
  quizzes: [
    {
      id: "scale-drawing",
      title: "Scale Drawing Quiz",
      description: "Scales in statement and ratio form, conversions, maps and models.",
      questions: [
        {
          prompt: "What is “1 cm represents 10 m” in ratio form?",
          options: ["1 : 1,000", "1 : 10", "1 : 100", "1 : 10,000"],
          correctAnswer: 0,
          feedback: "10 m = 1,000 cm, so the ratio is 1 : 1,000.",
        },
        {
          prompt: "A scale of 1 : 500 means that 1 cm on the drawing represents:",
          options: ["5 m", "500 m", "50 m", "5 cm"],
          correctAnswer: 0,
          feedback: "500 cm = 5 m.",
        },
        {
          prompt: "A building is 20 m long. How long is it on a drawing with the scale 1 cm represents 4 m?",
          options: ["5 cm", "80 cm", "16 cm", "24 cm"],
          correctAnswer: 0,
          feedback: "20 ÷ 4 = 5 cm.",
        },
        {
          prompt: "Two towns are 4 cm apart on a map with the scale 1 : 50,000. What is the real distance?",
          options: ["2 km", "200 km", "20 km", "0.2 km"],
          correctAnswer: 0,
          feedback: "4 × 50,000 = 200,000 cm, which is 2 km.",
        },
        {
          prompt: "Why must both lengths be in the same unit when you write a scale as a ratio?",
          options: [
            "So that the ratio compares like with like",
            "To make the ratio longer",
            "Because ratios cannot use centimetres",
            "Because maps only use metres",
          ],
          correctAnswer: 0,
          feedback: "A ratio compares quantities of the same kind, so they must have the same unit.",
        },
        {
          prompt: "A model car is made to the scale 1 : 20. The real car is 4 m long. How long is the model?",
          options: ["20 cm", "80 cm", "5 cm", "2 cm"],
          correctAnswer: 0,
          feedback: "4 m = 400 cm, and 400 ÷ 20 = 20 cm.",
        },
        {
          prompt: "A length of 5 cm on a plan with the scale 1 : 400 is how long in real life?",
          options: ["20 m", "2 m", "200 m", "2,000 m"],
          correctAnswer: 0,
          feedback: "5 × 400 = 2,000 cm = 20 m.",
        },
        {
          prompt: "What happens to the scale of a digital map when you zoom in?",
          options: [
            "It changes, so each centimetre shows a smaller real distance",
            "It stays the same",
            "It is removed",
            "It becomes 1 : 1",
          ],
          correctAnswer: 0,
          feedback: "Zooming in shows less area at a larger size, so the scale changes.",
        },
      ],
    },
  ],
};