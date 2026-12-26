import type { InteractiveLearningModule } from "../../types/subject";

// Sub-strand 5.1 Data Representation and Interpretation (Strand 5.0 Data
// Handling and Probability) of the KICD Grade 8 Mathematics design: bar
// graphs, line graphs, mode, mean and median. Explanations, examples,
// diagrams and questions are original.

const barGraph = { svg: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 316 280\" width=\"316\" height=\"280\" font-family=\"Inter, system-ui, sans-serif\" font-size=\"12\" fill=\"#1f2937\"><line x1=\"56\" y1=\"230\" x2=\"296\" y2=\"230\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><text x=\"48\" y=\"234\" text-anchor=\"end\" fill=\"#1f2937\" font-size=\"11\">0</text><line x1=\"56\" y1=\"202\" x2=\"296\" y2=\"202\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><text x=\"48\" y=\"206\" text-anchor=\"end\" fill=\"#1f2937\" font-size=\"11\">1</text><line x1=\"56\" y1=\"174\" x2=\"296\" y2=\"174\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><text x=\"48\" y=\"178\" text-anchor=\"end\" fill=\"#1f2937\" font-size=\"11\">2</text><line x1=\"56\" y1=\"146\" x2=\"296\" y2=\"146\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><text x=\"48\" y=\"150\" text-anchor=\"end\" fill=\"#1f2937\" font-size=\"11\">3</text><line x1=\"56\" y1=\"118\" x2=\"296\" y2=\"118\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><text x=\"48\" y=\"122\" text-anchor=\"end\" fill=\"#1f2937\" font-size=\"11\">4</text><line x1=\"56\" y1=\"90\" x2=\"296\" y2=\"90\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><text x=\"48\" y=\"94\" text-anchor=\"end\" fill=\"#1f2937\" font-size=\"11\">5</text><line x1=\"56\" y1=\"62\" x2=\"296\" y2=\"62\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><text x=\"48\" y=\"66\" text-anchor=\"end\" fill=\"#1f2937\" font-size=\"11\">6</text><rect x=\"70\" y=\"202\" width=\"30\" height=\"28\" fill=\"#93c5fd\" stroke=\"#2563eb\" stroke-width=\"1.5\"/><text x=\"85\" y=\"246\" text-anchor=\"middle\" fill=\"#1f2937\" font-size=\"11\">5</text><rect x=\"114\" y=\"146\" width=\"30\" height=\"84\" fill=\"#93c5fd\" stroke=\"#2563eb\" stroke-width=\"1.5\"/><text x=\"129\" y=\"246\" text-anchor=\"middle\" fill=\"#1f2937\" font-size=\"11\">6</text><rect x=\"158\" y=\"90\" width=\"30\" height=\"140\" fill=\"#93c5fd\" stroke=\"#2563eb\" stroke-width=\"1.5\"/><text x=\"173\" y=\"246\" text-anchor=\"middle\" fill=\"#1f2937\" font-size=\"11\">7</text><rect x=\"202\" y=\"174\" width=\"30\" height=\"56\" fill=\"#93c5fd\" stroke=\"#2563eb\" stroke-width=\"1.5\"/><text x=\"217\" y=\"246\" text-anchor=\"middle\" fill=\"#1f2937\" font-size=\"11\">8</text><rect x=\"246\" y=\"202\" width=\"30\" height=\"28\" fill=\"#93c5fd\" stroke=\"#2563eb\" stroke-width=\"1.5\"/><text x=\"261\" y=\"246\" text-anchor=\"middle\" fill=\"#1f2937\" font-size=\"11\">9</text><line x1=\"56\" y1=\"230\" x2=\"56\" y2=\"56\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><line x1=\"56\" y1=\"230\" x2=\"296\" y2=\"230\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><text x=\"176\" y=\"268\" text-anchor=\"middle\" fill=\"#1f2937\" font-size=\"11\">Shoe size</text><text x=\"14\" y=\"146\" text-anchor=\"middle\" fill=\"#1f2937\" font-size=\"11\" transform=\"rotate(-90 14 146)\">Number of learners</text><text x=\"176\" y=\"18\" text-anchor=\"middle\" fill=\"#1f2937\" font-size=\"13\" font-weight=\"600\">Shoe sizes of 12 learners</text></svg>", alt: "A bar graph of the shoe sizes of 12 learners. The bars show 1 learner with size 5, 3 with size 6, 5 with size 7, 2 with size 8 and 1 with size 9." };
const lineGraph = { svg: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 366 280\" width=\"366\" height=\"280\" font-family=\"Inter, system-ui, sans-serif\" font-size=\"12\" fill=\"#1f2937\"><line x1=\"56\" y1=\"230\" x2=\"346\" y2=\"230\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><text x=\"48\" y=\"234\" text-anchor=\"end\" fill=\"#1f2937\" font-size=\"11\">0</text><line x1=\"56\" y1=\"200\" x2=\"346\" y2=\"200\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><text x=\"48\" y=\"204\" text-anchor=\"end\" fill=\"#1f2937\" font-size=\"11\">10</text><line x1=\"56\" y1=\"170\" x2=\"346\" y2=\"170\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><text x=\"48\" y=\"174\" text-anchor=\"end\" fill=\"#1f2937\" font-size=\"11\">20</text><line x1=\"56\" y1=\"140\" x2=\"346\" y2=\"140\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><text x=\"48\" y=\"144\" text-anchor=\"end\" fill=\"#1f2937\" font-size=\"11\">30</text><line x1=\"56\" y1=\"110\" x2=\"346\" y2=\"110\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><text x=\"48\" y=\"114\" text-anchor=\"end\" fill=\"#1f2937\" font-size=\"11\">40</text><line x1=\"56\" y1=\"80\" x2=\"346\" y2=\"80\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><text x=\"48\" y=\"84\" text-anchor=\"end\" fill=\"#1f2937\" font-size=\"11\">50</text><line x1=\"56\" y1=\"50\" x2=\"346\" y2=\"50\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><text x=\"48\" y=\"54\" text-anchor=\"end\" fill=\"#1f2937\" font-size=\"11\">60</text><line x1=\"56\" y1=\"20\" x2=\"346\" y2=\"20\" stroke=\"#e2e8f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><text x=\"48\" y=\"24\" text-anchor=\"end\" fill=\"#1f2937\" font-size=\"11\">70</text><line x1=\"56\" y1=\"230\" x2=\"56\" y2=\"14\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><line x1=\"56\" y1=\"230\" x2=\"346\" y2=\"230\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><polyline points=\"71,170 123,125 175,140 227,95 279,80 331,35\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><circle cx=\"71\" cy=\"170\" r=\"4\" fill=\"#dc2626\"/><text x=\"71\" y=\"246\" text-anchor=\"middle\" fill=\"#1f2937\" font-size=\"11\">Mon</text><circle cx=\"123\" cy=\"125\" r=\"4\" fill=\"#dc2626\"/><text x=\"123\" y=\"246\" text-anchor=\"middle\" fill=\"#1f2937\" font-size=\"11\">Tue</text><circle cx=\"175\" cy=\"140\" r=\"4\" fill=\"#dc2626\"/><text x=\"175\" y=\"246\" text-anchor=\"middle\" fill=\"#1f2937\" font-size=\"11\">Wed</text><circle cx=\"227\" cy=\"95\" r=\"4\" fill=\"#dc2626\"/><text x=\"227\" y=\"246\" text-anchor=\"middle\" fill=\"#1f2937\" font-size=\"11\">Thu</text><circle cx=\"279\" cy=\"80\" r=\"4\" fill=\"#dc2626\"/><text x=\"279\" y=\"246\" text-anchor=\"middle\" fill=\"#1f2937\" font-size=\"11\">Fri</text><circle cx=\"331\" cy=\"35\" r=\"4\" fill=\"#dc2626\"/><text x=\"331\" y=\"246\" text-anchor=\"middle\" fill=\"#1f2937\" font-size=\"11\">Sat</text><text x=\"201\" y=\"268\" text-anchor=\"middle\" fill=\"#1f2937\" font-size=\"11\">Day</text><text x=\"14\" y=\"125\" text-anchor=\"middle\" fill=\"#1f2937\" font-size=\"11\" transform=\"rotate(-90 14 125)\">Customers</text><text x=\"201\" y=\"18\" text-anchor=\"middle\" fill=\"#1f2937\" font-size=\"13\" font-weight=\"600\">Customers at a kiosk in one week</text></svg>", alt: "A line graph of customers at a kiosk from Monday to Saturday: 20, 35, 30, 45, 50 and 65." };


