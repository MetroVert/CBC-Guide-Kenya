import type { InteractiveLearningModule } from "../../types/subject";

// Sub-strand 1.4 Squares and Square Roots (Strand 1.0 Numbers) of the KICD
// Grade 8 Mathematics design. Explanations, examples and questions are
// original. Table values are quoted to 4 significant figures, as in most
// mathematical tables.
export const squaresAndSquareRootsModule: InteractiveLearningModule = {
  lessonTitle: "Squares and Square Roots: Using Tables and a Calculator",
  introduction:
    "Squares and square roots connect a square's side to its area, and they appear whenever we design, build or measure. In this lesson you will find squares and square roots by hand, from mathematical tables and with a calculator, and use estimation to check that your answers make sense.",
  lessonGoals: [
    "Explain what squares and square roots are and recognise perfect squares",
    "Work out squares and square roots from mathematical tables",
    "Work out squares and square roots with a calculator",
    "Estimate square roots and use them to check answers",
    "Use squares and square roots in real-life problems",
  ],
  lessonSections: [
    {
      heading: "What are squares and square roots?",
      paragraphs: [
        "The square of a number is the number multiplied by itself. We write it with a small 2: 5² = 5 × 5 = 25. The name comes from the area of a square: a square with sides of 5 cm has an area of 25 cm².",
        "A square root undoes a square. The square root of 25 is 5, written √25 = 5, because 5² = 25. The √ sign means the positive square root.",
        "Numbers such as 1, 4, 9, 16, 25, 36, 49, 64, 81, 100, 121 and 144 are called perfect squares because their square roots are whole numbers.",
        "Common mistake: doubling instead of squaring. 5² is 25, not 10. Squares of decimals can also surprise you: 0.3² = 0.09, not 0.9.",
      ],
      examples: [
        {
          prompt: "Work out (a) 8², (b) 12², (c) 0.3².",
          steps: [
            "(a) 8 × 8 = 64.",
            "(b) 12 × 12 = 144.",
            "(c) 0.3 × 0.3 = 0.09.",
          ],
          answer: "(a) 64   (b) 144   (c) 0.09",
        },
        {
          prompt: "Find (a) √81, (b) √144, (c) √0.25.",
          steps: [
            "(a) 9 × 9 = 81, so √81 = 9.",
            "(b) 12 × 12 = 144, so √144 = 12.",
            "(c) 0.5 × 0.5 = 0.25, so √0.25 = 0.5.",
          ],
          answer: "(a) 9   (b) 12   (c) 0.5",
        },
      ],
    },
    {
      heading: "Finding squares from tables",
      paragraphs: [
        "A table of squares usually lists the squares of numbers from 1 to 10, to four significant figures. To square any other number, first write it as A × 10ⁿ with A between 1 and 10, look up A², then multiply by 10 raised to the power 2n.",
        "In most tables you find the first two digits of A down the left-hand column and the third digit across the top. Your tables also explain how to use the extra columns for a fourth digit, so read the instructions on the first pages of your own copy.",
        "Common mistake: forgetting to put back the power of ten. The square of 47.3 is about 2,237, not 22.37.",
      ],
      examples: [
        {
          prompt: "Use tables to find 47.3².",
          steps: [
            "Write 47.3 as 4.73 × 10.",
            "From the table, 4.73² = 22.37 (to 4 significant figures).",
            "Multiply by 10² = 100: 22.37 × 100 = 2,237.",
          ],
          answer: "47.3² = 2,237 (to 4 s.f.)",
        },
        {
          prompt: "Use tables to find 0.052².",
          steps: [
            "Write 0.052 as 5.2 × 10⁻².",
            "From the table, 5.2² = 27.04.",
            "Multiply by (10⁻²)² = 10⁻⁴ = 0.0001: 27.04 × 0.0001 = 0.002704.",
          ],
          answer: "0.052² = 0.002704",
        },
      ],
    },
    {
      heading: "Finding square roots from tables",
      paragraphs: [
        "A table of square roots usually covers numbers from 1 to 100. To find the square root of a number outside that range, write it as a number between 1 and 100 multiplied by an even power of 10, such as 100, 10,000, 0.01 or 0.0001. This works because √100 = 10, √10,000 = 100 and √0.01 = 0.1.",
        "Common mistake: splitting off an odd power of 10, such as 10 or 1,000. Their square roots are not whole numbers, so the method breaks down. Always split off 100, 10,000, 0.01 and so on.",
      ],
      examples: [
        {
          prompt: "Use tables to find √4,500.",
          steps: [
            "Write 4,500 = 45 × 100.",
            "From the table, √45 = 6.708.",
            "√100 = 10, so √4,500 = 6.708 × 10 = 67.08.",
          ],
          answer: "√4,500 = 67.08 (to 4 s.f.)",
        },
        {
          prompt: "Use tables to find √0.0072.",
          steps: [
            "Write 0.0072 = 72 × 0.0001.",
            "From the table, √72 = 8.485.",
            "√0.0001 = 0.01, so √0.0072 = 8.485 × 0.01 = 0.08485.",
          ],
          answer: "√0.0072 = 0.08485 (to 4 s.f.)",
        },
      ],
    },
    {
      heading: "Using a calculator",
      paragraphs: [
        "A calculator gives squares and square roots quickly. Use the x² key to square and the √ key for square roots. On some calculators you press √ first and then the number, and on others the number comes first, so test with √49. You should get 7.",
        "A calculator often shows many decimal places. Round to the number of decimal places or significant figures that the question asks for.",
        "Common mistake: typing 5² as 5 × 2. Estimate first so you can tell whether the calculator's answer makes sense.",
      ],
      examples: [
        {
          prompt: "Use a calculator to work out 23.6².",
          steps: [
            "Enter 23.6 and press the x² key.",
            "The display shows 556.96.",
          ],
          answer: "556.96",
        },
        {
          prompt: "Use a calculator to find √200 to 2 decimal places.",
          steps: [
            "Use the √ key with 200 (the order of keys depends on your model).",
            "The display shows 14.14213562…",
            "Round to 2 decimal places: the next digit is 2, so the answer is 14.14.",
          ],
          answer: "14.14",
        },
      ],
    },
    {
      heading: "Estimating square roots",
      paragraphs: [
        "You can estimate a square root by finding the two perfect squares on either side of the number. √30 lies between √25 = 5 and √36 = 6. Because 30 is a little closer to 25 than to 36, the answer is a little below 5.5.",
        "Estimating also lets you check a calculator or table answer. If your estimate and your answer disagree, look for a slip.",
      ],
      examples: [
        {
          prompt: "Between which two whole numbers does √50 lie?",
          steps: [
            "The perfect squares near 50 are 49 (7²) and 64 (8²).",
            "So √50 is just above 7, between 7 and 8.",
          ],
          answer: "Between 7 and 8, close to 7",
        },
        {
          prompt: "Estimate √90, then check with a calculator.",
          steps: [
            "81 = 9² and 100 = 10², so √90 is between 9 and 10.",
            "90 is a little closer to 81 than to 100, so √90 is a little below 9.5.",
            "Calculator: √90 = 9.4868… so √90 is about 9.49.",
          ],
          answer: "About 9.49",
        },
      ],
    },
    {
      heading: "Squares and square roots in real life",
      paragraphs: [
        "Squares and square roots move you between a square's side and its area. If a square has side s, its area is s². If you know the area, the side is the square root of the area.",
        "Builders, tailors and designers use these ideas when they cut square sheets, tiles and carpets. Think about it: where do you see squares around you, and how could you work out one side from its area? Square and square-root games and apps are also a good way to practise.",
      ],
      examples: [
        {
          prompt:
            "A square plot has an area of 169 m². How much fencing is needed to go round it once?",
          steps: [
            "Side = √169 = 13 m.",
            "Perimeter = 4 × 13 = 52 m.",
          ],
          answer: "52 m",
        },
        {
          prompt:
            "A square carpet has an area of 40.96 m². What is the length of one side?",
          steps: [
            "Side = √40.96.",
            "6.4 × 6.4 = 40.96, so the side is 6.4 m.",
          ],
          answer: "6.4 m",
        },
        {
          prompt:
            "A farmer wants a square garden with an area of 150 m². Estimate the side, then use a calculator to find it to 2 decimal places.",
          steps: [
            "144 = 12² and 169 = 13², so the side is between 12 m and 13 m, a little above 12 m.",
            "Calculator: √150 = 12.2474…",
            "To 2 decimal places, the side is 12.25 m.",
          ],
          answer: "12.25 m",
        },
      ],
    },
  ],
  curriculumSource: {
    title: "Kenya Institute of Curriculum Development (KICD)",
    label: "Mathematics Grade 8 Curriculum Design (revised April 2024)",
    url: "https://kicd.ac.ke/wp-content/uploads/2024/06/Mathematics-Grade-8-Design-Formatted-April-2024.pdf",
    note: "This lesson follows sub-strand 1.4 Squares and Square Roots of the KICD design, which asks for squares and square roots from tables and from a calculator. The explanations, examples and questions were written for this site and are not an official KICD publication. For the table work you will need your own copy of the mathematical tables.",
  },
  worksheet: {
    title: "Squares and Square Roots — Practice Worksheet",
    instructions:
      "Work each question in your exercise book first, showing every step. Where a question gives a table value, use it. Then check your work with the answer key.",
    questions: [
      {
        prompt: "Work out 9².",
        answer: "81",
        explanation: "9 × 9 = 81.",
      },
      {
        prompt: "Work out 15².",
        answer: "225",
        explanation: "15 × 15 = 225.",
      },
      {
        prompt: "Work out 0.4².",
        answer: "0.16",
        explanation: "0.4 × 0.4 = 0.16.",
      },
      {
        prompt: "Write down √144.",
        answer: "12",
        explanation: "12 × 12 = 144, so √144 = 12.",
      },
      {
        prompt: "Work out √0.49.",
        answer: "0.7",
        explanation: "0.7 × 0.7 = 0.49, so √0.49 = 0.7.",
      },
      {
        prompt:
          "From tables, 3.84² = 14.75. Use this to work out 38.4² to 4 significant figures.",
        answer: "1,475",
        explanation:
          "Write 38.4 = 3.84 × 10. Then 38.4² = 3.84² × 10² = 14.75 × 100 = 1,475.",
      },
      {
        prompt:
          "From tables, √72 = 8.485. Use this to work out √0.0072 to 4 significant figures.",
        answer: "0.08485",
        explanation:
          "Write 0.0072 = 72 × 0.0001. Then √0.0072 = √72 × √0.0001 = 8.485 × 0.01 = 0.08485.",
      },
      {
        prompt: "Use a calculator to find √200 to 2 decimal places.",
        answer: "14.14",
        explanation:
          "The calculator shows 14.1421… The digit after the 2nd decimal place is 2, so round down to 14.14.",
      },
      {
        prompt: "Use a calculator to work out 23.6².",
        answer: "556.96",
        explanation: "Enter 23.6 and press the x² key to get 556.96.",
      },
      {
        prompt:
          "A square plot has an area of 169 m². A farmer fences it with 3 rows of wire all the way round. What length of wire is needed? (Ignore the wire used for tying.)",
        answer: "156 m",
        explanation:
          "Side = √169 = 13 m. Perimeter = 4 × 13 = 52 m. Three rows: 3 × 52 = 156 m.",
      },
    ],
  },
  quizzes: [
    {
      id: "squares-and-square-roots",
      title: "Squares and Square Roots Quiz",
      description:
        "Squares, square roots, tables, estimating and real-life problems.",
      questions: [
        {
          prompt: "What is 7²?",
          options: ["14", "49", "72", "343"],
          correctAnswer: 1,
          feedback: "7² = 7 × 7 = 49.",
        },
        {
          prompt: "What is √64?",
          options: ["6", "8", "32", "4,096"],
          correctAnswer: 1,
          feedback: "8 × 8 = 64, so √64 = 8.",
        },
        {
          prompt: "Which of these is a perfect square?",
          options: ["50", "64", "72", "90"],
          correctAnswer: 1,
          feedback: "64 is a perfect square because 8² = 64.",
        },
        {
          prompt: "What is 0.6²?",
          options: ["0.36", "1.2", "3.6", "0.036"],
          correctAnswer: 0,
          feedback: "0.6 × 0.6 = 0.36.",
        },
        {
          prompt: "What is √0.81?",
          options: ["0.9", "9", "0.09", "0.18"],
          correctAnswer: 0,
          feedback: "0.9 × 0.9 = 0.81, so √0.81 = 0.9.",
        },
        {
          prompt: "Between which two whole numbers does √30 lie?",
          options: ["4 and 5", "5 and 6", "6 and 7", "15 and 16"],
          correctAnswer: 1,
          feedback:
            "25 = 5² and 36 = 6², and 30 lies between 25 and 36, so √30 is between 5 and 6.",
        },
        {
          prompt:
            "To use a table of squares (numbers from 1 to 10) to find 52.3², you first write 52.3 as:",
          options: ["5.23 × 10", "52.3 × 10", "0.523 × 10", "5.23 × 100"],
          correctAnswer: 0,
          feedback:
            "The table covers numbers from 1 to 10, so write 52.3 = 5.23 × 10, look up 5.23², then multiply by 10² = 100.",
        },
        {
          prompt:
            "A square floor has an area of 81 m². What is the length of one side?",
          options: ["9 m", "40.5 m", "8.1 m", "6,561 m"],
          correctAnswer: 0,
          feedback: "The side is √81 = 9 m.",
        },
      ],
    },
  ],
};