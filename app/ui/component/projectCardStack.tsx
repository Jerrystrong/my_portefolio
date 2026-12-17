'use client';

import { ChevronLeft, ChevronRight } from '@boxicons/react';
import LoadingImage from './loadingImage';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';

type ProjectCardStackProps = {
  images: string[];
  projectName: string;
};

const cardVariants = {
  enter: (direction: number) => ({
    x: direction * 90,
    opacity: 0,
    rotate: direction * 4,
    scale: 0.97,
  }),
  center: { x: 0, opacity: 1, rotate: 0, scale: 1 },
  exit: (direction: number) => ({
    x: direction * -700,
    opacity: 0,
    rotate: direction * -12,
    scale: 0.94,
  }),
};

const ProjectCardStack = ({ images, projectName }: ProjectCardStackProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const transition = prefersReducedMotion
    ? { duration: 0 }
    : { type: 'spring' as const, stiffness: 300, damping: 28 };

  useEffect(() => {
    if (!isPreviewOpen) return;

    const previousOverflow = document.body.style.overflow;
    const previouslyFocused = document.activeElement;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsPreviewOpen(false);
    };
    window.addEventListener('keydown', closeOnEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', closeOnEscape);
      if (previouslyFocused instanceof HTMLElement) previouslyFocused.focus();
    };
  }, [isPreviewOpen]);

  if (images.length === 0) return null;

  const move = (step: number) => {
    setDirection(step);
    setCurrentIndex((index) => (index + step + images.length) % images.length);
  };

  const backCards = [1, 2]
    .filter((depth) => depth < images.length)
    .map((depth) => ({
      depth,
      src: images[(currentIndex + depth) % images.length],
    }));

  return (
    <section className="flex w-full flex-col items-center gap-5" aria-label={`Galerie du projet ${projectName}`}>
      <div className="project-card-stack" aria-live="off">
        {backCards.map(({ depth, src }) => (
          <motion.div
            key={`${src}-${depth}`}
            className="project-stack-card project-stack-card-back"
            aria-hidden="true"
            animate={{
              x: depth * 10,
              y: depth * 18,
              scale: 1 - depth * 0.055,
              rotate: depth % 2 === 0 ? -3 : 3,
              opacity: 1 - depth * 0.12,
            }}
            transition={transition}
            style={{ zIndex: 3 - depth }}
          >
            <LoadingImage
              src={src}
              alt=""
              sizes="(max-width: 768px) 58vw, 200px"
              className="project-stack-image"
            />
          </motion.div>
        ))}

        <AnimatePresence initial={false} custom={direction}>
          <motion.article
            key={`${currentIndex}-${images[currentIndex]}`}
            className="project-stack-card project-stack-card-front"
            custom={direction}
            variants={cardVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={transition}
            drag={images.length > 1 ? 'x' : false}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.75}
            dragMomentum={false}
            dragDirectionLock
            whileDrag={{ scale: 1.02, cursor: 'grabbing' }}
            role="button"
            tabIndex={0}
            aria-label={`Ouvrir l’aperçu de l’image ${currentIndex + 1}`}
            onTap={() => setIsPreviewOpen(true)}
            onKeyDown={(event) => {
              if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                setIsPreviewOpen(true);
              }
            }}
            onDragEnd={(_, info) => {
              if (info.offset.x < -90 || info.velocity.x < -650) move(1);
              else if (info.offset.x > 90 || info.velocity.x > 650) move(-1);
            }}
            style={{ zIndex: 3, touchAction: 'pan-y' }}
          >
            <LoadingImage
              src={images[currentIndex]}
              alt={`${projectName} — capture ${currentIndex + 1}`}
              sizes="(max-width: 768px) 58vw, 200px"
              loading="eager"
              className="project-stack-image"
            />
          </motion.article>
        </AnimatePresence>
      </div>

      <div className="flex items-center gap-5" aria-label="Commandes de la galerie">
        <motion.button
          type="button"
          onClick={() => move(-1)}
          whileTap={{ scale: 0.9 }}
          className="project-gallery-control"
          aria-label="Image précédente"
          disabled={images.length < 2}
        >
          <ChevronLeft/>
        </motion.button>
        <p className="min-w-16 text-center font-offBit" aria-live="polite" aria-atomic="true">
          {currentIndex + 1} / {images.length}
        </p>
        <motion.button
          type="button"
          onClick={() => move(1)}
          whileTap={{ scale: 0.9 }}
          className="project-gallery-control"
          aria-label="Image suivante"
          disabled={images.length < 2}
        >
          <ChevronRight/>
        </motion.button>
      </div>
      {/* {images.length > 1 && (
        <p className="text-sm text-foreground/60">Glisse la carte ou utilise les flèches</p>
      )} */}

      <AnimatePresence>
        {isPreviewOpen && (
          <motion.div
            className="project-preview-overlay"
            role="dialog"
            aria-modal="true"
            aria-label={`Aperçu de ${projectName}, image ${currentIndex + 1}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={(event) => {
              if (event.target === event.currentTarget) setIsPreviewOpen(false);
            }}
          >
            <motion.button
              ref={closeButtonRef}
              type="button"
              className="project-preview-close"
              aria-label="Fermer l’aperçu"
              onClick={() => setIsPreviewOpen(false)}
              whileTap={{ scale: 0.9 }}
            >
              ×
            </motion.button>
            <motion.div
              className="project-preview-frame"
              initial={{ scale: 0.94, y: 16 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.96, y: 10 }}
              transition={transition}
            >
              <LoadingImage
                src={images[currentIndex]}
                alt={`${projectName} — aperçu agrandi ${currentIndex + 1}`}
                sizes="90vw"
                loading="eager"
                className="project-preview-image"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default ProjectCardStack;
