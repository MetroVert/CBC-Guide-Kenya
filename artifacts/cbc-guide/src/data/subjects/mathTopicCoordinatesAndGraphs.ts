import type { InteractiveLearningModule } from "../../types/subject";
import { mathFigures } from "./mathFigures";

// Sub-strand 4.2 Coordinates and Graphs (Strand 4.0 Geometry) of the KICD
// Grade 8 Mathematics design: the Cartesian plane, plotting points, scales,
// tables of values, linear graphs and solving simultaneous equations
// graphically. Explanations, examples, diagrams and questions are original.
export const coordinatesAndGraphsModule: InteractiveLearningModule = {
  lessonTitle: "Coordinates and Graphs: Plotting, Linear Graphs and Simultaneous Equations",
  introduction:
    "Coordinates give every point on a flat surface an address, in the same way that a map uses grid references. Graphs use coordinates to show how two quantities are related, such as distance and the cost of a taxi ride. In this lesson you will plot points, choose scales, draw graphs of linear equations, and use graphs to solve simultaneous equations.",
  lessonGoals: [
    "Name the parts of the Cartesian plane and read and plot coordinates",
    "Choose a suitable scale for the axes",
    "Make a table of values for a linear equation",
    "Draw and read the graph of a linear equation",
    "Solve simultaneous equations using graphs",
    "Use graphs to solve real-life problems",
  ],
  lessonSections: [
    {
      heading: "The Cartesian plane",
      paragraphs: [
        "The Cartesian plane has two number lines that cross at right angles. The horizontal one is the x-axis and the vertical one is the y-axis. They cross at the origin, which is the point (0, 0). The axes divide the plane into four quadrants, numbered I to IV going anticlockwise from the top right.",
        "The position of a point is written as a pair of coordinates (x, y). The first number tells you how far to move across (right if positive, left if negative). The second tells you how far to move up (positive) or down (negative).",
        "Points on the x-axis have y = 0, and points on the y-axis have x = 0.",
        "Common mistake: writing the coordinates the wrong way round. Remember “along the corridor, then up the stairs”: x comes first, then y.",
      ],
      figure: mathFigures.cartesian,
      examples: [
        {
          prompt:
            "Use the diagram to write the coordinates of point A, and say which quadrant point C is in.",
          steps: [
            "Point A is 3 units to the right of the origin and 2 units up, so A = (3, 2).",
            "Point C is 2 units to the left and 3 units down, so C = (−2, −3).",
            "Left and down is the bottom-left part of the plane, which is quadrant III.",
          ],
          answer: "A = (3, 2), and C is in quadrant III",
        },
        {
          prompt: "In which quadrant do the points (−3, 5) and (4, −2) lie?",
          steps: [
            "(−3, 5): negative x (left), positive y (up), so the top-left, quadrant II.",
            "(4, −2): positive x (right), negative y (down), so the bottom-right, quadrant IV.",
          ],
          answer: "(−3, 5) is in quadrant II and (4, −2) is in quadrant IV",
        },
      ],
    },
    {
      heading: "Plotting points and choosing a scale",
      paragraphs: [
        "To plot a point (x, y), start at the origin, move x units along the x-axis, then y units parallel to the y-axis, and mark the point with a small neat cross or dot.",
        "On graph paper, the scale tells you how many units each centimetre or square stands for. Choose a scale so that the graph fills most of the paper and the numbers on the axes are easy to read, such as 1, 2, 5 or 10 units to each centimetre. The scales on the two axes can be different, but each axis must use the same scale all the way along.",
        "Common mistake: using an uneven scale along an axis, or choosing a scale that is so small that the graph only covers a corner of the paper.",
      ],
      examples: [
        {
          prompt:
            "Plot the points P(−3, 4), Q(2, −1) and R(0, −3). State where R lies.",
          steps: [
            "P: move 3 units left, then 4 units up.",
            "Q: move 2 units right, then 1 unit down.",
            "R: x = 0, so it does not move left or right. Move 3 units down.",
            "R lies on the y-axis, because its x-coordinate is 0.",
          ],
          answer: "R is on the y-axis",
        },
        {
          prompt:
            "You need to plot values of x from −2 to 5 and y from −3 to 13 on a graph paper area 14 cm wide and 16 cm high. Choose a scale for each axis.",
          steps: [
            "x runs over 5 − (−2) = 7 units. For 14 cm: 14 ÷ 7 = 2 cm for 1 unit.",
            "y runs over 13 − (−3) = 16 units. For 16 cm: 16 ÷ 16 = 1 cm for 1 unit.",
          ],
          answer: "x-axis: 2 cm for 1 unit; y-axis: 1 cm for 1 unit",
        },
      ],
    },
    {
      heading: "Tables of values for linear equations",
      paragraphs: [
        "A linear equation, such as y = 2x + 1, links two variables. To draw its graph, first make a table of values: choose several values of x, work out y for each, and write them in a table.",
        "Three points are enough to draw a straight line, but use at least five so that a mistake shows up as a point that is out of line.",
        "If the equation is not in the form y = …, rearrange it first. For 2x + y = 6, subtract 2x from both sides to get y = 6 − 2x.",
        "Common mistake: forgetting the sign when x is negative. For y = 2x + 1 and x = −2, y = 2(−2) + 1 = −3, not 5.",
      ],
      examples: [
        {
          prompt: "Complete a table of values for y = 2x + 1 for x from −2 to 3.",
          steps: [
            "x = −2: y = 2(−2) + 1 = −3.",
            "x = −1: y = 2(−1) + 1 = −1.",
            "x = 0: y = 1.",
            "x = 1: y = 3. x = 2: y = 5. x = 3: y = 7.",
          ],
          answer: "(−2, −3), (−1, −1), (0, 1), (1, 3), (2, 5), (3, 7)",
        },
        {
          prompt: "Make a table of values for 2x + y = 6 for x = 0, 1, 2, 3 and 4.",
          steps: [
            "Rearrange: y = 6 − 2x.",
            "x = 0: y = 6. x = 1: y = 4. x = 2: y = 2.",
            "x = 3: y = 0. x = 4: y = −2.",
          ],
          answer: "(0, 6), (1, 4), (2, 2), (3, 0), (4, −2)",
        },
      ],
    },
    {
      heading: "Drawing and reading a linear graph",
      paragraphs: [
        "To draw the graph, plot every point from the table and join them with a ruler. Extend the line a little past the first and last points, and write the equation next to the line. The graph of a linear equation is always a straight line.",
        "You can read other values from the line. To find y for a given x, go up or down from the x-value to the line, then across to the y-axis. To find x for a given y, do it the other way round.",
        "Common mistake: joining the points freehand, or joining them as separate dots, instead of using a ruler to draw a single straight line through all of them.",
      ],
      figure: mathFigures.graphLine,
      examples: [
        {
          prompt:
            "Use the graph of y = 2x + 1 to find (a) y when x = 1.5 and (b) x when y = 6.",
          steps: [
            "(a) From x = 1.5 on the x-axis, go up to the line, then across to the y-axis. It reads 4.",
            "Check with the equation: y = 2(1.5) + 1 = 4.",
            "(b) From y = 6 on the y-axis, go across to the line, then down to the x-axis. It reads 2.5.",
            "Check: 2(2.5) + 1 = 6.",
          ],
          answer: "(a) y = 4   (b) x = 2.5",
        },
        {
          prompt: "Does the point (2, 5) lie on the line y = 2x + 1? Does (3, 8)?",
          steps: [
            "Put x = 2 into the equation: y = 2(2) + 1 = 5. This matches, so (2, 5) is on the line.",
            "Put x = 3 into the equation: y = 2(3) + 1 = 7, not 8. So (3, 8) is not on the line.",
          ],
          answer: "(2, 5) is on the line, but (3, 8) is not",
        },
      ],
    },
    {
      heading: "Solving simultaneous equations by graphs",
      paragraphs: [
        "Each of two linear equations has its own straight line. The point where the lines cross is on both lines, so its coordinates satisfy both equations at once. That point is the solution of the simultaneous equations.",
        "Steps: (1) make a table of values for each equation, (2) draw both lines on the same axes with the same scale, (3) read the coordinates of the point where they cross, (4) check them in both equations.",
        "This gives the same answer as the algebra methods of substitution and elimination, so you can use a graph to check your algebra.",
        "Common mistake: drawing the two lines on different axes or scales, so that the crossing point cannot be read.",
      ],
      examples: [
        {
          prompt: "Solve y = x + 1 and y = 7 − x using a graph.",
          steps: [
            "Table for y = x + 1: (0, 1), (1, 2), (2, 3), (3, 4), (4, 5), (5, 6), (6, 7).",
            "Table for y = 7 − x: (0, 7), (1, 6), (2, 5), (3, 4), (4, 3), (5, 2), (6, 1).",
            "Draw both lines on the same axes. They cross at (3, 4).",
            "Check: 3 + 1 = 4 and 7 − 3 = 4.",
          ],
          answer: "x = 3, y = 4",
          figure: mathFigures.simultaneous,
        },
        {
          prompt: "Solve x + y = 6 and x − y = 2 using a graph.",
          steps: [
            "Rearrange: y = 6 − x and y = x − 2.",
            "Table for y = 6 − x: (0, 6), (2, 4), (4, 2), (6, 0).",
            "Table for y = x − 2: (0, −2), (2, 0), (4, 2), (6, 4).",
            "Both tables contain the point (4, 2), so the lines cross there.",
            "Check: 4 + 2 = 6 and 4 − 2 = 2.",
          ],
          answer: "x = 4, y = 2",
        },
      ],
    },
    {
      heading: "Graphs in real life",
      paragraphs: [
        "Graphs help us compare choices. Write an equation for each situation, make a table of values, draw the lines, and use the point where they cross to decide which choice is better.",
        "Think about it: compare two mobile data bundles, two taxi companies or two ways of saving money, and draw a graph to find where they cost the same. Graph-drawing apps are also useful for checking your work.",
      ],
      examples: [
        {
          prompt:
            "Taxi Firm A charges KSh 100 plus KSh 40 for every kilometre. Firm B charges KSh 60 for every kilometre. Using the graph, find (a) the cost of a 3.5 km trip with Firm A, (b) the distance for which both firms charge the same, and (c) which firm is cheaper for an 8 km trip.",
          steps: [
            "Firm A: cost = 100 + 40x. Firm B: cost = 60x, where x is the distance in km.",
            "(a) Firm A at 3.5 km: 100 + 40 × 3.5 = 100 + 140 = KSh 240.",
            "(b) The lines cross at (5, 300), so both firms charge KSh 300 for 5 km.",
            "(c) At 8 km, Firm A: 100 + 320 = KSh 420. Firm B: 480. Firm A is cheaper.",
          ],
          answer: "(a) KSh 240   (b) 5 km, at KSh 300   (c) Firm A is cheaper",
          figure: mathFigures.taxi,
        },
      ],
    },
  ],
  curriculumSource: {
    title: "Kenya Institute of Curriculum Development (KICD)",
    label: "Mathematics Grade 8 Curriculum Design (revised April 2024)",
    url: "https://kicd.ac.ke/wp-content/uploads/2024/06/Mathematics-Grade-8-Design-Formatted-April-2024.pdf",
    note: "This lesson follows sub-strand 4.2 Coordinates and Graphs of the KICD design. The explanations, examples, diagrams and questions were written for this site and are not an official KICD publication. For the drawing questions, use graph paper, a ruler and a sharp pencil.",
  },
  worksheet: {
    title: "Coordinates and Graphs — Practice Worksheet",
    instructions:
      "Draw each graph on graph paper with a ruler. Write down your answer before you check the answer key.",
    questions: [
      {
        prompt: "Write the coordinates of the origin.",
        answer: "(0, 0)",
        explanation: "The origin is where the x-axis and the y-axis cross.",
      },
      {
        prompt: "In which quadrant is the point (−3, 5)?",
        answer: "Quadrant II",
        explanation: "x is negative (left) and y is positive (up), which is the top-left quadrant.",
      },
      {
        prompt: "What is the y-coordinate of every point on the x-axis?",
        answer: "0",
        explanation: "Points on the x-axis are neither above nor below it, so y = 0.",
      },
      {
        prompt: "Complete the table of values for y = 3x − 2 when x = −1, 0, 1 and 2.",
        answer: "(−1, −5), (0, −2), (1, 1), (2, 4)",
        explanation:
          "x = −1: 3(−1) − 2 = −5. x = 0: −2. x = 1: 1. x = 2: 3(2) − 2 = 4.",
      },
      {
        prompt: "Does the point (2, 5) lie on the line y = 2x + 1?",
        answer: "Yes",
        explanation: "When x = 2, y = 2(2) + 1 = 5, which matches the point.",
      },
      {
        prompt: "Make a table of values for y = 4 − x for x = 0, 1, 2, 3 and 4.",
        answer: "(0, 4), (1, 3), (2, 2), (3, 1), (4, 0)",
        explanation: "Subtract each x from 4: 4, 3, 2, 1, 0.",
      },
      {
        prompt:
          "The y-values of a graph range from −4 to 12. The y-axis is 8 cm long. Choose a scale for the y-axis.",
        answer: "2 units for 1 cm",
        explanation: "The range is 12 − (−4) = 16 units. 16 units ÷ 8 cm = 2 units for each cm.",
      },
      {
        prompt: "Solve y = x + 2 and y = 8 − x using a graph.",
        answer: "x = 3, y = 5",
        explanation:
          "The tables are (0, 2), (1, 3), (2, 4), (3, 5) and (0, 8), (1, 7), (2, 6), (3, 5). Both contain (3, 5), where the lines cross. Check: 3 + 2 = 5 and 8 − 3 = 5.",
      },
      {
        prompt: "Solve x + y = 7 and x − y = 1 using a graph.",
        answer: "x = 4, y = 3",
        explanation:
          "Rearrange: y = 7 − x and y = x − 1. The lines cross at (4, 3). Check: 4 + 3 = 7 and 4 − 3 = 1.",
      },
      {
        prompt:
          "Taxi Firm A charges KSh 80 plus KSh 30 per km. Firm B charges KSh 50 per km. At what distance do they charge the same, and how much is that?",
        answer: "4 km, at KSh 200",
        explanation:
          "Firm A: 80 + 30x. Firm B: 50x. At 4 km, A = 80 + 120 = 200 and B = 200. The graphs cross at (4, 200).",
      },
    ],
  },
  quizzes: [
    {
      id: "coordinates-and-graphs",
      title: "Coordinates and Graphs Quiz",
      description:
        "The Cartesian plane, tables of values, linear graphs and simultaneous equations.",
      questions: [
        {
          prompt: "In which quadrant is the point (3, −2)?",
          options: ["Fourth", "First", "Second", "Third"],
          correctAnswer: 0,
          feedback: "x is positive (right) and y is negative (down), which is the bottom-right quadrant, the fourth.",
        },
        {
          prompt: "How are coordinates written?",
          options: ["(x, y), across first and then up or down", "(y, x), up first and then across", "x + y", "[x, y], with y first"],
          correctAnswer: 0,
          feedback: "The x-coordinate comes first, then the y-coordinate.",
        },
        {
          prompt: "What is true of every point on the y-axis?",
          options: ["x = 0", "y = 0", "x = y", "x = 1"],
          correctAnswer: 0,
          feedback: "Points on the y-axis are neither to the left nor to the right of it, so x = 0.",
        },
        {
          prompt: "What is y when x = 3 in y = 2x − 1?",
          options: ["5", "6", "7", "−7"],
          correctAnswer: 0,
          feedback: "y = 2(3) − 1 = 5.",
        },
        {
          prompt: "What does the point where two lines cross show?",
          options: [
            "The solution of the simultaneous equations",
            "The origin",
            "The y-intercept of both lines",
            "The scale of the graph",
          ],
          correctAnswer: 0,
          feedback: "The crossing point lies on both lines, so its coordinates satisfy both equations.",
        },
        {
          prompt: "Where do the lines y = x + 1 and y = 7 − x cross?",
          options: ["(3, 4)", "(4, 3)", "(1, 7)", "(2, 5)"],
          correctAnswer: 0,
          feedback: "x + 1 = 7 − x gives x = 3, and then y = 4. The lines cross at (3, 4).",
        },
        {
          prompt: "What is the graph of a linear equation?",
          options: ["A straight line", "A curve", "A circle", "A set of unconnected dots only"],
          correctAnswer: 0,
          feedback: "A linear equation always gives a straight line.",
        },
        {
          prompt:
            "A y-axis scale is 2 cm for 5 units. How long is the part of the axis for 15 units?",
          options: ["6 cm", "3 cm", "7.5 cm", "30 cm"],
          correctAnswer: 0,
          feedback: "15 units is 3 lots of 5 units, so the length is 3 × 2 = 6 cm.",
        },
      ],
    },
  ],
};