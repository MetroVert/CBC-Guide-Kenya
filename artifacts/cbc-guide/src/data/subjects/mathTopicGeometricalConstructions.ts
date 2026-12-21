import type { InteractiveLearningModule } from "../../types/subject";
import { mathFigures } from "./mathFigures";

// Sub-strand 4.1 Geometrical Constructions (Strand 4.0 Geometry) of the KICD
// Grade 8 Mathematics design: perpendicular and parallel lines, dividing a
// line proportionally, angle properties of polygons, constructing regular and
// irregular polygons up to a hexagon, and circles through or inside a
// triangle. Explanations, examples, diagrams and questions are original.
export const geometricalConstructionsModule: InteractiveLearningModule = {
  lessonTitle: "Geometrical Constructions: Lines, Polygons and Circles",
  introduction:
    "Constructions are accurate drawings made with a ruler, a pair of compasses and a protractor. Builders, tailors and designers rely on them to mark right angles, straight borders and round shapes. In this lesson you will construct perpendicular and parallel lines, divide a line in a ratio, study angles in polygons, draw regular and irregular polygons, and draw circles through or inside a triangle.",
  lessonGoals: [
    "Construct perpendicular and parallel lines",
    "Divide a line proportionally",
    "Work out angles in polygons and relate them to right angles",
    "Construct regular polygons up to a hexagon and irregular polygons up to a hexagon",
    "Construct a circle through the vertices of a triangle",
    "Construct a circle that touches the sides of a triangle",
  ],
  lessonSections: [
    {
      heading: "Tools and good practice",
      paragraphs: [
        "You need a sharp pencil, a ruler marked in centimetres, a pair of compasses, a protractor and an eraser. A blunt pencil and a loose compass spoil accuracy, so tighten the compasses and keep the compass setting fixed while you draw each arc.",
        "Draw construction lines and arcs lightly, but do not rub them out, because they show your method. Label every point with a capital letter, and write the lengths and angles on the final drawing.",
        "Common mistake: changing the compass setting by accident between two arcs that should have the same radius. Check the setting against the ruler again before the second arc.",
      ],
    },
    {
      heading: "Perpendicular lines",
      paragraphs: [
        "Two lines are perpendicular if they meet at 90°. The perpendicular bisector of a line AB cuts AB exactly in half and at 90°.",
        "To construct the perpendicular bisector of AB: open the compasses to more than half of AB. With centre A draw an arc above and below the line. With the same radius and centre B, draw arcs that cross the first ones at P and Q. Join P and Q. The line PQ meets AB at its midpoint M, at 90°.",
        "To draw a perpendicular from a point P to a line l: with centre P draw an arc that cuts l at X and Y. With centres X and Y and the same radius (more than half of XY), draw two arcs on the other side of l that meet at Z. Join P to Z. The line PZ is perpendicular to l.",
        "Common mistake: using a compass radius that is too small. The arcs must be longer than half of AB, or they will not cross.",
      ],
      examples: [
        {
          prompt:
            "Construct the perpendicular bisector of a line AB of length 8 cm. What should you measure from A to the midpoint M?",
          steps: [
            "Draw AB = 8 cm.",
            "Open the compasses to about 5 cm (more than half of 8 cm).",
            "With centre A draw an arc above and below AB. With centre B and the same radius draw arcs to cross them at P and Q.",
            "Join P and Q. It crosses AB at M.",
            "Measure AM and MB. Each should be 4 cm, and the angle at M should be 90°.",
          ],
          answer: "AM = MB = 4 cm, and the angle at M is 90°",
          figure: mathFigures.perpBisector,
        },
      ],
    },
    {
      heading: "Parallel lines",
      paragraphs: [
        "Parallel lines never meet and stay the same distance apart. To draw a line through a point P that is parallel to a line l: choose a point A on l and join A to P. With centre A and radius AP, draw an arc that cuts l at B. Keep the compasses at the same setting. With centre B draw an arc above l, then with centre P draw an arc that crosses it at Q. Join P and Q.",
        "Why it works: the four sides AP, PQ, QB and BA are all equal, so ABQP is a rhombus, and opposite sides of a rhombus are parallel. You can also draw parallel lines by sliding a set square along a ruler.",
        "Common mistake: changing the compass setting between the three arcs, which gives a line that is not parallel.",
      ],
      examples: [
        {
          prompt:
            "Draw a line l and a point P about 3 cm above it. Construct a line through P parallel to l.",
          steps: [
            "Mark a point A on l, and join A to P.",
            "With centre A and radius AP, draw an arc that cuts l at B.",
            "With the same radius and centre B, draw an arc above l.",
            "With the same radius and centre P, draw an arc that cuts the previous arc at Q.",
            "Join P and Q and extend the line. PQ is parallel to l.",
          ],
          answer: "The line through P and Q is parallel to l",
          figure: mathFigures.parallelLine,
        },
      ],
    },
    {
      heading: "Dividing a line in a given ratio",
      paragraphs: [
        "To divide a line AB in the ratio m : n, you mark m + n equal steps on a ray from A, join the last mark to B, and draw a parallel line from the m-th mark back to AB.",
        "Steps for the ratio 2 : 3: (1) Draw AB. (2) Draw a ray from A at any acute angle to AB. (3) With the compasses, mark 2 + 3 = 5 equal steps on the ray. (4) Join the 5th mark to B. (5) Through the 2nd mark, draw a line parallel to that line to meet AB at P. Then AP : PB = 2 : 3.",
        "Why it works: the parallel lines make similar triangles, so the steps on the ray are shared in the same ratio on AB.",
        "Common mistake: marking only 2 or 3 steps instead of the total number of parts, 2 + 3 = 5.",
      ],
      examples: [
        {
          prompt:
            "Divide a line AB of length 10 cm in the ratio 2 : 3. How long should AP and PB be?",
          steps: [
            "Mark 5 equal steps on a ray from A, join the 5th mark to B, and draw the parallel from the 2nd mark to AB.",
            "Total parts: 2 + 3 = 5, so one part is 10 ÷ 5 = 2 cm.",
            "AP = 2 × 2 = 4 cm and PB = 3 × 2 = 6 cm.",
            "Measure with a ruler to check.",
          ],
          answer: "AP = 4 cm and PB = 6 cm",
          figure: mathFigures.divideLine,
        },
      ],
    },
    {
      heading: "Angle properties of polygons",
      paragraphs: [
        "A polygon is a closed shape with straight sides. Any polygon with n sides can be split into (n − 2) triangles by drawing diagonals from one vertex. Each triangle has angles that add up to 180°, so the sum of the interior angles is (n − 2) × 180°.",
        "A right angle is 90°, so the sum of the interior angles is also 2(n − 2) right angles. For example: a triangle has 180° (2 right angles), a quadrilateral has 360° (4 right angles), a pentagon has 540° (6 right angles) and a hexagon has 720° (8 right angles).",
        "In a regular polygon all sides and all angles are equal. Each interior angle = (n − 2) × 180° ÷ n. Each exterior angle = 360° ÷ n, and the interior and exterior angle at a vertex add up to 180°.",
        "Common mistake: using n × 180° instead of (n − 2) × 180°.",
      ],
      examples: [
        {
          prompt: "Find each interior angle and each exterior angle of a regular pentagon.",
          steps: [
            "Sum of interior angles: (5 − 2) × 180° = 540°.",
            "Each interior angle: 540° ÷ 5 = 108°.",
            "Each exterior angle: 360° ÷ 5 = 72°, and 108° + 72° = 180°.",
          ],
          answer: "Interior 108°, exterior 72°",
        },
        {
          prompt: "A quadrilateral has angles of 85°, 110°, 95° and x. Find x.",
          steps: [
            "The angles of a quadrilateral add up to 360°.",
            "85° + 110° + 95° = 290°.",
            "x = 360° − 290° = 70°.",
          ],
          answer: "x = 70°",
        },
        {
          prompt: "A pentagon has angles of 100°, 120°, 105°, 95° and y. Find y.",
          steps: [
            "The angles of a pentagon add up to 540°.",
            "100° + 120° + 105° + 95° = 420°.",
            "y = 540° − 420° = 120°.",
          ],
          answer: "y = 120°",
        },
      ],
    },
    {
      heading: "Constructing regular polygons up to a hexagon",
      paragraphs: [
        "Equilateral triangle (side 5 cm): draw BC = 5 cm. With centre B and radius 5 cm draw an arc, then with centre C and the same radius draw an arc that crosses it at A. Join AB and AC.",
        "Square (side 4 cm): draw AB = 4 cm. At A and at B, construct 90° angles (with a protractor or by construction) and mark AD = BC = 4 cm. Join D to C.",
        "Regular pentagon (side 4 cm): each interior angle is 108°. Draw AB = 4 cm. At A and B use a protractor to draw 108° angles and mark AE = BC = 4 cm. At C draw a 108° angle and mark CD = 4 cm. Join D to E. Then DE should also measure 4 cm.",
        "Regular hexagon: draw a circle whose radius equals the side length. Keep the compass at the radius and step it around the circle, marking six points. Join them in order.",
        "Common mistake: changing the compass setting while stepping around the circle. Then the six points are not equally spaced.",
      ],
      examples: [
        {
          prompt: "Construct a regular hexagon with side 3 cm.",
          steps: [
            "Draw a circle of radius 3 cm with centre O, and mark a point A on it.",
            "With the compasses still at 3 cm and centre A, mark an arc on the circle at B.",
            "From B, mark C. Continue to D, E and F.",
            "Join A, B, C, D, E and F in order.",
            "Check: each side should measure 3 cm, and each interior angle should be 120°.",
          ],
          answer: "Each side equals the radius, 3 cm, and each interior angle is 120°",
          figure: mathFigures.hexagon,
        },
      ],
    },
    {
      heading: "Constructing irregular polygons",
      paragraphs: [
        "An irregular polygon has sides and angles that are not all equal. To construct one, draw the first side, then use the protractor to draw each given angle and the ruler to mark each given length, side by side around the shape.",
        "After the last given side, join the final point back to the start, and measure the remaining side and angles.",
        "Check: the interior angles of a quadrilateral must add up to 360°.",
      ],
      examples: [
        {
          prompt:
            "Construct a quadrilateral ABCD with AB = 6 cm, BC = 4 cm, CD = 5 cm, angle B = 80° and angle C = 110°. Measure AD and angles A and D.",
          steps: [
            "Draw AB = 6 cm.",
            "At B, use the protractor to draw an angle of 80° and mark BC = 4 cm.",
            "At C, draw an angle of 110° and mark CD = 5 cm.",
            "Join D to A.",
            "Measure: AD is about 4.8 cm, and angles A and D are both about 85°.",
            "Check: 80° + 110° + 85° + 85° = 360°.",
          ],
          answer: "AD ≈ 4.8 cm, angle A ≈ 85° and angle D ≈ 85°",
          figure: mathFigures.quadrilateral,
        },
      ],
    },
    {
      heading: "A circle through the vertices of a triangle",
      paragraphs: [
        "Every triangle has exactly one circle that passes through all three vertices. It is called the circumcircle, and its centre is the circumcentre.",
        "Construct the perpendicular bisectors of any two sides of the triangle. They meet at the circumcentre O. Because every point on a perpendicular bisector is the same distance from the two ends of that side, O is the same distance from A, B and C. Draw the circle with centre O and radius OA.",
        "The third perpendicular bisector also passes through O, so you can use it to check your work.",
      ],
      examples: [
        {
          prompt:
            "Construct triangle ABC with AB = 7 cm, AC = 6 cm and BC = 5 cm, then construct the circle through A, B and C. What is its radius?",
          steps: [
            "Draw AB = 7 cm. With centre A and radius 6 cm draw an arc, and with centre B and radius 5 cm draw an arc that crosses it at C. Join AC and BC.",
            "Construct the perpendicular bisectors of AB and AC. Mark where they meet as O.",
            "With centre O and radius OA, draw a circle. It should pass through B and C as well.",
            "Measure OA with a ruler.",
          ],
          answer: "The radius is about 3.6 cm",
          figure: mathFigures.circumcircle,
        },
      ],
    },
    {
      heading: "A circle that touches the sides of a triangle",
      paragraphs: [
        "Every triangle also has one circle inside it that touches all three sides. It is called the incircle, and its centre is the incentre.",
        "To bisect an angle at A: with centre A draw an arc that cuts the two sides at X and Y. With centres X and Y and the same radius, draw arcs that cross at Z. The line AZ bisects the angle.",
        "Bisect two of the angles of the triangle. The bisectors meet at the incentre I. From I draw a perpendicular to one side, and mark where it meets the side. The distance from I to that point is the radius. Draw the circle with centre I and that radius.",
        "Common mistake: using the distance from I to a vertex as the radius. The radius must be the perpendicular distance from I to a side.",
      ],
      examples: [
        {
          prompt:
            "In triangle ABC with AB = 7 cm, AC = 6 cm and BC = 5 cm, construct the circle that touches all three sides. What is its radius?",
          steps: [
            "Construct the triangle as before.",
            "Bisect angle A and angle B. Mark where the bisectors meet as I.",
            "From I, construct a perpendicular to AB. The point where it meets AB is the point of contact.",
            "With centre I and radius equal to that perpendicular, draw the circle.",
            "Measure the radius with a ruler.",
          ],
          answer: "The radius is about 1.6 cm",
          figure: mathFigures.incircle,
        },
      ],
    },
    {
      heading: "Constructions in real life",
      paragraphs: [
        "Gardeners mark out round and hexagonal flower beds with pegs and string, builders mark right angles for walls and floors, and tailors and designers use circles and polygons in patterns. Tiles and floor designs often use hexagons because they fit together without gaps.",
        "Think about it: where do you see hexagons, circles inside triangles or parallel lines around you? Try drawing a pattern using only a compass and a ruler. Take care when using sharp compass points.",
      ],
      examples: [
        {
          prompt:
            "A gardener wants a regular hexagonal flower bed with sides of 2 m. How can she mark it out with string and pegs?",
          steps: [
            "Put a peg at the centre and fix a string 2 m long to it.",
            "Walk round with the string tight to mark a circle of radius 2 m.",
            "Mark one point on the circle. Use a second 2 m string to step round the circle, marking the six corners.",
            "Join the corners with string to mark the hexagon.",
          ],
          answer: "The side of a regular hexagon equals the radius, so use 2 m strings",
        },
      ],
    },
  ],
  curriculumSource: {
    title: "Kenya Institute of Curriculum Development (KICD)",
    label: "Mathematics Grade 8 Curriculum Design (revised April 2024)",
    url: "https://kicd.ac.ke/wp-content/uploads/2024/06/Mathematics-Grade-8-Design-Formatted-April-2024.pdf",
    note: "This lesson follows sub-strand 4.1 Geometrical Constructions of the KICD design. The explanations, examples, diagrams and questions were written for this site and are not an official KICD publication. You need a ruler, compasses and a protractor to practise the constructions.",
  },
  worksheet: {
    title: "Geometrical Constructions — Practice Worksheet",
    instructions:
      "For construction questions, draw accurately with a ruler, compasses and protractor, then measure and compare with the answer key. For the others, work out the answer first and then check it.",
    questions: [
      {
        prompt:
          "Construct the perpendicular bisector of a line AB of length 8 cm. How far is the midpoint from A?",
        answer: "4 cm",
        explanation:
          "The perpendicular bisector cuts AB in half, so the midpoint is 8 ÷ 2 = 4 cm from A.",
      },
      {
        prompt:
          "Draw a line AB of length 7 cm and divide it in the ratio 3 : 4. Measure the two parts.",
        answer: "3 cm and 4 cm",
        explanation:
          "Total parts = 3 + 4 = 7, so one part is 1 cm. The parts are 3 cm and 4 cm.",
      },
      {
        prompt: "Find the sum of the interior angles of a hexagon. How many right angles is this?",
        answer: "720°, which is 8 right angles",
        explanation: "(6 − 2) × 180° = 720°, and 720° ÷ 90° = 8.",
      },
      {
        prompt: "Find each interior angle of a regular octagon.",
        answer: "135°",
        explanation: "(8 − 2) × 180° = 1,080°, and 1,080° ÷ 8 = 135°.",
      },
      {
        prompt: "Find each exterior angle of a regular pentagon.",
        answer: "72°",
        explanation: "360° ÷ 5 = 72°.",
      },
      {
        prompt: "A quadrilateral has angles of 70°, 85°, 105° and x. Find x.",
        answer: "100°",
        explanation: "70° + 85° + 105° = 260°, so x = 360° − 260° = 100°.",
      },
      {
        prompt:
          "A regular hexagon is constructed in a circle. The side of the hexagon is 4 cm. What is the radius of the circle?",
        answer: "4 cm",
        explanation: "In a regular hexagon in a circle, each side equals the radius.",
      },
      {
        prompt:
          "Construct triangle ABC with sides 7 cm, 6 cm and 5 cm, and construct the circle through A, B and C. Measure its radius.",
        answer: "About 3.6 cm",
        explanation:
          "The perpendicular bisectors of two sides meet at the circumcentre O. OA measures about 3.6 cm.",
      },
      {
        prompt:
          "In the same triangle (7 cm, 6 cm and 5 cm), construct the circle that touches all three sides. Measure its radius.",
        answer: "About 1.6 cm",
        explanation:
          "The angle bisectors meet at the incentre I. The perpendicular distance from I to a side is about 1.6 cm.",
      },
      {
        prompt:
          "How many right angles are in the sum of the interior angles of a pentagon?",
        answer: "6 right angles",
        explanation: "The sum is 540°, and 540° ÷ 90° = 6.",
      },
    ],
  },
  quizzes: [
    {
      id: "geometrical-constructions",
      title: "Geometrical Constructions Quiz",
      description:
        "Perpendicular and parallel lines, polygon angles, regular polygons and circles on triangles.",
      questions: [
        {
          prompt: "What does the perpendicular bisector of a line AB do?",
          options: [
            "It cuts AB at its midpoint at 90°",
            "It runs parallel to AB",
            "It cuts AB at any point at 60°",
            "It touches AB at one end",
          ],
          correctAnswer: 0,
          feedback: "The perpendicular bisector cuts the line exactly in half and meets it at a right angle.",
        },
        {
          prompt: "What is the sum of the interior angles of a quadrilateral?",
          options: ["360°", "180°", "540°", "720°"],
          correctAnswer: 0,
          feedback: "(4 − 2) × 180° = 360°.",
        },
        {
          prompt: "What is each interior angle of a regular hexagon?",
          options: ["120°", "60°", "108°", "135°"],
          correctAnswer: 0,
          feedback: "(6 − 2) × 180° ÷ 6 = 720° ÷ 6 = 120°.",
        },
        {
          prompt: "What is each exterior angle of a regular pentagon?",
          options: ["72°", "108°", "60°", "90°"],
          correctAnswer: 0,
          feedback: "360° ÷ 5 = 72°.",
        },
        {
          prompt:
            "A regular hexagon is drawn inside a circle. How does its side compare with the radius?",
          options: [
            "They are equal",
            "The side is twice the radius",
            "The side is half the radius",
            "The side is equal to the diameter",
          ],
          correctAnswer: 0,
          feedback: "The compass is stepped round the circle at the radius, so each side equals the radius.",
        },
        {
          prompt: "The centre of the circle through the three vertices of a triangle is where:",
          options: [
            "the perpendicular bisectors of the sides meet",
            "the angle bisectors meet",
            "the longest side is halved",
            "two sides are extended",
          ],
          correctAnswer: 0,
          feedback: "Points on a perpendicular bisector are equal distances from the ends of that side, so their meeting point is equally far from all three vertices.",
        },
        {
          prompt: "The centre of the circle that touches all three sides of a triangle is where:",
          options: [
            "the angle bisectors meet",
            "the perpendicular bisectors meet",
            "two sides are equal",
            "the longest side is halved",
          ],
          correctAnswer: 0,
          feedback: "The incentre lies on the angle bisectors, so it is the same distance from all three sides.",
        },
        {
          prompt: "To divide a line in the ratio 2 : 3, how many equal steps do you mark on the ray?",
          options: ["5", "2", "3", "6"],
          correctAnswer: 0,
          feedback: "You mark 2 + 3 = 5 equal steps, the total number of parts.",
        },
      ],
    },
  ],
};