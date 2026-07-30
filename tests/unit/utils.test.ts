import { cn } from "@/lib/utils";

describe("cn", () => {
  it("powinien połączyć kilka klas w jeden napis", () => {
    expect(cn("px-4", "py-2")).toBe("px-4 py-2");
  });

  it("powinien pominąć wartości fałszywe", () => {
    expect(cn("px-4", false, undefined, null, "py-2")).toBe("px-4 py-2");
  });

  it("powinien rozstrzygnąć konflikt klas Tailwinda na rzecz ostatniej", () => {
    expect(cn("px-4", "px-8")).toBe("px-8");
  });

  it("powinien przyjąć obiekt z warunkami", () => {
    expect(cn({ "text-ink": true, "text-ink-3": false })).toBe("text-ink");
  });

  it("powinien zwrócić pusty napis bez argumentów", () => {
    expect(cn()).toBe("");
  });
});
