import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const stylesDir = import.meta.dirname;

type Pair = { light: string; dark: string };

function parseTokens(css: string): Record<string, Pair> {
  const tokens: Record<string, Pair> = {};
  const pattern =
    /--([\w-]+):\s*light-dark\((#[0-9a-f]{6}),\s*(#[0-9a-f]{6})\)/gi;
  for (const match of css.matchAll(pattern)) {
    tokens[match[1]] = { light: match[2], dark: match[3] };
  }
  return tokens;
}

function luminance(hex: string): number {
  const channels = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
}

function contrast(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

const tokens = parseTokens(readFileSync(join(stylesDir, "tokens.css"), "utf8"));

function ratios(fg: string, bg: string): [number, number] {
  expect(tokens[fg], `token ${fg}`).toBeDefined();
  expect(tokens[bg], `token ${bg}`).toBeDefined();
  return [
    contrast(tokens[fg].light, tokens[bg].light),
    contrast(tokens[fg].dark, tokens[bg].dark),
  ];
}

describe("brand tokens", () => {
  it.each([
    ["foreground", "background"],
    ["foreground", "elevated"],
    ["muted-foreground", "background"],
    ["muted-foreground", "elevated"],
    ["brand", "background"],
    ["brand", "elevated"],
    ["brand", "brand-wash"],
    ["select", "background"],
    ["select", "elevated"],
    ["ok", "elevated"],
    ["db", "elevated"],
  ])("%s on %s >= 4.5 in light and dark", (fg, bg) => {
    const [light, dark] = ratios(fg, bg);
    expect(light).toBeGreaterThanOrEqual(4.5);
    expect(dark).toBeGreaterThanOrEqual(4.5);
  });

  it("on-accent on brand >= 4.5 in light and dark", () => {
    const [light, dark] = ratios("on-accent", "brand");
    expect(light).toBeGreaterThanOrEqual(4.5);
    expect(dark).toBeGreaterThanOrEqual(4.5);
  });

  it("control-border on background >= 3 in light and dark", () => {
    const [light, dark] = ratios("control-border", "background");
    expect(light).toBeGreaterThanOrEqual(3);
    expect(dark).toBeGreaterThanOrEqual(3);
  });

  it("has no literal colors outside tokens.css", () => {
    const files = readdirSync(stylesDir).filter(
      (f) => f.endsWith(".css") && f !== "tokens.css",
    );
    for (const file of files) {
      const css = readFileSync(join(stylesDir, file), "utf8");
      expect(css, file).not.toMatch(/#[0-9a-f]{3,8}\b|rgba?\(/i);
    }
  });
});
