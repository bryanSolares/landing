import { useEffect } from "react";

const KONAMI = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"];

/** True when the last keys pressed are the Konami code. */
export const konami = (keys: string[]): boolean =>
  keys.length >= KONAMI.length && KONAMI.every((k, i) => keys[keys.length - KONAMI.length + i]!.toLowerCase() === k.toLowerCase());

/** Calls `onKonami` when the code is typed. It only listens: it never consumes a key. */
export function useKonami(onKonami: () => void): void {
  useEffect(() => {
    let keys: string[] = [];
    const onKey = (e: KeyboardEvent): void => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      keys = [...keys, e.key].slice(-KONAMI.length);
      if (konami(keys)) {
        keys = [];
        onKonami();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onKonami]);
}
