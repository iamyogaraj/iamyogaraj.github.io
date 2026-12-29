import { useCallback, useEffect, useRef, useState } from "react";

export function useToast() {
  const [message, setMessage] = useState("");
  const timer = useRef<number>();
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = useCallback(async (value: string, label: string) => {
    let next = `${label} copied`;
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      next = `Copy blocked. ${label}: ${value}`;
    }
    setMessage(next);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setMessage(""), 2800);
  }, []);

  return { message, copy };
}
