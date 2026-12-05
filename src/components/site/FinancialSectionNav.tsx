import { ArrowUp } from "lucide-react";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { cn } from "@/lib/utils";

const financialSections = [
  { id: "overview", label: "Overview" },
  { id: "framework", label: "Framework" },
  { id: "pisa", label: "PISA" },
  { id: "strands", label: "Strands" },
  { id: "pathway", label: "Pathway" },
  { id: "delivery", label: "Delivery" },
  { id: "faq", label: "FAQ" },
] as const;

function scrollToId(event: MouseEvent<HTMLAnchorElement>, id: string) {
  event.preventDefault();
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  window.history.replaceState(
    null,
    "",
    id === "financial-literacy-top" ? window.location.pathname : `#${id}`,
  );
}

export function FinancialSectionNav() {
  const [active, setActive] = useState<string>("overview");
  const [progress, setProgress] = useState(0);
  const rowRef = useRef<HTMLDivElement>(null);
  const pillRefs = useRef(new Map<string, HTMLAnchorElement>());

  useEffect(() => {
    const updateScrollState = () => {
      const available = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(
        available > 0 ? Math.min(100, Math.max(0, (window.scrollY / available) * 100)) : 0,
      );

      const offset = window.innerWidth >= 768 ? 208 : 176;
      let current: string = financialSections[0].id;
      financialSections.forEach(({ id }) => {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top <= offset + 2) current = id;
      });
      // A tall viewport can reach the page bottom before FAQ reaches the sticky bar.
      const faq = document.getElementById("faq");
      if (available > 0 && window.scrollY >= available - 2 && faq) {
        const bounds = faq.getBoundingClientRect();
        if (bounds.top < window.innerHeight && bounds.bottom > offset) current = "faq";
      }
      setActive(current);
    };
    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState);

    const topMargin = window.innerWidth >= 768 ? -208 : -176;
    const observer = new IntersectionObserver(updateScrollState, {
      rootMargin: `${topMargin}px 0px -62% 0px`,
      threshold: 0,
    });
    financialSections.forEach(({ id }) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
    };
  }, []);

  useEffect(() => {
    const row = rowRef.current;
    const pill = pillRefs.current.get(active);
    if (!row || !pill) return;
    row.scrollTo({
      left: pill.offsetLeft - (row.clientWidth - pill.clientWidth) / 2,
      behavior: "smooth",
    });
  }, [active]);

  return (
    <nav
      aria-label="On this page"
      className="sticky top-28 z-30 border-b border-border bg-background/95 shadow-sm backdrop-blur md:top-32"
    >
      <div className="container-x flex items-center gap-2 py-1">
        <a
          href="#financial-literacy-top"
          aria-label="Back to top"
          onClick={(event) => scrollToId(event, "financial-literacy-top")}
          className="flex size-11 shrink-0 items-center justify-center rounded-sm text-primary transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <ArrowUp className="size-5" aria-hidden="true" />
        </a>
        <div
          ref={rowRef}
          className="flex flex-1 gap-2 overflow-x-auto py-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {financialSections.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              ref={(node) => {
                if (node) pillRefs.current.set(id, node);
                else pillRefs.current.delete(id);
              }}
              aria-current={active === id ? "true" : undefined}
              onClick={(event) => {
                setActive(id);
                scrollToId(event, id);
              }}
              className={cn(
                "flex min-h-11 shrink-0 items-center rounded-full px-4 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                active === id
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-secondary-foreground hover:bg-muted",
              )}
            >
              {label}
            </a>
          ))}
        </div>
      </div>
      <div className="absolute inset-x-0 bottom-0 h-[3px] bg-transparent" aria-hidden="true">
        <div
          className="h-full bg-accent transition-[width] duration-150"
          style={{ width: `${progress}%` }}
        />
      </div>
    </nav>
  );
}
