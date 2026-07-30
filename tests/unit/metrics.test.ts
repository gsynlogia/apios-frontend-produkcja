import { MetricPanel, MetricRow } from "@/domain/metrics";

describe("MetricRow.deriveRatio", () => {
  it("powinien zamienić wartość procentową na ułamek", () => {
    expect(MetricRow.deriveRatio("92%")).toBeCloseTo(0.92);
  });

  it("powinien potraktować samą liczbę jak skalę 0–100", () => {
    expect(MetricRow.deriveRatio("98")).toBeCloseTo(0.98);
  });

  it("powinien przyjąć przecinek jako separator dziesiętny", () => {
    expect(MetricRow.deriveRatio("87,5%")).toBeCloseTo(0.875);
  });

  it("powinien dać pełne wypełnienie dla wartości nieliczbowej", () => {
    expect(MetricRow.deriveRatio("24/7")).toBe(1);
  });

  it("powinien dać pełne wypełnienie dla wartości opisowej", () => {
    expect(MetricRow.deriveRatio("bez limitu")).toBe(1);
  });

  it("powinien przyciąć wartość powyżej stu procent", () => {
    expect(MetricRow.deriveRatio("140%")).toBe(1);
  });

  it("powinien zignorować białe znaki wokół wartości", () => {
    expect(MetricRow.deriveRatio("  70 % ")).toBeCloseTo(0.7);
  });

  it("powinien dać pełne wypełnienie dla pustego napisu", () => {
    expect(MetricRow.deriveRatio("")).toBe(1);
  });
});

describe("MetricRow", () => {
  const row = new MetricRow({
    label: { pl: "Audyt techniczny", en: "Technical audit" },
    value: "78%",
  });

  it("powinien wyliczyć wypełnienie z wypisywanej wartości", () => {
    expect(row.ratio).toBeCloseTo(0.78);
  });

  it("powinien podać wypełnienie w procentach jako liczbę całkowitą", () => {
    expect(row.percent).toBe(78);
  });

  it("powinien zwrócić etykietę we wskazanym języku", () => {
    expect(row.labelFor("pl")).toBe("Audyt techniczny");
    expect(row.labelFor("en")).toBe("Technical audit");
  });
});

describe("MetricPanel", () => {
  const panel = new MetricPanel({
    title: { pl: "SEO — zakres prac", en: "SEO — scope" },
    rows: [
      { label: { pl: "Audyt", en: "Audit" }, value: "100%" },
      { label: { pl: "Content", en: "Content" }, value: "92%" },
    ],
    note: { pl: "Raport miesięczny", en: "Monthly report" },
  });

  it("powinien zbudować wiersze jako modele, nie surowe dane", () => {
    expect(panel.rows).toHaveLength(2);
    expect(panel.rows[0]).toBeInstanceOf(MetricRow);
  });

  it("powinien zwrócić tytuł we wskazanym języku", () => {
    expect(panel.titleFor("en")).toBe("SEO — scope");
  });

  it("powinien zwrócić przypis we wskazanym języku", () => {
    expect(panel.noteFor("pl")).toBe("Raport miesięczny");
  });

  it("powinien zwrócić brak przypisu, gdy panel go nie ma", () => {
    const bez = new MetricPanel({
      title: { pl: "Tytuł", en: "Title" },
      rows: [],
    });
    expect(bez.noteFor("pl")).toBeUndefined();
  });
});
