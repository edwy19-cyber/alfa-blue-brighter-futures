import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { CtaBand, Faq, LabelledList, NumberedList, PageCta, SectionHead, TextBlock } from "@/components/site/Blocks";
import { pageHead } from "@/content/site";

export const Route = createFileRoute("/partnerships")({
  head: () =>
    pageHead(
      "Education Partnerships for NGOs & Sponsors",
      "Partner with ALFA BLUE to develop AI, coding and financial literacy initiatives through collaboration with NGOs, foundations, schools and sponsors.", "/partnerships"
    ),
  component: Page,
});

const partners = [
  {
    title: "NGOs",
    profile: "Community and youth organisations, local and international, with trusted relationships in the communities they serve and a mission to widen access to quality education.",
    offer: "A certified curriculum, educator training and programme coordination, so their reach becomes structured, high-quality learning.",
    enquiry: "NGO partnership",
  },
  {
    title: "Foundations & development organisations",
    profile: "Philanthropic foundations, development agencies and multilateral programmes focused on education, digital inclusion, youth employability or gender equity.",
    offer: "Programmes designed with clear objectives and quality standards from the outset, with transparent reporting.",
    enquiry: "Funding & sponsorship",
  },
  {
    title: "CSR & ESG teams",
    profile: "Companies whose social-impact, ESG or community-investment strategy includes education, digital skills or financial literacy, often in the markets where they operate.",
    offer: "Credible, certified initiatives aligned with corporate commitments and the UN Sustainable Development Goals (SDG 4, Quality Education).",
    enquiry: "Funding & sponsorship",
  },
  {
    title: "Schools & education authorities",
    profile: "Public and private schools, school networks and ministries or regional authorities seeking to introduce or strengthen digital and financial literacy.",
    offer: "Practical integration options (in-timetable, after-school or blended), teacher training and age-appropriate learning pathways.",
    enquiry: "Schools",
  },
];

const pathway = [
  { title: "Needs assessment", text: "Understand the community, existing provision, infrastructure and learner needs." },
  { title: "Programme design", text: "Select curriculum, delivery model, educator training and quality standards." },
  { title: "Funding", text: "Structure sponsorship, philanthropic or institutional funding for the programme." },
  { title: "Delivery", text: "Implement through authorised partners, with coordination and quality oversight." },
  { title: "Partner reporting", text: "Delivery partners report on their programmes directly to their own sponsors." },
  { title: "Scale & refine", text: "Use evidence to improve the programme and extend it to new communities." },
];

function Page() {
  return (
    <>
      <section className="bg-deep">
        <div className="container-x grid items-center gap-12 py-16 md:py-24 md:grid-cols-[1.05fr_1fr]">
          <div className="fade-up">
            <p className="eyebrow">Partnerships & Impact</p>
            <h1 className="mt-5 max-w-4xl text-4xl leading-[1.08] md:text-6xl">Working together to build the skills that lead to inclusion</h1>
            <p className="mt-6 max-w-2xl text-lg text-primary-foreground/75">The approach below describes how we envisage collaboration. Completed projects and outcomes reported by delivery partners will be added only once verified.</p>
          </div>
          <img src="/images/inclusive-education-collaboration.jpg" alt="Diverse group of educators and partners collaborating around a table" width={1600} height={900} className="aspect-[4/3] w-full rounded-sm object-cover" />
        </div>
      </section>
      <section className="border-b border-border bg-secondary">
        <div className="container-x flex flex-col gap-4 py-8 md:flex-row md:items-center md:gap-6">
          <p className="eyebrow shrink-0">Learn more</p>
          <div className="flex flex-wrap gap-3">
            <Button asChild variant="outline" className="rounded-sm"><Link to="/approach/">Our Approach</Link></Button>
            <Button asChild variant="outline" className="rounded-sm"><Link to="/how-sponsorship-works/">How Sponsorship Works</Link></Button>
            <Button asChild variant="outline" className="rounded-sm"><Link to="/safeguarding/">Safeguarding</Link></Button>
          </div>
        </div>
      </section>
      <TextBlock eyebrow="Our role" title="Our role">
        <p className="mt-8 text-muted-foreground">ALFA BLUE is a commercially operated company. We develop programme opportunities, match curriculum providers with NGOs and schools, and structure partnerships so they are workable on the ground. We do not deliver programmes to students and we do not handle sponsorship funds.</p>
      </TextBlock>

      <TextBlock eyebrow="Contributions" title="What each partner contributes" className="bg-secondary">
        <LabelledList items={[
          { title: "Curriculum providers", text: "certified content, platforms and educator training." },
          { title: "NGOs", text: "local delivery with authorised educators and their own safeguarding." },
          { title: "Schools", text: "students, facilities and timetable integration." },
          { title: "Sponsors and foundations", text: "direct funding of NGO delivery partners." },
          { title: "ALFA BLUE", text: "programme design, partner identification and coordination." },
        ]} />
      </TextBlock>

      <section className="section">
        <div className="container-x">
          <SectionHead eyebrow="Who we work with" title="Partners we seek" />
          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {partners.map((p) => (
              <div key={p.title} className="flex flex-col border-t-2 border-brand pt-6">
                <h3 className="text-xl">{p.title}</h3>
                <p className="mt-3 text-sm text-muted-foreground">{p.profile}</p>
                <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-primary">What we offer together</p>
                <p className="mt-1 text-sm text-muted-foreground">{p.offer}</p>
              </div>
            ))}
          </div>
          <div className="mt-10">
            <Button asChild size="lg"><Link to="/contact/">Contact us</Link></Button>
          </div>
        </div>
      </section>
      <section className="section bg-secondary pb-10">
        <div className="container-x">
          <SectionHead eyebrow="Proposed pathway" title="From needs assessment to local delivery" />
          <p className="mt-8 font-medium">Needs assessment → Programme design → Funding (sponsor to NGO, directly) → Local delivery</p>
          <div className="mt-14"><NumberedList items={pathway} /></div>
          <div className="mt-12 border border-border bg-card p-8 md:p-10">
            <h3 className="text-2xl">In cooperation with an AI learning-analytics partner</h3>
            <p className="mt-4 text-muted-foreground">
              Needs assessment and progress tracking are supported by a K-12 education-technology partner based in Asia, whose patent-pending AI engine runs adaptive diagnostic assessments to identify each student's individual learning gaps and recommend personalised remediation. Its platform gives teachers, school leaders and parents clear, data-driven insight into progress, and is used by leading private schools.
            </p>
            <p className="mt-4 text-muted-foreground">
              This allows delivery partners to establish a reliable baseline before a programme starts. Delivery partners can use the platform's built-in assessments to follow learners' progress.
            </p>
          </div>
        </div>
      </section>
      <TextBlock eyebrow="Trust" title="Safeguarding, quality and transparency">
        <p className="mt-8 text-muted-foreground">Every delivery partner must have a safeguarding policy that meets our minimum standards. Sponsors fund delivery partners directly, so the money never passes through ALFA BLUE. Partners report on their programmes directly to their own sponsors.</p>
      </TextBlock>

      <Faq items={[
        { q: "Is ALFA BLUE a charity?", a: "No. It is a commercially operated company." },
        { q: "Do sponsors pay ALFA BLUE?", a: "Sponsorship funds go directly to the NGO delivery partner." },
        { q: "How do we start?", a: "Contact us with your goals, region and target age group." },
      ]} />

      <PageCta label="Discuss a Collaboration" />

      <CtaBand className="pt-10" />
    </>
  );
}
