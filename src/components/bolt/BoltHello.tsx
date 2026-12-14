import { useCallback, useEffect, useState } from "react";
import type { Dictionary } from "../../i18n/types";
import { Bolt } from "./Bolt";
import { useKonami } from "./konami";

const SHOW_MS = 3000;

export function BoltHello({ t }: { t: Dictionary }) {
  const [shown, setShown] = useState(false);
  useKonami(useCallback(() => setShown(true), []));

  useEffect(() => {
    if (!shown) return;
    const id = window.setTimeout(() => setShown(false), SHOW_MS);
    return () => window.clearTimeout(id);
  }, [shown]);

  return (
    <div role="status" aria-live="polite">
      {shown && (
        <div className="bolt-hello">
          <Bolt pose="wave" size={56} />
          <span>{t.bolt.hello}</span>
        </div>
      )}
    </div>
  );
}
