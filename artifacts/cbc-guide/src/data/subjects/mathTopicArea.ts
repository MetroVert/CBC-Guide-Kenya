import type { InteractiveLearningModule } from "../../types/subject";
import { mathFigures } from "./mathFigures";

// Sub-strand 3.2 Area (Strand 3.0 Measurements) of the KICD Grade 8
// Mathematics design: area of circles and sectors, surface area of cubes,
// cuboids, cylinders and triangular prisms, and area of irregular shapes.
// Explanations, examples and questions are original. Unless a question says
// otherwise, π is taken as 22/7.
export const areaModule: InteractiveLearningModule = {
  lessonTitle: "Area: Circles, Sectors, Surface Areas and Irregular Shapes",
  introduction:
    "Area tells us how much surface a shape covers: the paint needed for a wall, the cloth for a tablecloth, or the metal sheet for a tank. In this lesson you will find the area of circles and sectors, the surface area of cubes, cuboids, cylinders and triangular prisms, and estimate the area of irregular shapes.",
  lessonGoals: [
    "Work out the area of a circle",
    "Work out the area of a sector of a circle",
    "Work out the surface area of cubes and cuboids",
    "Work out the surface area of cylinders and triangular prisms",
    "Estimate the area of irregular shapes using a square grid",
    "Apply area to real-life problems",
  ],
  lessonSections: [
    {
      heading: "Area of a circle",
      paragraphs: [
        "The area of a circle is A = πr², where r is the radius. Square the radius first, then multiply by π. Area is measured in square units such as cm² or m².",
        "Use π = 22/7 when the radius is a multiple of 7 and π = 3.14 otherwise, unless the question says which value to use. In this lesson we take π = 22/7 unless we say otherwise.",
        "Common mistake: using the diameter as the radius, or mixing up area and circumference. The circumference uses r once (2πr), but area uses r twice (πr²). Always halve the diameter first.",
      ],
      figure: mathFigures.areaCircle,
      examples: [
        {
          prompt: "Find the area of a circle of radius 7 cm.",
          steps: ["A = πr² = 22/7 × 7 × 7.", "22/7 × 49 = 22 × 7 = 154."],
          answer: "154 cm²",
        },
        {
          prompt: "Find the area of a circle of diameter 20 cm. Use π = 3.14.",
          steps: [
            "Radius = 20 ÷ 2 = 10 cm.",
            "A = πr² = 3.14 × 10 × 10 = 314.",
          ],
          answer: "314 cm²",
        },
        {
          prompt: "A circle has an area of 616 cm². Find its radius. Use π = 22/7.",
          steps: [
            "πr² = 616, so r² = 616 ÷ 22/7 = 616 × 7/22.",
            "616 ÷ 22 = 28, and 28 × 7 = 196, so r² = 196.",
            "r = √196 = 14.",
          ],
          answer: "14 cm",
        },
      ],
    },
    {
      heading: "Area of a sector",
      paragraphs: [
        "A sector is a slice of a circle between two radii. If the angle at the centre is θ degrees, the sector is θ/360 of the whole circle.",
        "Area of a sector = θ/360 × πr².",
        "A semicircle is a sector of 180°, so its area is half the circle's area. A quarter circle has an angle of 90°.",
        "Common mistake: forgetting to multiply by the fraction θ/360, which gives the area of the whole circle instead.",
      ],
      figure: mathFigures.areaSector,
      examples: [
        {
          prompt: "Find the area of a sector with radius 14 cm and angle 90°. Use π = 22/7.",
          steps: [
            "Area of the whole circle: 22/7 × 14 × 14 = 616 cm².",
            "90/360 = 1/4, so the sector is 1/4 × 616 = 154.",
          ],
          answer: "154 cm²",
        },
        {
          prompt: "Find the area of a sector with radius 21 cm and angle 60°. Use π = 22/7.",
          steps: [
            "Area of the whole circle: 22/7 × 21 × 21 = 1,386 cm².",
            "60/360 = 1/6, so the sector is 1,386 ÷ 6 = 231.",
          ],
          answer: "231 cm²",
        },
        {
          prompt:
            "A sector of a circle of radius 7 cm has an area of 77 cm². Find the angle of the sector. Use π = 22/7.",
          steps: [
            "Area of the whole circle: 22/7 × 7 × 7 = 154 cm².",
            "The sector is 77/154 = 1/2 of the circle.",
            "Angle = 1/2 × 360° = 180°.",
          ],
          answer: "180°",
        },
      ],
    },
    {
      heading: "Surface area of cubes and cuboids",
      paragraphs: [
        "The surface area of a solid is the total area of all its faces. You can think of it as the amount of paper needed to wrap it, or the paint needed to cover it, with no overlaps.",
        "A cube has 6 equal square faces, so its surface area is 6a², where a is the length of one edge.",
        "A cuboid has 3 pairs of equal rectangles, so its surface area is 2(lw + lh + wh), where l is the length, w is the width and h is the height.",
        "Common mistake: forgetting a pair of faces. Remember that a closed cuboid has 6 faces. If the top is open, take away the area of the top.",
      ],
      figure: mathFigures.cuboid,
      examples: [
        {
          prompt: "Find the surface area of a cube with edge 5 cm.",
          steps: ["Surface area = 6a² = 6 × 5 × 5 = 150."],
          answer: "150 cm²",
        },
        {
          prompt: "Find the surface area of a cuboid 8 cm long, 5 cm wide and 4 cm high.",
          steps: [
            "lw = 8 × 5 = 40, lh = 8 × 4 = 32 and wh = 5 × 4 = 20.",
            "Surface area = 2(40 + 32 + 20) = 2 × 92 = 184.",
          ],
          answer: "184 cm²",
        },
        {
          prompt:
            "A water tank is a cuboid 3 m long, 2 m wide and 1.5 m high, open at the top. What area of metal sheet is needed to make it?",
          steps: [
            "The base: 3 × 2 = 6 m².",
            "The 4 sides: 2 × (3 × 1.5) + 2 × (2 × 1.5) = 9 + 6 = 15 m².",
            "No top, so the total is 6 + 15 = 21.",
          ],
          answer: "21 m²",
        },
      ],
    },
    {
      heading: "Surface area of cylinders",
      paragraphs: [
        "If you cut a closed cylinder open, you get a rectangle for the curved surface and two circles for the ends. The rectangle's length equals the circumference of the circle, 2πr, and its height is the height h of the cylinder.",
        "Curved surface = 2πrh. Each circular end = πr². So a closed cylinder has surface area 2πr² + 2πrh = 2πr(r + h).",
        "If the cylinder is open at one end, such as a cup or a tin without a lid, there is only one circle: πr² + 2πrh.",
        "Common mistake: using the diameter for r, or adding both circles when the cylinder is open.",
      ],
      figure: mathFigures.cylinderNet,
      examples: [
        {
          prompt: "Find the surface area of a closed cylinder with radius 7 cm and height 10 cm. Use π = 22/7.",
          steps: [
            "Surface area = 2πr(r + h) = 2 × 22/7 × 7 × (7 + 10).",
            "2 × 22/7 × 7 = 44, and 44 × 17 = 748.",
          ],
          answer: "748 cm²",
        },
        {
          prompt:
            "An open cylindrical can has radius 14 cm and height 20 cm. Find the area of metal in it. Use π = 22/7.",
          steps: [
            "Base: πr² = 22/7 × 14 × 14 = 616 cm².",
            "Curved surface: 2πrh = 2 × 22/7 × 14 × 20 = 88 × 20 = 1,760 cm².",
            "Total: 616 + 1,760 = 2,376.",
          ],
          answer: "2,376 cm²",
        },
      ],
    },
    {
      heading: "Surface area of a triangular prism",
      paragraphs: [
        "A triangular prism has 5 faces: 2 identical triangles at the ends and 3 rectangles along the sides.",
        "Surface area = 2 × (area of the triangle) + (perimeter of the triangle × length of the prism). The second part works because the three rectangles together form one big rectangle with the triangle's perimeter as one side.",
        "Common mistake: forgetting that the triangle's height is different from its slanted sides. Use the base and perpendicular height for the triangle's area, and the three sides for the perimeter.",
      ],
      figure: mathFigures.prismNet,
      examples: [
        {
          prompt:
            "A triangular prism has right-angled triangle ends with sides 6 cm, 8 cm and 10 cm, and the prism is 12 cm long. Find its surface area.",
          steps: [
            "Area of one triangle: 1/2 × 6 × 8 = 24 cm², so two triangles: 48 cm².",
            "Perimeter of the triangle: 6 + 8 + 10 = 24 cm.",
            "Rectangles: 24 × 12 = 288 cm².",
            "Total: 48 + 288 = 336.",
          ],
          answer: "336 cm²",
        },
        {
          prompt:
            "A prism has isosceles triangle ends with sides 5 cm, 5 cm and 6 cm and a perpendicular height of 4 cm. The prism is 10 cm long. Find its surface area.",
          steps: [
            "Area of one triangle: 1/2 × 6 × 4 = 12 cm², so two triangles: 24 cm².",
            "Perimeter: 5 + 5 + 6 = 16 cm.",
            "Rectangles: 16 × 10 = 160 cm².",
            "Total: 24 + 160 = 184.",
          ],
          answer: "184 cm²",
        },
      ],
    },
    {
      heading: "Area of irregular shapes using a square grid",
      paragraphs: [
        "For a shape with curved or uneven edges, there is no exact formula. We estimate the area by tracing the shape on a square grid, where each small square has a known area, such as 1 cm².",
        "Count the whole squares inside the shape. Then count the squares that are only partly covered, and treat two part squares as about one whole square. Estimated area = whole squares + part squares ÷ 2.",
        "The more finely the grid is divided, the closer the estimate is to the true area.",
        "Common mistake: counting every part square as a whole one, which makes the estimate too big, or ignoring them completely, which makes it too small.",
      ],
      figure: mathFigures.irregularGrid,
      examples: [
        {
          prompt:
            "The shape in the diagram is drawn on a grid where each small square is 1 cm². There are 19 whole squares (green) and 21 part squares (yellow). Estimate its area.",
          steps: [
            "Whole squares: 19, which is 19 cm².",
            "Part squares: 21, which count as about 21 ÷ 2 = 10.5 cm².",
            "Estimate: 19 + 10.5 = 29.5.",
          ],
          answer: "About 29.5 cm²",
        },
      ],
    },
    {
      heading: "Area in real life",
      paragraphs: [
        "Choose the right formula first: area of a flat shape, or surface area of a solid. Check the units, and change them if needed. 1 m² = 10,000 cm².",
        "Think about it: use the grid method to estimate the area of your palm, a leaf or the sole of your shoe, and compare your estimate with a friend's. Measuring tools and apps are also good practice.",
      ],
      examples: [
        {
          prompt:
            "A round table top has a radius of 70 cm. Find its area in m². Use π = 22/7.",
          steps: [
            "Area = 22/7 × 70 × 70 = 22 × 10 × 70 = 15,400 cm².",
            "Change to m²: 15,400 ÷ 10,000 = 1.54.",
          ],
          answer: "1.54 m²",
        },
        {
          prompt:
            "A closed cardboard box measures 40 cm by 30 cm by 20 cm. What area of cardboard is needed to make it, ignoring overlaps?",
          steps: [
            "lw = 40 × 30 = 1,200, lh = 40 × 20 = 800 and wh = 30 × 20 = 600.",
            "Surface area = 2(1,200 + 800 + 600) = 2 × 2,600 = 5,200.",
          ],
          answer: "5,200 cm²",
        },
      ],
    },
  ],
  curriculumSource: {
    title: "Kenya Institute of Curriculum Development (KICD)",
    label: "Mathematics Grade 8 Curriculum Design (revised April 2024)",
    url: "https://kicd.ac.ke/wp-content/uploads/2024/06/Mathematics-Grade-8-Design-Formatted-April-2024.pdf",
    note: "This lesson follows sub-strand 3.2 Area of the KICD design. The explanations, examples, diagrams and questions were written for this site and are not an official KICD publication.",
  },
  worksheet: {
    title: "Area — Practice Worksheet",
    instructions:
      "Use π = 22/7 unless a question says otherwise. Show every step and include units, then check your work with the answer key.",
    questions: [
      {
        prompt: "Find the area of a circle of radius 21 cm.",
        answer: "1,386 cm²",
        explanation: "A = πr² = 22/7 × 21 × 21 = 22 × 3 × 21 = 1,386.",
      },
      {
        prompt: "Find the area of a circle of diameter 14 cm.",
        answer: "154 cm²",
        explanation: "Radius = 7 cm. A = 22/7 × 7 × 7 = 154.",
      },
      {
        prompt: "Using π = 3.14, find the area of a circle of radius 10 cm.",
        answer: "314 cm²",
        explanation: "A = 3.14 × 10 × 10 = 314.",
      },
      {
        prompt: "A circle has an area of 616 cm². Find its radius.",
        answer: "14 cm",
        explanation: "r² = 616 × 7/22 = 196, so r = 14.",
      },
      {
        prompt: "Find the area of a sector of radius 14 cm and angle 90°.",
        answer: "154 cm²",
        explanation: "The circle's area is 616 cm². 90/360 = 1/4, and 616 ÷ 4 = 154.",
      },
      {
        prompt: "Find the area of a sector of radius 21 cm and angle 60°.",
        answer: "231 cm²",
        explanation: "The circle's area is 1,386 cm². 60/360 = 1/6, and 1,386 ÷ 6 = 231.",
      },
      {
        prompt: "Find the surface area of a cube of edge 8 cm.",
        answer: "384 cm²",
        explanation: "6a² = 6 × 8 × 8 = 384.",
      },
      {
        prompt: "Find the surface area of a cuboid 10 cm long, 6 cm wide and 5 cm high.",
        answer: "280 cm²",
        explanation: "lw = 60, lh = 50, wh = 30. 2(60 + 50 + 30) = 2 × 140 = 280.",
      },
      {
        prompt: "Find the surface area of a closed cylinder of radius 7 cm and height 15 cm.",
        answer: "968 cm²",
        explanation: "2πr(r + h) = 2 × 22/7 × 7 × (7 + 15) = 44 × 22 = 968.",
      },
      {
        prompt:
          "A triangular prism has right-angled triangle ends with sides 3 cm, 4 cm and 5 cm, and is 10 cm long. Find its surface area.",
        answer: "132 cm²",
        explanation:
          "Two triangles: 2 × (1/2 × 3 × 4) = 12 cm². Perimeter = 12 cm, so the rectangles are 12 × 10 = 120 cm². Total = 132 cm².",
      },
    ],
  },
  quizzes: [
    {
      id: "area",
      title: "Area Quiz",
      description:
        "Circles, sectors, surface areas of solids and irregular shapes. Use π = 22/7.",
      questions: [
        {
          prompt: "What is the area of a circle of radius 7 cm?",
          options: ["154 cm²", "44 cm²", "22 cm²", "49 cm²"],
          correctAnswer: 0,
          feedback: "A = πr² = 22/7 × 7 × 7 = 154 cm².",
        },
        {
          prompt: "In which units is area measured?",
          options: ["cm²", "cm", "cm³", "cm per second"],
          correctAnswer: 0,
          feedback: "Area is measured in square units, such as cm² or m².",
        },
        {
          prompt:
            "A circle has an area of 300 cm². What is the area of a semicircle (a sector of 180°) of the same circle?",
          options: ["150 cm²", "300 cm²", "75 cm²", "600 cm²"],
          correctAnswer: 0,
          feedback: "180/360 = 1/2, and half of 300 is 150 cm².",
        },
        {
          prompt: "What is the surface area of a cube with edge 3 cm?",
          options: ["54 cm²", "27 cm²", "18 cm²", "36 cm²"],
          correctAnswer: 0,
          feedback: "6a² = 6 × 3 × 3 = 54 cm².",
        },
        {
          prompt: "What is the surface area of a cuboid 5 cm by 4 cm by 3 cm?",
          options: ["94 cm²", "60 cm²", "47 cm²", "120 cm²"],
          correctAnswer: 0,
          feedback: "2(20 + 15 + 12) = 2 × 47 = 94 cm².",
        },
        {
          prompt: "Which formula gives the surface area of a cylinder that is open at the top?",
          options: ["πr² + 2πrh", "2πr² + 2πrh", "2πrh", "πr² + πrh"],
          correctAnswer: 0,
          feedback:
            "An open cylinder has one circular base (πr²) and the curved surface (2πrh).",
        },
        {
          prompt: "How many faces does a triangular prism have?",
          options: ["5", "6", "4", "3"],
          correctAnswer: 0,
          feedback: "It has 2 triangular ends and 3 rectangular sides, which makes 5 faces.",
        },
        {
          prompt:
            "A shape on a 1 cm² grid covers 30 whole squares and 10 part squares. What is the estimated area?",
          options: ["35 cm²", "40 cm²", "30 cm²", "45 cm²"],
          correctAnswer: 0,
          feedback: "Estimate = 30 + 10 ÷ 2 = 35 cm².",
        },
      ],
    },
  ],
};