import type { InteractiveLearningModule } from "../../types/subject";

// Sub-strand 1.3 Decimals (Strand 1.0 Numbers) of the KICD Grade 8
// Mathematics design. Explanations, examples and questions are original.
export const decimalsModule: InteractiveLearningModule = {
  lessonTitle: "Decimals: Conversions, Rounding, Standard Form and Operations",
  introduction:
    "Decimals are how we write prices in shillings and cents, measurements in science, and very large or very small quantities. In this lesson you will change fractions to decimals, deal with recurring decimals, round numbers, write numbers in standard form, and work out problems that combine several operations on decimals.",
  lessonGoals: [
    "Change fractions to decimals and tell terminating decimals from recurring decimals",
    "Change recurring decimals to fractions",
    "Round numbers to a given number of decimal places and significant figures",
    "Write numbers in standard form",
    "Carry out combined operations on decimals and solve real-life problems",
  ],
  lessonSections: [
    {
      heading: "Changing fractions to decimals",
      paragraphs: [
        "A fraction is a division: a/b means a ÷ b. To change a fraction to a decimal, divide the numerator by the denominator. When the denominator can be turned into 10, 100 or 1,000 by multiplying, you can also use an equivalent fraction.",
        "Some fractions give decimals that stop, such as 3/4 = 0.75. Others go on forever, such as 1/3 = 0.333… (you will meet these in the next section).",
        "Common mistake: dividing the denominator by the numerator. For 3/4 you work out 3 ÷ 4, not 4 ÷ 3.",
      ],
      examples: [
        {
          prompt: "Change 3/8 to a decimal.",
          steps: [
            "Divide the numerator by the denominator: 3 ÷ 8.",
            "3 ÷ 8 = 0.375.",
          ],
          answer: "3/8 = 0.375",
        },
        {
          prompt: "Change 7/20 to a decimal using an equivalent fraction.",
          steps: [
            "Multiply the top and bottom by 5 to make the denominator 100: 7/20 = 35/100.",
            "35/100 = 0.35.",
          ],
          answer: "7/20 = 0.35",
        },
        {
          prompt: "Change 1 3/5 to a decimal.",
          steps: [
            "Keep the whole number 1 and change the fraction 3/5: 3 ÷ 5 = 0.6.",
            "Add them: 1 + 0.6 = 1.6.",
          ],
          answer: "1 3/5 = 1.6",
        },
      ],
    },
    {
      heading: "Recurring decimals",
      paragraphs: [
        "A decimal that stops, such as 0.75, is a terminating decimal. A decimal whose digits repeat forever in a pattern is a recurring decimal.",
        "In written work, recurring digits are marked with dots above them. In this lesson we write three dots and say which digits recur: 0.333… (3 recurring) and 0.142857142857… (142857 recurring).",
        "Dividing shows which fractions recur: 5 ÷ 6 = 0.8333…, where only the 3 repeats, and 4 ÷ 11 = 0.363636…, where the pair 36 repeats.",
        "Common mistake: thinking a decimal recurs just because it is long. 0.142857 stops, but 0.142857142857… keeps repeating the same pattern.",
      ],
      examples: [
        {
          prompt:
            "Say whether each decimal is terminating or recurring, and name the recurring digits: (a) 2/5, (b) 2/3, (c) 4/11, (d) 5/6.",
          steps: [
            "(a) 2 ÷ 5 = 0.4. It stops, so it is terminating.",
            "(b) 2 ÷ 3 = 0.666… The 6 repeats forever, so it is recurring (6 recurring).",
            "(c) 4 ÷ 11 = 0.3636… The pair 36 repeats, so it is recurring (36 recurring).",
            "(d) 5 ÷ 6 = 0.8333… Only the 3 repeats, so it is recurring (3 recurring).",
          ],
          answer:
            "(a) terminating   (b) recurring, 6   (c) recurring, 36   (d) recurring, 3",
        },
      ],
    },
    {
      heading: "Changing recurring decimals to fractions",
      paragraphs: [
        "To change a recurring decimal to a fraction, let it equal x, multiply by a power of 10 so that the repeating part lines up with the original, then subtract. The endless tails cancel out.",
        "Multiply by 10 if one digit recurs, by 100 if two digits recur, and so on.",
        "Common mistake: forgetting to simplify. 27/99 should be written as 3/11.",
      ],
      examples: [
        {
          prompt: "Change 0.333… to a fraction.",
          steps: [
            "Let x = 0.333…",
            "Multiply by 10: 10x = 3.333…",
            "Subtract: 10x − x = 3.333… − 0.333…, so 9x = 3.",
            "x = 3/9 = 1/3.",
          ],
          answer: "0.333… = 1/3",
        },
        {
          prompt: "Change 0.2727… to a fraction.",
          steps: [
            "Let x = 0.2727…",
            "Two digits recur, so multiply by 100: 100x = 27.2727…",
            "Subtract: 100x − x = 27, so 99x = 27.",
            "x = 27/99 = 3/11.",
          ],
          answer: "0.2727… = 3/11",
        },
        {
          prompt: "Change 0.1666… to a fraction (only the 6 recurs).",
          steps: [
            "Let x = 0.1666…",
            "Multiply by 10: 10x = 1.666… Multiply by 100: 100x = 16.666…",
            "Subtract the two: 100x − 10x = 16.666… − 1.666…, so 90x = 15.",
            "x = 15/90 = 1/6.",
          ],
          answer: "0.1666… = 1/6",
        },
      ],
    },
    {
      heading: "Rounding off to decimal places",
      paragraphs: [
        "To round to a given number of decimal places (d.p.), look at the digit just after the place you are rounding to. If it is 5 or more, round up. If it is 4 or less, leave the digit as it is. Then drop all the digits after it.",
        "Common mistake: looking at the last digit of the number instead of the digit right after the rounding place. To round 2.349 to 1 d.p., look at the 4, not the 9. The answer is 2.3, not 2.4.",
      ],
      examples: [
        {
          prompt: "Round 3.4672 to 2 decimal places.",
          steps: [
            "The 2nd decimal place holds 6. The next digit is 7.",
            "7 is 5 or more, so round the 6 up to 7.",
            "Drop the remaining digits.",
          ],
          answer: "3.47",
        },
        {
          prompt: "Round 0.0846 to 2 decimal places.",
          steps: [
            "The 2nd decimal place holds 8. The next digit is 4.",
            "4 is less than 5, so the 8 stays.",
            "Drop the remaining digits.",
          ],
          answer: "0.08",
        },
        {
          prompt: "Round 12.995 to 2 decimal places.",
          steps: [
            "The 2nd decimal place holds 9. The next digit is 5, so round up.",
            "Rounding 9 up makes 10, so carry 1: 12.99 + 0.01 = 13.00.",
          ],
          answer: "13.00",
        },
      ],
    },
    {
      heading: "Significant figures",
      paragraphs: [
        "Significant figures (s.f.) count the meaningful digits of a number, starting from the first digit that is not zero. Zeros in the middle of a number count. Zeros at the start of a decimal, such as in 0.0046, do not.",
        "To write a number to a given number of significant figures, count that many digits from the first non-zero digit, look at the next digit to decide whether to round up, and fill any remaining whole-number places with zeros.",
        "Common mistake: counting the zeros at the start. In 0.004567 the first significant figure is 4, not 0.",
      ],
      examples: [
        {
          prompt: "Write 4.6382 to 3 significant figures.",
          steps: [
            "The first three significant figures are 4, 6 and 3.",
            "The next digit is 8, so round the 3 up to 4.",
          ],
          answer: "4.64",
        },
        {
          prompt: "Write 0.004567 to 2 significant figures.",
          steps: [
            "Count from the first non-zero digit: the first two significant figures are 4 and 5.",
            "The next digit is 6, so round the 5 up to 6.",
            "Keep the zeros at the start to hold the place values.",
          ],
          answer: "0.0046",
        },
        {
          prompt: "Write 25,478 to 2 significant figures.",
          steps: [
            "The first two significant figures are 2 and 5.",
            "The next digit is 4, so the 5 stays.",
            "Fill the remaining places with zeros to keep the size of the number.",
          ],
          answer: "25,000",
        },
      ],
    },
    {
      heading: "Standard form",
      paragraphs: [
        "Standard form writes a number as A × 10ⁿ, where A is at least 1 but less than 10, and n is a whole number. It is a short way to write very large or very small numbers.",
        "For a large number, place the decimal point after the first digit and count how many places you moved it. That count is the power of 10. For a number smaller than 1, you move the point to the right, and the power is negative.",
        "Common mistake: leaving A outside the range. 45 × 10³ is not in standard form. It should be 4.5 × 10⁴.",
      ],
      examples: [
        {
          prompt: "Write 45,000 in standard form.",
          steps: [
            "Place the decimal point after the first digit: 4.5.",
            "The point moved 4 places to the left, so the power is 4.",
          ],
          answer: "4.5 × 10⁴",
        },
        {
          prompt: "Write 0.00072 in standard form.",
          steps: [
            "Place the point after the first non-zero digit: 7.2.",
            "The point moved 4 places to the right, so the power is −4.",
          ],
          answer: "7.2 × 10⁻⁴",
        },
        {
          prompt: "Write 6.5 × 10³ and 2.3 × 10⁻² as ordinary numbers.",
          steps: [
            "6.5 × 10³: move the point 3 places to the right to get 6,500.",
            "2.3 × 10⁻²: move the point 2 places to the left to get 0.023.",
          ],
          answer: "6,500 and 0.023",
        },
      ],
    },
    {
      heading: "Combined operations on decimals",
      paragraphs: [
        "Use the same order as for fractions: Brackets, Of, Division and Multiplication, then Addition and Subtraction (BODMAS). Line up the decimal points when you add or subtract.",
        "When you divide by a decimal, multiply both numbers by 10 or 100 so that the number you divide by becomes a whole number. For example, 7.2 ÷ 0.9 = 72 ÷ 9 = 8.",
        "Common mistake: moving the decimal point in only one of the two numbers when you divide.",
      ],
      examples: [
        {
          prompt: "Work out 2.5 + 1.2 × 3.",
          steps: [
            "Multiplication first: 1.2 × 3 = 3.6.",
            "Then add: 2.5 + 3.6 = 6.1.",
          ],
          answer: "6.1",
        },
        {
          prompt: "Work out (4.8 − 1.35) × 2.",
          steps: [
            "Brackets first: 4.8 − 1.35 = 3.45.",
            "Then multiply: 3.45 × 2 = 6.9.",
          ],
          answer: "6.9",
        },
        {
          prompt: "Work out 7.2 ÷ 0.9 + 0.75.",
          steps: [
            "Division first. Multiply both numbers by 10: 7.2 ÷ 0.9 = 72 ÷ 9 = 8.",
            "Then add: 8 + 0.75 = 8.75.",
          ],
          answer: "8.75",
        },
      ],
    },
    {
      heading: "Decimals in real life",
      paragraphs: [
        "Decimals are everywhere: prices in shillings and cents, measurements in science, and distances. Read the problem carefully, write the calculation, follow BODMAS, and include the units in your answer.",
        "Think about it: where do you see decimals around you, on price tags, on a scale, or on a measuring jug? Fraction and decimal games and apps are a good way to practise, and your class textbook has more examples.",
      ],
      examples: [
        {
          prompt:
            "Njeri buys 2.5 kg of rice at KSh 148.50 per kg and 1.75 kg of sugar at KSh 162.80 per kg. She pays with KSh 1,000. How much change does she get?",
          steps: [
            "Rice: 2.5 × 148.50 = 371.25.",
            "Sugar: 1.75 × 162.80 = 284.90.",
            "Total: 371.25 + 284.90 = 656.15.",
            "Change: 1,000 − 656.15 = 343.85.",
          ],
          answer: "KSh 343.85",
        },
        {
          prompt:
            "A tank holds 150.5 litres of water. A school uses 38.75 litres each day for 3 days. How much water is left?",
          steps: [
            "Used in 3 days: 38.75 × 3 = 116.25 litres.",
            "Left: 150.5 − 116.25 = 34.25 litres.",
          ],
          answer: "34.25 litres",
        },
      ],
    },
  ],
  curriculumSource: {
    title: "Kenya Institute of Curriculum Development (KICD)",
    label: "Mathematics Grade 8 Curriculum Design (revised April 2024)",
    url: "https://kicd.ac.ke/wp-content/uploads/2024/06/Mathematics-Grade-8-Design-Formatted-April-2024.pdf",
    note: "This lesson follows sub-strand 1.3 Decimals of the KICD design. The explanations, examples and questions were written for this site and are not an official KICD publication.",
  },
  worksheet: {
    title: "Decimals — Practice Worksheet",
    instructions:
      "Work each question in your exercise book first, showing every step. Then check your work with the answer key.",
    questions: [
      {
        prompt: "Change 3/8 to a decimal.",
        answer: "0.375",
        explanation: "Divide the numerator by the denominator: 3 ÷ 8 = 0.375.",
      },
      {
        prompt: "Change 7/20 to a decimal.",
        answer: "0.35",
        explanation:
          "Multiply the top and bottom by 5 to get 35/100, which is 0.35.",
      },
      {
        prompt:
          "Write 5/6 as a decimal. Is it terminating or recurring? Name the recurring digit or digits.",
        answer: "0.8333…, recurring (3 recurring)",
        explanation:
          "5 ÷ 6 = 0.8333… The digit 3 repeats forever, so the decimal is recurring.",
      },
      {
        prompt: "Change 0.777… to a fraction.",
        answer: "7/9",
        explanation:
          "Let x = 0.777… Then 10x = 7.777…, so 9x = 7 and x = 7/9.",
      },
      {
        prompt: "Change 0.4545… to a fraction in its simplest form.",
        answer: "5/11",
        explanation:
          "Let x = 0.4545… Then 100x = 45.4545…, so 99x = 45 and x = 45/99. Dividing the top and bottom by 9 gives 5/11.",
      },
      {
        prompt: "Round 6.7849 to (a) 2 decimal places and (b) 1 decimal place.",
        answer: "(a) 6.78   (b) 6.8",
        explanation:
          "(a) The next digit after the 2nd decimal place is 4, so round down to 6.78. (b) The next digit after the 1st decimal place is 8, so round up to 6.8.",
      },
      {
        prompt: "Write 0.03582 to 2 significant figures.",
        answer: "0.036",
        explanation:
          "The first two significant figures are 3 and 5. The next digit is 8, so round the 5 up to 6, giving 0.036.",
      },
      {
        prompt: "Write (a) 56,000 and (b) 0.0043 in standard form.",
        answer: "(a) 5.6 × 10⁴   (b) 4.3 × 10⁻³",
        explanation:
          "(a) Move the point 4 places left to get 5.6 × 10⁴. (b) Move the point 3 places right to get 4.3 × 10⁻³.",
      },
      {
        prompt: "Work out (6.4 − 1.9) × 2.5 + 0.75.",
        answer: "12",
        explanation:
          "Brackets first: 6.4 − 1.9 = 4.5. Then 4.5 × 2.5 = 11.25. Finally 11.25 + 0.75 = 12.",
      },
      {
        prompt:
          "A trader buys 3.5 kg of tomatoes at KSh 84.60 per kg and 2.25 kg of onions at KSh 96 per kg. How much does she pay altogether?",
        answer: "KSh 512.10",
        explanation:
          "Tomatoes: 3.5 × 84.60 = 296.10. Onions: 2.25 × 96 = 216. Total: 296.10 + 216 = 512.10.",
      },
    ],
  },
  quizzes: [
    {
      id: "decimals",
      title: "Decimals Quiz",
      description:
        "Conversions, recurring decimals, rounding, standard form and combined operations.",
      questions: [
        {
          prompt: "What is 3/4 as a decimal?",
          options: ["0.34", "0.75", "0.43", "1.33"],
          correctAnswer: 1,
          feedback: "3 ÷ 4 = 0.75.",
        },
        {
          prompt: "Which of these is a recurring decimal?",
          options: ["0.25", "0.125", "0.666…", "0.5"],
          correctAnswer: 2,
          feedback:
            "0.666… has a digit that repeats forever. The other three stop.",
        },
        {
          prompt: "What is 0.222… as a fraction?",
          options: ["1/5", "2/9", "2/11", "22/100"],
          correctAnswer: 1,
          feedback:
            "Let x = 0.222… Then 10x = 2.222…, so 9x = 2 and x = 2/9.",
        },
        {
          prompt: "Round 4.568 to 2 decimal places.",
          options: ["4.56", "4.57", "4.6", "4.58"],
          correctAnswer: 1,
          feedback:
            "The digit after the 2nd decimal place is 8, so round the 6 up to 7: 4.57.",
        },
        {
          prompt: "Write 0.007351 to 2 significant figures.",
          options: ["0.0074", "0.0073", "0.007", "0.074"],
          correctAnswer: 0,
          feedback:
            "The first two significant figures are 7 and 3. The next digit is 5, so round up to get 0.0074.",
        },
        {
          prompt: "What is 3,400,000 in standard form?",
          options: ["3.4 × 10⁵", "3.4 × 10⁶", "34 × 10⁵", "0.34 × 10⁷"],
          correctAnswer: 1,
          feedback:
            "Move the point 6 places left to get 3.4 × 10⁶. The other forms either have the wrong power or A outside the range 1 to 10.",
        },
        {
          prompt: "What is 0.0052 in standard form?",
          options: ["5.2 × 10⁻³", "5.2 × 10³", "52 × 10⁻⁴", "5.2 × 10⁻²"],
          correctAnswer: 0,
          feedback:
            "Move the point 3 places right to get 5.2, so the power is −3: 5.2 × 10⁻³.",
        },
        {
          prompt: "What is 2.4 + 1.6 × 0.5?",
          options: ["3.2", "2", "4.0", "0.8"],
          correctAnswer: 0,
          feedback:
            "Multiplication comes first: 1.6 × 0.5 = 0.8. Then 2.4 + 0.8 = 3.2.",
        },
      ],
    },
  ],
};