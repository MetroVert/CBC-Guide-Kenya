import type { InteractiveLearningModule } from "../../types/subject";

// Sub-strand 5.2 Probability (Strand 5.0 Data Handling and Probability) of
// the KICD Grade 8 Mathematics design: chance events and experimental
// probability written as fractions, decimals and percentages. Explanations,
// examples and questions are original.
export const probabilityModule: InteractiveLearningModule = {
  lessonTitle: "Probability: Chance and Experimental Probability",
  introduction:
    "We talk about chance every day: it might rain, a team is likely to win, a coin could land on heads. Probability gives chance a number. In this lesson you will describe chance events, do simple experiments, and write probabilities as fractions, decimals and percentages.",
  lessonGoals: [
    "Describe how likely an event is",
    "Carry out simple experiments and record the outcomes",
    "Work out experimental probability",
    "Write probabilities as fractions, decimals and percentages",
    "Use probability in real-life situations",
  ],
  lessonSections: [
    {
      heading: "Chance and the probability scale",
      paragraphs: [
        "An event is something that may or may not happen. We describe how likely it is with words such as impossible, unlikely, even chance, likely and certain.",
        "Probability puts a number on this, from 0 to 1. An impossible event has probability 0, an event with an even chance has probability 1/2, and a certain event has probability 1. A probability is never less than 0 or more than 1.",
        "Common mistake: giving a probability bigger than 1 or a negative probability. Check that your answer is between 0 and 1.",
      ],
      examples: [
        {
          prompt:
            "Say how likely each event is: (a) the sun rises tomorrow, (b) a coin lands on heads, (c) you roll a 7 with a normal die.",
          steps: [
            "(a) This will happen every day, so it is certain (probability 1).",
            "(b) Heads and tails are equally likely, so it is an even chance (probability 1/2).",
            "(c) A normal die only shows 1 to 6, so it is impossible (probability 0).",
          ],
          answer: "(a) certain   (b) even chance   (c) impossible",
        },
      ],
    },
    {
      heading: "Experiments and outcomes",
      paragraphs: [
        "A trial is one go at an experiment, such as tossing a coin once. The result of a trial is an outcome. Tossing a coin has two outcomes, heads and tails. Rolling a die has six outcomes, 1 to 6. A group of outcomes that we are interested in is called an event, such as “rolling an even number”.",
        "To carry out an experiment, repeat the trial many times and record each outcome in a tally table. Do not look at the earlier results and try to guess the next one: each trial is independent.",
      ],
    },
    {
      heading: "Experimental probability",
      paragraphs: [
        "Experimental probability = number of times the event happens ÷ total number of trials.",
        "The more trials you do, the more reliable the result is.",
        "Common mistake: dividing by the number of outcomes instead of the number of trials. If you toss a coin 50 times, divide by 50.",
      ],
      examples: [
        {
          prompt:
            "A coin is tossed 50 times and lands on heads 27 times. Find the experimental probability of heads as a fraction, a decimal and a percentage.",
          steps: [
            "Probability = 27 ÷ 50 = 27/50.",
            "As a decimal: 27 ÷ 50 = 0.54.",
            "As a percentage: 0.54 × 100 = 54%.",
          ],
          answer: "27/50 = 0.54 = 54%",
        },
        {
          prompt:
            "A bag has red and blue counters. A counter is drawn and put back 25 times, and red is drawn 7 times. Find the experimental probability of red.",
          steps: ["Probability = 7/25.", "7 ÷ 25 = 0.28, so the percentage is 28%."],
          answer: "7/25 = 0.28 = 28%",
        },
        {
          prompt:
            "A die is rolled 60 times and a six appears 8 times. Find the experimental probability of a six as a fraction in its simplest form, and as a percentage to 1 decimal place.",
          steps: [
            "Probability = 8/60 = 2/15.",
            "2 ÷ 15 = 0.1333…, and × 100 gives 13.3% to 1 d.p.",
          ],
          answer: "2/15, about 13.3%",
        },
      ],
    },
    {
      heading: "Fractions, decimals and percentages",
      paragraphs: [
        "A probability can be written in any of these three ways. To change a fraction to a decimal, divide the top by the bottom. To change a decimal to a percentage, multiply by 100. To change a percentage to a fraction, write it over 100 and simplify.",
      ],
      examples: [
        {
          prompt: "Write the probability 3/4 as a decimal and as a percentage.",
          steps: ["3 ÷ 4 = 0.75.", "0.75 × 100 = 75%."],
          answer: "0.75 = 75%",
        },
        {
          prompt: "Write the probability 0.2 as a fraction and as a percentage.",
          steps: ["0.2 = 2/10 = 1/5.", "0.2 × 100 = 20%."],
          answer: "1/5 = 20%",
        },
      ],
    },
    {
      heading: "Equally likely outcomes",
      paragraphs: [
        "If all outcomes are equally likely, as with a fair coin, a fair die or a well-mixed bag, then probability of an event = number of outcomes in the event ÷ total number of outcomes. This is the expected, or theoretical, probability. Experimental results should get close to it as the number of trials grows.",
        "The probabilities of all the outcomes add up to 1, so the probability that an event does not happen is 1 − the probability that it does.",
        "Common mistake: assuming that outcomes are equally likely when they are not, such as the colours in a bag that has different numbers of each.",
      ],
      examples: [
        {
          prompt: "A fair die is rolled once. Find the probability of an even number.",
          steps: ["Even numbers: 2, 4 and 6, which is 3 outcomes.", "Total outcomes: 6.", "3/6 = 1/2."],
          answer: "1/2",
        },
        {
          prompt:
            "A bag has 3 red, 5 blue and 2 green counters. One counter is drawn. Find the probability that it is blue, and that it is not blue.",
          steps: [
            "Total counters: 3 + 5 + 2 = 10.",
            "Blue: 5/10 = 1/2.",
            "Not blue: 1 − 1/2 = 1/2.",
          ],
          answer: "P(blue) = 1/2 and P(not blue) = 1/2",
        },
      ],
    },
    {
      heading: "Probability in real life",
      paragraphs: [
        "Probability helps with weather forecasts, farming, health and games. Expected number = probability × number of trials.",
        "Think about it: where do you hear about chance in daily life, for example “a 70% chance of rain”? Try a simple experiment with a coin, a die or bottle tops, record your results and compare them with a friend's.",
      ],
      examples: [
        {
          prompt:
            "A farmer tests 100 seeds, and 88 grow. What is the experimental probability that a seed grows? How many of 500 seeds would she expect to grow?",
          steps: [
            "Probability = 88/100 = 0.88 = 88%.",
            "Expected number = 0.88 × 500 = 440.",
          ],
          answer: "0.88 (88%), so about 440 seeds",
        },
      ],
    },
  ],
  curriculumSource: {
    title: "Kenya Institute of Curriculum Development (KICD)",
    label: "Mathematics Grade 8 Curriculum Design (revised April 2024)",
    url: "https://kicd.ac.ke/wp-content/uploads/2024/06/Mathematics-Grade-8-Design-Formatted-April-2024.pdf",
    note: "This lesson follows sub-strand 5.2 Probability of the KICD design. The explanations, examples and questions were written for this site and are not an official KICD publication.",
  },
  worksheet: {
    title: "Probability — Practice Worksheet",
    instructions:
      "Give each probability as a fraction in its simplest form unless asked otherwise. Show your working, then check with the answer key.",
    questions: [
      { prompt: "A coin is tossed 40 times and lands on heads 18 times. Find the experimental probability of heads as a fraction, a decimal and a percentage.", answer: "9/20 = 0.45 = 45%", explanation: "18/40 simplifies to 9/20. 18 ÷ 40 = 0.45, which is 45%." },
      { prompt: "A die is rolled 30 times and a 4 appears 6 times. Find the experimental probability of a 4.", answer: "1/5 = 0.2 = 20%", explanation: "6/30 = 1/5 = 0.2 = 20%." },
      { prompt: "A counter is drawn from a bag and replaced 25 times. Red is drawn 8 times. Find the experimental probability of red.", answer: "8/25 = 0.32 = 32%", explanation: "8 ÷ 25 = 0.32, so the percentage is 32%." },
      { prompt: "Write the probability 3/5 as a decimal and as a percentage.", answer: "0.6 and 60%", explanation: "3 ÷ 5 = 0.6, and 0.6 × 100 = 60%." },
      { prompt: "Write the probability 35% as a decimal and as a fraction in its simplest form.", answer: "0.35 and 7/20", explanation: "35 ÷ 100 = 0.35, and 35/100 = 7/20." },
      { prompt: "A fair die is rolled once. Find the probability of a number greater than 4.", answer: "1/3", explanation: "The numbers are 5 and 6, which is 2 outcomes out of 6. 2/6 = 1/3." },
      { prompt: "A bag has 4 red and 6 blue counters. One counter is drawn. Find P(red) and P(not red).", answer: "P(red) = 2/5 and P(not red) = 3/5", explanation: "Total = 10. P(red) = 4/10 = 2/5. P(not red) = 1 − 2/5 = 3/5." },
      { prompt: "The probability of rain tomorrow is 0.3. What is the probability that it does not rain?", answer: "0.7", explanation: "1 − 0.3 = 0.7." },
      { prompt: "A farmer plants 120 seeds and 90 germinate. Find the experimental probability that a seed germinates.", answer: "3/4 = 0.75 = 75%", explanation: "90/120 = 3/4 = 0.75 = 75%." },
      { prompt: "The probability that a seed germinates is 0.8. How many of 250 seeds would you expect to germinate?", answer: "200 seeds", explanation: "Expected number = 0.8 × 250 = 200." },
    ],
  },
  quizzes: [
    {
      id: "probability",
      title: "Probability Quiz",
      description: "Chance, experimental probability and probabilities as fractions, decimals and percentages.",
      questions: [
        { prompt: "What is the probability of an impossible event?", options: ["0", "1", "1/2", "100"], correctAnswer: 0, feedback: "An impossible event can never happen, so its probability is 0." },
        { prompt: "What is the probability of a certain event?", options: ["1", "0", "1/2", "10"], correctAnswer: 0, feedback: "A certain event always happens, so its probability is 1." },
        { prompt: "A probability can never be:", options: ["Bigger than 1", "Equal to 1/2", "Equal to 0", "A percentage"], correctAnswer: 0, feedback: "Probabilities lie between 0 and 1, so a value bigger than 1 is impossible." },
        { prompt: "A coin lands on heads 12 times in 30 tosses. What is the experimental probability of heads?", options: ["2/5", "12/18", "1/2", "30/12"], correctAnswer: 0, feedback: "12/30 simplifies to 2/5." },
        { prompt: "What is the probability of an odd number when a fair die is rolled?", options: ["1/2", "1/3", "1/6", "2/3"], correctAnswer: 0, feedback: "The odd numbers are 1, 3 and 5, so 3/6 = 1/2." },
        { prompt: "What is 0.25 as a percentage?", options: ["25%", "2.5%", "0.25%", "250%"], correctAnswer: 0, feedback: "0.25 × 100 = 25%." },
        { prompt: "The probability of rain is 0.65. What is the probability of no rain?", options: ["0.35", "0.65", "1.65", "0.5"], correctAnswer: 0, feedback: "1 − 0.65 = 0.35." },
        { prompt: "What usually happens to the experimental probability as the number of trials grows?", options: ["It gets closer to the expected probability", "It becomes 0", "It becomes 1", "It gets further away"], correctAnswer: 0, feedback: "More trials make the experimental result more reliable, so it settles near the expected probability." },
      ],
    },
  ],
};