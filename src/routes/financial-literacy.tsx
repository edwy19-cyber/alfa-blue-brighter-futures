import { createFileRoute, Link } from "@tanstack/react-router";
import {
  BadgeCheck,
  BookOpen,
  Briefcase,
  Coins,
  FileText,
  GraduationCap,
  Landmark,
  LineChart,
  Phone,
  PiggyBank,
  ShieldCheck,
  Smartphone,
  TrendingUp,
  Trophy,
  User,
  Users,
  WalletCards,
} from "lucide-react";
import financialClassroom from "@/assets/financial-classroom.jpg";
import literacyStudents from "@/assets/financial-literacy-students.jpg";
import { CtaBand, InlineLink, PageCta, SectionHead } from "@/components/site/Blocks";
import { CurriculumFramework } from "@/components/site/CurriculumFramework";
import { FinancialSectionNav } from "@/components/site/FinancialSectionNav";
import { LogoBadgeImage } from "@/components/site/LogoBadgeImage";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { financialStages } from "@/content/financial-framework";
import { pageHead } from "@/content/site";

export const Route = createFileRoute("/financial-literacy")({
  head: () =>
    pageHead(
      "Youth Financial Literacy Education Programs",
      "Financial Literacy for Life: a K–12 financial literacy curriculum aligned to OECD/INFE and EU frameworks and benchmarked to PISA, with six strands across four grade bands.",
      "/financial-literacy",
    ),
  component: Page,
});

const gapStats = [
  {
    figure: "1 in 3",
    text: "adults worldwide are financially literate",
    source: "S&P Global FinLit Survey (World Bank, Gallup, GFLEC)",
    href: "https://gflec.org/initiatives/sp-global-finlit-survey-2/",
    graphic: "people",
  },
  {
    figure: "18%",
    text: "of 15-year-olds in OECD countries lack basic financial skills",
    source: "OECD PISA 2022 Results, Volume IV",
    href: "https://www.oecd.org/en/topics/sub-issues/student-financial-literacy.html",
    graphic: "bar",
  },
  {
    figure: "Age 7",
    text: "by which most children have formed core money habits",
    source: "University of Cambridge for the UK Money Advice Service, 2013",
    href: "https://www.yourmoney.com/investing/adult-money-habits-are-set-by-the-age-of-seven",
    graphic: "age",
  },
] as const;

const research = [
  {
    title: "Financial education works.",
    short: "Proven across 76 experiments in 33 countries.",
    text: "A meta-analysis of 76 randomised experiments with over 160,000 participants in 33 countries found that financial education improves both financial knowledge and behaviours such as saving, with effects similar to other successful education programmes.",
    source: "Kaiser, Lusardi, Menkhoff & Urban, 2022",
    href: "https://doi.org/10.1016/j.jfineco.2021.09.022",
    icon: BadgeCheck,
  },
  {
    title: "Greater lifetime wealth.",
    short: "Knowledge explains 30–40% of retirement-wealth inequality.",
    text: "Financial knowledge accounts for an estimated 30–40% of inequality in retirement wealth.",
    source: "Lusardi, Michaud & Mitchell, 2017",
    href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5445941",
    icon: TrendingUp,
  },
  {
    title: "Better decisions as young adults.",
    short: "Higher credit scores, fewer missed payments.",
    text: "After personal finance education became a high-school requirement in three US states, young adults had higher credit scores and lower loan delinquency than peers in comparable states.",
    source: "Brown, Collins, Schmeiser & Urban, US Federal Reserve, 2014",
    href: "https://www.federalreserve.gov/econres/feds/state-mandated-financial-education-and-the-credit-behavior-of-young-adults.htm",
    icon: WalletCards,
  },
  {
    title: "Smarter saving and borrowing.",
    short: "More saving and investing, less over-indebtedness.",
    text: "Financially literate adults are more likely to save, invest and diversify, to pay their credit cards in full, and less likely to become over-indebted.",
    source: "Klapper & Lusardi, 2020",
    href: "https://doi.org/10.1111/fima.12283",
    icon: PiggyBank,
  },
];

const inclusionChart = [
  { indicator: "Worldwide", earlier: 51, earlierLabel: "51% (2011)", now: 79 },
  {
    indicator: "Low- and middle-income countries",
    earlier: 42,
    earlierLabel: "42% (2011)",
    now: 75,
  },
  { indicator: "Women, low- and middle-income", earlier: 37, earlierLabel: "37% (2011)", now: 73 },
  {
    indicator: "Saved formally, low- and middle-income",
    earlier: 24,
    earlierLabel: "24% (2021)",
    now: 40,
  },
];

