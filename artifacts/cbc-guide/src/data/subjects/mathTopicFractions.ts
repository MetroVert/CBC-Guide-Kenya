import type { InteractiveLearningModule } from "../../types/subject";

// Sub-strand 1.2 Fractions (Strand 1.0 Numbers) of the KICD Grade 8
// Mathematics design. Explanations, examples and questions are original.
// Fractions are written as a/b and mixed numbers as, for example, 2 1/3.
export const fractionsModule: InteractiveLearningModule = {
  lessonTitle: "Fractions: Reciprocals and Combined Operations",
  introduction:
    "Fractions appear whenever we share, measure or price things: a quarter of a kilogram of sugar, three-quarters of a tank of water, half a bag of fertilizer. In this lesson you will find reciprocals of fractions, use them to divide by fractions, and work out problems that combine several operations in the correct order.",
  lessonGoals: [
    "Find the reciprocal of a proper fraction, an improper fraction, a whole number and a mixed number",
    "Divide by a fraction by multiplying by its reciprocal",
    "Use the correct order of operations (BODMAS) in calculations with fractions",
    "Solve real-life problems that combine several operations on fractions",
  ],
  lessonSections: [
    {
      heading: "Getting ready: fractions you already know",
      paragraphs: [
        "A fraction a/b has a numerator (a, the top number) and a denominator (b, the bottom number). A proper fraction such as 3/4 is less than 1. An improper fraction such as 7/4 is greater than 1. A mixed number such as 1 3/4 is a whole number plus a fraction, and it is the same as the improper fraction 7/4.",
        "To change a mixed number to an improper fraction, multiply the whole number by the denominator, add the numerator, and keep the denominator. So 2 1/3 = (2 × 3 + 1)/3 = 7/3.",
        "Quick reminders: to add or subtract fractions, first give them the same denominator. To multiply fractions, multiply the numerators and multiply the denominators. Always simplify your answer by dividing the top and bottom by the same number.",
        "Common mistake: adding the denominators. 1/2 + 1/3 is not 2/5. Write both fractions with denominator 6 first: 3/6 + 2/6 = 5/6.",
      ],
      examples: [
        {
          prompt: "Change 3 2/5 to an improper fraction.",
          steps: [
            "Multiply the whole number by the denominator: 3 × 5 = 15.",
            "Add the numerator: 15 + 2 = 17.",
            "Keep the denominator 5.",
          ],
          answer: "3 2/5 = 17/5",
        },
        {
          prompt: "Work out 1/2 + 1/3.",
          steps: [
            "The smallest common denominator of 2 and 3 is 6.",
            "1/2 = 3/6 and 1/3 = 2/6.",
            "3/6 + 2/6 = 5/6.",
          ],
          answer: "5/6",
        },
      ],
    },
    {
      heading: "Reciprocals",
      paragraphs: [
        "The reciprocal of a number is the number you multiply it by to get 1. To find the reciprocal of a fraction, turn it upside down: swap the numerator and the denominator.",
        "So the reciprocal of 3/4 is 4/3, because 3/4 × 4/3 = 12/12 = 1.",
        "A whole number can be written as a fraction over 1. For example, 5 = 5/1, so its reciprocal is 1/5. To find the reciprocal of a mixed number, first change it to an improper fraction, then turn it upside down.",
        "Zero has no reciprocal. No number multiplied by 0 gives 1, and turning 0/1 upside down would put 0 on the bottom of a fraction, which is not allowed.",
        "Common mistake: flipping only the fraction part of a mixed number. The reciprocal of 2 1/3 is 3/7. Change it to 7/3 first, then turn it upside down.",
      ],
      examples: [
        {
          prompt: "Find the reciprocal of (a) 2/5, (b) 9/4, (c) 6, (d) 1 1/2.",
          steps: [
            "(a) Turn 2/5 upside down: 5/2.",
            "(b) Turn 9/4 upside down: 4/9.",
            "(c) Write 6 as 6/1, then turn it upside down: 1/6.",
            "(d) Change 1 1/2 to 3/2, then turn it upside down: 2/3.",
          ],
          answer: "(a) 5/2   (b) 4/9   (c) 1/6   (d) 2/3",
        },
        {
          prompt: "Show that 5/8 and 8/5 are reciprocals of each other.",
          steps: [
            "Multiply them: 5/8 × 8/5 = 40/40.",
            "40/40 = 1.",
          ],
          answer: "Their product is 1, so they are reciprocals.",
        },
        {
          prompt: "Find the reciprocal of 2 1/3.",
          steps: [
            "Change 2 1/3 to an improper fraction: (2 × 3 + 1)/3 = 7/3.",
            "Turn it upside down: 3/7.",
            "Check: 7/3 × 3/7 = 21/21 = 1.",
          ],
          answer: "3/7",
        },
      ],
    },
    {
      heading: "Dividing by a fraction",
      paragraphs: [
        "Dividing by a fraction is the same as multiplying by its reciprocal. To work out a ÷ b/c, change ÷ to × and replace the fraction you are dividing by with its reciprocal.",
        "Why it works: cutting 3 kg of sugar into packets of 1/4 kg asks “how many quarters are in 3?”. There are 4 quarters in every whole, so 3 ÷ 1/4 = 3 × 4 = 12 packets.",
        "Common mistake: turning the first fraction upside down. Only the fraction you divide by (the second one) is turned.",
      ],
      examples: [
        {
          prompt:
            "Work out 3 ÷ 1/4. How many 1/4 kg packets can be made from 3 kg of sugar?",
          steps: [
            "Change ÷ to × and turn 1/4 upside down to get 4/1.",
            "3 × 4 = 12.",
          ],
          answer: "12 packets",
        },
        {
          prompt: "Work out 2/3 ÷ 4/5.",
          steps: [
            "Change ÷ to × and turn 4/5 upside down to get 5/4.",
            "2/3 × 5/4 = 10/12.",
            "Simplify: 10/12 = 5/6.",
          ],
          answer: "5/6",
        },
        {
          prompt: "Work out 1 1/2 ÷ 3/4.",
          steps: [
            "Change 1 1/2 to 3/2.",
            "3/2 ÷ 3/4 = 3/2 × 4/3.",
            "3/2 × 4/3 = 12/6 = 2.",
          ],
          answer: "2",
        },
      ],
    },
    {
      heading: "Order of operations (BODMAS)",
      paragraphs: [
        "When a calculation has more than one operation, do them in this order: Brackets, Of, Division and Multiplication, then Addition and Subtraction. The short form is BODMAS.",
        "“Of” means multiply. For example, 1/2 of 12 is 1/2 × 12 = 6. Division and multiplication have the same rank, so work them from left to right. Addition and subtraction also have the same rank, so work them from left to right.",
        "Common mistake: adding before multiplying. In 1/2 + 1/3 × 3, multiplication comes first, so it is not (1/2 + 1/3) × 3.",
      ],
      examples: [
        {
          prompt: "Work out 1/2 + 1/3 × 3.",
          steps: [
            "Multiplication first: 1/3 × 3 = 1.",
            "Then add: 1/2 + 1 = 1 1/2.",
          ],
          answer: "1 1/2",
        },
        {
          prompt: "Work out (3/4 − 1/2) × 8.",
          steps: [
            "Brackets first: 3/4 − 1/2 = 3/4 − 2/4 = 1/4.",
            "Then multiply: 1/4 × 8 = 2.",
          ],
          answer: "2",
        },
        {
          prompt: "Work out 2/3 of 18 − 1/2 ÷ 1/4.",
          steps: [
            "“Of” first: 2/3 of 18 = 2/3 × 18 = 12.",
            "Division next: 1/2 ÷ 1/4 = 1/2 × 4 = 2.",
            "Subtract: 12 − 2 = 10.",
          ],
          answer: "10",
        },
      ],
    },
    {
      heading: "Combined operations with mixed numbers",
      paragraphs: [
        "Mixed numbers make combined operations look harder, but the method is the same. Change every mixed number to an improper fraction first, follow BODMAS, then simplify, and change your answer back to a mixed number if you like.",
        "Check your work by estimating. If you divide by a fraction smaller than 1, the answer should be bigger than the number you started with.",
      ],
      examples: [
        {
          prompt: "Work out 1 1/2 + 2/3 × 3/4.",
          steps: [
            "Change 1 1/2 to 3/2.",
            "Multiplication first: 2/3 × 3/4 = 6/12 = 1/2.",
            "Add: 3/2 + 1/2 = 4/2 = 2.",
          ],
          answer: "2",
        },
        {
          prompt: "Work out 2 1/4 ÷ 3/4 − 1 1/2.",
          steps: [
            "Change the mixed numbers: 2 1/4 = 9/4 and 1 1/2 = 3/2.",
            "Division first: 9/4 ÷ 3/4 = 9/4 × 4/3 = 36/12 = 3.",
            "Subtract: 3 − 3/2 = 6/2 − 3/2 = 3/2 = 1 1/2.",
          ],
          answer: "1 1/2",
        },
        {
          prompt: "Work out (1 1/3 + 2/3) ÷ 1/2.",
          steps: [
            "Brackets first: 1 1/3 = 4/3, so 4/3 + 2/3 = 6/3 = 2.",
            "Divide: 2 ÷ 1/2 = 2 × 2 = 4.",
          ],
          answer: "4",
        },
      ],
    },
    {
      heading: "Fractions in real life",
      paragraphs: [
        "Real problems come as words. Read carefully, decide which operations are needed, write the calculation, then follow BODMAS. Always include the units (kg, litres, KSh) in your answer.",
        "Think about it: where do you use fractions at home, in the shop or on a farm? Write a short problem of your own and swap it with a friend. Fraction games and apps are also a good way to practise, and your class textbook has more examples.",
      ],
      examples: [
        {
          prompt:
            "A shopkeeper has 12 kg of rice. She sells 3/4 of it in the morning and 1/2 of what is left in the afternoon. How many kilograms are still unsold?",
          steps: [
            "Sold in the morning: 3/4 of 12 = 3/4 × 12 = 9 kg.",
            "Left after the morning: 12 − 9 = 3 kg.",
            "Sold in the afternoon: 1/2 of 3 = 3/2 = 1 1/2 kg.",
            "Unsold: 3 − 1 1/2 = 1 1/2 kg.",
          ],
          answer: "1 1/2 kg",
        },
        {
          prompt:
            "A farmer has 6 kg of fertilizer. Each plot needs 5/8 kg. How many plots can be fully fertilised, and how much fertilizer is left over?",
          steps: [
            "Number of plots: 6 ÷ 5/8 = 6 × 8/5 = 48/5 = 9 3/5.",
            "Only whole plots can be fully fertilised, so 9 plots.",
            "Fertilizer used: 9 × 5/8 = 45/8 kg.",
            "Left over: 6 − 45/8 = 48/8 − 45/8 = 3/8 kg.",
          ],
          answer: "9 plots, with 3/8 kg left over",
        },
        {
          prompt:
            "Wanjiru buys 2 1/2 metres of cloth at KSh 120 per metre and 3/4 of a metre of ribbon at KSh 80 per metre. What is her total bill?",
          steps: [
            "Cloth: 2 1/2 × 120 = 5/2 × 120 = 300.",
            "Ribbon: 3/4 × 80 = 60.",
            "Total: 300 + 60 = 360.",
          ],
          answer: "KSh 360",
        },
      ],
    },
  ],
  curriculumSource: {
    title: "Kenya Institute of Curriculum Development (KICD)",
    label: "Mathematics Grade 8 Curriculum Design (revised April 2024)",
    url: "https://kicd.ac.ke/wp-content/uploads/2024/06/Mathematics-Grade-8-Design-Formatted-April-2024.pdf",
    note: "This lesson follows sub-strand 1.2 Fractions of the KICD design. The explanations, examples and questions were written for this site and are not an official KICD publication.",
  },
  worksheet: {
    title: "Fractions — Practice Worksheet",
    instructions:
      "Work each question in your exercise book first, showing every step. Simplify your answers, then check your work with the answer key.",
    questions: [
      {
        prompt: "Write the reciprocal of 3/7.",
        answer: "7/3",
        explanation: "Turn the fraction upside down: 3/7 becomes 7/3.",
      },
      {
        prompt: "Write the reciprocal of 9.",
        answer: "1/9",
        explanation: "Write 9 as 9/1, then turn it upside down to get 1/9.",
      },
      {
        prompt: "Find the reciprocal of 2 2/5.",
        answer: "5/12",
        explanation:
          "Change 2 2/5 to an improper fraction: (2 × 5 + 2)/5 = 12/5. Turn it upside down to get 5/12.",
      },
      {
        prompt: "Work out 4 ÷ 2/3.",
        answer: "6",
        explanation:
          "Multiply by the reciprocal: 4 × 3/2 = 12/2 = 6.",
      },
      {
        prompt: "Work out 3/5 ÷ 9/10.",
        answer: "2/3",
        explanation:
          "3/5 × 10/9 = 30/45. Divide the top and bottom by 15 to get 2/3.",
      },
      {
        prompt: "Work out 1/2 + 3/4 × 2/3.",
        answer: "1",
        explanation:
          "Multiplication first: 3/4 × 2/3 = 6/12 = 1/2. Then 1/2 + 1/2 = 1.",
      },
      {
        prompt: "Work out (5/6 − 1/3) × 12.",
        answer: "6",
        explanation:
          "Brackets first: 5/6 − 2/6 = 3/6 = 1/2. Then 1/2 × 12 = 6.",
      },
      {
        prompt: "Work out 3/4 of 20 − 2/3 ÷ 1/3.",
        answer: "13",
        explanation:
          "3/4 of 20 = 15. Then 2/3 ÷ 1/3 = 2/3 × 3 = 2. Finally 15 − 2 = 13.",
      },
      {
        prompt: "Work out 2 1/2 ÷ 5/6 + 1 1/3.",
        answer: "4 1/3",
        explanation:
          "Division first: 5/2 × 6/5 = 30/10 = 3. Then 3 + 1 1/3 = 4 1/3.",
      },
      {
        prompt:
          "A tank holds 40 litres of water. Kamau uses 3/8 of it to water the garden and then 1/2 of the water that remains to wash his car. How many litres are left?",
        answer: "12 1/2 litres",
        explanation:
          "Garden: 3/8 × 40 = 15 litres, so 25 litres remain. Car: 1/2 of 25 = 12 1/2 litres. Left: 25 − 12 1/2 = 12 1/2 litres.",
      },
    ],
  },
  quizzes: [
    {
      id: "fractions",
      title: "Fractions Quiz",
      description:
        "Reciprocals, dividing by fractions, order of operations and real-life problems.",
      questions: [
        {
          prompt: "What is the reciprocal of 5/9?",
          options: ["9/5", "5/9", "−9/5", "1/45"],
          correctAnswer: 0,
          feedback:
            "Turn the fraction upside down: 5/9 becomes 9/5, because 5/9 × 9/5 = 1.",
        },
        {
          prompt: "Which of these numbers has no reciprocal?",
          options: ["1", "0", "1/2", "10"],
          correctAnswer: 1,
          feedback:
            "No number multiplied by 0 gives 1, so 0 has no reciprocal.",
        },
        {
          prompt: "What is the reciprocal of 4?",
          options: ["4", "−4", "1/4", "4/4"],
          correctAnswer: 2,
          feedback: "Write 4 as 4/1 and turn it upside down to get 1/4.",
        },
        {
          prompt: "What is the reciprocal of 1 1/2?",
          options: ["2/3", "1/2", "3/2", "2"],
          correctAnswer: 0,
          feedback:
            "1 1/2 = 3/2. Turning it upside down gives 2/3.",
        },
        {
          prompt: "What is 6 ÷ 3/4?",
          options: ["4 1/2", "8", "6 3/4", "2 1/4"],
          correctAnswer: 1,
          feedback: "6 ÷ 3/4 = 6 × 4/3 = 24/3 = 8.",
        },
        {
          prompt: "What is 2/3 ÷ 1/6?",
          options: ["1/9", "4", "1/4", "9"],
          correctAnswer: 1,
          feedback: "2/3 ÷ 1/6 = 2/3 × 6 = 12/3 = 4.",
        },
        {
          prompt: "What is 1/2 + 1/4 × 2?",
          options: ["3/2", "1", "3/4", "3/8"],
          correctAnswer: 1,
          feedback:
            "Multiplication comes first: 1/4 × 2 = 1/2. Then 1/2 + 1/2 = 1.",
        },
        {
          prompt:
            "A rope 9 metres long is cut into pieces that are each 3/4 m long. How many pieces are there?",
          options: ["12", "6 3/4", "9", "7"],
          correctAnswer: 0,
          feedback: "9 ÷ 3/4 = 9 × 4/3 = 36/3 = 12 pieces.",
        },
      ],
    },
  ],
};
