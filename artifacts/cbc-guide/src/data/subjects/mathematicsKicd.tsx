import type { SubjectContent } from "../../types/subject";

const MathIcon = (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
  </svg>
);

// Grade 8 Mathematics, organised by the strands and sub-strands of the KICD
// curriculum design (revised April 2024). Descriptions are written for this
// site. A topic only becomes a link once it has an entry in topicPages.ts.
export const mathematicsContent: SubjectContent = {
  slug: "mathematics",
  name: "Mathematics",
  tagline: "Grade 8 · Junior Secondary",
  colorKey: "blue",
  icon: MathIcon,
  description:
    "Grade 8 Mathematics follows five strands set out by KICD: Numbers, Algebra, Measurements, Geometry, and Data Handling and Probability. Across 16 sub-strands, learners work with integers, fractions and decimals, ratios and percentages, algebra, circles, area and money, constructions, graphs and solids, and finally data and probability. Each topic here is being built as a short mini course with a lesson, a worksheet with answers, and a quiz.",
  outcomes: [
    "Work with integers, fractions, decimals, squares and square roots to solve everyday problems",
    "Use rates, ratios, proportions and percentages to compare, share and measure change",
    "Simplify and factorise algebraic expressions and solve linear equations in two unknowns",
    "Find circumferences, areas and surface areas, and solve money problems such as interest and hire purchase",
    "Construct geometric figures, plot graphs, make scale drawings and describe common solids",
    "Collect, represent and interpret data, and describe chance using probability",
  ],
  topics: [
    {
      title: "Integers",
      strand: "Numbers",
      lessons: 6,
      description:
        "Read, show and compare positive and negative whole numbers on a number line, and add and subtract them.",
    },
    {
      title: "Fractions",
      strand: "Numbers",
      lessons: 6,
      description:
        "Find reciprocals of fractions and work out combined operations on fractions in everyday problems.",
    },
    {
      title: "Decimals",
      strand: "Numbers",
      lessons: 8,
      description:
        "Convert between fractions and decimals, work with recurring decimals, and round, estimate and use standard form.",
    },
    {
      title: "Squares and Square Roots",
      strand: "Numbers",
      lessons: 6,
      description:
        "Find squares and square roots using tables and a calculator, and use them in real situations.",
    },
    {
      title: "Rates, Ratio, Proportions and Percentages",
      strand: "Numbers",
      lessons: 14,
      description:
        "Work out rates, compare and share quantities in ratios, solve proportion problems and find percentage change.",
    },
    {
      title: "Algebraic Expressions",
      strand: "Algebra",
      lessons: 6,
      description:
        "Factorise and simplify algebraic expressions, work with algebraic fractions and substitute values.",
    },
    {
      title: "Linear Equations",
      strand: "Algebra",
      lessons: 7,
      description:
        "Form and solve linear equations in two unknowns using substitution and elimination.",
    },
    {
      title: "Circles",
      strand: "Measurements",
      lessons: 5,
      description:
        "Work out the circumference of a circle, the length of an arc and the perimeter of a sector.",
    },
    {
      title: "Area",
      strand: "Measurements",
      lessons: 10,
      description:
        "Find the area of circles and sectors, the surface area of solids, and estimate the area of irregular shapes.",
    },
    {
      title: "Money",
      strand: "Measurements",
      lessons: 9,
      description:
        "Work with simple and compound interest, appreciation, depreciation and hire purchase.",
    },
    {
      title: "Geometrical Constructions",
      strand: "Geometry",
      lessons: 12,
      description:
        "Construct parallel and perpendicular lines, divide a line, and draw polygons and circles linked to triangles.",
    },
    {
      title: "Coordinates and Graphs",
      strand: "Geometry",
      lessons: 14,
      description:
        "Plot points, draw linear graphs and solve simultaneous equations using graphs.",
    },
    {
      title: "Scale Drawing",
      strand: "Geometry",
      lessons: 14,
      description:
        "Convert between actual and scale lengths, read linear scales and make scale drawings.",
    },
    {
      title: "Common Solids",
      strand: "Geometry",
      lessons: 16,
      description:
        "Sketch nets of solids, find their surface areas and make models of hollow and compact solids.",
    },
    {
      title: "Data Representation and Interpretation",
      strand: "Data Handling and Probability",
      lessons: 10,
      description:
        "Draw and read bar graphs and line graphs, and find the mode, mean and median of data.",
    },
    {
      title: "Probability",
      strand: "Data Handling and Probability",
      lessons: 7,
      description:
        "Describe chance events and write experimental probabilities as fractions, decimals or percentages.",
    },
  ],
  notes: [],
  practiceSets: [],
  quizzes: [],
  downloads: [],
  videos: [],
  faqs: [
    {
      question: "What topics are covered in Grade 8 Mathematics under CBC?",
      answer:
        "The KICD design groups Grade 8 Mathematics into five strands: Numbers (integers, fractions, decimals, squares and square roots, rates, ratio, proportions and percentages), Algebra (algebraic expressions and linear equations), Measurements (circles, area and money), Geometry (constructions, coordinates and graphs, scale drawing and common solids), and Data Handling and Probability.",
    },
    {
      question: "How is Grade 8 Mathematics assessed under CBC?",
      answer:
        "Assessment is mostly continuous. The KICD design suggests a mix of class activities, written tests and take-home assignments, and it describes performance in four levels: exceeds expectations, meets expectations, approaches expectations and below expectations.",
    },
    {
      question: "Do I need a calculator for Grade 8 Mathematics?",
      answer:
        "A calculator is part of a few topics, such as squares and square roots and money calculations, but most topics still depend on clear written working. Use a calculator to check your answers, not to replace the method.",
    },
    {
      question: "When will every topic be available?",
      answer:
        "Each of the 16 topics is being built as its own mini course, in the same order as the KICD design: a lesson, a worksheet with answers and a quiz. Topics marked “Lesson ready” are open now, and the rest are coming soon.",
    },
  ],
};