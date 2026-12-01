import type { InteractiveLearningModule } from "../../types/subject";

// Sub-strand 3.1 Circles (Strand 3.0 Measurements) of the KICD Grade 8
// Mathematics design: circumference, arc length and the perimeter of a
// sector. Explanations, examples and questions are original. Unless a
// question says otherwise, π is taken as 22/7.
export const circlesModule: InteractiveLearningModule = {
  lessonTitle: "Circles: Circumference, Arc Length and Perimeter of a Sector",
  introduction:
    "Wheels, coins, plates, clocks and round tanks are all circles, and sometimes we only need part of one, such as a slice of a round cake. In this lesson you will find the circumference of a circle, the length of an arc, and the perimeter of a sector.",
  lessonGoals: [
    "Name the parts of a circle and use the value of π",
    "Work out the circumference of a circle",
    "Work out the length of an arc of a circle",
    "Work out the perimeter of a sector of a circle",
    "Apply circles to real-life problems",
  ],
  lessonSections: [
    {
      heading: "Parts of a circle and the value of π",
      paragraphs: [
        "The centre is the middle point of a circle. The radius (r) is the distance from the centre to the edge. The diameter (d) goes across the circle through the centre, so d = 2r. The circumference is the distance all the way round the edge, and it is the perimeter of the circle.",
        "An arc is part of the circumference. A sector is the region between two radii and the arc between them, like a slice of cake.",
        "For every circle, the circumference divided by the diameter is the same number. We call it π (pi). Its value is about 3.14, or the fraction 22/7. Use 22/7 when the radius or diameter is a multiple of 7, because the 7 cancels, and use 3.14 otherwise. Your question or teacher will say which value to use. In this lesson we take π = 22/7 unless we say otherwise.",
        "Common mistake: mixing up the radius and the diameter. Check which one you are given before you start.",
      ],
    },
    {
      heading: "Circumference of a circle",
      paragraphs: [
        "Circumference: C = πd, or C = 2πr, because d = 2r.",
        "To find the radius or diameter from a known circumference, work backwards: d = C ÷ π, or r = C ÷ 2π.",
        "Common mistake: using the diameter in the formula 2πr. In 2πr the number must be the radius.",
      ],
      examples: [
        {
          prompt: "Find the circumference of a circle with diameter 14 cm. Use π = 22/7.",
          steps: [
            "C = πd = 22/7 × 14.",
            "14 ÷ 7 = 2, and 22 × 2 = 44.",
          ],
          answer: "44 cm",
        },
        {
          prompt: "Find the circumference of a circle with radius 5 cm. Use π = 3.14.",
          steps: [
            "C = 2πr = 2 × 3.14 × 5.",
            "2 × 5 = 10, and 3.14 × 10 = 31.4.",
          ],
          answer: "31.4 cm",
        },
        {
          prompt:
            "A circular garden has a radius of 21 m. What length of fencing goes round it once? Use π = 22/7.",
          steps: [
            "C = 2πr = 2 × 22/7 × 21.",
            "21 ÷ 7 = 3, so 2 × 22 × 3 = 132.",
          ],
          answer: "132 m",
        },
        {
          prompt:
            "The circumference of a circle is 88 cm. Find its radius. Use π = 22/7.",
          steps: [
            "C = 2πr, so r = C ÷ 2π = 88 ÷ (2 × 22/7).",
            "2 × 22/7 = 44/7, so r = 88 × 7/44.",
            "88 ÷ 44 = 2, and 2 × 7 = 14.",
          ],
          answer: "14 cm",
        },
      ],
    },
    {
      heading: "Length of an arc",
      paragraphs: [
        "An arc is a fraction of the whole circumference. If the angle at the centre is θ degrees, the arc is θ/360 of the circle.",
        "Arc length = θ/360 × 2πr.",
        "Cut-outs help here: a semicircle is half a circle (180°), a quarter of a circle is 90°, and so on. Each arc is the same fraction of the circumference as its angle is of 360°.",
        "Common mistake: using the radius where the formula needs the circumference. First find the circumference, or write 2πr in the formula, then multiply by the fraction.",
      ],
      examples: [
        {
          prompt:
            "Find the length of the arc of a semicircle with radius 7 cm. Use π = 22/7.",
          steps: [
            "Circumference: 2 × 22/7 × 7 = 44 cm.",
            "A semicircle is 180/360 = 1/2 of the circle: 1/2 × 44 = 22 cm.",
          ],
          answer: "22 cm",
        },
        {
          prompt:
            "Find the length of the arc for a 90° angle in a circle of radius 14 cm. Use π = 22/7.",
          steps: [
            "Circumference: 2 × 22/7 × 14 = 88 cm.",
            "90/360 = 1/4, so the arc is 1/4 × 88 = 22 cm.",
          ],
          answer: "22 cm",
        },
        {
          prompt:
            "Find the length of the arc for a 60° angle in a circle of radius 21 cm. Use π = 22/7.",
          steps: [
            "Circumference: 2 × 22/7 × 21 = 132 cm.",
            "60/360 = 1/6, so the arc is 1/6 × 132 = 22 cm.",
          ],
          answer: "22 cm",
        },
      ],
    },
    {
      heading: "Perimeter of a sector",
      paragraphs: [
        "A sector is bounded by an arc and two radii. So the perimeter of a sector is the arc length plus two radii.",
        "Perimeter of a sector = arc length + 2r.",
        "Common mistake: giving only the arc length. The straight edges of the sector, the two radii, are part of its perimeter.",
      ],
      examples: [
        {
          prompt:
            "Find the perimeter of a sector with radius 7 cm and angle 90°. Use π = 22/7.",
          steps: [
            "Circumference: 2 × 22/7 × 7 = 44 cm.",
            "Arc: 90/360 × 44 = 11 cm.",
            "Perimeter = arc + 2 radii = 11 + 14 = 25 cm.",
          ],
          answer: "25 cm",
        },
        {
          prompt:
            "Find the perimeter of a sector with radius 21 cm and angle 120°. Use π = 22/7.",
          steps: [
            "Circumference: 2 × 22/7 × 21 = 132 cm.",
            "Arc: 120/360 × 132 = 1/3 × 132 = 44 cm.",
            "Perimeter = 44 + 2 × 21 = 44 + 42 = 86 cm.",
          ],
          answer: "86 cm",
        },
      ],
    },
    {
      heading: "Circles in real life",
      paragraphs: [
        "Circles and parts of circles appear in wheels, round tanks, windows, clocks and tools. Read the problem carefully, decide whether you need a whole circumference, an arc or a sector, and include the units in your answer.",
        "Think about it: use a string and a ruler to measure the circumference and diameter of a plate, a cup and a bicycle wheel, then divide the circumference by the diameter for each. What number do you get close to every time? You can also cut a sector out of locally available material, such as cardboard, and make a useful object from it. Please cut safely and responsibly.",
      ],
      examples: [
        {
          prompt:
            "A bicycle wheel has a diameter of 70 cm. How far does the bicycle travel in 100 turns of the wheel? Give the answer in metres. Use π = 22/7.",
          steps: [
            "One turn covers the circumference: 22/7 × 70 = 220 cm.",
            "100 turns: 100 × 220 = 22,000 cm.",
            "Change to metres: 22,000 ÷ 100 = 220 m.",
          ],
          answer: "220 m",
        },
        {
          prompt:
            "A semicircular window has a radius of 28 cm. Find the length of the frame around its edge, including the straight bottom edge. Use π = 22/7.",
          steps: [
            "Curved part: half the circumference = 1/2 × 2 × 22/7 × 28 = 22/7 × 28 = 88 cm.",
            "Straight edge (the diameter): 2 × 28 = 56 cm.",
            "Total: 88 + 56 = 144 cm.",
          ],
          answer: "144 cm",
        },
        {
          prompt:
            "A farmer fences a circular field of radius 35 m with 3 rows of wire. What length of wire is needed? Use π = 22/7.",
          steps: [
            "Circumference: 2 × 22/7 × 35 = 220 m.",
            "3 rows: 3 × 220 = 660 m.",
          ],
          answer: "660 m",
        },
      ],
    },
  ],
  curriculumSource: {
    title: "Kenya Institute of Curriculum Development (KICD)",
    label: "Mathematics Grade 8 Curriculum Design (revised April 2024)",
    url: "https://kicd.ac.ke/wp-content/uploads/2024/06/Mathematics-Grade-8-Design-Formatted-April-2024.pdf",
    note: "This lesson follows sub-strand 3.1 Circles of the KICD design. The explanations, examples and questions were written for this site and are not an official KICD publication.",
  },
  worksheet: {
    title: "Circles — Practice Worksheet",
    instructions:
      "Use π = 22/7 unless a question says otherwise. Show every step and include units, then check your work with the answer key.",
    questions: [
      {
        prompt: "Find the circumference of a circle with diameter 21 cm.",
        answer: "66 cm",
        explanation: "C = πd = 22/7 × 21 = 22 × 3 = 66 cm.",
      },
      {
        prompt: "Find the circumference of a circle with radius 14 cm.",
        answer: "88 cm",
        explanation: "C = 2πr = 2 × 22/7 × 14 = 2 × 22 × 2 = 88 cm.",
      },
      {
        prompt: "The circumference of a circle is 176 cm. Find its radius.",
        answer: "28 cm",
        explanation:
          "r = C ÷ 2π = 176 ÷ (44/7) = 176 × 7/44 = 4 × 7 = 28 cm.",
      },
      {
        prompt:
          "Using π = 3.14, find the circumference of a circle with diameter 10 cm.",
        answer: "31.4 cm",
        explanation: "C = πd = 3.14 × 10 = 31.4 cm.",
      },
      {
        prompt:
          "Find the length of the arc for a 90° angle in a circle of radius 28 cm.",
        answer: "44 cm",
        explanation:
          "Circumference = 2 × 22/7 × 28 = 176 cm. The arc is 90/360 = 1/4 of it: 176 ÷ 4 = 44 cm.",
      },
      {
        prompt:
          "Find the length of the arc for a 45° angle in a circle of radius 14 cm.",
        answer: "11 cm",
        explanation:
          "Circumference = 88 cm. 45/360 = 1/8, so the arc is 88 ÷ 8 = 11 cm.",
      },
      {
        prompt: "Find the perimeter of a sector with radius 14 cm and angle 90°.",
        answer: "50 cm",
        explanation:
          "Arc = 1/4 × 88 = 22 cm. Perimeter = 22 + 2 × 14 = 22 + 28 = 50 cm.",
      },
      {
        prompt: "Find the perimeter of a sector with radius 35 cm and angle 72°.",
        answer: "114 cm",
        explanation:
          "Circumference = 2 × 22/7 × 35 = 220 cm. 72/360 = 1/5, so the arc = 44 cm. Perimeter = 44 + 2 × 35 = 44 + 70 = 114 cm.",
      },
      {
        prompt:
          "A wheel has a diameter of 56 cm. How far does it travel in 50 turns? Give the answer in metres.",
        answer: "88 m",
        explanation:
          "One turn = 22/7 × 56 = 176 cm. 50 turns = 8,800 cm = 88 m.",
      },
      {
        prompt:
          "A semicircular flower bed has a straight edge of 28 m (its diameter). Find the total length of its border, curved edge and straight edge together.",
        answer: "72 m",
        explanation:
          "Curved edge = 1/2 × 22/7 × 28 = 44 m. Straight edge = 28 m. Total = 44 + 28 = 72 m.",
      },
    ],
  },
  quizzes: [
    {
      id: "circles",
      title: "Circles Quiz",
      description:
        "Circumference, arc length and the perimeter of a sector. Use π = 22/7.",
      questions: [
        {
          prompt: "What is the circumference of a circle with radius 7 cm?",
          options: ["44 cm", "22 cm", "154 cm", "14 cm"],
          correctAnswer: 0,
          feedback: "C = 2πr = 2 × 22/7 × 7 = 44 cm.",
        },
        {
          prompt: "What is the circumference of a circle with diameter 35 cm?",
          options: ["110 cm", "220 cm", "77 cm", "55 cm"],
          correctAnswer: 0,
          feedback: "C = πd = 22/7 × 35 = 22 × 5 = 110 cm.",
        },
        {
          prompt: "A circle has circumference 132 cm. What is its radius?",
          options: ["21 cm", "42 cm", "66 cm", "14 cm"],
          correctAnswer: 0,
          feedback:
            "r = C ÷ 2π = 132 × 7/44 = 3 × 7 = 21 cm.",
        },
        {
          prompt:
            "An arc with an angle of 90° at the centre is what fraction of the circumference?",
          options: ["1/4", "1/2", "1/3", "1/8"],
          correctAnswer: 0,
          feedback: "90/360 = 1/4.",
        },
        {
          prompt: "What is the length of the arc for a 60° angle in a circle of radius 21 cm?",
          options: ["22 cm", "44 cm", "11 cm", "66 cm"],
          correctAnswer: 0,
          feedback:
            "Circumference = 132 cm. 60/360 = 1/6, and 132 ÷ 6 = 22 cm.",
        },
        {
          prompt: "The perimeter of a sector is:",
          options: [
            "the arc length plus two radii",
            "the arc length only",
            "the arc length plus one radius",
            "the area of the sector",
          ],
          correctAnswer: 0,
          feedback:
            "A sector is bounded by an arc and two radii, so its perimeter is the arc plus 2r.",
        },
        {
          prompt:
            "What is the perimeter of a sector with radius 14 cm and angle 90°?",
          options: ["50 cm", "22 cm", "36 cm", "72 cm"],
          correctAnswer: 0,
          feedback:
            "Arc = 1/4 × 88 = 22 cm. Perimeter = 22 + 2 × 14 = 50 cm.",
        },
        {
          prompt:
            "A wheel with a diameter of 70 cm turns 10 times. How far does it travel?",
          options: ["22 m", "2.2 m", "220 m", "7 m"],
          correctAnswer: 0,
          feedback:
            "One turn = 22/7 × 70 = 220 cm. 10 turns = 2,200 cm = 22 m.",
        },
      ],
    },
  ],
};