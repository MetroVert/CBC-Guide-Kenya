import type { SubjectContent } from "../../types/subject";
import { integratedScienceContent as outline } from "./mathematics";

// Grade 8 Integrated Science, organised by the strands and sub-strands of the
// KICD curriculum design (revised April 2024). The subject's name, colour and
// icon come from the existing outline; the topics, outcomes and FAQs below are
// written for this site. A topic only becomes a link once it has an entry in
// topicPages.ts.
export const integratedScienceContent: SubjectContent = {
  ...outline,
  description:
    "Grade 8 Integrated Science follows three strands set out by KICD: Mixtures, Elements and Compounds; Living Things and their Environment; and Force and Energy. Across 8 sub-strands, learners study elements, compounds, changes of matter and fire safety; cells, movement of materials and human reproduction; and energy transformation and pressure. Each topic here is being built as a short mini course with a lesson, a worksheet with answers, and a quiz.",
  outcomes: [
    "Use scientific knowledge and skills to make informed choices about careers in science",
    "Select, improvise and safely use simple scientific tools, apparatus and materials",
    "Explore, manage and conserve the environment for sustainable development",
    "Practise hygiene, sanitation and nutrition skills to promote good health",
    "Apply an understanding of body systems to promote and maintain good health",
    "Develop scientific inquiry and problem-solving skills through experiments and investigations",
    "Appreciate and apply science in everyday life",
  ],
  topics: [
    {
      title: "Elements and Compounds",
      strand: "Mixtures, Elements and Compounds",
      lessons: 18,
      description:
        "Relate atoms, elements, molecules and compounds, use symbols and word equations, and explore the uses of common elements.",
    },
    {
      title: "Physical and Chemical Changes",
      strand: "Mixtures, Elements and Compounds",
      lessons: 22,
      description:
        "Study particles in the three states of matter, melting and boiling points, and the difference between physical and chemical changes.",
    },
    {
      title: "Classes of Fire",
      strand: "Mixtures, Elements and Compounds",
      lessons: 20,
      description:
        "Learn the causes of fire, the fire triangle, how to control different classes of fire, and the dangers of fire.",
    },
    {
      title: "The Cell",
      strand: "Living Things and their Environment",
      lessons: 20,
      description:
        "Describe plant and animal cells under a light microscope, compare them, and work out magnification.",
    },
    {
      title: "Movement of Materials in and out of the Cell",
      strand: "Living Things and their Environment",
      lessons: 16,
      description:
        "Explain diffusion and osmosis, demonstrate them, and see their roles in living things.",
    },
    {
      title: "Reproduction in Human Beings",
      strand: "Living Things and their Environment",
      lessons: 18,
      description:
        "Outline the menstrual cycle and its challenges, fertilisation and implantation, and the prevention of common STIs.",
    },
    {
      title: "Transformation of Energy",
      strand: "Force and Energy",
      lessons: 20,
      description:
        "Identify forms and sources of energy, show energy transformations, and learn the related safety measures.",
    },
    {
      title: "Pressure",
      strand: "Force and Energy",
      lessons: 16,
      description:
        "Demonstrate pressure in solids and liquids and explore its everyday applications.",
    },
  ],
  notes: [],
  practiceSets: [],
  quizzes: [],
  downloads: [],
  videos: [],
  faqs: [
    {
      question: "What topics are covered in Grade 8 Integrated Science under CBC?",
      answer:
        "The KICD design has three strands: Mixtures, Elements and Compounds (elements and compounds, physical and chemical changes, classes of fire), Living Things and their Environment (the cell, movement of materials in and out of the cell, reproduction in human beings), and Force and Energy (transformation of energy and pressure).",
    },
    {
      question: "How is Grade 8 Integrated Science assessed under CBC?",
      answer:
        "Assessment is continuous and practical. The KICD design suggests methods such as experiments, investigations, projects, observations, model making, oral questions and written tests, and it describes performance in four levels: exceeds, meets, approaches and below expectations.",
    },
    {
      question: "Do I need a laboratory for Integrated Science?",
      answer:
        "Many activities use simple materials and can be done safely at school or at home with an adult's guidance. Always follow the safety notes in each lesson, and never handle fire, hot liquids or unknown chemicals alone.",
    },
    {
      question: "When will every topic be available?",
      answer:
        "Each of the 8 topics is being built as its own mini course, in the same order as the KICD design: a lesson, a worksheet with answers and a quiz. Topics marked “Lesson ready” are open now, and the rest are coming soon.",
    },
  ],
};