import type { InteractiveLearningModule } from "../../types/subject";

// Sub-strand 1.1 Integers (Strand 1.0 Numbers) of the KICD Grade 8
// Mathematics design. Explanations, examples and questions are original.
export const integersModule: InteractiveLearningModule = {
  lessonTitle: "Integers: Showing and Using Them on a Number Line",
  introduction:
    "Integers are the numbers we use whenever something can go up or down, gain or loss, above or below a starting point. In this lesson you will recognise integers in real situations, show them on a number line, and use the number line to add and subtract them.",
  lessonGoals: [
    "Identify integers in everyday situations",
    "Show positive and negative integers on a number line and compare them",
    "Add and subtract integers using a number line",
    "Use integers to solve real-life problems with more than one step",
  ],
  lessonSections: [
    {
      heading: "What are integers?",
      paragraphs: [
        "Integers are the whole numbers, their opposites, and zero: …, −3, −2, −1, 0, 1, 2, 3, … They have no fractional or decimal part, so ½ and 2.5 are not integers.",
        "Positive integers (1, 2, 3, …) describe amounts above a starting point or amounts gained. Negative integers (−1, −2, −3, …) describe amounts below a starting point or amounts lost. Zero is the starting point and is neither positive nor negative.",
        "You meet integers all the time: a temperature below zero, a lift going down to a basement, a place below sea level, money paid out of an account, or a football team's goal difference.",
        "Common mistake: writing a negative situation without its sign. “12 m below sea level” is −12 m, not 12 m.",
      ],
      examples: [
        {
          prompt:
            "Write an integer for each situation: (a) 4 degrees below zero, (b) a lift goes up 3 floors, (c) KSh 200 is taken out of an account, (d) 150 m above sea level.",
          steps: [
            "Words like “below”, “down”, “taken out” and “lost” point to negative integers.",
            "Words like “above”, “up”, “put in” and “gained” point to positive integers.",
            "(a) Below zero is negative: −4.",
            "(b) Going up is positive: +3.",
            "(c) Money taken out is negative: −200.",
            "(d) Above sea level is positive: +150.",
          ],
          answer: "(a) −4   (b) +3   (c) −200   (d) +150",
        },
      ],
    },
    {
      heading: "Showing integers on a number line",
      paragraphs: [
        "A number line is a straight line with equally spaced marks. Put 0 in the middle, positive integers to the right and negative integers to the left. Draw arrowheads at both ends because the line goes on forever in both directions.",
        "On a number line, numbers get larger as you move right and smaller as you move left. So −1 is greater than −5, because −1 is further to the right.",
        "Common mistake: thinking −9 is greater than −2 because 9 is greater than 2. For negative integers, the one closer to zero is the greater.",
      ],
      examples: [
        {
          prompt: "Show −3, 0 and 2 on a number line from −5 to 5.",
          steps: [
            "Draw a horizontal line and mark equal spaces from −5 on the left to 5 on the right.",
            "Label 0 in the middle.",
            "Count 3 spaces to the left of 0 and mark −3.",
            "0 is already marked.",
            "Count 2 spaces to the right of 0 and mark 2.",
          ],
          answer: "−3 is 3 spaces left of 0, and 2 is 2 spaces right of 0.",
        },
        {
          prompt: "Arrange −4, 2, −1, 0 and −7 from smallest to largest.",
          steps: [
            "Picture them on a number line: the further left a number is, the smaller it is.",
            "The furthest left is −7, then −4, then −1.",
            "Next comes 0, and 2 is the furthest right.",
          ],
          answer: "−7, −4, −1, 0, 2",
        },
      ],
    },
    {
      heading: "Adding integers on the number line",
      paragraphs: [
        "Start at the first integer. To add a positive integer, move right. To add a negative integer, move left. The number you land on is the answer.",
        "So adding 4 means moving 4 steps right, and adding (−4) means moving 4 steps left.",
        "Common mistake: writing 3 + (−5) as 8. Adding a negative number moves you left, so the answer is smaller than 3.",
      ],
      examples: [
        {
          prompt: "Work out 3 + 4.",
          steps: [
            "Start at 3.",
            "Adding a positive number means moving right, so move 4 steps right.",
            "3 → 4 → 5 → 6 → 7",
          ],
          answer: "3 + 4 = 7",
        },
        {
          prompt: "Work out (−2) + 5.",
          steps: [
            "Start at −2.",
            "Move 5 steps right.",
            "−2 → −1 → 0 → 1 → 2 → 3",
          ],
          answer: "(−2) + 5 = 3",
        },
        {
          prompt: "Work out 2 + (−6).",
          steps: [
            "Start at 2.",
            "Adding a negative number means moving left, so move 6 steps left.",
            "2 → 1 → 0 → −1 → −2 → −3 → −4",
          ],
          answer: "2 + (−6) = −4",
        },
        {
          prompt: "Work out (−3) + (−2).",
          steps: [
            "Start at −3.",
            "Move 2 steps left.",
            "−3 → −4 → −5",
          ],
          answer: "(−3) + (−2) = −5",
        },
      ],
    },
    {
      heading: "Subtracting integers on the number line",
      paragraphs: [
        "Start at the first integer. To subtract a positive integer, move left. To subtract a negative integer, move right, which gives the same result as adding the positive integer.",
        "Subtracting (−4) and adding 4 both move you 4 steps to the right.",
        "Common mistake: mixing up the minus sign that means “subtract” with the negative sign on a number. In 3 − (−4), the first sign is the operation and the sign inside the bracket belongs to the number 4.",
      ],
      examples: [
        {
          prompt: "Work out 5 − 3.",
          steps: [
            "Start at 5.",
            "Subtracting a positive number means moving left, so move 3 steps left.",
            "5 → 4 → 3 → 2",
          ],
          answer: "5 − 3 = 2",
        },
        {
          prompt: "Work out 2 − 6.",
          steps: [
            "Start at 2.",
            "Move 6 steps left.",
            "2 → 1 → 0 → −1 → −2 → −3 → −4",
          ],
          answer: "2 − 6 = −4",
        },
        {
          prompt: "Work out 3 − (−4).",
          steps: [
            "Start at 3.",
            "Subtracting a negative number means moving right, so move 4 steps right.",
            "3 → 4 → 5 → 6 → 7",
          ],
          answer: "3 − (−4) = 7",
        },
        {
          prompt: "Work out (−2) − (−5).",
          steps: [
            "Start at −2.",
            "Subtracting a negative number means moving right, so move 5 steps right.",
            "−2 → −1 → 0 → 1 → 2 → 3",
          ],
          answer: "(−2) − (−5) = 3",
        },
      ],
    },
    {
      heading: "Combined operations and real-life problems",
      paragraphs: [
        "When a problem has several additions and subtractions, work from left to right, one move at a time. Each answer becomes the starting point for the next move.",
        "Real situations often have more than one step: a temperature that rises and falls, a bank balance with deposits and withdrawals, or a lift that moves between floors.",
      ],
      examples: [
        {
          prompt: "Work out 4 − 7 + 5.",
          steps: [
            "Start at 4.",
            "Subtract 7: move 7 steps left to reach −3.",
            "Add 5: move 5 steps right from −3 to reach 2.",
          ],
          answer: "4 − 7 + 5 = 2",
        },
        {
          prompt: "Work out 2 − (−3) + (−6).",
          steps: [
            "Start at 2.",
            "Subtract (−3): move 3 steps right to reach 5.",
            "Add (−6): move 6 steps left from 5 to reach −1.",
          ],
          answer: "2 − (−3) + (−6) = −1",
        },
        {
          prompt:
            "At 6 p.m. the temperature is 5 °C. It falls by 9 °C overnight and then rises by 4 °C in the morning. What is the morning temperature?",
          steps: [
            "Write the situation as a calculation: 5 − 9 + 4.",
            "Start at 5 and move 9 steps left to reach −4.",
            "From −4, move 4 steps right to reach 0.",
          ],
          answer: "0 °C",
        },
        {
          prompt:
            "Kamau's account is overdrawn by KSh 200, so his balance is −200. He deposits KSh 500 and then withdraws KSh 350. What is his balance now?",
          steps: [
            "Write the situation as a calculation: −200 + 500 − 350.",
            "−200 + 500 = 300.",
            "300 − 350 = −50.",
          ],
          answer: "−KSh 50 (his account is overdrawn by KSh 50)",
        },
      ],
    },
    {
      heading: "Using integers in everyday life",
      paragraphs: [
        "Integers help us describe change: floors above and below ground in a building, temperatures in cold places, heights and depths measured from sea level, and money going into and out of an account.",
        "To practise more, draw your own number lines in your exercise book and make up short stories that match a calculation. Number-line games and apps are also a good way to practise, and your class textbook has more examples.",
        "Think about it: where in your own life do you use positive and negative numbers, and what does zero stand for there?",
      ],
    },
  ],
  curriculumSource: {
    title: "Kenya Institute of Curriculum Development (KICD)",
    label: "Mathematics Grade 8 Curriculum Design (revised April 2024)",
    url: "https://kicd.ac.ke/wp-content/uploads/2024/06/Mathematics-Grade-8-Design-Formatted-April-2024.pdf",
    note: "This lesson follows sub-strand 1.1 Integers of the KICD design. The explanations, examples and questions were written for this site and are not an official KICD publication.",
  },
  worksheet: {
    title: "Integers — Practice Worksheet",
    instructions:
      "Work each question in your exercise book first, drawing a number line where it helps. Write the sign of every integer, then check your work with the answer key.",
    questions: [
      {
        prompt: "Write an integer for a temperature of 6 degrees below zero.",
        answer: "−6",
        explanation: "“Below zero” is negative, so the integer is −6.",
      },
      {
        prompt: "A diver is 12 m below sea level. Write this as an integer.",
        answer: "−12",
        explanation:
          "Sea level is zero. Below it is negative, so the integer is −12.",
      },
      {
        prompt:
          "A lift is on the 4th floor and goes down 7 floors. Write the calculation and say which level it reaches. Use negative numbers for levels below ground.",
        answer: "4 − 7 = −3, so level −3 (three levels below ground)",
        explanation:
          "Start at 4 and move 7 steps left on the number line. You pass 0 (ground level) and stop at −3.",
      },
      {
        prompt: "Arrange 3, −5, 0, −2 and 4 from smallest to largest.",
        answer: "−5, −2, 0, 3, 4",
        explanation:
          "On a number line the further left a number is, the smaller it is. −5 is furthest left, then −2, then 0, 3 and 4.",
      },
      {
        prompt: "Which is greater, −8 or −3?",
        answer: "−3",
        explanation:
          "−3 is closer to zero and sits further right on the number line, so it is greater.",
      },
      {
        prompt: "Use a number line to work out 4 + (−7).",
        answer: "−3",
        explanation:
          "Start at 4 and add a negative number by moving 7 steps left: 4 → 3 → 2 → 1 → 0 → −1 → −2 → −3.",
      },
      {
        prompt: "Work out (−5) + 9.",
        answer: "4",
        explanation: "Start at −5 and move 9 steps right. You pass 0 and land on 4.",
      },
      {
        prompt: "Work out 3 − 8.",
        answer: "−5",
        explanation:
          "Start at 3 and subtract a positive number by moving 8 steps left. You land on −5.",
      },
      {
        prompt: "Work out 2 − (−6).",
        answer: "8",
        explanation:
          "Subtracting a negative number means moving right. Start at 2 and move 6 steps right to reach 8.",
      },
      {
        prompt: "Work out −4 + 7 − 5.",
        answer: "−2",
        explanation:
          "Work from left to right. −4 + 7 = 3, then 3 − 5 = −2.",
      },
    ],
  },
  quizzes: [
    {
      id: "integers",
      title: "Integers Quiz",
      description:
        "Recognising integers, comparing them, and adding and subtracting on a number line.",
      questions: [
        {
          prompt: "Which of these is NOT an integer?",
          options: ["−4", "0", "3", "2.5"],
          correctAnswer: 3,
          feedback:
            "Integers are whole numbers, their opposites and zero. 2.5 has a decimal part, so it is not an integer.",
        },
        {
          prompt: "A temperature of 3 degrees below zero is written as:",
          options: ["+3", "−3", "0", "30"],
          correctAnswer: 1,
          feedback: "Below zero is negative, so the integer is −3.",
        },
        {
          prompt: "Which integer is the smallest?",
          options: ["−1", "−6", "0", "2"],
          correctAnswer: 1,
          feedback:
            "−6 is furthest to the left on the number line, so it is the smallest.",
        },
        {
          prompt: "On a number line, 5 + (−8) means start at 5 and move:",
          options: [
            "8 steps right",
            "8 steps left",
            "5 steps left",
            "13 steps right",
          ],
          correctAnswer: 1,
          feedback: "Adding a negative number means moving left, so move 8 steps left.",
        },
        {
          prompt: "What is (−3) + (−4)?",
          options: ["−7", "7", "1", "−1"],
          correctAnswer: 0,
          feedback:
            "Start at −3 and move 4 steps left to reach −7.",
        },
        {
          prompt: "What is 6 − 9?",
          options: ["3", "−3", "15", "−15"],
          correctAnswer: 1,
          feedback: "Start at 6 and move 9 steps left to reach −3.",
        },
        {
          prompt: "What is 4 − (−3)?",
          options: ["1", "−1", "7", "−7"],
          correctAnswer: 2,
          feedback:
            "Subtracting a negative number means moving right. Start at 4 and move 3 steps right to reach 7.",
        },
        {
          prompt: "What is −2 + 6 − 5?",
          options: ["−1", "1", "−9", "13"],
          correctAnswer: 0,
          feedback: "Work left to right: −2 + 6 = 4, then 4 − 5 = −1.",
        },
      ],
    },
  ],
};