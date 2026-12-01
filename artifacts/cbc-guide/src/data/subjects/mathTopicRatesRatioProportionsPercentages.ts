import type { InteractiveLearningModule } from "../../types/subject";

// Sub-strand 1.5 Rates, Ratio, Proportions and Percentages (Strand 1.0
// Numbers) of the KICD Grade 8 Mathematics design. Explanations, examples and
// questions are original. Ratios are written a:b and fractions as a/b.
export const ratesRatioProportionsPercentagesModule: InteractiveLearningModule =
  {
    lessonTitle:
      "Rates, Ratio, Proportions and Percentages: Comparing and Sharing Quantities",
    introduction:
      "We compare and share quantities every day: the cost of calls per minute, a recipe that mixes flour and sugar, a price that rises by a percentage, or workers who share a job. In this lesson you will work out rates, write and compare ratios, share quantities in a ratio, find increases, decreases and percentage change, and solve direct and indirect proportion problems.",
    lessonGoals: [
      "Identify rates and work them out in real-life situations",
      "Express fractions as ratios, simplify ratios and compare them",
      "Divide quantities in a given ratio",
      "Increase and decrease quantities using ratios",
      "Work out percentages and percentage change",
      "Identify and solve direct and indirect proportion problems",
    ],
    lessonSections: [
      {
        heading: "Rates",
        paragraphs: [
          "A rate compares two quantities that have different units, such as distance and time, or money and mass. We usually say “per”: 60 kilometres per hour, KSh 120 per kilogram, 15 litres per minute.",
          "To find a rate, divide the first quantity by the second. A unit rate tells you the amount for exactly one unit, such as the price of 1 kg or the distance travelled in 1 hour. Once you have a unit rate, you can find the amount for any other quantity by multiplying.",
          "Common mistake: leaving out the units. “80” means nothing, but “80 km per hour” does.",
        ],
        examples: [
          {
            prompt:
              "A car travels 240 km in 3 hours. Find its speed in kilometres per hour.",
            steps: [
              "Speed is a rate: distance ÷ time.",
              "240 ÷ 3 = 80.",
            ],
            answer: "80 km per hour",
          },
          {
            prompt:
              "A mobile network charges KSh 12 for 3 minutes of calls. What is the rate per minute, and how much do 10 minutes cost at the same rate?",
            steps: [
              "Rate per minute: 12 ÷ 3 = KSh 4 per minute.",
              "10 minutes cost 10 × 4 = KSh 40.",
            ],
            answer: "KSh 4 per minute, so 10 minutes cost KSh 40",
          },
          {
            prompt:
              "Network A charges KSh 15 for 5 minutes. Network B charges KSh 20 for 8 minutes. Which network is cheaper per minute?",
            steps: [
              "Network A: 15 ÷ 5 = KSh 3 per minute.",
              "Network B: 20 ÷ 8 = KSh 2.50 per minute.",
              "KSh 2.50 is less than KSh 3.",
            ],
            answer: "Network B is cheaper, at KSh 2.50 per minute",
          },
        ],
      },
      {
        heading: "Fractions as ratios, and simplifying ratios",
        paragraphs: [
          "A ratio compares quantities of the same kind. The ratio of girls to boys written 3:2 means that for every 3 girls there are 2 boys. The order matters: 3:2 is not the same as 2:3.",
          "A fraction can be turned into a ratio. If 3/5 of a bag of rice is sold, then 3 parts are sold and 5 − 3 = 2 parts are unsold, so the ratio of sold to unsold is 3:2.",
          "Simplify a ratio by dividing every part by the same number, in the same way that you simplify a fraction. If the quantities have different units, change them to the same unit first.",
          "Common mistake: comparing quantities in different units. 50 cm : 2 m is not 50 : 2. Change 2 m to 200 cm first.",
        ],
        examples: [
          {
            prompt:
              "In a class of 40 learners, 24 are girls. Write the ratio of girls to boys in its simplest form.",
            steps: [
              "Boys: 40 − 24 = 16.",
              "Girls : boys = 24 : 16.",
              "Divide both parts by 8: 3 : 2.",
            ],
            answer: "3 : 2",
          },
          {
            prompt:
              "3/5 of a bag of rice is sold. Write the ratio of sold to unsold rice.",
            steps: [
              "Sold: 3 parts out of 5.",
              "Unsold: 5 − 3 = 2 parts.",
            ],
            answer: "3 : 2",
          },
          {
            prompt: "Write the ratio 50 cm : 2 m in its simplest form.",
            steps: [
              "Change 2 m to centimetres: 2 m = 200 cm.",
              "The ratio is 50 : 200.",
              "Divide both parts by 50: 1 : 4.",
            ],
            answer: "1 : 4",
          },
          {
            prompt: "Write the ratio 1/2 : 1/3 using whole numbers.",
            steps: [
              "Multiply both parts by 6, the common denominator.",
              "1/2 × 6 = 3 and 1/3 × 6 = 2.",
            ],
            answer: "3 : 2",
          },
        ],
      },
      {
        heading: "Comparing ratios",
        paragraphs: [
          "To compare two ratios, write each as a fraction (the first part over the total or over the second part) and give the fractions a common denominator, or change them to decimals. The larger fraction belongs to the larger ratio.",
          "Common mistake: comparing ratios by subtracting. 3:4 and 6:7 both differ by 1 between the parts, but they are not equal.",
        ],
        examples: [
          {
            prompt: "Which ratio is greater, 3:4 or 5:7?",
            steps: [
              "Write each as a fraction: 3/4 and 5/7.",
              "Use a common denominator of 28: 3/4 = 21/28 and 5/7 = 20/28.",
              "21/28 is greater than 20/28.",
            ],
            answer: "3 : 4 is greater",
          },
          {
            prompt:
              "Paint mix A has red and white in the ratio 2:3. Paint mix B has red and white in the ratio 3:5. Which mix has the greater fraction of red?",
            steps: [
              "Mix A: red is 2 parts out of 2 + 3 = 5, so the fraction is 2/5 = 0.4.",
              "Mix B: red is 3 parts out of 3 + 5 = 8, so the fraction is 3/8 = 0.375.",
              "0.4 is greater than 0.375.",
            ],
            answer: "Mix A has more red",
          },
          {
            prompt: "Arrange the ratios 2:3, 3:5 and 5:8 from smallest to largest.",
            steps: [
              "Change each to a decimal: 2/3 = 0.667, 3/5 = 0.6 and 5/8 = 0.625.",
              "In order: 0.6, 0.625, 0.667.",
            ],
            answer: "3 : 5, 5 : 8, 2 : 3",
          },
        ],
      },
      {
        heading: "Dividing a quantity in a given ratio",
        paragraphs: [
          "To share a quantity in a ratio, add the parts of the ratio to get the total number of parts. Divide the quantity by the total number of parts to find the value of one part. Then multiply by each term of the ratio.",
          "Check your answer by adding the shares. They must add up to the original quantity.",
          "Common mistake: dividing by the number of terms in the ratio. To share in the ratio 2:3:4, divide by 2 + 3 + 4 = 9, not by 3.",
        ],
        examples: [
          {
            prompt: "Share KSh 4,500 in the ratio 2:3:4.",
            steps: [
              "Total parts: 2 + 3 + 4 = 9.",
              "One part: 4,500 ÷ 9 = KSh 500.",
              "Shares: 2 × 500 = 1,000, 3 × 500 = 1,500 and 4 × 500 = 2,000.",
              "Check: 1,000 + 1,500 + 2,000 = 4,500.",
            ],
            answer: "KSh 1,000, KSh 1,500 and KSh 2,000",
          },
          {
            prompt:
              "A concrete mix uses cement, sand and ballast in the ratio 1:2:4. How much of each is in 56 kg of the mix?",
            steps: [
              "Total parts: 1 + 2 + 4 = 7.",
              "One part: 56 ÷ 7 = 8 kg.",
              "Cement: 8 kg. Sand: 2 × 8 = 16 kg. Ballast: 4 × 8 = 32 kg.",
            ],
            answer: "Cement 8 kg, sand 16 kg, ballast 32 kg",
          },
          {
            prompt:
              "Two brothers share 120 mangoes in the ratio 3:5. How many more mangoes does the elder brother get?",
            steps: [
              "Total parts: 3 + 5 = 8.",
              "One part: 120 ÷ 8 = 15.",
              "Shares: 3 × 15 = 45 and 5 × 15 = 75.",
              "Difference: 75 − 45 = 30.",
            ],
            answer: "30 more mangoes",
          },
        ],
      },
      {
        heading: "Increasing and decreasing quantities using ratios",
        paragraphs: [
          "To change a quantity in the ratio new : old, multiply the quantity by the fraction new/old.",
          "For an increase, the first term of the ratio is bigger than the second, so the fraction is greater than 1. For a decrease, the first term is smaller, so the fraction is less than 1.",
          "Common mistake: writing the ratio the wrong way round. Increasing in the ratio 5:4 means multiplying by 5/4, not 4/5.",
        ],
        examples: [
          {
            prompt: "Increase 80 in the ratio 5:4.",
            steps: [
              "Multiply by 5/4: 80 × 5/4.",
              "80 ÷ 4 = 20, and 20 × 5 = 100.",
            ],
            answer: "100",
          },
          {
            prompt: "A shirt costs KSh 800. Its price rises in the ratio 6:5. What is the new price?",
            steps: [
              "Multiply by 6/5: 800 × 6/5.",
              "800 ÷ 5 = 160, and 160 × 6 = 960.",
            ],
            answer: "KSh 960",
          },
          {
            prompt: "A bag of maize has a mass of 90 kg. Its mass is reduced in the ratio 7:9. What is the new mass?",
            steps: [
              "Multiply by 7/9: 90 × 7/9.",
              "90 ÷ 9 = 10, and 10 × 7 = 70.",
            ],
            answer: "70 kg",
          },
        ],
      },
      {
        heading: "Percentages and percentage change",
        paragraphs: [
          "Per cent means “out of 100”. To write a fraction as a percentage, multiply it by 100. To find a percentage of an amount, change the percentage to a fraction or a decimal and multiply.",
          "To increase an amount by a percentage, find the percentage and add it, or multiply the amount by (100 + percentage)/100. To decrease, subtract it, or multiply by (100 − percentage)/100.",
          "Percentage change = (change ÷ original amount) × 100. The change is always compared with the original (starting) amount.",
          "Common mistake: dividing by the new amount instead of the original one. When a price goes from 200 to 250, the percentage increase is 50 ÷ 200 = 25%, not 50 ÷ 250.",
        ],
        examples: [
          {
            prompt: "Express 18 out of 24 as a percentage.",
            steps: [
              "Write as a fraction: 18/24 = 3/4.",
              "Multiply by 100: 3/4 × 100 = 75.",
            ],
            answer: "75%",
          },
          {
            prompt: "Find 35% of KSh 2,400.",
            steps: [
              "35% = 35/100 = 0.35.",
              "0.35 × 2,400 = 840.",
            ],
            answer: "KSh 840",
          },
          {
            prompt:
              "The price of a phone rises from KSh 12,000 to KSh 13,800. Find the percentage increase.",
            steps: [
              "Change: 13,800 − 12,000 = 1,800.",
              "Divide by the original: 1,800 ÷ 12,000 = 0.15.",
              "Multiply by 100: 15%.",
            ],
            answer: "15% increase",
          },
          {
            prompt:
              "The number of learners in a school drops from 500 to 435. Find the percentage decrease.",
            steps: [
              "Change: 500 − 435 = 65.",
              "65 ÷ 500 = 0.13.",
              "Multiply by 100: 13%.",
            ],
            answer: "13% decrease",
          },
          {
            prompt: "Increase KSh 2,500 by 12%.",
            steps: [
              "12% of 2,500 = 0.12 × 2,500 = 300.",
              "Add it: 2,500 + 300 = 2,800.",
            ],
            answer: "KSh 2,800",
          },
        ],
      },
      {
        heading: "Direct proportion",
        paragraphs: [
          "Two quantities are in direct proportion when they increase or decrease together at the same rate. If you buy twice as many books, you pay twice as much. When you double one quantity, the other doubles. When you halve one, the other halves.",
          "A reliable method is to find the value of one unit first (the unitary method) and then multiply.",
          "Common mistake: using direct proportion when one quantity goes up while the other goes down. Always ask: if one doubles, does the other double?",
        ],
        examples: [
          {
            prompt: "5 books cost KSh 600. How much do 8 books cost?",
            steps: [
              "Cost of 1 book: 600 ÷ 5 = KSh 120.",
              "Cost of 8 books: 8 × 120 = KSh 960.",
            ],
            answer: "KSh 960",
          },
          {
            prompt:
              "A bus uses 36 litres of diesel for 270 km. How many litres does it use for 450 km at the same rate?",
            steps: [
              "Litres per kilometre: 36 ÷ 270 = 2/15.",
              "For 450 km: 450 × 2/15 = 60.",
            ],
            answer: "60 litres",
          },
        ],
      },
      {
        heading: "Indirect (inverse) proportion",
        paragraphs: [
          "Two quantities are in indirect proportion when one increases while the other decreases, so that their product stays the same. More workers means fewer days to finish a job. When you double one quantity, the other is halved.",
          "To solve a problem, find the constant product first (for example, the total worker-days), then divide by the new value.",
          "How to tell direct from indirect: if one quantity doubles, does the other double (direct) or halve (indirect)?",
        ],
        examples: [
          {
            prompt:
              "6 workers finish a job in 10 days. How many days do 4 workers need, working at the same rate?",
            steps: [
              "Total work: 6 × 10 = 60 worker-days.",
              "Days for 4 workers: 60 ÷ 4 = 15.",
            ],
            answer: "15 days",
          },
          {
            prompt:
              "Three identical pumps empty a tank in 8 hours. How long do 6 identical pumps take?",
            steps: [
              "Total: 3 × 8 = 24 pump-hours.",
              "Hours for 6 pumps: 24 ÷ 6 = 4.",
              "Check: doubling the pumps halves the time, and 8 ÷ 2 = 4.",
            ],
            answer: "4 hours",
          },
        ],
      },
      {
        heading: "Ratios and proportions in real life",
        paragraphs: [
          "Real problems often mix several ideas. Read carefully, decide whether you need a ratio, a percentage or a proportion, write the calculation, and include the units.",
          "Think about it: where do you use ratios, rates or percentages at home, in a shop, or when you cook? Role-play a shopping trip with a friend and compare the price of two different pack sizes. Games and apps on ratios and percentages are a good way to practise.",
        ],
        examples: [
          {
            prompt:
              "A baker mixes flour and sugar in the ratio 7:2. She needs 4.5 kg of the mixture. How much flour does she use?",
            steps: [
              "Total parts: 7 + 2 = 9.",
              "One part: 4.5 ÷ 9 = 0.5 kg.",
              "Flour: 7 × 0.5 = 3.5 kg.",
            ],
            answer: "3.5 kg of flour",
          },
          {
            prompt:
              "A shopkeeper buys a sack of beans for KSh 5,000 and sells it at a profit of 18%. What is the selling price?",
            steps: [
              "Profit: 18% of 5,000 = 0.18 × 5,000 = 900.",
              "Selling price: 5,000 + 900 = 5,900.",
            ],
            answer: "KSh 5,900",
          },
        ],
      },
    ],
    curriculumSource: {
      title: "Kenya Institute of Curriculum Development (KICD)",
      label: "Mathematics Grade 8 Curriculum Design (revised April 2024)",
      url: "https://kicd.ac.ke/wp-content/uploads/2024/06/Mathematics-Grade-8-Design-Formatted-April-2024.pdf",
      note: "This lesson follows sub-strand 1.5 Rates, Ratio, Proportions and Percentages of the KICD design. The explanations, examples and questions were written for this site and are not an official KICD publication.",
    },
    worksheet: {
      title: "Rates, Ratio, Proportions and Percentages — Practice Worksheet",
      instructions:
        "Work each question in your exercise book first, showing every step and including units. Then check your work with the answer key.",
      questions: [
        {
          prompt: "A cyclist covers 45 km in 3 hours. Find the speed in kilometres per hour.",
          answer: "15 km per hour",
          explanation: "Speed = distance ÷ time = 45 ÷ 3 = 15 km per hour.",
        },
        {
          prompt:
            "Network A charges KSh 18 for 6 minutes. Network B charges KSh 28 for 8 minutes. Which is cheaper per minute?",
          answer: "Network A, at KSh 3 per minute (B is KSh 3.50 per minute)",
          explanation:
            "A: 18 ÷ 6 = 3 per minute. B: 28 ÷ 8 = 3.50 per minute. 3 is less than 3.50.",
        },
        {
          prompt: "Write the ratio 40 cm : 1.2 m in its simplest form.",
          answer: "1 : 3",
          explanation:
            "1.2 m = 120 cm, so the ratio is 40 : 120. Divide both parts by 40 to get 1 : 3.",
        },
        {
          prompt: "Which ratio is greater, 4:5 or 7:9?",
          answer: "4 : 5",
          explanation:
            "4/5 = 36/45 and 7/9 = 35/45. Since 36/45 is greater than 35/45, 4:5 is greater.",
        },
        {
          prompt: "Share KSh 7,200 in the ratio 1:2:3.",
          answer: "KSh 1,200, KSh 2,400 and KSh 3,600",
          explanation:
            "Total parts = 6, so one part = 7,200 ÷ 6 = 1,200. The shares are 1,200, 2,400 and 3,600, which add up to 7,200.",
        },
        {
          prompt: "A price of KSh 1,500 is increased in the ratio 7:5. Find the new price.",
          answer: "KSh 2,100",
          explanation: "New price = 1,500 × 7/5 = 300 × 7 = 2,100.",
        },
        {
          prompt: "Find 15% of KSh 3,600.",
          answer: "KSh 540",
          explanation: "0.15 × 3,600 = 540.",
        },
        {
          prompt:
            "The price of a shirt drops from KSh 1,200 to KSh 960. Find the percentage decrease.",
          answer: "20% decrease",
          explanation:
            "Change = 1,200 − 960 = 240. 240 ÷ 1,200 = 0.2, so the decrease is 20%.",
        },
        {
          prompt: "8 pens cost KSh 360. How much do 14 pens cost?",
          answer: "KSh 630",
          explanation:
            "Direct proportion. 1 pen costs 360 ÷ 8 = 45, so 14 pens cost 14 × 45 = 630.",
        },
        {
          prompt:
            "9 workers dig a trench in 12 days. How many days do 6 workers need, working at the same rate?",
          answer: "18 days",
          explanation:
            "Indirect proportion. Total = 9 × 12 = 108 worker-days. 108 ÷ 6 = 18 days.",
        },
      ],
    },
    quizzes: [
      {
        id: "rates-ratio-proportions-percentages",
        title: "Rates, Ratio, Proportions and Percentages Quiz",
        description:
          "Rates, ratios, sharing, percentages, and direct and indirect proportion.",
        questions: [
          {
            prompt: "A car travels 150 km in 2 hours. What is its speed?",
            options: ["75 km/h", "300 km/h", "148 km/h", "152 km/h"],
            correctAnswer: 0,
            feedback: "Speed = 150 ÷ 2 = 75 km per hour.",
          },
          {
            prompt: "What is the simplest form of the ratio 18:24?",
            options: ["9:12", "3:4", "6:8", "2:3"],
            correctAnswer: 1,
            feedback:
              "Divide both parts by 6 to get 3:4. The other ratios can still be simplified or are not equal to 18:24.",
          },
          {
            prompt: "KSh 60 is shared in the ratio 1:4. What is the larger share?",
            options: ["KSh 48", "KSh 12", "KSh 15", "KSh 45"],
            correctAnswer: 0,
            feedback:
              "Total parts = 5, so one part = 60 ÷ 5 = 12. The larger share is 4 × 12 = KSh 48.",
          },
          {
            prompt: "What do you get when you increase 40 in the ratio 5:4?",
            options: ["32", "50", "44", "45"],
            correctAnswer: 1,
            feedback: "40 × 5/4 = 10 × 5 = 50.",
          },
          {
            prompt: "What is 25% of 360?",
            options: ["90", "25", "144", "36"],
            correctAnswer: 0,
            feedback: "25% = 1/4, and 360 ÷ 4 = 90.",
          },
          {
            prompt: "A price rises from KSh 200 to KSh 250. What is the percentage increase?",
            options: ["20%", "25%", "50%", "2.5%"],
            correctAnswer: 1,
            feedback:
              "Change = 50. Divide by the original price: 50 ÷ 200 = 0.25, which is 25%.",
          },
          {
            prompt: "4 kg of sugar cost KSh 320. How much do 7 kg cost?",
            options: ["KSh 440", "KSh 560", "KSh 600", "KSh 1,280"],
            correctAnswer: 1,
            feedback:
              "Direct proportion. 1 kg costs 320 ÷ 4 = 80, so 7 kg cost 7 × 80 = KSh 560.",
          },
          {
            prompt:
              "5 machines finish a job in 12 hours. How long would 10 identical machines take?",
            options: ["24 hours", "6 hours", "60 hours", "2.4 hours"],
            correctAnswer: 1,
            feedback:
              "Indirect proportion. 5 × 12 = 60 machine-hours, and 60 ÷ 10 = 6 hours. Doubling the machines halves the time.",
          },
        ],
      },
    ],
  };