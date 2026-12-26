import type { InteractiveLearningModule } from "../../types/subject";
import { mathFigures } from "./mathFigures";

// Sub-strand 4.4 Common Solids (Strand 4.0 Geometry) of the KICD Grade 8
// Mathematics design: identifying common solids, sketching nets of cubes,
// cuboids, cylinders, pyramids and cones, surface area from nets, distance
// between two points on the surface of a solid, and making models of hollow
// and compact solids. Explanations, examples, diagrams and questions are
// original. π is taken as 22/7 unless a question says otherwise.

const cubeNet = { svg: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 244 198\" width=\"244\" height=\"198\" font-family=\"Inter, system-ui, sans-serif\" font-size=\"13\" fill=\"#1f2937\"><rect x=\"30\" y=\"70\" width=\"46\" height=\"46\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"1.8\"/><rect x=\"76\" y=\"70\" width=\"46\" height=\"46\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"1.8\"/><rect x=\"122\" y=\"70\" width=\"46\" height=\"46\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"1.8\"/><rect x=\"168\" y=\"70\" width=\"46\" height=\"46\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"1.8\"/><rect x=\"76\" y=\"24\" width=\"46\" height=\"46\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"1.8\"/><rect x=\"76\" y=\"116\" width=\"46\" height=\"46\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"1.8\"/><text x=\"99\" y=\"51\" text-anchor=\"middle\" fill=\"#1f2937\" font-size=\"12\">top</text><text x=\"53\" y=\"97\" text-anchor=\"middle\" fill=\"#1f2937\" font-size=\"12\">left</text><text x=\"99\" y=\"97\" text-anchor=\"middle\" fill=\"#1f2937\" font-size=\"12\">front</text><text x=\"145\" y=\"97\" text-anchor=\"middle\" fill=\"#1f2937\" font-size=\"12\">right</text><text x=\"191\" y=\"97\" text-anchor=\"middle\" fill=\"#1f2937\" font-size=\"12\">back</text><text x=\"99\" y=\"143\" text-anchor=\"middle\" fill=\"#1f2937\" font-size=\"12\">bottom</text><text x=\"191\" y=\"62\" text-anchor=\"middle\" fill=\"#1f2937\" font-size=\"14\" font-style=\"italic\">a</text><line x1=\"168\" y1=\"67\" x2=\"214\" y2=\"67\" stroke=\"#1f2937\" stroke-width=\"1.2\" stroke-linecap=\"round\"/><text x=\"122\" y=\"188\" text-anchor=\"middle\" fill=\"#1f2937\" font-size=\"13\" font-weight=\"600\">6 squares of side a: surface area = 6a\u00b2</text></svg>", alt: "A net of a cube: six equal squares joined in a cross shape, labelled top, left, front, right, back and bottom." };
const pyramidNet = { svg: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 280 284\" width=\"280\" height=\"284\" font-family=\"Inter, system-ui, sans-serif\" font-size=\"13\" fill=\"#1f2937\"><polygon points=\"112,110 168,110 140,40\" fill=\"#e0ecff\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/><polygon points=\"112,166 168,166 140,236\" fill=\"#e0ecff\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/><polygon points=\"112,110 112,166 42,138\" fill=\"#e0ecff\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/><polygon points=\"168,110 168,166 238,138\" fill=\"#e0ecff\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/><rect x=\"112\" y=\"110\" width=\"56\" height=\"56\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"1.8\"/><text x=\"140\" y=\"142\" text-anchor=\"middle\" fill=\"#1f2937\" font-size=\"12\">base</text><line x1=\"140\" y1=\"40\" x2=\"140\" y2=\"110\" stroke=\"#94a3b8\" stroke-width=\"1.2\" stroke-dasharray=\"4 3\" stroke-linecap=\"round\"/><text x=\"146\" y=\"79\" text-anchor=\"start\" fill=\"#1f2937\" font-size=\"14\" font-style=\"italic\">l</text><text x=\"178\" y=\"169\" text-anchor=\"start\" fill=\"#1f2937\" font-size=\"14\" font-style=\"italic\">a</text><text x=\"140\" y=\"270\" text-anchor=\"middle\" fill=\"#1f2937\" font-size=\"13\" font-weight=\"600\">Surface area = a\u00b2 + 4 \u00d7 (\u00bd \u00d7 a \u00d7 l)</text></svg>", alt: "The net of a square-based pyramid: a square base with an isosceles triangle joined to each of its four sides. The slant height of a triangle is marked l and the base edge is marked a." };
const coneNet = { svg: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 300 212\" width=\"300\" height=\"212\" font-family=\"Inter, system-ui, sans-serif\" font-size=\"13\" fill=\"#1f2937\"><path d=\"M120,20 L43.9,44.7 A80,80 0 0 0 196.1,44.7 Z\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-linejoin=\"round\"/><circle cx=\"120\" cy=\"132\" r=\"32\" fill=\"#e0ecff\" stroke=\"#2563eb\" stroke-width=\"1.8\"/><line x1=\"120\" y1=\"20\" x2=\"120\" y2=\"100\" stroke=\"#94a3b8\" stroke-width=\"1.2\" stroke-dasharray=\"4 3\" stroke-linecap=\"round\"/><text x=\"126\" y=\"60\" text-anchor=\"start\" fill=\"#1f2937\" font-size=\"14\" font-style=\"italic\">l</text><line x1=\"120\" y1=\"132\" x2=\"152\" y2=\"132\" stroke=\"#1f2937\" stroke-width=\"1.3\" stroke-linecap=\"round\"/><text x=\"136\" y=\"127\" text-anchor=\"middle\" fill=\"#1f2937\" font-size=\"13\" font-style=\"italic\">r</text><text x=\"120\" y=\"38\" text-anchor=\"middle\" fill=\"#475569\" font-size=\"12\">curved surface</text><text x=\"120\" y=\"180\" text-anchor=\"middle\" fill=\"#16a34a\" font-size=\"12\">base</text><text x=\"238\" y=\"80\" text-anchor=\"start\" fill=\"#1f2937\" font-size=\"12\">arc length</text><text x=\"238\" y=\"96\" text-anchor=\"start\" fill=\"#1f2937\" font-size=\"12\" font-weight=\"600\">= 2\u03c0r</text><text x=\"150\" y=\"200\" text-anchor=\"middle\" fill=\"#1f2937\" font-size=\"13\" font-weight=\"600\">Total surface area = \u03c0rl + \u03c0r\u00b2</text></svg>", alt: "The net of a cone: a sector of a circle for the curved surface, with slant height l as its radius, and a circle of radius r for the base. The arc of the sector is as long as the circumference of the base." };