const literacyFirst = [
  {
    text: "Access without understanding leaves people exposed. Research across more than 140 economies found that only around half of adults in major emerging economies who use a credit card or borrow from a financial institution are financially literate.",
    source: "Klapper & Lusardi, 2020",
    href: "https://doi.org/10.1111/fima.12283",
  },
  {
    text: "Used well, financial services change lives. In Kenya, access to mobile money is estimated to have lifted around 2% of households out of extreme poverty, with the largest gains for households headed by women.",
    source: "Suri & Jack, Science, 2016",
    href: "https://www.science.org/doi/10.1126/science.aah5309",
  },
  {
    text: "Young people are already financial users. About 60% of 15-year-olds in OECD countries have a bank account or payment card, so learning to manage money safely cannot wait until adulthood.",
    source: "OECD PISA 2022",
    href: "https://www.oecd.org/en/topics/sub-issues/student-financial-literacy.html",
  },
];

const topics = [
  "Money management",
  "Saving",
  "Budgeting",
  "Compound growth",
  "Investing basics",
  "Risk awareness",
  "Long-term planning",
];
const sectionScroll = "scroll-mt-44 md:scroll-mt-52";

function GapGraphic({ type }: { type: (typeof gapStats)[number]["graphic"] }) {
  if (type === "people") {
    return (
      <div className="flex gap-2 text-primary" aria-hidden="true">
        {[0, 1, 2].map((item) => (
          <User key={item} className="size-9" fill={item === 0 ? "currentColor" : "none"} />
        ))}
      </div>
    );
  }
  if (type === "bar") {
    return (
      <div className="w-full" aria-hidden="true">
        <div className="h-3 w-full rounded-full bg-muted">
          <div className="h-full w-[18%] rounded-full bg-primary" />
        </div>
        <div className="mt-2 flex justify-between text-xs text-muted-foreground">
          <span>0%</span>
          <span>100%</span>
        </div>
      </div>
    );
  }
  return (
    <div className="w-full pt-3" aria-hidden="true">
      <div className="relative h-1 w-full bg-border">
        <span
          className="absolute top-1/2 size-4 -translate-y-1/2 rounded-full border-2 border-card bg-accent"
          style={{ left: `${(7 / 18) * 100}%` }}
        />
      </div>
      <div className="mt-3 flex justify-between text-xs text-muted-foreground">
        <span>Age 0</span>
        <span className="font-semibold text-primary">7</span>
        <span>18</span>
      </div>
    </div>
  );
}

function InclusionChart() {
  return (
    <div className="mt-10 border border-border bg-card p-6 md:p-8">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <h3 className="text-2xl">Adults with an account</h3>
        <div className="flex gap-4 text-xs text-muted-foreground">
          <span className="flex items-center gap-2">
            <span className="size-2 rounded-full bg-muted-foreground" />
            Earlier
          </span>
          <span className="flex items-center gap-2">
            <span className="size-2 rounded-full bg-primary" />
            2024
          </span>
        </div>
      </div>
      <div className="mt-8 space-y-7">
        {inclusionChart.map((row) => (
          <div key={row.indicator}>
            <div className="flex flex-wrap items-baseline justify-between gap-2 text-sm">
              <p className="font-medium">{row.indicator}</p>
              <p className="text-muted-foreground">
                <span>{row.earlierLabel}</span> <span aria-hidden="true">→</span>{" "}
                <strong className="text-primary">{row.now}%</strong>
                <span className="sr-only"> in 2024</span>
              </p>
            </div>
            <div
              className="relative mx-2 mt-4 h-5"
              role="img"
              aria-label={`${row.indicator}: ${row.earlierLabel} to ${row.now}% in 2024`}
            >
              <div className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-border" />
              <div
                className="absolute top-1/2 h-1 -translate-y-1/2 rounded-full bg-accent"
                style={{ left: `${row.earlier}%`, width: `${row.now - row.earlier}%` }}
              />
              <span
                className="absolute top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-muted-foreground"
                style={{ left: `${row.earlier}%` }}
              />
              <span
                className="absolute top-1/2 size-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-card bg-primary"
                style={{ left: `${row.now}%` }}
              />
            </div>
          </div>
        ))}
      </div>
      <div className="mt-4 flex justify-between text-xs text-muted-foreground" aria-hidden="true">
        <span>0%</span>
        <span>50%</span>
        <span>100%</span>
      </div>
      <p className="mt-6 text-xs text-muted-foreground">
        Source:{" "}
        <a
          href="https://www.worldbank.org/en/publication/globalfindex"
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-primary underline-offset-4 hover:underline"
        >
          World Bank, Global Findex Database 2025
        </a>{" "}
        (data for 2024)
      </p>
    </div>
  );
}

