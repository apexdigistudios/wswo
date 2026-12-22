import { useEffect, useRef, useState } from "react";

/** Only completion markers are stored. This demo never downloads YouTube media. */
export function useDemoDownloads() {
  const [saved, setSaved] = useState<string[]>(() => {
    try {
      const value: unknown = JSON.parse(localStorage.getItem("wwso.media.saved.v1") || "[]");
      return Array.isArray(value) ? value.filter((id): id is string => typeof id === "string") : [];
    } catch { return []; }
  });
  const [progress, setProgress] = useState<Record<string, number>>({});
  const jobs = useRef(new Map<string, number>());

  useEffect(() => {
    try { localStorage.setItem("wwso.media.saved.v1", JSON.stringify(saved)); } catch { /* Session-only in private browsing. */ }
  }, [saved]);

  useEffect(() => {
    const active = jobs.current;
    return () => {
      active.forEach((timer) => window.clearInterval(timer));
      active.clear();
    };
  }, []);

  const save = (id: string, onComplete?: () => void) => {
    if (saved.includes(id) || jobs.current.has(id)) return;
    const start = performance.now();
    setProgress((old) => ({ ...old, [id]: 0 }));
    const timer = window.setInterval(() => {
      const percent = Math.min(100, Math.floor((performance.now() - start) / 13));
      if (percent < 100) {
        setProgress((old) => ({ ...old, [id]: percent }));
        return;
      }
      window.clearInterval(timer);
      jobs.current.delete(id);
      setSaved((old) => old.includes(id) ? old : [...old, id]);
      setProgress((old) => { const next = { ...old }; delete next[id]; return next; });
      onComplete?.();
    }, 80);
    jobs.current.set(id, timer);
  };

  return { saved, progress, save };
}