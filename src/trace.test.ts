import { describe, expect, it } from "vitest";
import { authorizeTrace, slowestSpanId, spanBox, traceClock } from "./trace";

const byId = (id: string) => authorizeTrace.spans.find((s) => s.id === id)!;

describe("trace", () => {
  it("computes span boxes with a minimum width", () => {
    expect(spanBox(byId("authorize"), 412)).toEqual({
      left: expect.closeTo(23.544, 2),
      width: expect.closeTo(57.767, 2),
    });
    expect(spanBox({ ...byId("idempotency"), duration: 1 }, 412).width).toBe(0.8);
  });

  it("finds the slowest depth-1 span", () => {
    expect(slowestSpanId(authorizeTrace.spans)).toBe("authorize");
  });

  it("breaks slowest ties with the first span", () => {
    const a = { ...byId("validate"), id: "a", duration: 50 };
    const b = { ...byId("risk"), id: "b", duration: 50 };
    expect(slowestSpanId([a, b])).toBe("a");
  });

  it("quantizes the clock", () => {
    expect(traceClock(0, 2400, 412)).toBe(0);
    expect(traceClock(1200, 2400, 412)).toBe(204);
    expect(traceClock(2399, 2400, 412)).toBe(408);
    expect(traceClock(9999, 2400, 412)).toBe(412);
    expect(traceClock(0, 0, 412)).toBe(412);
  });

  it("keeps invariants", () => {
    const { spans, total } = authorizeTrace;
    for (const s of spans) expect(s.start + s.duration).toBeLessThanOrEqual(total);
    const root = spans.find((s) => s.depth === 0)!;
    expect([root.start, root.duration]).toEqual([0, total]);
    const kids = spans.filter((s) => s.depth === 1);
    for (let i = 1; i < kids.length; i++) {
      expect(kids[i].start).toBeGreaterThanOrEqual(kids[i - 1].start + kids[i - 1].duration);
    }
  });
});
