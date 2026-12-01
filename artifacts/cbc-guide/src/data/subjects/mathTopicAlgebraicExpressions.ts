import type { InteractiveLearningModule } from "../../types/subject";

// Sub-strand 2.1 Algebraic Expressions (Strand 2.0 Algebra) of the KICD
// Grade 8 Mathematics design. Explanations, examples and questions are
// original.
export const algebraicExpressionsModule: InteractiveLearningModule = {
  lessonTitle: "Algebraic Expressions: Simplifying, Factorising and Substituting",
  introduction:
    "Algebra uses letters to stand for numbers we do not know yet, or that can change. In this lesson you will collect like terms, evaluate expressions by substituting numbers, factorise expressions, and simplify algebraic fractions.",
  lessonGoals: [
    "Identify like and unlike terms and simplify expressions by collecting like terms",
    "Evaluate algebraic expressions by substituting numerical values",
    "Factorise algebraic expressions by taking out the highest common factor",
    "Simplify algebraic fractions",
    "Write and use algebraic expressions in real-life situations",
  ],
  lessonSections: [
    {
      heading: "Terms, like terms and unlike terms",
      paragraphs: [
        "An algebraic expression is made of terms joined by + and − signs. In 5x + 3y − 2, the terms are 5x, 3y and −2. The number in front of a letter is its coefficient, so 5 is the coefficient of x.",
        "Like terms have exactly the same letters with the same powers, such as 3x and 5x, or 4ab and 7ab. Unlike terms have different letters or powers, such as 3x and 3x², or 2a and 2b.",
        "You can add or subtract like terms by adding or subtracting their coefficients. You cannot combine unlike terms.",
        "Common mistake: combining unlike terms. 3x + 2y is not 5xy, and 3x + 3x² is not 6x³.",
      ],
      examples: [
        {
          prompt: "Simplify 5x + 3y − 2x + 4y.",
          steps: [
            "Group the like terms: (5x − 2x) + (3y + 4y).",
            "5x − 2x = 3x and 3y + 4y = 7y.",
          ],
          answer: "3x + 7y",
        },
        {
          prompt: "Simplify 4x² + 3x − x² + 2x.",
          steps: [
            "The like terms are 4x² and −x², and 3x and 2x.",
            "4x² − x² = 3x² and 3x + 2x = 5x.",
          ],
          answer: "3x² + 5x",
        },
      ],
    },
    {
      heading: "Evaluating expressions by substitution",
      paragraphs: [
        "To evaluate an expression, replace each letter with its given number and work out the answer, following the order of operations (BODMAS).",
        "Put brackets around a negative number when you substitute it. This keeps the sign with the number and helps you square it correctly.",
        "Common mistake: squaring only the number and not the sign. If x = −4, then x² = (−4)² = 16, not −16.",
      ],
      examples: [
        {
          prompt: "Evaluate 3a + 2b − 5 when a = 4 and b = −1.",
          steps: [
            "Substitute: 3(4) + 2(−1) − 5.",
            "Multiply: 12 − 2 − 5.",
            "Work out: 5.",
          ],
          answer: "5",
        },
        {
          prompt: "Evaluate 2x² − 3x + 1 when x = 3.",
          steps: [
            "Substitute: 2(3²) − 3(3) + 1.",
            "3² = 9, so 2 × 9 − 9 + 1 = 18 − 9 + 1.",
            "Work out: 10.",
          ],
          answer: "10",
        },
        {
          prompt: "Evaluate x² − 5 when x = −4.",
          steps: [
            "Substitute with brackets: (−4)² − 5.",
            "(−4)² = 16, so 16 − 5 = 11.",
          ],
          answer: "11",
        },
      ],
    },
    {
      heading: "Factorising by taking out a common factor",
      paragraphs: [
        "Factorising is the opposite of expanding brackets. Instead of multiplying a bracket out, you rewrite an expression as a product: ab + ac = a(b + c).",
        "To factorise, find the highest common factor (HCF) of all the terms. Look at the numbers and at the letters. Write the HCF outside the bracket, and write what is left of each term inside the bracket.",
        "Always check by expanding your answer. It should give back the original expression.",
        "Common mistake: not taking out the highest common factor. 6x + 12 = 2(3x + 6) is correct but not finished, because 3x + 6 can still be factorised. The full answer is 6(x + 2).",
      ],
      examples: [
        {
          prompt: "Factorise 6x + 9.",
          steps: [
            "The HCF of 6 and 9 is 3.",
            "6x ÷ 3 = 2x and 9 ÷ 3 = 3.",
            "Check: 3(2x + 3) = 6x + 9.",
          ],
          answer: "3(2x + 3)",
        },
        {
          prompt: "Factorise 12a − 18b.",
          steps: [
            "The HCF of 12 and 18 is 6, and a and b have no common letter.",
            "12a ÷ 6 = 2a and 18b ÷ 6 = 3b.",
          ],
          answer: "6(2a − 3b)",
        },
        {
          prompt: "Factorise x² + 5x.",
          steps: [
            "Both terms contain x, so the HCF is x.",
            "x² ÷ x = x and 5x ÷ x = 5.",
          ],
          answer: "x(x + 5)",
        },
        {
          prompt: "Factorise 8ab + 12a².",
          steps: [
            "The HCF of 8 and 12 is 4. Both terms contain a, so the HCF is 4a.",
            "8ab ÷ 4a = 2b and 12a² ÷ 4a = 3a.",
            "Check: 4a(2b + 3a) = 8ab + 12a².",
          ],
          answer: "4a(2b + 3a)",
        },
      ],
    },
    {
      heading: "Simplifying algebraic fractions",
      paragraphs: [
        "An algebraic fraction has letters in the numerator, the denominator or both. To simplify one, factorise the top and bottom, then cancel the common factors.",
        "To add or subtract algebraic fractions, give them a common denominator first, just like numerical fractions.",
        "Common mistake: cancelling terms instead of factors. In (x + 2)/2 you cannot cancel the 2s, because the 2 on top is only part of the sum x + 2. You can only cancel something that multiplies the whole numerator and the whole denominator.",
      ],
      examples: [
        {
          prompt: "Simplify (4x + 8)/4.",
          steps: [
            "Factorise the top: 4x + 8 = 4(x + 2).",
            "Cancel the common factor 4: 4(x + 2)/4 = x + 2.",
          ],
          answer: "x + 2",
        },
        {
          prompt: "Simplify 5a²b/(15ab).",
          steps: [
            "Cancel the number: 5/15 = 1/3.",
            "Cancel the letters: a²/a = a and b/b = 1.",
          ],
          answer: "a/3",
        },
        {
          prompt: "Simplify x/3 + x/4.",
          steps: [
            "The common denominator is 12.",
            "x/3 = 4x/12 and x/4 = 3x/12.",
            "4x/12 + 3x/12 = 7x/12.",
          ],
          answer: "7x/12",
        },
        {
          prompt: "Simplify 2a/5 − a/10.",
          steps: [
            "The common denominator is 10.",
            "2a/5 = 4a/10.",
            "4a/10 − a/10 = 3a/10.",
          ],
          answer: "3a/10",
        },
      ],
    },
    {
      heading: "Algebraic expressions in real life",
      paragraphs: [
        "Algebra describes situations where a quantity can change. A letter stands for the quantity that changes, and the expression tells you how to work out a result for any value of it.",
        "Think about it: where could you use an expression like “cost = price × number of items”? Try writing one for a situation at home, in the shop or on a farm, then evaluate it for different values. Algebra games and apps are a good way to practise.",
      ],
      examples: [
        {
          prompt:
            "A tailor charges KSh 300 for each shirt and KSh 150 for each pair of trousers. Write an expression for the cost of s shirts and t pairs of trousers, and evaluate it when s = 4 and t = 3.",
          steps: [
            "Cost = 300 × s + 150 × t = 300s + 150t.",
            "Substitute: 300(4) + 150(3) = 1,200 + 450.",
            "Total: 1,650.",
          ],
          answer: "300s + 150t, which is KSh 1,650 when s = 4 and t = 3",
        },
        {
          prompt:
            "A rectangle has sides of length (2x + 3) cm and (x − 1) cm. Write and simplify an expression for its perimeter, then factorise it.",
          steps: [
            "Perimeter = 2 × (length + width) = 2[(2x + 3) + (x − 1)].",
            "Inside the bracket: 2x + 3 + x − 1 = 3x + 2.",
            "So the perimeter is 2(3x + 2) = 6x + 4.",
            "Factorising 6x + 4 gives back 2(3x + 2).",
          ],
          answer: "6x + 4 = 2(3x + 2) cm",
        },
      ],
    },
  ],
  curriculumSource: {
    title: "Kenya Institute of Curriculum Development (KICD)",
    label: "Mathematics Grade 8 Curriculum Design (revised April 2024)",
    url: "https://kicd.ac.ke/wp-content/uploads/2024/06/Mathematics-Grade-8-Design-Formatted-April-2024.pdf",
    note: "This lesson follows sub-strand 2.1 Algebraic Expressions of the KICD design. The explanations, examples and questions were written for this site and are not an official KICD publication.",
  },
  worksheet: {
    title: "Algebraic Expressions — Practice Worksheet",
    instructions:
      "Work each question in your exercise book first, showing every step. Check factorising by expanding your answer. Then check your work with the answer key.",
    questions: [
      {
        prompt: "Simplify 7a + 3b − 2a + 5b.",
        answer: "5a + 8b",
        explanation: "7a − 2a = 5a and 3b + 5b = 8b.",
      },
      {
        prompt: "Simplify 4x² + 3x − x² + 2x.",
        answer: "3x² + 5x",
        explanation: "4x² − x² = 3x² and 3x + 2x = 5x. The x² and x terms are unlike.",
      },
      {
        prompt: "Evaluate 5p − 2q + 3 when p = 4 and q = 6.",
        answer: "11",
        explanation: "5(4) − 2(6) + 3 = 20 − 12 + 3 = 11.",
      },
      {
        prompt: "Evaluate 3x² − 2x when x = −2.",
        answer: "16",
        explanation:
          "3(−2)² − 2(−2) = 3 × 4 + 4 = 12 + 4 = 16. Squaring −2 gives +4.",
      },
      {
        prompt: "Factorise 8x + 12.",
        answer: "4(2x + 3)",
        explanation: "The HCF of 8 and 12 is 4. Check: 4(2x + 3) = 8x + 12.",
      },
      {
        prompt: "Factorise 15a − 10ab.",
        answer: "5a(3 − 2b)",
        explanation:
          "The HCF is 5a. 15a ÷ 5a = 3 and −10ab ÷ 5a = −2b. Check: 5a(3 − 2b) = 15a − 10ab.",
      },
      {
        prompt: "Factorise x² + 7x.",
        answer: "x(x + 7)",
        explanation: "Both terms contain x. x² ÷ x = x and 7x ÷ x = 7.",
      },
      {
        prompt: "Simplify (6x + 9)/3.",
        answer: "2x + 3",
        explanation:
          "Factorise the top: 6x + 9 = 3(2x + 3). Cancel the 3 to get 2x + 3.",
      },
      {
        prompt: "Write x/2 + x/5 as a single fraction.",
        answer: "7x/10",
        explanation:
          "The common denominator is 10. x/2 = 5x/10 and x/5 = 2x/10, so the sum is 7x/10.",
      },
      {
        prompt:
          "A tailor charges KSh 250 for each dress and KSh 120 for each blouse. Write an expression for the cost of d dresses and b blouses, and evaluate it when d = 3 and b = 5.",
        answer: "250d + 120b, which is KSh 1,350",
        explanation:
          "Cost = 250d + 120b. Substitute: 250(3) + 120(5) = 750 + 600 = 1,350.",
      },
    ],
  },
  quizzes: [
    {
      id: "algebraic-expressions",
      title: "Algebraic Expressions Quiz",
      description:
        "Like terms, substitution, factorising and algebraic fractions.",
      questions: [
        {
          prompt: "Simplify 3x + 5y − x + 2y.",
          options: ["2x + 7y", "4x + 7y", "2x + 3y", "9xy"],
          correctAnswer: 0,
          feedback: "3x − x = 2x and 5y + 2y = 7y, so the answer is 2x + 7y.",
        },
        {
          prompt: "Which pair are like terms?",
          options: ["3x and 3x²", "4ab and 7ab", "2a and 2b", "5x and 5"],
          correctAnswer: 1,
          feedback:
            "Like terms have exactly the same letters with the same powers. 4ab and 7ab both have ab.",
        },
        {
          prompt: "What is the value of 2a − 3b when a = 5 and b = −2?",
          options: ["4", "16", "−4", "−16"],
          correctAnswer: 1,
          feedback: "2(5) − 3(−2) = 10 + 6 = 16.",
        },
        {
          prompt: "What is the value of x² when x = −3?",
          options: ["9", "−9", "6", "−6"],
          correctAnswer: 0,
          feedback: "(−3)² = (−3) × (−3) = 9.",
        },
        {
          prompt: "Factorise completely: 12m + 18.",
          options: ["3(4m + 6)", "6(2m + 3)", "2(6m + 9)", "12(m + 18)"],
          correctAnswer: 1,
          feedback:
            "The highest common factor of 12 and 18 is 6, so the full answer is 6(2m + 3). The first and third options are correct but not fully factorised, and the last one is wrong.",
        },
        {
          prompt: "Factorise completely: 9ab + 6a.",
          options: ["3a(3b + 2)", "9a(b + 6)", "3(3ab + 2a)", "a(9b + 6)"],
          correctAnswer: 0,
          feedback:
            "The HCF is 3a. 9ab ÷ 3a = 3b and 6a ÷ 3a = 2, so the answer is 3a(3b + 2).",
        },
        {
          prompt: "Simplify (8x + 12)/4.",
          options: ["2x + 3", "8x + 3", "2x + 12", "x + 3"],
          correctAnswer: 0,
          feedback:
            "Factorise the top: 8x + 12 = 4(2x + 3). Cancel the 4 to get 2x + 3.",
        },
        {
          prompt: "Write x/3 + x/6 as a single fraction in its simplest form.",
          options: ["2x/9", "x/2", "x/18", "2x/3"],
          correctAnswer: 1,
          feedback:
            "x/3 = 2x/6, so 2x/6 + x/6 = 3x/6 = x/2.",
        },
      ],
    },
  ],
};