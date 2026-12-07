export const FRAMEWORK_SUMMARY_URL = "/downloads/alfa-blue-financial-literacy-framework-summary.pdf";
// The supplied two-page summary is stored unchanged at the exact public path.
export const FRAMEWORK_SUMMARY_AVAILABLE = true;

export const gradeBands = [
  { grades: "K–2", ages: "Ages 5–8", minGrade: 0, maxGrade: 2, minAge: 5, maxAge: 8 },
  { grades: "Grades 3–5", ages: "Ages 8–11", minGrade: 3, maxGrade: 5, minAge: 8, maxAge: 11 },
  { grades: "Grades 6–8", ages: "Ages 11–14", minGrade: 6, maxGrade: 8, minAge: 11, maxAge: 14 },
  { grades: "Grades 9–12", ages: "Ages 14–18", minGrade: 9, maxGrade: 12, minAge: 14, maxAge: 18 },
] as const;

export const financialStages = [
  {
    band: gradeBands[0], title: "Money and choices",
    objective: "Understand what money is for and make thoughtful choices between alternatives.",
    principles: "Money as a medium of exchange; earning and spending; needs versus wants; scarcity and thoughtful choices.",
    practice: "Use a classroom shop or pocket-money game to choose between alternatives, set a small saving goal and explain a choice.",
  },
  {
    band: gradeBands[1], title: "Budgeting and saving",
    objective: "Plan simple budgets and see how everyday spending affects savings goals.",
    principles: "Income, expenses, simple budgets, delayed gratification, saving for goals, safe digital payments and basic bank-account concepts.",
    practice: "Plan a monthly allowance and compare prices, identifying how small recurring purchases affect savings.",
  },
  {
    band: gradeBands[2], title: "Growth and risk",
    objective: "Recognise how money grows over time and why higher returns carry greater uncertainty.",
    principles: "Simple versus compound interest, inflation and purchasing power, credit and borrowing costs, return versus risk, and financial scams.",
    practice: "Compare two savings scenarios using illustrative numbers and discuss why higher promised returns typically involve greater uncertainty.",
  },
  {
    band: gradeBands[3], title: "Investing and planning for independence",
    objective: "Grasp long-term investing concepts, distinguish investing from speculation and prepare realistic plans for income, spending, saving and long-term financial wellbeing.",
    principles: "Financial markets at a conceptual level; long-term investing, diversification, volatility, opportunity cost, fees and the distinction between investing and speculation. Education and career choices, income and taxes, emergency funds, debt management, insurance basics, long-term goals and financial wellbeing.",
    practice: "Prepare a realistic first-job budget and multi-year savings plan, testing alternative income and expense scenarios.",
  },
];

export const referenceFrameworks = [
  { label: "European Commission & OECD/INFE · 2023", logo: "/images/european-commission-logo.png", logoAlt: "European Commission", logoWidth: 1076, logoHeight: 387, href: "https://finance.ec.europa.eu/publications/commission-and-oecd-infe-publish-joint-framework-children-and-youth_en", title: "Financial Competence Framework for Children and Youth in the EU", text: "Our main source of learning outcomes by age. It also brings the cross-cutting themes of digital finance, sustainable finance, citizenship and entrepreneurship.", role: "Role: learning outcomes by age", benchmark: false },
  { label: "OECD/INFE · 2026", logo: "/images/oecd-logo.png", logoAlt: "OECD", logoWidth: 300, logoHeight: 200, href: "https://www.oecd.org/content/dam/oecd/en/publications/reports/2026/01/oecd-infe-toolkit-for-measuring-financial-literacy-inclusion-and-well-being-2026_6e8d9566/92f2d439-en.pdf", title: "Core Competencies Framework on Financial Literacy for Youth", text: "Shapes outcomes for older students across three groups: awareness and knowledge; skills and behaviour; and confidence, motivation and attitudes.", role: "Role: outcomes for ages 15–18", benchmark: false },
  { label: "OECD · PISA 2022", logo: "/images/pisa-oecd-logo.png", logoAlt: "PISA, OECD", logoWidth: 360, logoHeight: 234, href: "https://www.oecd.org/content/dam/oecd/en/publications/reports/2023/12/pisa-2022-results-volume-i_76772a36/53f23881-en.pdf", title: "PISA Financial Literacy Assessment Framework", text: "The international assessment of 15-year-olds. We use its four content areas, four thinking processes and four life contexts to design lessons and measure results.", role: "Role: assessment benchmark", benchmark: true },
];

export const pisaDimensions = [
  { title: "Content", label: "What students know", items: ["Money and transactions", "Planning and managing finances", "Risk and reward", "The financial landscape"], closing: "In our curriculum: Strands A–D" },
  { title: "Processes", label: "How students think", items: ["Identify financial information", "Analyse information in a financial context", "Evaluate financial issues", "Apply financial knowledge and understanding"], closing: "In our curriculum: the assessment rubric from Grade 6" },
  { title: "Contexts", label: "Where students apply it", items: ["Education and work", "Home and family", "Individual", "Societal"], closing: "In our curriculum: real-life settings for every lesson and project" },
];

export const curriculumStrands = [
  { letter: "A", name: "Money and transactions", question: "What is money, and how do I pay, earn and keep track of it?", crossCutting: false },
  { letter: "B", name: "Planning and managing finances", question: "How do I budget, save and plan for my goals?", crossCutting: false },
  { letter: "C", name: "Risk and reward", question: "How do I weigh risk, protect what I have and make money grow?", crossCutting: false },
  { letter: "D", name: "The financial landscape", question: "Who are the players, what are my rights and how do I avoid fraud?", crossCutting: false },
  { letter: "E", name: "Digital finance and safety", question: "How do I use digital money, apps and data safely?", crossCutting: true },
  { letter: "F", name: "Citizenship, entrepreneurship and sustainability", question: "How do my money choices affect others, and how can I create value?", crossCutting: true },
];