export const commonSolidsModule: InteractiveLearningModule = {
  lessonTitle: "Common Solids: Nets, Surface Area and Models",
  introduction:
    "Solids are all around us: a brick, a tin of milk, a dice, an ice-cream cone, a pyramid-shaped roof. In this lesson you will name common solids, sketch their nets, use the nets to work out surface areas, find distances along the surface of a solid, and plan models of hollow and compact solids.",
  lessonGoals: [
    "Identify common solids in the environment",
    "Sketch nets of cubes, cuboids, cylinders, pyramids and cones",
    "Work out the surface area of a solid from its net",
    "Find the distance between two points on the surface of a solid",
    "Plan and make models of hollow and compact solids",
  ],
  lessonSections: [
    {
      heading: "Common solids and their parts",
      paragraphs: [
        "A solid is a three-dimensional shape. Its flat surfaces are faces. Two faces meet along an edge, and edges meet at a corner called a vertex.",
        "A cube has 6 square faces, 12 edges and 8 vertices. A cuboid, such as a brick or a matchbox, has 6 rectangular faces, 12 edges and 8 vertices. A square-based pyramid has 5 faces, 8 edges and 5 vertices. A triangular prism has 5 faces, 9 edges and 6 vertices.",
        "A cylinder, such as a tin or a drum, has 2 flat circular faces and 1 curved surface. A cone, such as a funnel or a party hat, has 1 flat circular face, 1 curved surface and 1 vertex.",
        "For solids with flat faces only, faces + vertices − edges = 2. This is a quick way to check your counting. A hollow solid, such as a box or a pot, is a container that can hold things. A compact solid, such as a brick, is filled all the way through.",
        "Common mistake: counting the curved surface of a cylinder or cone as a flat face. Curved surfaces are not faces with straight edges, so we count them separately.",
      ],
      examples: [
        {
          prompt:
            "Name the solid for each object: (a) a brick, (b) a tin of beans, (c) a funnel, (d) a dice.",
          steps: [
            "(a) A brick has six rectangular faces: a cuboid.",
            "(b) A tin has two circles and a curved side: a cylinder.",
            "(c) A funnel narrows to a point: a cone.",
            "(d) A dice has six equal square faces: a cube.",
          ],
          answer: "(a) cuboid   (b) cylinder   (c) cone   (d) cube",
        },
        {
          prompt:
            "Count the faces, edges and vertices of a square-based pyramid and check with faces + vertices − edges = 2.",
          steps: [
            "Faces: 1 square base + 4 triangles = 5.",
            "Edges: 4 round the base + 4 sloping up to the top = 8.",
            "Vertices: 4 at the base corners + 1 at the top = 5.",
            "Check: 5 + 5 − 8 = 2.",
          ],
          answer: "5 faces, 8 edges and 5 vertices",
        },
      ],
    },
    {
      heading: "Nets of cubes and cuboids",
      paragraphs: [
        "A net is a flat pattern that you can cut out and fold to make a solid. Opening up a box and laying it flat shows its net.",
        "A cube has six equal squares in its net. There are several different arrangements that fold into a cube, and the cross shape is the most common one. A cuboid has three pairs of equal rectangles.",
        "To find the surface area from a net, work out the area of each piece and add them. The result is the same as the surface area formulas, since the net is the solid opened out.",
        "Common mistake: leaving out one or two pieces of the net. Count the pieces: a cube and a cuboid each need 6 faces.",
      ],
      figure: cubeNet,
      examples: [
        {
          prompt: "A cube has an edge of 4 cm. Find its surface area from its net.",
          steps: ["Each square has area 4 × 4 = 16 cm².", "The net has 6 squares: 6 × 16 = 96."],
          answer: "96 cm²",
        },
        {
          prompt: "Find the surface area of a cuboid 6 cm long, 4 cm wide and 3 cm high from its net.",
          steps: [
            "Two faces of 6 × 4 = 24 cm² (top and bottom): 48 cm².",
            "Two faces of 6 × 3 = 18 cm² (front and back): 36 cm².",
            "Two faces of 4 × 3 = 12 cm² (the ends): 24 cm².",
            "Total: 48 + 36 + 24 = 108.",
          ],
          answer: "108 cm²",
        },
      ],
    },
    {
      heading: "Nets of cylinders and cones",
      paragraphs: [
        "The net of a closed cylinder is a rectangle and two circles. The rectangle's length is the circumference of the circle, 2πr, and its height is h. Surface area = 2πr² + 2πrh.",
        "The net of a cone is a sector of a circle and one circle. The radius of the sector is the slant height l of the cone, which is the length along the sloping side. The arc of the sector has the same length as the circumference of the base. Curved surface = πrl. Total surface area = πrl + πr².",
        "Common mistake: using the vertical height of a cone instead of its slant height l in πrl. Check which one the question gives you.",
      ],
      figure: mathFigures.cylinderNet,
      examples: [
        {
          prompt: "Find the surface area of a closed cylinder with radius 14 cm and height 10 cm. Use π = 22/7.",
          steps: [
            "Surface area = 2πr(r + h) = 2 × 22/7 × 14 × (14 + 10).",
            "2 × 22/7 × 14 = 88, and 88 × 24 = 2,112.",
          ],
          answer: "2,112 cm²",
        },
        {
          prompt:
            "A cone has a base radius of 7 cm and a slant height of 25 cm. Find its total surface area. Use π = 22/7.",
          steps: [
            "Curved surface: πrl = 22/7 × 7 × 25 = 550 cm².",
            "Base: πr² = 22/7 × 7 × 7 = 154 cm².",
            "Total: 550 + 154 = 704.",
          ],
          answer: "704 cm²",
          figure: coneNet,
        },
        {
          prompt:
            "A hollow cone has no base. Its radius is 14 cm and its slant height is 20 cm. What area of material makes it? Use π = 22/7.",
          steps: ["Only the curved surface: πrl = 22/7 × 14 × 20.", "22/7 × 14 = 44, and 44 × 20 = 880."],
          answer: "880 cm²",
        },
      ],
    },
    {
      heading: "Nets of pyramids",
      paragraphs: [
        "The net of a square-based pyramid is a square (the base) with four identical triangles, one on each side. The height of each triangle, measured from the base edge to the top, is the slant height l.",
        "Each triangle has area 1/2 × a × l, where a is the base edge. So the surface area is a² + 4 × (1/2 × a × l) = a² + 2al.",
        "Common mistake: using the height of the pyramid, measured vertically from the base to the top, instead of the slant height l of the triangular faces.",
      ],
      figure: pyramidNet,
      examples: [
        {
          prompt:
            "A square-based pyramid has a base edge of 6 cm and a slant height of 5 cm. Find its surface area.",
          steps: [
            "Base: 6 × 6 = 36 cm².",
            "Each triangle: 1/2 × 6 × 5 = 15 cm², so four triangles: 60 cm².",
            "Total: 36 + 60 = 96.",
          ],
          answer: "96 cm²",
        },
        {
          prompt:
            "A square-based pyramid has a base edge of 10 cm and a slant height of 13 cm. Find its surface area using a² + 2al.",
          steps: ["a² = 100.", "2al = 2 × 10 × 13 = 260.", "Total: 100 + 260 = 360."],
          answer: "360 cm²",
        },
      ],
    },
    {
      heading: "Distance between two points on the surface",
      paragraphs: [
        "The shortest path between two points on a solid often has to stay on the surface, like an ant walking over a box. To find it, you can lay a piece of string along the surface from one point to the other, then straighten the string and measure it with a ruler.",
        "You can also open up the net so that the faces the path crosses lie flat, join the two points with a straight line, and measure it on the flat net.",
        "On a curved surface, the path may be longer than a straight line through the solid. For example, between two opposite points on the edge of a circle, the straight line through the middle is the diameter, but along the edge it is half the circumference.",
        "Common mistake: measuring straight through the inside of the solid instead of along its surface.",
      ],
      examples: [
        {
          prompt:
            "Two points are on opposite sides of the circular base of a cylinder of radius 14 cm, on its edge. How far is it from one to the other along the edge? Use π = 22/7.",
          steps: [
            "Half the circumference: πr = 22/7 × 14.",
            "22/7 × 14 = 44.",
            "Compare: straight across the middle is the diameter, 28 cm, which is shorter, but it is not along the surface.",
          ],
          answer: "44 cm along the edge",
        },
        {
          prompt:
            "On a cuboid 6 cm long, 4 cm wide and 3 cm high, an ant walks from one corner to the opposite corner along three edges. How far does it walk?",
          steps: ["It goes along the length, the width and the height.", "6 + 4 + 3 = 13."],
          answer: "13 cm (a path across the faces can be shorter, and you can find it by measuring on the net)",
        },
      ],
    },
    {
      heading: "Making models of solids",
      paragraphs: [
        "Hollow solids are containers, such as boxes, cylinders and pots. You can make them from card by drawing the net, adding small flaps (tabs) to the edges, cutting, folding and gluing. Compact solids, such as bricks, can be modelled in clay or soap.",
        "Before you cut, work out the area of card that you need, adding some extra for the tabs. Use scissors carefully, and use locally available materials such as used cartons responsibly.",
        "Project idea: find out how pots were moulded and decorated in different African communities, then make a clay pot or a model, and use the surface area to estimate how much decoration it would need.",
      ],
      examples: [
        {
          prompt:
            "You want to make a closed card box 8 cm long, 5 cm wide and 4 cm high. What area of card does the net need, not counting tabs?",
          steps: [
            "Top and bottom: 2 × (8 × 5) = 80 cm².",
            "Front and back: 2 × (8 × 4) = 64 cm².",
            "Two ends: 2 × (5 × 4) = 40 cm².",
            "Total: 80 + 64 + 40 = 184.",
          ],
          answer: "184 cm²",
        },
      ],
    },
    {
      heading: "Common solids in real life",
      paragraphs: [
        "Buildings, containers and tools are made from common solids. Knowing their surface areas helps us to estimate how much paint, cloth or metal is needed.",
        "Think about it: collect some solids from your home or school, such as a tin, a box and a funnel. Name each solid, sketch its net and estimate its surface area. Take care when opening up boxes and tins.",
      ],
      examples: [
        {
          prompt:
            "A tin of milk has a radius of 3.5 cm and a height of 10 cm. What area of paper is needed for its label, which covers the curved surface? Use π = 22/7.",
          steps: ["Curved surface: 2πrh = 2 × 22/7 × 3.5 × 10.", "2 × 22/7 × 3.5 = 22, and 22 × 10 = 220."],
          answer: "220 cm²",
        },
        {
          prompt:
            "A hut has a cone-shaped roof of radius 3.5 m and slant height 4 m. What area of thatch covers the roof? Use π = 22/7.",
          steps: ["Curved surface: πrl = 22/7 × 3.5 × 4.", "22/7 × 3.5 = 11, and 11 × 4 = 44."],
          answer: "44 m²",
        },
      ],
    },
  ],
  curriculumSource: {
    title: "Kenya Institute of Curriculum Development (KICD)",
    label: "Mathematics Grade 8 Curriculum Design (revised April 2024)",
    url: "https://kicd.ac.ke/wp-content/uploads/2024/06/Mathematics-Grade-8-Design-Formatted-April-2024.pdf",
    note: "This lesson follows sub-strand 4.4 Common Solids of the KICD design. The explanations, examples, diagrams and questions were written for this site and are not an official KICD publication. For the model-making tasks you need card, scissors and glue, so use them safely.",
  },
  worksheet: {
    title: "Common Solids — Practice Worksheet",
    instructions:
      "Use π = 22/7 unless a question says otherwise. Sketch the net if it helps, show every step, then check your work with the answer key.",
    questions: [
      {
        prompt: "How many faces, edges and vertices does a cuboid have?",
        answer: "6 faces, 12 edges and 8 vertices",
        explanation: "A cuboid has 6 rectangular faces. Check: 6 + 8 − 12 = 2.",
      },
      {
        prompt: "How many faces, edges and vertices does a square-based pyramid have?",
        answer: "5 faces, 8 edges and 5 vertices",
        explanation: "1 square base and 4 triangles; 4 base edges and 4 sloping edges; 4 base corners and 1 top.",
      },
      {
        prompt: "Find the surface area of a cube of edge 6 cm.",
        answer: "216 cm²",
        explanation: "6 faces of 6 × 6 = 36 cm²: 6 × 36 = 216.",
      },
      {
        prompt: "Find the surface area of a cuboid 10 cm by 6 cm by 4 cm.",
        answer: "248 cm²",
        explanation: "2(10 × 6 + 10 × 4 + 6 × 4) = 2(60 + 40 + 24) = 248.",
      },
      {
        prompt: "Find the surface area of a closed cylinder of radius 7 cm and height 20 cm.",
        answer: "1,188 cm²",
        explanation: "2πr(r + h) = 2 × 22/7 × 7 × 27 = 44 × 27 = 1,188.",
      },
      {
        prompt:
          "Find the total surface area of a cone with base radius 7 cm and slant height 25 cm.",
        answer: "704 cm²",
        explanation: "Curved: 22/7 × 7 × 25 = 550. Base: 154. Total: 704.",
      },
      {
        prompt:
          "A hollow cone has no base. Its radius is 14 cm and its slant height is 20 cm. Find the area of material used.",
        answer: "880 cm²",
        explanation: "πrl = 22/7 × 14 × 20 = 44 × 20 = 880.",
      },
      {
        prompt:
          "A square-based pyramid has a base edge of 6 cm and a slant height of 5 cm. Find its surface area.",
        answer: "96 cm²",
        explanation: "Base 36 + four triangles 4 × (1/2 × 6 × 5) = 36 + 60 = 96.",
      },
      {
        prompt:
          "Two points are at opposite ends of a diameter on the circular edge of a cylinder of radius 14 cm. How far is it between them along the edge?",
        answer: "44 cm",
        explanation: "Half the circumference: πr = 22/7 × 14 = 44.",
      },
      {
        prompt:
          "How much card is needed for a closed box 8 cm by 5 cm by 4 cm, not counting tabs?",
        answer: "184 cm²",
        explanation: "2(40 + 32 + 20) = 2 × 92 = 184.",
      },
    ],
  },
  quizzes: [
    {
      id: "common-solids",
      title: "Common Solids Quiz",
      description: "Solids, nets, surface area and distances on a surface.",
      questions: [
        {
          prompt: "How many faces does a cube have?",
          options: ["6", "8", "12", "4"],
          correctAnswer: 0,
          feedback: "A cube has 6 square faces (it has 12 edges and 8 vertices).",
        },
        {
          prompt: "Which solid has exactly one flat face and one vertex?",
          options: ["Cone", "Cylinder", "Cube", "Square-based pyramid"],
          correctAnswer: 0,
          feedback: "A cone has one flat circular face and a vertex at its tip. The pyramid has 5 faces.",
        },
        {
          prompt: "What is the net of a closed cylinder made of?",
          options: [
            "A rectangle and two circles",
            "A square and four triangles",
            "A sector and one circle",
            "Six squares",
          ],
          correctAnswer: 0,
          feedback: "The curved surface opens out into a rectangle, and the two flat ends are circles.",
        },
        {
          prompt: "What is the net of a cone made of?",
          options: [
            "A sector and a circle",
            "A rectangle and two circles",
            "Four triangles and a square",
            "Two triangles and three rectangles",
          ],
          correctAnswer: 0,
          feedback: "The curved surface opens out into a sector, and the base is a circle.",
        },
        {
          prompt: "What is the surface area of a cube of edge 3 cm?",
          options: ["54 cm²", "27 cm²", "18 cm²", "36 cm²"],
          correctAnswer: 0,
          feedback: "6 × 3 × 3 = 54 cm².",
        },
        {
          prompt:
            "What is the curved surface area of a cone with radius 7 cm and slant height 10 cm? Use π = 22/7.",
          options: ["220 cm²", "154 cm²", "44 cm²", "70 cm²"],
          correctAnswer: 0,
          feedback: "πrl = 22/7 × 7 × 10 = 220 cm².",
        },
        {
          prompt:
            "What is the surface area of a square-based pyramid with base edge 4 cm and slant height 6 cm?",
          options: ["64 cm²", "40 cm²", "96 cm²", "48 cm²"],
          correctAnswer: 0,
          feedback: "Base: 16. Four triangles: 4 × (1/2 × 4 × 6) = 48. Total: 64 cm².",
        },
        {
          prompt: "A brick is an example of which kind of solid?",
          options: ["A compact solid", "A hollow solid", "A net", "A pyramid"],
          correctAnswer: 0,
          feedback: "A brick is filled all the way through, so it is a compact solid.",
        },
      ],
    },
  ],
};