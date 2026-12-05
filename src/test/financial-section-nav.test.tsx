import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { FinancialSectionNav } from "@/components/site/FinancialSectionNav";

const expectedSections = [
  { id: "overview", label: "Overview" },
  { id: "framework", label: "Framework" },
  { id: "pisa", label: "PISA" },
  { id: "strands", label: "Strands" },
  { id: "pathway", label: "Pathway" },
  { id: "delivery", label: "Delivery" },
  { id: "faq", label: "FAQ" },
];

class IntersectionObserverMock {
  observe() {}
  disconnect() {}
  unobserve() {}
}

beforeEach(() => {
  vi.stubGlobal("IntersectionObserver", IntersectionObserverMock);
  Object.defineProperty(Element.prototype, "scrollTo", { configurable: true, value: vi.fn() });
  Object.defineProperty(Element.prototype, "scrollIntoView", {
    configurable: true,
    value: vi.fn(),
  });
});

describe("Financial Literacy section navigation", () => {
  it("lists all seven sections in the requested order", () => {
    render(<FinancialSectionNav />);
    const links = screen
      .getByRole("navigation", { name: "On this page" })
      .querySelectorAll<HTMLAnchorElement>('a[href^="#"]:not([aria-label="Back to top"])');
    expect(Array.from(links).map((link) => link.getAttribute("href"))).toEqual(
      expectedSections.map(({ id }) => `#${id}`),
    );
  });

  it("links every pill to its section and marks Overview current initially", () => {
    render(<FinancialSectionNav />);
    const nav = screen.getByRole("navigation", { name: "On this page" });
    expect(nav).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Back to top" })).toHaveAttribute(
      "href",
      "#financial-literacy-top",
    );
    expectedSections.forEach(({ id, label }) => {
      expect(screen.getByRole("link", { name: label })).toHaveAttribute("href", `#${id}`);
    });
    expect(screen.getByRole("link", { name: "Overview" })).toHaveAttribute("aria-current", "true");
  });

  it("moves the current marker when a section pill is selected", () => {
    render(<FinancialSectionNav />);
    const framework = screen.getByRole("link", { name: "Framework" });
    fireEvent.click(framework);
    expect(framework).toHaveAttribute("aria-current", "true");
    expect(screen.getByRole("link", { name: "Overview" })).not.toHaveAttribute("aria-current");
  });

  it("highlights FAQ at the page bottom when its heading cannot reach the sticky bar", () => {
    const faq = document.createElement("section");
    faq.id = "faq";
    document.body.appendChild(faq);
    vi.spyOn(faq, "getBoundingClientRect").mockReturnValue({
      top: 400,
      bottom: 1000,
      left: 0,
      right: 1280,
      width: 1280,
      height: 600,
      x: 0,
      y: 400,
      toJSON: () => ({}),
    });
    vi.spyOn(document.documentElement, "scrollHeight", "get").mockReturnValue(4000);
    vi.stubGlobal("innerHeight", 1800);
    vi.stubGlobal("innerWidth", 1280);
    vi.stubGlobal("scrollY", 2200);
    try {
      render(<FinancialSectionNav />);
      expect(screen.getByRole("link", { name: "FAQ" })).toHaveAttribute("aria-current", "true");
    } finally {
      faq.remove();
      vi.restoreAllMocks();
      vi.unstubAllGlobals();
    }
  });
});
