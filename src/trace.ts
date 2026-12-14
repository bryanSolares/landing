export type SpanKind = "code" | "db" | "external" | "queue";
export interface Span {
  id: string;
  name: string;
  detail: string;
  kind: SpanKind;
  depth: 0 | 1;
  start: number;
  duration: number;
}
export interface Trace {
  method: "POST";
  route: string;
  status: 200;
  result: string;
  total: number;
  spans: Span[];
}

export const WALL_MS = 2400;
export const TICK_MS = 4;

export const authorizeTrace: Trace = {
  method: "POST",
  route: "/payments/authorize",
  status: 200,
  result: "APPROVED 00",
  total: 412,
  spans: [
    { id: "receive", name: "PaymentsController.authorize", detail: "POST /payments/authorize", kind: "code", depth: 0, start: 0, duration: 412 },
    { id: "idempotency", name: "idempotency", detail: "SELECT idempotency_keys", kind: "db", depth: 1, start: 6, duration: 9 },
    { id: "validate", name: "validate", detail: "amount · BIN · installments", kind: "code", depth: 1, start: 15, duration: 18 },
    { id: "risk", name: "risk.score", detail: "antifraud", kind: "external", depth: 1, start: 33, duration: 64 },
    { id: "authorize", name: "acquirer.authorize", detail: "ISO 8583 · 0100 → 0110", kind: "external", depth: 1, start: 97, duration: 238 },
    { id: "commit", name: "commit", detail: "INSERT transactions", kind: "db", depth: 1, start: 335, duration: 41 },
    { id: "emit", name: "emit", detail: "payment.authorized → SQS", kind: "queue", depth: 1, start: 376, duration: 22 },
    { id: "respond", name: "respond", detail: "200 OK", kind: "code", depth: 1, start: 398, duration: 14 },
  ],
};

export function spanBox(span: Span, total: number): { left: number; width: number } {
  return {
    left: (span.start / total) * 100,
    width: Math.max((span.duration / total) * 100, 0.8),
  };
}

export function slowestSpanId(spans: Span[]): string {
  let best: Span | undefined;
  for (const s of spans) {
    if (s.depth === 1 && (!best || s.duration > best.duration)) best = s;
  }
  return best?.id ?? "";
}

export function traceClock(elapsedMs: number, wallMs: number, total: number, tickMs = TICK_MS): number {
  if (wallMs <= 0 || elapsedMs >= wallMs) return total;
  const v = Math.floor(((elapsedMs / wallMs) * total) / tickMs) * tickMs;
  return Math.min(Math.max(v, 0), total);
}
