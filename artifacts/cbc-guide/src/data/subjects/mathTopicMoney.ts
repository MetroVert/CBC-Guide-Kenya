import type { InteractiveLearningModule } from "../../types/subject";

// Sub-strand 3.3 Money (Strand 3.0 Measurements) of the KICD Grade 8
// Mathematics design: interest, simple and compound interest (up to 3 years,
// step by step), appreciation and depreciation, and hire purchase.
// Explanations, examples and questions are original.
export const moneyModule: InteractiveLearningModule = {
  lessonTitle: "Money: Interest, Appreciation, Depreciation and Hire Purchase",
  introduction:
    "Money questions affect everyone: saving in a bank or SACCO, borrowing, buying land or a phone, or paying for something in instalments. In this lesson you will work out simple and compound interest, find the new value of things that grow or lose value, and compare cash prices with hire purchase.",
  lessonGoals: [
    "Identify principal, interest, rate and amount",
    "Work out simple interest",
    "Work out compound interest year by year for up to three years",
    "Work out appreciation and depreciation year by year",
    "Work out hire purchase prices and compare them with cash prices",
    "Make wise decisions about spending, saving and borrowing",
  ],
  lessonSections: [
    {
      heading: "Principal, interest, rate and amount",
      paragraphs: [
        "The principal (P) is the money that is saved or borrowed at the start. Interest (I) is the extra money earned on savings, or paid back on a loan. The rate (R) says how much interest is earned for each 100 shillings in one year. We write 8% per annum (p.a.), which means 8 shillings for every 100 shillings each year.",
        "The amount (A) is the principal plus the interest: A = P + I. Time (T) is measured in years.",
        "Common mistake: mixing up interest and amount. Interest is only the extra money, while the amount includes the original principal as well.",
      ],
      examples: [
        {
          prompt:
            "Nema deposits KSh 20,000 in a savings account. After one year, she earns KSh 1,600 interest. Name the principal, the interest and the amount, and find the rate.",
          steps: [
            "Principal: KSh 20,000.",
            "Interest: KSh 1,600.",
            "Amount: 20,000 + 1,600 = KSh 21,600.",
            "Rate = (1,600 ÷ 20,000) × 100 = 8% per annum.",
          ],
          answer: "Principal KSh 20,000, interest KSh 1,600, amount KSh 21,600, rate 8% p.a.",
        },
      ],
    },
    {
      heading: "Simple interest",
      paragraphs: [
        "With simple interest, the interest is always worked out on the original principal. The formula is I = PRT/100, where R is the rate per annum and T is the time in years.",
        "To find the amount, add the interest to the principal. You can also rearrange the formula to find the rate or the time.",
        "Common mistake: using months in the formula. Change months to years first. 9 months is 9/12 = 0.75 of a year.",
      ],
      examples: [
        {
          prompt: "Find the simple interest and the amount on KSh 50,000 at 8% p.a. for 3 years.",
          steps: [
            "I = PRT/100 = 50,000 × 8 × 3 ÷ 100.",
            "50,000 × 8 × 3 = 1,200,000, and 1,200,000 ÷ 100 = 12,000.",
            "Amount = 50,000 + 12,000 = 62,000.",
          ],
          answer: "Interest KSh 12,000 and amount KSh 62,000",
        },
        {
          prompt:
            "KSh 20,000 earns KSh 2,400 simple interest in 2 years. Find the rate per annum.",
          steps: [
            "From I = PRT/100, R = I × 100 ÷ (P × T).",
            "R = 2,400 × 100 ÷ (20,000 × 2) = 240,000 ÷ 40,000 = 6.",
          ],
          answer: "6% per annum",
        },
        {
          prompt: "Find the simple interest on KSh 40,000 at 10% p.a. for 6 months.",
          steps: [
            "6 months = 6/12 = 0.5 year.",
            "I = 40,000 × 10 × 0.5 ÷ 100 = 2,000.",
          ],
          answer: "KSh 2,000",
        },
      ],
    },
    {
      heading: "Compound interest",
      paragraphs: [
        "With compound interest, the interest is added to the principal at the end of each year, and the next year's interest is worked out on the new, bigger amount. So you earn interest on your interest.",
        "Work year by year. For each year, find the interest on the amount at the start of the year, and add it to get the amount at the end of the year. Compound interest = final amount − original principal.",
        "Common mistake: using the original principal every year. That gives simple interest, not compound interest.",
      ],
      examples: [
        {
          prompt: "Find the compound interest on KSh 10,000 at 10% p.a. for 3 years.",
          steps: [
            "Year 1: interest = 10% of 10,000 = 1,000, so the amount is 11,000.",
            "Year 2: interest = 10% of 11,000 = 1,100, so the amount is 12,100.",
            "Year 3: interest = 10% of 12,100 = 1,210, so the amount is 13,310.",
            "Compound interest = 13,310 − 10,000 = 3,310.",
          ],
          answer: "Compound interest KSh 3,310 (simple interest would be KSh 3,000)",
        },
        {
          prompt: "Find the compound interest on KSh 50,000 at 8% p.a. for 2 years.",
          steps: [
            "Year 1: interest = 8% of 50,000 = 4,000, so the amount is 54,000.",
            "Year 2: interest = 8% of 54,000 = 4,320, so the amount is 58,320.",
            "Compound interest = 58,320 − 50,000 = 8,320.",
          ],
          answer: "KSh 8,320",
        },
        {
          prompt:
            "Find the amount when KSh 20,000 is invested at 5% p.a. compound interest for 3 years.",
          steps: [
            "Year 1: interest = 5% of 20,000 = 1,000, so the amount is 21,000.",
            "Year 2: interest = 5% of 21,000 = 1,050, so the amount is 22,050.",
            "Year 3: interest = 5% of 22,050 = 1,102.50, so the amount is 23,152.50.",
          ],
          answer: "KSh 23,152.50",
        },
      ],
    },
    {
      heading: "Appreciation",
      paragraphs: [
        "Appreciation is an increase in the value of something over time, such as land that gains value as an area develops. If the value increases by a percentage each year, the calculation works like compound interest: each year's increase is a percentage of that year's starting value.",
        "Common mistake: working out every year's increase on the original value instead of the new value.",
      ],
      examples: [
        {
          prompt:
            "A plot of land bought for KSh 800,000 appreciates by 10% each year. Find its value after 3 years.",
          steps: [
            "Year 1: 10% of 800,000 = 80,000, so the value is 880,000.",
            "Year 2: 10% of 880,000 = 88,000, so the value is 968,000.",
            "Year 3: 10% of 968,000 = 96,800, so the value is 1,064,800.",
          ],
          answer: "KSh 1,064,800",
        },
        {
          prompt: "A house worth KSh 4,000,000 appreciates by 5% p.a. Find its value after 2 years.",
          steps: [
            "Year 1: 5% of 4,000,000 = 200,000, so the value is 4,200,000.",
            "Year 2: 5% of 4,200,000 = 210,000, so the value is 4,410,000.",
          ],
          answer: "KSh 4,410,000",
        },
      ],
    },
    {
      heading: "Depreciation",
      paragraphs: [
        "Depreciation is a decrease in the value of something over time, as happens to vehicles, phones and machines as they age and wear out. If the value decreases by a percentage each year, take the percentage of that year's starting value and subtract it.",
        "Items such as land often appreciate, while items such as vehicles and electronics usually depreciate. Thinking about this helps you decide whether to buy now or save.",
        "Common mistake: subtracting the same amount every year. The decrease gets smaller each year because it is a percentage of a smaller value.",
      ],
      examples: [
        {
          prompt:
            "A motorbike bought for KSh 150,000 depreciates by 20% each year. Find its value after 3 years.",
          steps: [
            "Year 1: 20% of 150,000 = 30,000, so the value is 120,000.",
            "Year 2: 20% of 120,000 = 24,000, so the value is 96,000.",
            "Year 3: 20% of 96,000 = 19,200, so the value is 76,800.",
          ],
          answer: "KSh 76,800",
        },
        {
          prompt: "A laptop costing KSh 60,000 depreciates by 25% p.a. Find its value after 2 years.",
          steps: [
            "Year 1: 25% of 60,000 = 15,000, so the value is 45,000.",
            "Year 2: 25% of 45,000 = 11,250, so the value is 33,750.",
          ],
          answer: "KSh 33,750",
        },
      ],
    },
    {
      heading: "Hire purchase",
      paragraphs: [
        "Hire purchase lets you take an item home after paying a deposit, then pay the rest in regular instalments. Hire purchase price = deposit + all the instalments added together.",
        "The extra you pay compared with the cash price is the extra cost of buying on hire purchase: extra cost = hire purchase price − cash price. Each instalment = (hire purchase price − deposit) ÷ number of instalments.",
        "Common mistake: forgetting the deposit when adding up the total.",
      ],
      examples: [
        {
          prompt:
            "A television has a cash price of KSh 36,000. On hire purchase it costs a deposit of KSh 6,000 plus 12 monthly instalments of KSh 3,000. Find the hire purchase price and the extra cost.",
          steps: [
            "Instalments: 12 × 3,000 = 36,000.",
            "Hire purchase price = 6,000 + 36,000 = 42,000.",
            "Extra cost = 42,000 − 36,000 = 6,000.",
          ],
          answer: "Hire purchase price KSh 42,000, which is KSh 6,000 more than the cash price",
        },
        {
          prompt:
            "A fridge has a cash price of KSh 48,000. On hire purchase it needs a deposit of KSh 12,000 plus 9 instalments of KSh 5,000. Find the extra cost, as a percentage of the cash price.",
          steps: [
            "Instalments: 9 × 5,000 = 45,000.",
            "Hire purchase price = 12,000 + 45,000 = 57,000.",
            "Extra cost = 57,000 − 48,000 = 9,000.",
            "Percentage of the cash price: 9,000 ÷ 48,000 × 100 = 18.75%.",
          ],
          answer: "Extra cost KSh 9,000, which is 18.75% of the cash price",
        },
        {
          prompt:
            "The hire purchase price of a sofa set is KSh 90,000, including a deposit of KSh 18,000. It is paid off in 8 equal monthly instalments. Find each instalment.",
          steps: [
            "Amount left after the deposit: 90,000 − 18,000 = 72,000.",
            "Each instalment: 72,000 ÷ 8 = 9,000.",
          ],
          answer: "KSh 9,000 per month",
        },
      ],
    },
    {
      heading: "Spending, saving and borrowing wisely",
      paragraphs: [
        "A calculator helps with money work. For compound interest, the amount after n years is P × (1 + R/100)ⁿ. For example, 10,000 at 10% for 3 years is 10,000 × 1.1 × 1.1 × 1.1 = 13,310, which matches the year-by-year working. Use the year-by-year method in tests so that you can show every step.",
        "Before you buy on credit, ask yourself: do I need this or just want it? How much extra will I pay compared with the cash price? Could I save and pay cash instead? Think about it: draw up a simple monthly budget for a household, with income, needs, wants and savings.",
      ],
      examples: [
        {
          prompt:
            "Wanjiku saves KSh 80,000 in a SACCO at 6% p.a. compound interest. Find the amount after 2 years, and compare it with the amount if the interest were simple.",
          steps: [
            "Year 1: interest = 6% of 80,000 = 4,800, so the amount is 84,800.",
            "Year 2: interest = 6% of 84,800 = 5,088, so the amount is 89,888.",
            "Simple interest for 2 years: 80,000 × 6 × 2 ÷ 100 = 9,600, so the amount would be 89,600.",
            "Difference: 89,888 − 89,600 = 288.",
          ],
          answer: "KSh 89,888 with compound interest, which is KSh 288 more than with simple interest",
        },
      ],
    },
  ],
  curriculumSource: {
    title: "Kenya Institute of Curriculum Development (KICD)",
    label: "Mathematics Grade 8 Curriculum Design (revised April 2024)",
    url: "https://kicd.ac.ke/wp-content/uploads/2024/06/Mathematics-Grade-8-Design-Formatted-April-2024.pdf",
    note: "This lesson follows sub-strand 3.3 Money of the KICD design. The explanations, examples and questions were written for this site and are not an official KICD publication.",
  },
  worksheet: {
    title: "Money — Practice Worksheet",
    instructions:
      "Show every step, work year by year for compound interest, appreciation and depreciation, and include KSh in your answers. Then check your work with the answer key.",
    questions: [
      {
        prompt: "A deposit of KSh 25,000 earns KSh 2,500 interest in one year. Find the rate per annum.",
        answer: "10% per annum",
        explanation: "Rate = (2,500 ÷ 25,000) × 100 = 10.",
      },
      {
        prompt: "Find the simple interest and the amount on KSh 30,000 at 5% p.a. for 4 years.",
        answer: "Interest KSh 6,000 and amount KSh 36,000",
        explanation: "I = 30,000 × 5 × 4 ÷ 100 = 6,000. Amount = 30,000 + 6,000 = 36,000.",
      },
      {
        prompt: "KSh 20,000 earns KSh 4,800 simple interest at 8% p.a. For how many years was it invested?",
        answer: "3 years",
        explanation: "T = I × 100 ÷ (P × R) = 4,800 × 100 ÷ (20,000 × 8) = 480,000 ÷ 160,000 = 3.",
      },
      {
        prompt: "Find the simple interest on KSh 60,000 at 12% p.a. for 9 months.",
        answer: "KSh 5,400",
        explanation: "9 months = 0.75 year. I = 60,000 × 12 × 0.75 ÷ 100 = 5,400.",
      },
      {
        prompt: "Find the compound interest on KSh 40,000 at 10% p.a. for 2 years.",
        answer: "KSh 8,400",
        explanation:
          "Year 1: interest 4,000, amount 44,000. Year 2: interest 4,400, amount 48,400. Compound interest = 48,400 − 40,000 = 8,400.",
      },
      {
        prompt: "Find the compound interest on KSh 10,000 at 20% p.a. for 3 years.",
        answer: "KSh 7,280",
        explanation:
          "Year 1: interest 2,000, amount 12,000. Year 2: interest 2,400, amount 14,400. Year 3: interest 2,880, amount 17,280. Compound interest = 17,280 − 10,000 = 7,280.",
      },
      {
        prompt: "A plot of land bought for KSh 500,000 appreciates by 8% each year. Find its value after 2 years.",
        answer: "KSh 583,200",
        explanation: "Year 1: 500,000 + 40,000 = 540,000. Year 2: 540,000 + 43,200 = 583,200.",
      },
      {
        prompt: "A car bought for KSh 900,000 depreciates by 10% each year. Find its value after 3 years.",
        answer: "KSh 656,100",
        explanation:
          "Year 1: 900,000 − 90,000 = 810,000. Year 2: 810,000 − 81,000 = 729,000. Year 3: 729,000 − 72,900 = 656,100.",
      },
      {
        prompt:
          "A cooker has a cash price of KSh 24,000. On hire purchase, the deposit is KSh 4,000 and there are 10 instalments of KSh 2,400. Find the extra cost of buying on hire purchase.",
        answer: "KSh 4,000",
        explanation:
          "Instalments: 10 × 2,400 = 24,000. Hire purchase price = 4,000 + 24,000 = 28,000. Extra cost = 28,000 − 24,000 = 4,000.",
      },
      {
        prompt:
          "The hire purchase price of a bed is KSh 54,000, including a deposit of KSh 9,000. The rest is paid in 15 equal monthly instalments. Find each instalment.",
        answer: "KSh 3,000",
        explanation: "54,000 − 9,000 = 45,000. 45,000 ÷ 15 = 3,000.",
      },
    ],
  },
  quizzes: [
    {
      id: "money",
      title: "Money Quiz",
      description:
        "Interest, appreciation, depreciation and hire purchase.",
      questions: [
        {
          prompt: "What do we call the original amount of money that is deposited or borrowed?",
          options: ["Principal", "Interest", "Amount", "Rate"],
          correctAnswer: 0,
          feedback: "The principal is the money you start with. Interest is the extra that is earned or paid.",
        },
        {
          prompt: "What is the simple interest on KSh 10,000 at 5% p.a. for 2 years?",
          options: ["KSh 1,000", "KSh 500", "KSh 1,050", "KSh 10,000"],
          correctAnswer: 0,
          feedback: "I = 10,000 × 5 × 2 ÷ 100 = KSh 1,000.",
        },
        {
          prompt: "KSh 8,000 earns simple interest at 10% p.a. for 1 year. What is the amount?",
          options: ["KSh 8,800", "KSh 800", "KSh 9,600", "KSh 18,000"],
          correctAnswer: 0,
          feedback: "Interest = 800, and the amount = 8,000 + 800 = KSh 8,800.",
        },
        {
          prompt: "Why is compound interest usually more than simple interest over several years?",
          options: [
            "Interest is added to the principal each year, so later interest is worked out on a bigger amount",
            "The rate changes each year",
            "The principal is smaller",
            "The time is longer",
          ],
          correctAnswer: 0,
          feedback: "With compound interest, each year's interest is added to the amount, so you earn interest on interest.",
        },
        {
          prompt: "What is the amount when KSh 20,000 is invested at 10% p.a. compound interest for 2 years?",
          options: ["KSh 24,200", "KSh 24,000", "KSh 22,000", "KSh 20,400"],
          correctAnswer: 0,
          feedback: "Year 1: 20,000 + 2,000 = 22,000. Year 2: 22,000 + 2,200 = 24,200.",
        },
        {
          prompt: "Which of these usually appreciates (gains value) over time?",
          options: ["Land in a growing town", "A used phone", "A new laptop", "A car tyre"],
          correctAnswer: 0,
          feedback:
            "Land in a growing area often gains value. Phones, laptops and tyres lose value as they age or wear out.",
        },
        {
          prompt: "A car costing KSh 500,000 depreciates by 20% in one year. What is its value after the year?",
          options: ["KSh 400,000", "KSh 100,000", "KSh 480,000", "KSh 600,000"],
          correctAnswer: 0,
          feedback: "20% of 500,000 = 100,000, and 500,000 − 100,000 = KSh 400,000.",
        },
        {
          prompt:
            "An item has a cash price of KSh 30,000 and a hire purchase price of KSh 36,000. What is the extra cost of hire purchase?",
          options: ["KSh 6,000", "KSh 66,000", "KSh 30,000", "KSh 36,000"],
          correctAnswer: 0,
          feedback: "Extra cost = hire purchase price − cash price = 36,000 − 30,000 = KSh 6,000.",
        },
      ],
    },
  ],
};