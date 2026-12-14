import { describe, expect, it } from "vitest";
import { dictionaries } from "./dictionaries";

const es = dictionaries.es;
const en = dictionaries.en;

function strings(value: unknown, path = ""): [string, string][] {
  if (typeof value === "string") return [[path, value]];
  if (Array.isArray(value))
    return value.flatMap((v, i) => strings(v, `${path}[${i}]`));
  if (value && typeof value === "object")
    return Object.entries(value).flatMap(([k, v]) => strings(v, `${path}.${k}`));
  return [];
}

describe.each([
  ["es", es],
  ["en", en],
] as const)("dictionary %s", (_name, d) => {
  it("has no empty strings", () => {
    for (const [path, s] of strings(d)) expect(s.trim(), path).not.toBe("");
  });
});

describe("es/en parity", () => {
  it("has the same structure", () => {
    expect(en.impact).toHaveLength(es.impact.length);
    expect(en.expertise.items).toHaveLength(es.expertise.items.length);
    expect(en.projects.items).toHaveLength(es.projects.items.length);
    expect(en.experience.items).toHaveLength(es.experience.items.length);
    expect(en.credentials.items).toHaveLength(es.credentials.items.length);
  });

  it("keeps ids, tags and impact values", () => {
    expect(en.expertise.items.map((i) => i.id)).toEqual(
      es.expertise.items.map((i) => i.id),
    );
    en.expertise.items.forEach((item, i) =>
      expect(item.tags).toHaveLength(es.expertise.items[i].tags.length),
    );
    en.projects.items.forEach((item, i) =>
      expect(item.tags).toEqual(es.projects.items[i].tags),
    );
    expect(en.impact.map((i) => i.value)).toEqual(es.impact.map((i) => i.value));
  });

  it("keeps the ' · ' separator contract", () => {
    expect(en.hero.eyebrow.split(" · ")).toHaveLength(2);
    en.credentials.items.forEach((c, i) =>
      expect(c.year.split(" · ").length).toBe(
        es.credentials.items[i].year.split(" · ").length,
      ),
    );
  });

  it("points to the English CV", () => {
    expect(en.cv).toEqual({
      href: "./Bryan-Solares-CV-en.pdf",
      filename: "Bryan-Solares-CV-en.pdf",
    });
  });
});