function Page() {
  return (
    <>
      <section id="financial-literacy-top" className="bg-deep scroll-mt-32">
        <div className="container-x grid items-center gap-12 py-16 md:grid-cols-2 md:py-24">
          <div className="fade-up">
            <p className="eyebrow">Initiative 02</p>
            <h1 className="mt-5 leading-[1.08]">Financial literacy as an essential life skill</h1>
            <p className="mt-6 max-w-2xl text-lg text-primary-foreground/75">
              Every student will manage money, whatever career they choose. Practical understanding
              should begin long before the first payslip.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg" variant="brand">
                <a href="#framework">See the curriculum</a>
              </Button>
              <Button asChild size="lg" variant="outline-light">
                <Link to="/contact/">Discuss a Collaboration</Link>
              </Button>
            </div>
          </div>
          <LogoBadgeImage
            src={financialClassroom}
            alt="Students taking part in a financial literacy lesson in a bright classroom"
            width={1200}
            height={912}
            eager
            imageClassName="aspect-[4/3]"
          />
        </div>
      </section>

      <FinancialSectionNav />

      <section id="overview" className={`section ${sectionScroll}`}>
        <div className="container-x grid items-center gap-14 md:grid-cols-2">
          <div>
            <SectionHead
              eyebrow="Financial Literacy for Life"
              title="Practical capabilities for every student"
            />
            <p className="mt-5 text-lg text-muted-foreground">
              An ALFA BLUE initiative that teaches age-appropriate money skills from Kindergarten to
              Grade 12. The goal: students leave school able to budget, save, borrow responsibly and
              understand basic investing.
            </p>
            <ul className="mt-7 flex flex-wrap gap-2" aria-label="Curriculum topics">
              {topics.map((topic) => (
                <li
                  key={topic}
                  className="rounded-full border border-border bg-secondary px-4 py-2 text-sm font-medium"
                >
                  {topic}
                </li>
              ))}
            </ul>
          </div>
          <LogoBadgeImage
            src={literacyStudents}
            alt="Secondary school students planning a budget together on a tablet"
            width={1024}
            height={768}
          />
        </div>
      </section>

      <section id="why" className={`section border-t border-border ${sectionScroll}`}>
        <div className="container-x">
          <SectionHead
            eyebrow="Why it matters"
            title="Money habits form early. Most people are never taught."
          />
          <div className="mt-12 grid gap-px bg-border md:grid-cols-3">
            {gapStats.map((stat) => (
              <Card
                key={stat.figure}
                className="flex flex-col rounded-none border-0 p-7 shadow-none"
              >
                <span className="font-display text-4xl text-brand">{stat.figure}</span>
                <p className="mt-3 min-h-12 text-sm font-medium">{stat.text}</p>
                <div className="mt-7">
                  <GapGraphic type={stat.graphic} />
                </div>
                <a
                  href={stat.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto pt-6 text-xs font-semibold uppercase tracking-wider text-primary underline-offset-4 hover:underline"
                >
                  {stat.source}
                </a>
              </Card>
            ))}
          </div>

          <div className="mt-10 grid gap-px bg-border md:grid-cols-2">
            {research.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="flex gap-4 bg-card p-6">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-sm bg-secondary text-primary">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <p className="text-sm leading-relaxed">
                    <strong>{item.title}</strong> {item.short}
                  </p>
                </div>
              );
            })}
          </div>

          <Accordion type="single" collapsible className="mt-8 border border-border bg-card px-6">
            <AccordionItem value="research" className="border-b-0">
              <AccordionTrigger className="text-base font-semibold">
                Read the research and sources
              </AccordionTrigger>
              <AccordionContent>
                <div className="grid gap-px bg-border md:grid-cols-2">
                  {research.map((item) => (
                    <div key={item.title} className="flex flex-col bg-card py-6 md:p-6">
                      <h3 className="font-sans text-lg font-semibold">{item.title}</h3>
                      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                        {item.text}
                      </p>
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-auto pt-5 text-xs font-semibold uppercase tracking-wider text-primary underline-offset-4 hover:underline"
                      >
                        {item.source}
                      </a>
                    </div>
                  ))}
                </div>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>

      <section id="inclusion" className={`section border-t border-border ${sectionScroll}`}>
        <div className="container-x">
          <SectionHead
            eyebrow="From literacy to inclusion"
            title="Access is growing fast. The know-how must grow with it."
            intro="Literacy is our mission; financial inclusion is the long-term outcome it makes possible."
          />
          <InclusionChart />
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <Card className="rounded-sm border-primary bg-primary p-8 text-primary-foreground shadow-none">
              <Smartphone className="size-8" aria-hidden="true" />
              <p className="mt-6 font-display text-4xl">1.3 billion</p>
              <p className="mt-3 text-sm leading-relaxed text-primary-foreground/80">
                adults still have no account; half of them live in just eight economies, including
                Egypt.
              </p>
            </Card>
            <Card className="rounded-sm p-8 shadow-none">
              <Phone className="size-8 text-primary" aria-hidden="true" />
              <p className="mt-6 font-display text-4xl text-brand">900 million</p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                adults without an account already own a mobile phone, a ready channel for digital
                financial services.
              </p>
            </Card>
          </div>
          <div className="mt-14 grid items-center gap-12 md:grid-cols-2">
            <Accordion type="single" collapsible className="border-y border-border">
              <AccordionItem value="literacy-first" className="border-b-0">
                <AccordionTrigger className="text-base font-semibold">
                  Why inclusion starts with literacy
                </AccordionTrigger>
                <AccordionContent>
                  <div className="space-y-6">
                    {literacyFirst.map((item) => (
                      <p key={item.source} className="text-muted-foreground">
                        {item.text}{" "}
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs font-semibold uppercase tracking-wider text-primary underline-offset-4 hover:underline"
                        >
                          {item.source}
                        </a>
                      </p>
                    ))}
                    <figure className="border-l-2 border-brand pl-5">
                      <blockquote className="font-display text-xl leading-relaxed">
                        &ldquo;Financial literacy is now also recognised as a life skill for the
                        21st century.&rdquo;
                      </blockquote>
                      <figcaption className="mt-4">
                        <a
                          href="https://www.oecd.org/en/publications/pisa-2022-results-volume-iv_5a849c2a-en/full-report/component-2.html"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs font-semibold uppercase tracking-wider text-primary underline-offset-4 hover:underline"
                        >
                          OECD, PISA 2022 Results, Volume IV (2024)
                        </a>
                      </figcaption>
                    </figure>
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
            <LogoBadgeImage
              src="/images/financial-inclusion-mobile-banking.jpg"
              alt="A teenage student and parent reviewing a mobile banking app together at home"
              width={1448}
              height={1086}
            />
          </div>
        </div>
      </section>

      <div className="section bg-secondary">
        <div className="container-x">
          <CurriculumFramework />
        </div>
      </div>

      <section id="pathway" className={`section ${sectionScroll}`}>
        <div className="container-x">
          <div className="grid items-center gap-12 md:grid-cols-2">
            <SectionHead
              eyebrow="Learning framework"
              title="Four stages that build step by step"
              intro="Each stage matches one grade band. Tap a stage for its principles and a practice activity."
            />
            <LogoBadgeImage
              src="/images/financial-pathway-budgeting-game.jpg"
              alt="Middle-school students playing a budgeting board game with guidance from their teacher"
              width={1672}
              height={941}
              imageClassName="aspect-video"
            />
          </div>
          <ol className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {financialStages.map((stage, index) => (
              <li key={stage.title} className="border border-border bg-card p-6">
                <div className="flex items-center justify-between gap-3">
                  <span className="eyebrow">{stage.band.grades}</span>
                  <span className="font-display text-3xl text-brand">0{index + 1}</span>
                </div>
                <h3 className="mt-4 text-xl">{stage.title}</h3>
                <p className="mt-3 text-sm font-medium leading-relaxed">{stage.objective}</p>
                <Accordion type="single" collapsible>
                  <AccordionItem value={`stage-${index}`} className="border-b-0">
                    <AccordionTrigger className="text-sm text-primary">
                      Principles and practice
                    </AccordionTrigger>
                    <AccordionContent>
                      <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                        Principles
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        {stage.principles}
                      </p>
                      <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-primary">
                        Practice
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        {stage.practice}
                      </p>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </li>
            ))}
          </ol>

          <div className="mt-14 border border-border bg-card p-8 md:p-10">
            <h3 className="text-2xl md:text-3xl">Advanced learning experiences</h3>
            <ul className="mt-8 grid gap-6 md:grid-cols-3">
              <li className="flex gap-4">
                <TrendingUp className="size-6 shrink-0 text-primary" aria-hidden="true" />
                <p className="text-sm">
                  <strong>Stock market simulations</strong> with real data, no real money.
                </p>
              </li>
              <li className="flex gap-4">
                <FileText className="size-6 shrink-0 text-primary" aria-hidden="true" />
                <p className="text-sm">
                  <strong>Real-world case studies</strong> of household and business decisions.
                </p>
              </li>
              <li className="flex gap-4">
                <Trophy className="size-6 shrink-0 text-primary" aria-hidden="true" />
                <p className="text-sm">
                  <strong>Competitions</strong> that reward sound reasoning, not just returns.
                </p>
              </li>
            </ul>
            <p className="mt-8 text-sm text-muted-foreground">
              The programme is educational only. It does not provide personal investment or
              financial advice, or recommend any specific securities, products or providers.
            </p>
          </div>
        </div>
      </section>

      <section
        id="delivery"
        className={`section border-t border-border bg-secondary ${sectionScroll}`}
      >
        <div className="container-x">
          <div className="grid items-center gap-12 md:grid-cols-2">
            <SectionHead
              eyebrow="Delivery"
              title="Who benefits and how it is delivered"
              intro="A structured programme for education partners, with flexible delivery through schools and community settings."
            />
            <LogoBadgeImage
              src="/images/boardroom-charts-review.jpg"
              alt="Education partners reviewing programme charts together in a boardroom"
              width={1672}
              height={941}
              imageClassName="aspect-[4/3]"
            />
          </div>
          <ul className="mt-14 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: "Schools",
                text: "A structured, age-appropriate curriculum that complements existing subjects.",
                icon: GraduationCap,
              },
              {
                title: "NGOs",
                text: "A ready framework to add to community and youth programmes.",
                icon: Users,
              },
              {
                title: "Banks and financial institutions",
                text: "A way to support financial education as part of CSR commitments.",
                icon: Landmark,
              },
              {
                title: "Corporate sponsors and foundations",
                text: "A clear, education-focused programme to fund through an NGO partner.",
                icon: Briefcase,
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.title} className="bg-card p-6">
                  <Icon className="size-6 text-primary" aria-hidden="true" />
                  <h3 className="mt-4 font-sans text-base font-semibold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
                </li>
              );
            })}
          </ul>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              {
                title: "In-school",
                text: "Taught within the timetable by trained teachers; needs school approval and teacher time.",
                color: "border-primary",
              },
              {
                title: "Community",
                text: "Delivered by an NGO partner with a venue, facilitators and a safeguarding policy.",
                color: "border-accent",
              },
              {
                title: "Blended",
                text: "Classroom sessions combined with digital activities; needs device access.",
                color: "border-brand",
              },
            ].map((item) => (
              <div key={item.title} className={`border-l-4 ${item.color} bg-card p-5`}>
                <h3 className="font-sans text-base font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{item.text}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 text-sm text-muted-foreground">
            This is an educational programme. It does not provide personal financial or investment
            advice.
          </p>
        </div>
      </section>

      <section id="faq" className={`section border-t border-border ${sectionScroll}`}>
        <div className="container-x">
          <SectionHead eyebrow="FAQ" title="Frequently asked questions" />
          <Accordion type="single" collapsible className="mt-10 max-w-3xl border-y border-border">
            {[
              {
                q: "Is this financial advice?",
                a: "No. It teaches general concepts and decision-making skills.",
              },
              {
                q: "Which ages are covered?",
                a: "All K–12 stages, with examples adapted to the local country and currency.",
              },
              {
                q: "Who delivers the lessons?",
                a: "Schools and NGO partners. ALFA BLUE designs and coordinates.",
              },
              {
                q: "How can a company support it?",
                a: (
                  <>
                    By funding an NGO delivery partner directly (
                    <InlineLink to="/how-sponsorship-works/">How Sponsorship Works</InlineLink>).
                  </>
                ),
              },
            ].map((item, index) => (
              <AccordionItem key={item.q} value={`faq-${index}`}>
                <AccordionTrigger className="text-base font-semibold">{item.q}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">{item.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <PageCta
        label="Explore Financial Literacy Partnerships"
        links={[
          { to: "/ai-coding-literacy/", label: "AI & Coding Literacy" },
          { to: "/partnerships/", label: "Partnerships & Impact" },
          { to: "/how-sponsorship-works/", label: "How Sponsorship Works" },
        ]}
      />

      <CtaBand
        title="Bring financial literacy to your students"
        text="We welcome conversations with schools, education and finance professionals, and sponsors."
      />
    </>
  );
}
