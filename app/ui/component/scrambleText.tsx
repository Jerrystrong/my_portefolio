// components/motion/ScrambleText.tsx
import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { useScramble } from "../../hook/useScramble";

type Props = {
  texts: string[];
  delay?: number;
  duration?: number;
  /** Temps entre deux mots, en ms */
  interval?: number;
  className?: string;
  replayOnHover?: boolean;
};

export function ScrambleText({
  texts,
  delay,
  duration,
  interval = 2500,
  className,
  replayOnHover = true,
}: Props) {
  const [index, setIndex] = useState(0);
  const isFirstRun = useRef(true);

  const current = texts[index];
  const { ref, play } = useScramble<HTMLSpanElement>(current, { delay, duration });

  // 1. Fait tourner l'index
  useEffect(() => {
    if (texts.length < 2) return;
    const id = setInterval(() => {
      setIndex((prev) => (prev + 1) % texts.length);
    }, interval);
    return () => clearInterval(id); // indispensable
  }, [texts.length, interval]);

  // 2. Rejoue le scramble quand le mot change
  useEffect(() => {
    if (isFirstRun.current) {
      isFirstRun.current = false; // le premier play est géré par onViewportEnter
      return;
    }
    play();
  }, [current, play]);

  // Largeur stable : le mot le plus long, pour éviter les sauts de layout
  const minCh = Math.max(...texts.map((t) => t.length));

  return (
    <motion.span
      className={className}
      aria-label={current}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.8 }}
      onViewportEnter={play}
      onPointerEnter={replayOnHover ? play : undefined}
      style={{ display: "inline-block", minWidth: `${minCh}ch` }}
    >
      <span key={current} ref={ref} aria-hidden="true" className="text-primary" style={{ letterSpacing: 2 }}>
        {current}
      </span>
    </motion.span>
  );
}