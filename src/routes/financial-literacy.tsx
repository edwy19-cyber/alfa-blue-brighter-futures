import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Briefcase,
  FileText,
  GraduationCap,
  Landmark,
  TrendingUp,
  Trophy,
  Users,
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
