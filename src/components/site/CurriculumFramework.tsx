import { Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import {
  Blocks,
  BookOpen,
  Calculator,
  Coins,
  Cog,
  Download,
  GraduationCap,
  Home,
  Landmark,
  Pencil,
  ShieldCheck,
  Smartphone,
  Sprout,
  Target,
  Users,
  type LucideIcon,
} from "lucide-react";
import { SectionHead } from "@/components/site/Blocks";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  curriculumStrands,
  FRAMEWORK_SUMMARY_AVAILABLE,
  FRAMEWORK_SUMMARY_URL,
  gradeBands,
  pisaDimensions,
  referenceFrameworks,
} from "@/content/financial-framework";
import { FORMSPREE_FORM_ID, frameworkRequestSchema, sendFrameworkRequest } from "@/lib/enquiry";

const sectionScroll = "scroll-mt-44 md:scroll-mt-52";
const referenceIcons = [BookOpen, Users, Target] as const;
const pisaIcons = [BookOpen, Cog, Home] as const;
const pisaIconStyles = [
  "bg-primary text-primary-foreground",
  "bg-foreground text-background",
  "bg-accent text-accent-foreground",
] as const;
const bandIcons: Record<string, LucideIcon> = {
  "K–2": Blocks,
  "Grades 3–5": Pencil,
  "Grades 6–8": Calculator,
  "Grades 9–12": GraduationCap,
};
const strandIcons: Record<string, LucideIcon> = {
  A: Coins,
  B: Target,
  C: ShieldCheck,
  D: Landmark,
  E: Smartphone,
  F: Sprout,
};

function SummaryDownload() {
  const [open, setOpen] = useState(false);
  const [startedAt, setStartedAt] = useState(0);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const ready = FRAMEWORK_SUMMARY_AVAILABLE && Boolean(FORMSPREE_FORM_ID);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!ready || sending) return;
    const form = new FormData(event.currentTarget);
    const parsed = frameworkRequestSchema.safeParse({
      name: form.get("name"),
      organisation: form.get("organisation"),
      email: form.get("email"),
      privacyConsent: form.get("privacyConsent") === "on",
      website: form.get("website") ?? "",
      startedAt,
    });
    if (!parsed.success) {
      setError(
        "Please enter your name, organisation and a valid email, and agree to the Privacy Statement.",
      );
      return;
    }
    setError("");
    setSending(true);
    try {
      await sendFrameworkRequest(parsed.data);
      const link = document.createElement("a");
      link.href = FRAMEWORK_SUMMARY_URL;
      link.download = "alfa-blue-financial-literacy-framework-summary.pdf";
      document.body.appendChild(link);
      link.click();
      link.remove();
      setOpen(false);
    } catch {
      setError("Your request could not be sent. Please email ReachUs@alfablueme.com.");
    } finally {
      setSending(false);
    }
  }

  return (
    <Card className="mt-14 flex flex-col items-start justify-between gap-6 rounded-sm p-6 shadow-none md:flex-row md:items-center">
      <div className="max-w-xl">
        <h3 className="text-xl">Curriculum Framework summary (PDF, 2 pages)</h3>
        <p className="mt-3 text-sm text-muted-foreground">
          An overview of the reference frameworks, PISA alignment and curriculum strands for NGOs,
          schools and funders.
        </p>
      </div>
      <Dialog
        open={open}
        onOpenChange={(value) => {
          setOpen(value);
          if (value) {
            setStartedAt(Date.now());
            setError("");
          }
        }}
      >
        <DialogTrigger asChild>
          <Button disabled={!ready}>
            <Download aria-hidden="true" />
            Download the summary
          </Button>
        </DialogTrigger>
        <DialogContent className="max-h-[90dvh] w-[calc(100%-2rem)] overflow-y-auto rounded-sm">
          <DialogHeader>
            <DialogTitle>Download the summary</DialogTitle>
            <DialogDescription>Curriculum Framework summary (PDF, 2 pages)</DialogDescription>
          </DialogHeader>
          <form onSubmit={submit} className="space-y-5" noValidate>
            <div className="space-y-2">
              <Label htmlFor="framework-name">Name</Label>
              <Input
                id="framework-name"
                name="name"
                autoComplete="name"
                required
                minLength={2}
                maxLength={120}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="framework-organisation">Organisation</Label>
              <Input
                id="framework-organisation"
                name="organisation"
                autoComplete="organization"
                required
                minLength={2}
                maxLength={160}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="framework-email">Email</Label>
              <Input
                id="framework-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                maxLength={200}
              />
            </div>
            <div className="absolute -left-[9999px]" aria-hidden="true">
              <label>
                Website
                <input name="website" tabIndex={-1} autoComplete="off" />
              </label>
            </div>
            <label className="flex items-start gap-3 text-sm">
              <input
                type="checkbox"
                name="privacyConsent"
                required
                className="mt-1 shrink-0 accent-primary"
              />
              <span>
                I agree to ALFA BLUE processing my details to respond to my request, as described in
                the{" "}
                <Link
                  to="/privacy/"
                  className="font-medium text-primary underline underline-offset-4"
                >
                  Privacy Statement
                </Link>
              </span>
            </label>
            {error && (
              <p role="alert" className="text-sm text-destructive">
                {error}
              </p>
            )}
            <Button type="submit" disabled={sending || !ready}>
              {sending ? "Sending…" : "Download the summary"}
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </Card>
  );
}

