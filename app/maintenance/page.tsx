"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const EASE = [0.25, 1, 0.5, 1] as const;

export default function Maintenance() {
  const [cursor, setCursor] = useState(true);

  useEffect(() => {
    const id = setInterval(() => setCursor((v) => !v), 530);
    return () => clearInterval(id);
  }, []);

  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-8 text-center">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: EASE }}
        className="flex flex-col items-center gap-6"
      >
        <p className="font-mono text-xs text-muted tracking-widest uppercase">
          <span className="text-accent">›</span> Maintenance
        </p>

        <div className="flex flex-col gap-2">
          <p className="font-mono text-sm text-fg leading-relaxed">
            Site en maintenance. De retour bientôt.
          </p>
          <p className="font-mono text-sm text-muted leading-relaxed">
            Down for maintenance. Back shortly.
          </p>
          <p className="font-mono text-sm text-muted leading-relaxed">
            &gt; deploying updates
            <span
              style={{ opacity: cursor ? 1 : 0 }}
              className="inline-block w-2 h-4 mb-0.5 bg-current align-middle ml-1"
            />
          </p>
        </div>

        <a
          href="https://www.linkedin.com/in/jhnbrry/"
          target="_blank"
          rel="noopener noreferrer"
          className="font-mono text-xs text-muted hover:text-fg transition-colors duration-200 tracking-widest uppercase"
        >
          LinkedIn →
        </a>
      </motion.div>
    </main>
  );
}
