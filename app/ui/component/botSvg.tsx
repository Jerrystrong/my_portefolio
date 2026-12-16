// components/robot/RobotSvg.tsx
import { motion, type MotionValue } from "motion/react";

const INK = "#1e1e1e";
const ORANGE = "#BC6C25";

type Props = {
  eyeX?: MotionValue<number>;
  eyeY?: MotionValue<number>;
  className?: string;
};

export function BotSvg({ eyeX, eyeY, className }: Props) {
  return (
    <svg
      viewBox="0 0 250 200"
      fill="none"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Robot mascotte"
    >
      <path fill={INK} d="…contour (path 1 ci-dessus)…" />
      <path fill={ORANGE} d="…corps (path 2 ci-dessus)…" />

      {/* Yeux séparés, animables */}
      <motion.rect x="83.33" y="76.92" width="16.67" height="30.77" fill={INK} style={{ x: eyeX, y: eyeY }} />
      <motion.rect x="150" y="76.92" width="16.67" height="30.77" fill={INK} style={{ x: eyeX, y: eyeY }} />
    </svg>
  );
}