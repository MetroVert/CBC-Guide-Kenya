import type { InteractiveLearningModule } from "../../types/subject";

// Sub-strand 2.2 Linear Equations (Strand 2.0 Algebra) of the KICD Grade 8
// Mathematics design: linear equations in two unknowns, solved by
// substitution and by elimination. Explanations, examples and questions are
// original. Solving by graph belongs to sub-strand 4.2.
export const linearEquationsModule: InteractiveLearningModule = {
  lessonTitle: "Linear Equations in Two Unknowns: Substitution and Elimination",
  introduction:
    "Some problems have two unknown numbers, such as the price of a pen and the price of a notebook. One equation is not enough to find both, but two equations that are true at the same time can. In this lesson you will form equations in two unknowns from real situations and solve them by substitution and by elimination.",
  lessonGoals: [
    "Form linear equations in two unknowns from real-life situations",
    "Solve two equations by the substitution method",
    "Solve two equations by the elimination method",
    "Apply linear equations in two unknowns to real-life problems",
  ],
  lessonSections: [
    {
      heading: "Forming equations in two unknowns",
      paragraphs: [
        "A linear equation in two unknowns, such as 2x + 3y = 12, has two letters, and each letter has power 1. It has many solutions on its own. Two equations that must both be true at the same time are called simultaneous equations, and together they usually have exactly one solution.",
        "To form an equation from a story, choose a letter for each unknown quantity, say what each letter means, and then write one equation for every statement that gives a total.",
        "Common mistake: forgetting to define the letters. Always write “Let p be the price of a pen in shillings” before you use p.",
      ],
      examples: [
        {
          prompt:
            "Two pens and three notebooks cost KSh 190. One pen and two notebooks cost KSh 110. Form two equations.",
          steps: [
            "Let p be the price of a pen and n the price of a notebook, in shillings.",
            "First statement: 2p + 3n = 190.",
            "Second statement: p + 2n = 110.",
          ],
          answer: "2p + 3n = 190 and p + 2n = 110",
        },
        {
          prompt:
            "Maria buys 3 mangoes and 2 oranges for KSh 70. John buys 1 mango and 4 oranges for KSh 60. Form two equations, then solve them.",
          steps: [
            "Let m be the price of a mango and o the price of an orange.",
            "Equations: 3m + 2o = 70 and m + 4o = 60.",
            "From the second equation, m = 60 − 4o. Substitute into the first: 3(60 − 4o) + 2o = 70.",
            "180 − 12o + 2o = 70, so −10o = −110 and o = 11.",
            "m = 60 − 4(11) = 60 − 44 = 16.",
            "Check: 3(16) + 2(11) = 48 + 22 = 70 and 16 + 4(11) = 60.",
          ],
          answer: "A mango costs KSh 16 and an orange costs KSh 11",
        },
      ],
    },
    {
      heading: "Solving by substitution",
      paragraphs: [
        "In the substitution method, you use one equation to write one unknown in terms of the other, then substitute that into the second equation. This leaves one equation with one unknown, which you can solve. Then you substitute back to find the other unknown.",
        "Steps: (1) make one letter the subject of one equation, (2) substitute into the other equation, (3) solve, (4) find the second unknown, (5) check in both equations.",
        "Common mistake: substituting back into the same equation you rearranged. Substitute into the other one, or you will go in a circle. Watch the signs when you substitute a bracket: 2x − (12 − x) = 3x − 12.",
      ],
      examples: [
        {
          prompt: "Solve y = 2x + 1 and 3x + y = 16.",
          steps: [
            "The first equation already gives y, so substitute it into the second: 3x + (2x + 1) = 16.",
            "5x + 1 = 16, so 5x = 15 and x = 3.",
            "y = 2(3) + 1 = 7.",
            "Check: 3(3) + 7 = 16.",
          ],
          answer: "x = 3, y = 7",
        },
        {
          prompt: "Solve x + y = 12 and 2x − y = 3.",
          steps: [
            "From the first equation, y = 12 − x.",
            "Substitute into the second: 2x − (12 − x) = 3.",
            "2x − 12 + x = 3, so 3x = 15 and x = 5.",
            "y = 12 − 5 = 7.",
            "Check: 2(5) − 7 = 3.",
          ],
          answer: "x = 5, y = 7",
        },
        {
          prompt: "Solve x − y = 1 and 2x + 3y = 12.",
          steps: [
            "From the first equation, x = y + 1.",
            "Substitute into the second: 2(y + 1) + 3y = 12.",
            "2y + 2 + 3y = 12, so 5y = 10 and y = 2.",
            "x = 2 + 1 = 3.",
            "Check: 2(3) + 3(2) = 12.",
          ],
          answer: "x = 3, y = 2",
        },
      ],
    },
    {
      heading: "Solving by elimination",
      paragraphs: [
        "In the elimination method, you add or subtract the two equations so that one unknown disappears. For that to work, the two equations must have the same number in front of that unknown (the same coefficient).",
        "If the coefficients are the same and the signs are the same, subtract the equations. If the coefficients are the same but the signs are opposite, add them. If the coefficients are different, multiply one or both equations by a number first to make them match.",
        "Common mistake: using the wrong operation. When both terms are +2y, subtracting removes them, but adding would give 4y. Multiply every term of an equation, including the number on the right.",
      ],
      examples: [
        {
          prompt: "Solve x + y = 9 and x − y = 3.",
          steps: [
            "The y terms have opposite signs, so add the equations: 2x = 12.",
            "x = 6.",
            "Substitute: 6 + y = 9, so y = 3.",
          ],
          answer: "x = 6, y = 3",
        },
        {
          prompt: "Solve 2x + 3y = 13 and 2x + y = 7.",
          steps: [
            "The x terms are the same, so subtract the second equation from the first: 2y = 6.",
            "y = 3.",
            "Substitute: 2x + 3 = 7, so x = 2.",
            "Check: 2(2) + 3(3) = 13.",
          ],
          answer: "x = 2, y = 3",
        },
        {
          prompt: "Solve 3x + 2y = 16 and x + 4y = 12.",
          steps: [
            "Multiply the second equation by 3: 3x + 12y = 36.",
            "Subtract the first equation: 10y = 20, so y = 2.",
            "Substitute into x + 4y = 12: x + 8 = 12, so x = 4.",
            "Check: 3(4) + 2(2) = 16.",
          ],
          answer: "x = 4, y = 2",
        },
        {
          prompt: "Solve 4x − 3y = 5 and 2x + 5y = 9.",
          steps: [
            "Multiply the second equation by 2: 4x + 10y = 18.",
            "Subtract the first equation: 13y = 13, so y = 1.",
            "Substitute into 2x + 5y = 9: 2x + 5 = 9, so x = 2.",
            "Check: 4(2) − 3(1) = 5.",
          ],
          answer: "x = 2, y = 1",
        },
      ],
    },
    {
      heading: "Choosing a method",
      paragraphs: [
        "Both methods give the same answer, so you can use either. Substitution is quick when one equation already has a letter on its own, such as y = 2x + 1, or has a coefficient of 1. Elimination is quick when the equations are lined up with the same or opposite coefficients.",
        "Always check your answer by substituting both values into both original equations.",
      ],
    },
    {
      heading: "Linear equations in real life",
      paragraphs: [
        "To solve a word problem, define your letters, form two equations, solve them, and then write the answer in words with the units.",
        "Think about it: role-play a shopping trip where you buy two different items twice, with different quantities each time, and form equations from the totals. Videos and apps on simultaneous equations are also a good way to practise.",
      ],
      examples: [
        {
          prompt:
            "3 exercise books and 2 pens cost KSh 210. 1 exercise book and 4 pens cost KSh 170. Find the price of one book and one pen.",
          steps: [
            "Let b be the price of a book and p the price of a pen.",
            "Equations: 3b + 2p = 210 and b + 4p = 170.",
            "From the second, b = 170 − 4p. Substitute: 3(170 − 4p) + 2p = 210.",
            "510 − 12p + 2p = 210, so −10p = −300 and p = 30.",
            "b = 170 − 4(30) = 50.",
          ],
          answer: "A book costs KSh 50 and a pen costs KSh 30",
        },
        {
          prompt:
            "The sum of two numbers is 25 and their difference is 7. Find the numbers.",
          steps: [
            "Let the numbers be x and y, with x the larger: x + y = 25 and x − y = 7.",
            "Add the equations: 2x = 32, so x = 16.",
            "y = 25 − 16 = 9.",
          ],
          answer: "16 and 9",
        },
        {
          prompt:
            "A matatu charges 2 adults and 3 children KSh 560 in total, and 1 adult and 2 children KSh 330 in total. Find the fare for an adult and for a child.",
          steps: [
            "Let a be an adult fare and c a child fare.",
            "Equations: 2a + 3c = 560 and a + 2c = 330.",
            "From the second, a = 330 − 2c. Substitute: 2(330 − 2c) + 3c = 560.",
            "660 − 4c + 3c = 560, so c = 100.",
            "a = 330 − 200 = 130.",
          ],
          answer: "Adult KSh 130 and child KSh 100",
        },
        {
          prompt:
            "A farmer keeps hens and goats. Together they have 30 heads and 82 legs. How many hens and how many goats are there?",
          steps: [
            "Let h be the number of hens and g the number of goats.",
            "Heads: h + g = 30. Legs: 2h + 4g = 82.",
            "From the first, h = 30 − g. Substitute: 2(30 − g) + 4g = 82.",
            "60 − 2g + 4g = 82, so 2g = 22 and g = 11.",
            "h = 30 − 11 = 19.",
            "Check: 2(19) + 4(11) = 38 + 44 = 82.",
          ],
          answer: "19 hens and 11 goats",
        },
      ],
    },
  ],
  curriculumSource: {
    title: "Kenya Institute of Curriculum Development (KICD)",
    label: "Mathematics Grade 8 Curriculum Design (revised April 2024)",
    url: "https://kicd.ac.ke/wp-content/uploads/2024/06/Mathematics-Grade-8-Design-Formatted-April-2024.pdf",
    note: "This lesson follows sub-strand 2.2 Linear Equations of the KICD design, covering forming equations and solving by substitution and elimination. The explanations, examples and questions were written for this site and are not an official KICD publication.",
  },
  worksheet: {
    title: "Linear Equations — Practice Worksheet",
    instructions:
      "Define your letters, show every step, and check each answer in both equations. Then check your work with the answer key.",
    questions: [
      {
        prompt:
          "Two kilograms of rice and one kilogram of beans cost KSh 460. Using r for the price of 1 kg of rice and b for the price of 1 kg of beans, write an equation.",
        answer: "2r + b = 460",
        explanation:
          "Two kilograms of rice cost 2r, one kilogram of beans costs b, and the total is 460.",
      },
      {
        prompt: "Solve by substitution: y = x + 3 and 2x + y = 15.",
        answer: "x = 4, y = 7",
        explanation:
          "Substitute: 2x + (x + 3) = 15, so 3x = 12 and x = 4. Then y = 4 + 3 = 7.",
      },
      {
        prompt: "Solve by substitution: x + y = 10 and 3x − y = 6.",
        answer: "x = 4, y = 6",
        explanation:
          "y = 10 − x. Substitute: 3x − (10 − x) = 6, so 4x − 10 = 6 and x = 4. Then y = 6.",
      },
      {
        prompt: "Solve by elimination: x + y = 11 and x − y = 5.",
        answer: "x = 8, y = 3",
        explanation:
          "Add: 2x = 16, so x = 8. Then 8 + y = 11, so y = 3.",
      },
      {
        prompt: "Solve by elimination: 2x + y = 10 and 3x + y = 14.",
        answer: "x = 4, y = 2",
        explanation:
          "Subtract the first from the second: x = 4. Then 2(4) + y = 10, so y = 2.",
      },
      {
        prompt: "Solve by elimination: 3x + 2y = 18 and x + 4y = 16.",
        answer: "x = 4, y = 3",
        explanation:
          "Multiply the second equation by 3: 3x + 12y = 48. Subtract the first: 10y = 30, so y = 3. Then x + 12 = 16, so x = 4.",
      },
      {
        prompt: "Solve: 2x + 3y = 12 and 5x − 2y = 11.",
        answer: "x = 3, y = 2",
        explanation:
          "Multiply the first by 2 and the second by 3: 4x + 6y = 24 and 15x − 6y = 33. Add them: 19x = 57, so x = 3. Then 6 + 3y = 12, so y = 2.",
      },
      {
        prompt: "The sum of two numbers is 40 and their difference is 12. Find the numbers.",
        answer: "26 and 14",
        explanation:
          "x + y = 40 and x − y = 12. Add: 2x = 52, so x = 26. Then y = 40 − 26 = 14.",
      },
      {
        prompt:
          "3 mandazi and 2 cups of tea cost KSh 120. 2 mandazi and 1 cup of tea cost KSh 70. Find the price of one mandazi and one cup of tea.",
        answer: "A mandazi costs KSh 20 and a cup of tea costs KSh 30",
        explanation:
          "3a + 2t = 120 and 2a + t = 70. From the second, t = 70 − 2a. Substitute: 3a + 140 − 4a = 120, so a = 20. Then t = 70 − 40 = 30.",
      },
      {
        prompt:
          "A farmer has hens and cows. Together they have 25 heads and 70 legs. How many hens and how many cows are there?",
        answer: "15 hens and 10 cows",
        explanation:
          "h + c = 25 and 2h + 4c = 70. From the first, h = 25 − c. Substitute: 50 − 2c + 4c = 70, so c = 10 and h = 15. Check: 30 + 40 = 70 legs.",
      },
    ],
  },
  quizzes: [
    {
      id: "linear-equations",
      title: "Linear Equations Quiz",
      description:
        "Forming equations and solving by substitution and elimination.",
      questions: [
        {
          prompt:
            "Which equation represents “three pens and two rulers cost KSh 95”, with p for a pen and r for a ruler?",
          options: ["3p + 2r = 95", "3 + 2 = 95", "5pr = 95", "p + r = 95"],
          correctAnswer: 0,
          feedback:
            "Three pens cost 3p and two rulers cost 2r, and the total is 95, so 3p + 2r = 95.",
        },
        {
          prompt:
            "You have x + y = 9 and x − y = 3. What do you get when you add the two equations?",
          options: ["2x = 12", "2y = 12", "x = 12", "2x = 6"],
          correctAnswer: 0,
          feedback:
            "x + x = 2x and y − y = 0, while 9 + 3 = 12, so 2x = 12.",
        },
        {
          prompt: "Solve x + y = 7 and x − y = 1. What is x?",
          options: ["4", "3", "6", "8"],
          correctAnswer: 0,
          feedback: "Add the equations: 2x = 8, so x = 4 (and y = 3).",
        },
        {
          prompt:
            "You have y = 2x and x + y = 12. Which equation do you get after substituting?",
          options: ["x + 2x = 12", "2x + y = 12", "x + x = 12", "y + 2 = 12"],
          correctAnswer: 0,
          feedback:
            "Replace y with 2x in the second equation to get x + 2x = 12, so x = 4 and y = 8.",
        },
        {
          prompt:
            "To eliminate y from 2x + y = 9 and 3x + y = 13, you should:",
          options: [
            "subtract the equations",
            "add the equations",
            "multiply both by 2",
            "divide both by y",
          ],
          correctAnswer: 0,
          feedback:
            "Both have +y, so subtracting removes it: x = 4. Adding would give 2y instead.",
        },
        {
          prompt: "Solve 2x + y = 8 and x − y = 1. What is the solution?",
          options: [
            "x = 3, y = 2",
            "x = 2, y = 3",
            "x = 4, y = 0",
            "x = 1, y = 6",
          ],
          correctAnswer: 0,
          feedback:
            "Add the equations: 3x = 9, so x = 3. Then 3 − y = 1, so y = 2.",
        },
        {
          prompt: "Two numbers add up to 14 and differ by 4. What is the bigger number?",
          options: ["9", "5", "10", "7"],
          correctAnswer: 0,
          feedback:
            "x + y = 14 and x − y = 4. Add: 2x = 18, so x = 9 (and y = 5).",
        },
        {
          prompt:
            "A farmer has hens and goats. There are 12 heads and 34 legs altogether. How many goats are there?",
          options: ["5", "7", "6", "4"],
          correctAnswer: 0,
          feedback:
            "h + g = 12 and 2h + 4g = 34. Doubling the first gives 2h + 2g = 24, so 2g = 10 and g = 5 (and 7 hens).",
        },
      ],
    },
  ],
};