'use client';

import { motion, useScroll, useTransform } from 'motion/react';

const ROWS = 18;

function ScrollDot({ index, column, progress }: { index: number; column: number; progress: ReturnType<typeof useScroll>['scrollYProgress'] }) {
  const start = index / ROWS;
  const opacity = useTransform(progress, [Math.max(0, start - 0.04), Math.min(1, start + 0.045)], [0.2, 1]);
  const scale = useTransform(progress, [Math.max(0, start - 0.04), Math.min(1, start + 0.045)], [0.72, 1]);

  return <motion.span className={`scroll-dot ${column === 1 ? 'scroll-dot-primary' : 'scroll-dot-foreground'}`} style={{ opacity, scale }} />;
}

export default function Scrollbar() {
  const { scrollYProgress } = useScroll();

  return (
    <div className="custom-scrollbar" aria-hidden="true">
      {Array.from({ length: ROWS }, (_, row) => (
        <div className="scroll-dot-row" key={row}>
          {[0, 1, 2].map((column) => <ScrollDot key={column} index={row} column={column} progress={scrollYProgress} />)}
        </div>
      ))}
    </div>
  );
}
