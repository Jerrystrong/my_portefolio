// hooks/useScramble.ts
import { useCallback, useEffect, useRef } from "react";
import { animate, useReducedMotion, type AnimationPlaybackControls } from "motion/react";

const DEFAULT_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789<>/{}[]_-+*#";

type Options = {
  duration?: number; // secondes
  delay?: number;    // secondes
  chars?: string;
  tickMs?: number;   // fréquence de renouvellement des caractères aléatoires
};

const randomChar = (chars: string) => chars[Math.floor(Math.random() * chars.length)];

export function useScramble<T extends HTMLElement>(
  text: string,
  { duration = 0.9, delay = 0, chars = DEFAULT_CHARS, tickMs = 45 }: Options = {}
) {
  const ref = useRef<T>(null);
  const controls = useRef<AnimationPlaybackControls | null>(null);
  const reduceMotion = useReducedMotion();

  const write = (value: string) => {
    if (ref.current) ref.current.textContent = value;
  };

  const play = useCallback(() => {
    controls.current?.stop();

    if (reduceMotion) {
      write(text);
      return;
    }

    let lastTick = 0;
    let frame = text;

    controls.current = animate(0, 1, {
      duration,
      delay,
      ease: "linear",
      onUpdate: (progress) => {
        const now = performance.now();
        // On ne renouvelle les caractères aléatoires que toutes les `tickMs`
        if (now - lastTick < tickMs && progress < 1) return;
        lastTick = now;

        const revealed = Math.floor(progress * text.length);
        frame = text
          .split("")
          .map((char, i) =>
            i < revealed || char === " " ? char : randomChar(chars)
          )
          .join("");

        write(frame);
      },
      onComplete: () => write(text), // garantit le texte final exact
    });
  }, [text, duration, delay, chars, tickMs, reduceMotion]);

  // Nettoyage au démontage (indispensable avec StrictMode)
  useEffect(() => () => controls.current?.stop(), []);

  return { ref, play };
}