export const dataRepresentationModule: InteractiveLearningModule = {
  lessonTitle: "Data Representation and Interpretation: Graphs, Mode, Mean and Median",
  introduction:
    "Data is information we collect, such as shoe sizes, test scores or the number of customers in a shop. Graphs make data easy to read, and the mode, mean and median summarise it with a single number. In this lesson you will draw and read bar graphs and line graphs and work out the mode, mean and median of a set of data.",
  lessonGoals: [
    "Organise data in a frequency table",
    "Draw and interpret bar graphs",
    "Draw and interpret line graphs",
    "Find the mode, mean and median of discrete data",
    "Use data in real-life situations",
  ],
  lessonSections: [
    {
      heading: "Collecting and organising data",
      paragraphs: [
        "Collect data by asking, counting or measuring, for example the shoe sizes of learners in your class. Use tally marks to count, then write the counts in a frequency table. The frequency of a value is the number of times it occurs.",
        "Common mistake: forgetting to check that the frequencies add up to the number of items collected.",
      ],
      examples: [
        {
          prompt:
            "The shoe sizes of 12 learners are 6, 7, 5, 7, 8, 6, 7, 9, 6, 7, 8, 7. Make a frequency table.",
          steps: [
            "Size 5: 1 learner. Size 6: 3 learners. Size 7: 5 learners.",
            "Size 8: 2 learners. Size 9: 1 learner.",
            "Check: 1 + 3 + 5 + 2 + 1 = 12.",
          ],
          answer: "Sizes 5, 6, 7, 8, 9 have frequencies 1, 3, 5, 2, 1",
        },
      ],
    },
    {
      heading: "Bar graphs",
      paragraphs: [
        "A bar graph shows each value as a bar. Draw both axes and label them. Choose a scale so that the tallest bar fits, such as 1 cm for 1 learner. Draw bars of equal width with equal gaps between them, and give the graph a title.",
        "To read a bar graph, find the top of a bar and read across to the scale on the vertical axis.",
        "Common mistake: starting the scale unevenly, or drawing bars of different widths, which makes the graph misleading.",
      ],
      figure: barGraph,
      examples: [
        {
          prompt:
            "Use the bar graph to say which shoe size is most common, and how many learners wear size 8 or more.",
          steps: [
            "The tallest bar is size 7, with 5 learners.",
            "Size 8: 2 learners, and size 9: 1 learner.",
            "2 + 1 = 3.",
          ],
          answer: "Size 7 is the most common, and 3 learners wear size 8 or more",
        },
      ],
    },
    {
      heading: "Line graphs",
      paragraphs: [
        "A line graph shows how a quantity changes, usually over time. Plot a point for each value, then join the points in order with straight lines.",
        "A line that goes up shows an increase, a line that goes down shows a decrease, and a flat line shows no change.",
        "Common mistake: using a line graph for data that is not connected in order, such as favourite colours. Use a bar graph for that.",
      ],
      figure: lineGraph,
      examples: [
        {
          prompt:
            "Use the line graph to find the day with the most customers, and between which two days the number fell.",
          steps: [
            "The highest point is Saturday, with 65 customers.",
            "The line goes down between Tuesday (35) and Wednesday (30).",
          ],
          answer: "Saturday had the most customers, and the number fell from Tuesday to Wednesday",
        },
      ],
    },
    {
      heading: "Mode",
      paragraphs: [
        "The mode is the value that occurs most often. A set of data can have more than one mode, or none if every value occurs once.",
      ],
      examples: [
        {
          prompt: "Find the mode of 3, 5, 4, 5, 6, 5, 4.",
          steps: ["5 occurs 3 times, 4 occurs 2 times, 3 and 6 occur once each."],
          answer: "5",
        },
      ],
    },
    {
      heading: "Mean",
      paragraphs: [
        "The mean is the average: add up all the values and divide by how many there are. Mean = sum of values ÷ number of values.",
        "If you know the mean and the number of values, then the total = mean × number of values. You can use this to find a missing value.",
        "Common mistake: dividing by the wrong number. For 5 values, divide by 5.",
      ],
      examples: [
        {
          prompt: "Find the mean of the scores 12, 15, 18, 15 and 20.",
          steps: ["Sum: 12 + 15 + 18 + 15 + 20 = 80.", "Mean: 80 ÷ 5 = 16."],
          answer: "16",
        },
        {
          prompt: "The mean of four numbers is 12. Three of them are 10, 14 and 11. Find the fourth.",
          steps: [
            "Total of all four: 12 × 4 = 48.",
            "Total of the three: 10 + 14 + 11 = 35.",
            "Fourth number: 48 − 35 = 13.",
          ],
          answer: "13",
        },
      ],
    },
    {
      heading: "Median",
      paragraphs: [
        "The median is the middle value when the data is arranged in order, from smallest to largest. If there are two middle values, the median is halfway between them (their mean).",
        "Common mistake: finding the middle of the data before putting it in order.",
      ],
      examples: [
        {
          prompt: "Find the median of 3, 9, 4, 7, 5.",
          steps: ["In order: 3, 4, 5, 7, 9.", "The middle value is the 3rd one."],
          answer: "5",
        },
        {
          prompt: "Find the median of 12, 8, 15, 10, 9, 11.",
          steps: [
            "In order: 8, 9, 10, 11, 12, 15.",
            "The two middle values are 10 and 11.",
            "Halfway between them: (10 + 11) ÷ 2 = 10.5.",
          ],
          answer: "10.5",
        },
      ],
    },
    {
      heading: "Data in real life",
      paragraphs: [
        "Data helps people decide: how many road accidents happen each month, which sizes a shop should stock, or how a class performed. Think about it: collect data from your class, such as heights or the number of siblings, then draw a graph and find the mode, mean and median.",
      ],
      examples: [
        {
          prompt:
            "A town recorded 4, 6, 5, 6, 9, 6 and 8 road accidents in seven months. Find the mode, median and mean.",
          steps: [
            "Mode: 6 occurs most often.",
            "In order: 4, 5, 6, 6, 6, 8, 9. The middle (4th) value is 6.",
            "Mean: (4 + 6 + 5 + 6 + 9 + 6 + 8) ÷ 7 = 44 ÷ 7 = 6.3 (to 1 d.p.).",
          ],
          answer: "Mode 6, median 6 and mean 6.3",
        },
      ],
    },
  ],
  curriculumSource: {
    title: "Kenya Institute of Curriculum Development (KICD)",
    label: "Mathematics Grade 8 Curriculum Design (revised April 2024)",
    url: "https://kicd.ac.ke/wp-content/uploads/2024/06/Mathematics-Grade-8-Design-Formatted-April-2024.pdf",
    note: "This lesson follows sub-strand 5.1 Data Representation and Interpretation of the KICD design. The explanations, examples, diagrams and questions were written for this site and are not an official KICD publication.",
  },
  worksheet: {
    title: "Data Representation and Interpretation — Practice Worksheet",
    instructions:
      "Show every step. For the graph questions, draw on graph paper with a ruler. Then check your work with the answer key.",
    questions: [
      { prompt: "Find the mode of 3, 5, 4, 5, 6, 5, 4.", answer: "5", explanation: "5 occurs three times, more than any other value." },
      { prompt: "Find the mean of 8, 12, 10, 6 and 14.", answer: "10", explanation: "Sum = 50, and 50 ÷ 5 = 10." },
      { prompt: "Find the median of 7, 3, 9, 5, 11.", answer: "7", explanation: "In order: 3, 5, 7, 9, 11. The middle value is 7." },
      { prompt: "Find the median of 14, 10, 12, 18, 16, 20.", answer: "15", explanation: "In order: 10, 12, 14, 16, 18, 20. (14 + 16) ÷ 2 = 15." },
      { prompt: "The mean of four numbers is 15. Three of them are 12, 18 and 14. Find the fourth.", answer: "16", explanation: "Total = 15 × 4 = 60. The three add up to 44, so the fourth is 60 − 44 = 16." },
      { prompt: "Learners' pets: dog 6, cat 9, rabbit 3, hen 7. How many learners are there altogether, and which pet is the mode?", answer: "25 learners, and the cat is the mode", explanation: "6 + 9 + 3 + 7 = 25. The cat has the highest frequency, 9." },
      { prompt: "A line graph shows the temperature at 6 a.m., 9 a.m., 12 noon and 3 p.m. as 18, 22, 27 and 25 °C. When was it hottest, and by how much did it rise from 6 a.m. to that time?", answer: "At 12 noon, a rise of 9 °C", explanation: "The highest value is 27 °C, at noon. 27 − 18 = 9." },
      { prompt: "A bar graph has values up to 45 and the vertical axis is 9 cm long. Choose a scale.", answer: "5 units for 1 cm", explanation: "45 ÷ 9 = 5 units for each centimetre." },
      { prompt: "Find the mode, median and mean (to 1 d.p.) of 2, 3, 3, 4, 4, 4, 5, 7, 9.", answer: "Mode 4, median 4 and mean 4.6", explanation: "4 occurs three times. The 5th of 9 values is 4. The sum is 41, and 41 ÷ 9 = 4.6." },
      { prompt: "Six learners scored 45, 60, 52, 60, 70 and 55. Find the mode, median and mean.", answer: "Mode 60, median 57.5 and mean 57", explanation: "In order: 45, 52, 55, 60, 60, 70. Median = (55 + 60) ÷ 2 = 57.5. The sum is 342, and 342 ÷ 6 = 57." },
    ],
  },
  quizzes: [
    {
      id: "data-representation-and-interpretation",
      title: "Data Representation and Interpretation Quiz",
      description: "Bar graphs, line graphs, mode, mean and median.",
      questions: [
        { prompt: "What is the mode of 2, 4, 4, 5, 7?", options: ["4", "5", "2", "22"], correctAnswer: 0, feedback: "4 occurs twice, more than any other value." },
        { prompt: "What is the mean of 6, 8 and 10?", options: ["8", "24", "6", "10"], correctAnswer: 0, feedback: "(6 + 8 + 10) ÷ 3 = 24 ÷ 3 = 8." },
        { prompt: "What is the median of 9, 3 and 7?", options: ["7", "9", "3", "6.3"], correctAnswer: 0, feedback: "In order: 3, 7, 9. The middle value is 7." },
        { prompt: "What is the median of 2, 4, 6 and 8?", options: ["5", "4", "6", "20"], correctAnswer: 0, feedback: "The two middle values are 4 and 6, and (4 + 6) ÷ 2 = 5." },
        { prompt: "Which graph is best for showing how something changes over time?", options: ["A line graph", "A bar graph with different bar widths", "A tally chart only", "A table of names"], correctAnswer: 0, feedback: "A line graph joins points in time order, so it shows the change clearly." },
        { prompt: "The mean of 5 numbers is 8. What is their total?", options: ["40", "13", "8", "5"], correctAnswer: 0, feedback: "Total = mean × number of values = 8 × 5 = 40." },
        { prompt: "What should the bars on a bar graph look like?", options: ["Equal widths with equal gaps", "Different widths", "Touching with no scale", "Drawn without labels"], correctAnswer: 0, feedback: "Equal widths and gaps keep the graph fair and easy to read." },
        { prompt: "Which values are the modes of 3, 3, 5, 5, 7?", options: ["3 and 5", "3 only", "7", "There is no mode"], correctAnswer: 0, feedback: "3 and 5 both occur twice, so there are two modes." },
      ],
    },
  ],
};