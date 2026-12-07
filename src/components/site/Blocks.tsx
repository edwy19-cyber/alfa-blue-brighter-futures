import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";

export function PageHero({ eyebrow, title, intro, children }: { eyebrow: string; title: string; intro: string; children?: ReactNode }) {
  return (
    <section className="bg-deep">
      <div className="container-x py-20 md:py-28 fade-up">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mt-5 max-w-4xl text-4xl leading-[1.08] md:text-6xl">{title}</h1>
        <p className="mt-6 max-w-2xl text-lg text-primary-foreground/75">{intro}</p>
        {children}
      </div>
    </section>
  );
}

export function SectionHead({ eyebrow, title, intro }: { eyebrow: string; title: ReactNode; intro?: string }) {
  return (
    <div className="max-w-3xl">
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="mt-4 text-3xl leading-tight md:text-5xl">{title}</h2>
      {intro && <p className="mt-5 text-lg text-muted-foreground">{intro}</p>}
    </div>
  );
}

export function CtaBand({ title = "Discuss a collaboration", text = "We welcome conversations with NGOs, foundations, CSR teams, schools and education professionals.", className = "" }: { title?: string; text?: string; className?: string }) {
  return (
    <section className={`section border-t border-border bg-secondary ${className}`}>
      <div className="container-x flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
        <div className="max-w-2xl">
          <div className="rule" />
          <h2 className="mt-6 text-3xl md:text-4xl">{title}</h2>
          <p className="mt-4 text-muted-foreground">{text}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button asChild size="lg"><Link to="/contact/">Discuss a Collaboration</Link></Button>
          <Button asChild size="lg" variant="outline" className="rounded-sm"><Link to="/contact/">Collaborate With Us</Link></Button>
        </div>
      </div>
    </section>
  );
}

export function NumberedList({ items }: { items: { title: string; text: string }[] }) {
  return (
    <ol className="grid gap-px overflow-hidden border border-border bg-border md:grid-cols-2 lg:grid-cols-3">
      {items.map((it, i) => (
        <li key={it.title} className="bg-card p-8">
          <span className="font-display text-3xl text-brand">{String(i + 1).padStart(2, "0")}</span>
          <h3 className="mt-4 text-xl">{it.title}</h3>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{it.text}</p>
        </li>
      ))}
    </ol>
  );
}

export type Item = { title: string; text: ReactNode };

export function LabelledList({ items }: { items: Item[] }) {
  return (
    <ul className="mt-8 divide-y divide-border border-y border-border">
      {items.map((it) => (
        <li key={it.title} className="py-5 text-muted-foreground">
          <span className="font-semibold text-foreground">{it.title}:</span> {it.text}
        </li>
      ))}
    </ul>
  );
}

export function TextBlock({ eyebrow, title, children, className = "" }: { eyebrow: string; title: string; children: ReactNode; className?: string }) {
  return (
    <section className={`section ${className}`}>
      <div className="container-x">
        <SectionHead eyebrow={eyebrow} title={title} />
        <div className="max-w-3xl">{children}</div>
      </div>
    </section>
  );
}

export function Faq({ items }: { items: { q: string; a: ReactNode }[] }) {
  return (
    <section className="section border-t border-border">
      <div className="container-x">
        <SectionHead eyebrow="FAQ" title="Frequently asked questions" />
        <dl className="mt-10 max-w-3xl divide-y divide-border border-y border-border">
          {items.map((it) => (
            <div key={it.q} className="py-6">
              <dt className="font-semibold">{it.q}</dt>
              <dd className="mt-2 text-muted-foreground">{it.a}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

type SiteLink = "/ai-coding-literacy/" | "/financial-literacy/" | "/partnerships/" | "/approach/" | "/how-sponsorship-works/" | "/safeguarding/";

export function PageCta({ label, links = [] }: { label: string; links?: { to: SiteLink; label: string }[] }) {
  return (
    <section className="border-t border-border bg-secondary">
      <div className="container-x flex flex-col gap-6 py-10 md:flex-row md:items-center md:justify-between">
        <Button asChild size="lg"><Link to="/contact/">{label}</Link></Button>
        {links.length > 0 && (
          <div className="flex flex-wrap items-center gap-3">
            <p className="eyebrow shrink-0">Related</p>
            {links.map((l) => (
              <Button key={l.to} asChild variant="outline" className="rounded-sm"><Link to={l.to}>{l.label}</Link></Button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export function InlineLink({ to, children }: { to: SiteLink; children: ReactNode }) {
  return <Link to={to} className="font-medium text-primary underline underline-offset-4">{children}</Link>;
}