function StrandIcon({ letter }: { letter: string }) {
  const Icon = strandIcons[letter] ?? Coins;
  const primary = letter === "E" || letter === "F";
  return (
    <span
      className={`flex size-10 shrink-0 items-center justify-center rounded-sm ${primary ? "bg-primary text-primary-foreground" : "bg-secondary text-primary"}`}
    >
      <Icon className="size-5" aria-hidden="true" />
    </span>
  );
}

export function CurriculumFramework() {
  return (
    <>
      <section id="framework" className={sectionScroll}>
        <span id="curriculum-framework" className={`block ${sectionScroll}`} aria-hidden="true" />
        <SectionHead
          eyebrow="Curriculum Framework"
          title="A K–12 curriculum built on international standards"
          intro="Financial Literacy for Life follows the OECD and European Commission frameworks and is benchmarked to the OECD's PISA (Programme for International Student Assessment) Financial Literacy assessment, so that what students learn can be measured against international results."
        />
        <div className="mt-8 grid gap-6 sm:grid-cols-3">
          {[
            { number: 3, label: "reference frameworks" },
            { number: 6, label: "curriculum strands" },
            { number: 4, label: "grade bands, K–12" },
          ].map((item) => (
            <div key={item.label} className="border-l-2 border-accent pl-5">
              <p className="font-display text-4xl text-primary">{item.number}</p>
              <p className="mt-2 text-sm text-muted-foreground">{item.label}</p>
            </div>
          ))}
        </div>
        <div className="mt-14">
          <p className="eyebrow">Reference frameworks</p>
          <h3 className="mt-4 text-2xl md:text-3xl">
            Three international references, one coherent curriculum
          </h3>
          <p className="mt-4 text-muted-foreground">
            All three share the same four content areas, so one set of strands serves them all.
          </p>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {referenceFrameworks.map((item, index) => {
              const Icon = referenceIcons[index] ?? BookOpen;
              return (
                <Card
                  key={item.title}
                  className={`flex flex-col rounded-sm p-6 shadow-none ${item.benchmark ? "border-accent bg-muted" : "bg-card"}`}
                >
                  <span
                    className={`flex size-12 items-center justify-center rounded-sm ${item.benchmark ? "bg-primary text-primary-foreground" : "bg-secondary text-primary"}`}
                  >
                    <Icon className="size-6" aria-hidden="true" />
                  </span>
                  <div className="mt-5 flex flex-wrap items-center gap-2">
                    <p className="text-xs font-semibold text-muted-foreground">{item.label}</p>
                    {item.benchmark && (
                      <Badge variant="outline" className="rounded-sm border-accent">
                        Benchmark
                      </Badge>
                    )}
                  </div>
                  <h4 className="mt-4 font-display text-xl font-medium">{item.title}</h4>
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
                  <p className="mt-auto pt-6 text-sm font-semibold text-primary">{item.role}</p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      <section id="pisa" className={`mt-14 bg-muted px-6 py-10 md:px-10 ${sectionScroll}`}>
        <p className="eyebrow">PISA alignment</p>
        <h2 className="mt-4 text-2xl md:text-3xl">
          Designed and measured on the three PISA dimensions
        </h2>
        <p className="mt-4 text-muted-foreground">
          <strong>PISA, the Programme for International Student Assessment,</strong> is the OECD's
          (Organisation for Economic Co-operation and Development) international study of what
          15-year-olds know and can do, run in more than 80 countries and economies. Its financial
          literacy assessment is the leading international benchmark for young people's money
          skills.
        </p>
        <p className="mt-4 text-muted-foreground">
          PISA looks at <strong>what</strong> students know, <strong>how</strong> they think, and{" "}
          <strong>where</strong> they apply it. Every unit in our programme is mapped to all three.
        </p>
        <div className="mt-8 grid gap-8 md:grid-cols-3">
          {pisaDimensions.map((item, index) => {
            const Icon = pisaIcons[index] ?? BookOpen;
            return (
              <div key={item.title} className="flex min-w-0 flex-col">
                <span
                  className={`flex size-12 items-center justify-center rounded-sm ${pisaIconStyles[index] ?? pisaIconStyles[0]}`}
                >
                  <Icon className="size-6" aria-hidden="true" />
                </span>
                <h4 className="mt-4 font-display text-xl font-medium">{item.title}</h4>
                <p className="mt-2 text-sm font-semibold text-primary">{item.label}</p>
                <ul className="mt-5 grid flex-1 auto-rows-fr gap-2">
                  {item.items.map((text) => (
                    <li key={text} className="rounded-sm border border-border bg-card p-3 text-sm">
                      {text}
                    </li>
                  ))}
                </ul>
                <p className="mt-5 text-sm text-muted-foreground">{item.closing}</p>
              </div>
            );
          })}
        </div>
        <p className="mt-8 border-t border-border pt-6 text-sm text-muted-foreground">
          From Grade 6, students take PISA-style baseline and end-of-year assessments, so schools
          and funders can see measurable before-and-after results.
        </p>
      </section>

      <section id="strands" className={`mt-14 ${sectionScroll}`}>
        <p className="eyebrow">Curriculum strands</p>
        <h3 className="mt-4 text-2xl md:text-3xl">
          Six strands, revisited at every stage from Kindergarten to Grade 12
        </h3>
        <p className="mt-4 text-muted-foreground">
          Strands A–D follow the four PISA content areas. Strands E and F carry the EU cross-cutting
          themes and connect directly to digital literacy.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          {gradeBands.map((band) => {
            const Icon = bandIcons[band.grades] ?? Blocks;
            return (
              <Badge key={band.grades} variant="secondary" className="gap-2 rounded-full px-3 py-2">
                <Icon className="size-4" aria-hidden="true" />
                {band.grades} · {band.ages.toLowerCase()}
              </Badge>
            );
          })}
        </div>
        <div className="mt-6 hidden border border-border bg-card md:block">
          <Table className="text-left">
            <TableHeader className="bg-primary">
              <TableRow className="hover:bg-primary">
                <TableHead className="p-4 text-primary-foreground">Strand</TableHead>
                <TableHead className="p-4 text-primary-foreground">
                  The big question for students
                </TableHead>
                <TableHead className="p-4 text-primary-foreground">Source</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {curriculumStrands.map((strand) => (
                <TableRow key={strand.letter}>
                  <TableCell className="w-1/3 p-4">
                    <div className="flex items-center gap-3">
                      <StrandIcon letter={strand.letter} />
                      <span className="font-semibold">
                        <span className="mr-2 text-primary">{strand.letter}</span>
                        {strand.name}
                      </span>
                    </div>
                  </TableCell>
                  <TableCell className="p-4 text-muted-foreground">{strand.question}</TableCell>
                  <TableCell className="p-4">
                    <Badge
                      variant={strand.crossCutting ? "default" : "secondary"}
                      className="rounded-sm whitespace-nowrap shadow-none"
                    >
                      {strand.crossCutting ? "EU cross-cutting theme" : "PISA content area"}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
        <div className="mt-6 space-y-4 md:hidden">
          {curriculumStrands.map((strand) => (
            <article key={strand.letter} className="border border-border bg-card p-5">
              <div className="flex items-center gap-3">
                <StrandIcon letter={strand.letter} />
                <h4 className="font-sans text-base font-semibold">
                  <span className="mr-2 text-primary">{strand.letter}</span>
                  {strand.name}
                </h4>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                {strand.question}
              </p>
              <Badge
                variant={strand.crossCutting ? "default" : "secondary"}
                className="mt-4 rounded-sm shadow-none"
              >
                {strand.crossCutting ? "EU cross-cutting theme" : "PISA content area"}
              </Badge>
            </article>
          ))}
        </div>
        <p className="mt-4 text-sm text-muted-foreground">
          Strand E builds on the courses of our curriculum partner, an international coding and
          digital-literacy school network, so students can code their own savings trackers, budget
          calculators and money games.
        </p>
      </section>
      <SummaryDownload />
      <p className="mt-4 text-xs text-muted-foreground">
        References to the OECD, OECD/INFE, the European Commission and PISA describe alignment with
        their published frameworks; these organisations have not reviewed or endorsed this
        programme.
      </p>
    </>
  );
}
