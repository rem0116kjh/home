"use client";

import { useEffect, useState } from "react";
import { Check, Copy } from "lucide-react";
import styles from "./contact.module.css";

export default function CopyContact({ label, value }: { label: string; value: string }) {
  const [message, setMessage] = useState("");
  useEffect(() => {
    if (!message) return;
    const timer = window.setTimeout(() => setMessage(""), 2500);
    return () => window.clearTimeout(timer);
  }, [message]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setMessage("Copied");
    } catch {
      setMessage("Select the text to copy it");
    }
  };

  return (
    <button type="button" className={styles.copy} aria-label={label} title={label} onClick={copy}>
      {message === "Copied" ? <Check size={17} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
      <span role="status">{message}</span>
    </button>
  );
}
