import type { InteractiveLearningModule } from "../../types/subject";

export const reproductionInHumanBeingsModule: InteractiveLearningModule = {
  lessonTitle: "Reproduction in Human Beings",
  introduction:
    "Human reproduction involves reproductive systems, the menstrual cycle, fertilisation and care during pregnancy. This lesson also explains STI prevention in a clear, respectful way.",
  lessonGoals: [
    "Identify major reproductive organs and their functions",
    "Describe the menstrual cycle",
    "Explain fertilisation and implantation",
    "Describe basic antenatal care",
    "Explain prevention of sexually transmitted infections",
  ],
  lessonSections: [
    {
      heading: "Human reproductive systems",
      paragraphs: [
        "The ovaries produce ova (egg cells) and reproductive hormones. The fallopian tubes carry an ovum towards the uterus.",
        "The uterus is where an embryo implants and a fetus develops. The testes produce sperm and male reproductive hormones.",
        "Sperm are produced by the testes and carried through the sperm ducts. Puberty is the period when reproductive organs mature.",
      ],
    },
    {
      heading: "Menstrual cycle",
      paragraphs: [
        "The menstrual cycle is a repeated monthly process controlled mainly by hormones. Ovulation is release of an ovum from an ovary.",
        "If the lining of the uterus is not needed for pregnancy, it leaves the body as menstrual blood. The length and regularity of cycles vary.",
        "Menstruation is normal and should be managed with clean, suitable sanitary materials. Shame or poor hygiene should not prevent a learner from attending school.",
      ],
    },
    {
      heading: "Fertilisation and pregnancy",
      paragraphs: [
        "Fertilisation occurs when a sperm cell joins an ovum, usually in a fallopian tube.",
        "The fertilised cell divides and develops. Implantation is the attachment of the embryo to the lining of the uterus.",
        "Antenatal care includes medical check-ups, good nutrition, rest and avoiding harmful substances. Trained health professionals provide reliable guidance.",
      ],
    },
    {
      heading: "Prevention of STIs",
      paragraphs: [
        "Sexually transmitted infections can spread through sexual contact. Abstaining from sexual activity is the most reliable prevention.",
        "Correct condom use reduces risk for some infections but does not remove every risk. Avoid sharing needles and seek confidential medical advice if exposed.",
        "Learners should seek help from trusted adults or qualified health workers. Respect for consent and privacy is important.",
      ],
    },
  ],
  curriculumSource: {
    title: "Kenya Institute of Curriculum Development (KICD)",
    label: "Integrated Science Grade 8 Curriculum Design (revised April 2024)",
    url: "https://kicd.ac.ke/wp-content/uploads/2024/06/Integrated-Science-Grade-8-Design-Formatted-April-2024.pdf",
    note: "This lesson follows sub-strand 2.3 Reproduction in Human Beings of the KICD design. It provides age-appropriate educational information.",
  },
  worksheet: {
    title: "Reproduction in Human Beings — Practice Worksheet",
    instructions: "Use respectful language and answer using scientific terms.",
    questions: [
      { prompt: "Name the organ that produces ova.", answer: "The ovary.", explanation: "Ova are egg cells." },
      { prompt: "Name the organ where a fetus develops.", answer: "The uterus.", explanation: "The uterus is the womb." },
      { prompt: "What is ovulation?", answer: "Release of an ovum from an ovary.", explanation: "Ovulation is part of the menstrual cycle." },
      { prompt: "Where does fertilisation usually occur?", answer: "In a fallopian tube.", explanation: "A sperm joins an ovum there." },
      { prompt: "What is implantation?", answer: "Attachment of an embryo to the lining of the uterus.", explanation: "It follows fertilisation and division of the fertilised cell." },
      { prompt: "Give two examples of antenatal care.", answer: "Regular health check-ups and good nutrition.", explanation: "Rest and avoiding harmful substances are also important." },
      { prompt: "What is the most reliable way to prevent sexual transmission of STIs?", answer: "Abstinence.", explanation: "Avoiding sexual contact prevents exposure by that route." },
      { prompt: "Name one trusted source of STI advice.", answer: "A qualified health worker or confidential health clinic.", explanation: "Trained professionals can provide safe testing and treatment guidance." },
    ],
  },
  quizzes: [
    {
      id: "reproduction-in-human-beings",
      title: "Reproduction in Human Beings Quiz",
      description: "Reproductive systems, the menstrual cycle and STI prevention.",
      questions: [
        { prompt: "Where are ova produced?", options: ["Testes", "Ovaries", "Uterus", "Fallopian tubes"], correctAnswer: 1, feedback: "Ovaries produce ova." },
        { prompt: "Where does a fetus develop?", options: ["Ovary", "Uterus", "Sperm duct", "Fallopian tube"], correctAnswer: 1, feedback: "The uterus is the womb." },
        { prompt: "What is ovulation?", options: ["Release of an ovum", "Formation of sperm", "Implantation", "Menstruation"], correctAnswer: 0, feedback: "Ovulation releases an ovum from an ovary." },
        { prompt: "Fertilisation is:", options: ["Joining of sperm and ovum", "Release of menstrual blood", "Growth of an ovary", "Birth"], correctAnswer: 0, feedback: "Fertilisation joins sperm and ovum." },
        { prompt: "Implantation occurs in:", options: ["The lining of the uterus", "The ovary", "The testes", "The fallopian tube"], correctAnswer: 0, feedback: "The embryo attaches to the uterine lining." },
        { prompt: "Antenatal care includes:", options: ["Regular medical check-ups", "Skipping meals", "Using harmful substances", "Avoiding health workers"], correctAnswer: 0, feedback: "Antenatal care supports mother and fetus." },
        { prompt: "The most reliable prevention of sexual transmission of STIs is:", options: ["Abstinence", "Sharing clothes", "Avoiding exercise", "Using perfume"], correctAnswer: 0, feedback: "Abstinence prevents sexual transmission." },
        { prompt: "Who can provide confidential STI advice?", options: ["A qualified health worker", "Any advertisement", "An unknown online account", "A stranger"], correctAnswer: 0, feedback: "Qualified health workers provide reliable advice." },
      ],
    },
  ],
};
