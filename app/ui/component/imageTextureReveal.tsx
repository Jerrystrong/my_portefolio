'use client';

import { useEffect, useId, useRef } from 'react';
import LoadingImage from './loadingImage';

type ImageTextureRevealProps = {
  src: string;
  alt: string;
  width: number;
  height: number;
  sizes: string;
  className: string;
};

const ImageTextureReveal = (props: ImageTextureRevealProps) => {
  const filterId = `image-texture-${useId().replace(/:/g, '')}`;
  const turbulenceRef = useRef<SVGFETurbulenceElement>(null);
  const displacementRef = useRef<SVGFEDisplacementMapElement>(null);
  const frameRef = useRef<number | null>(null);
  const activeRef = useRef(false);
  const interactionRef = useRef(false);

  useEffect(() => {
    const host = displacementRef.current?.ownerSVGElement?.parentElement;
    if (!host || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let phase = 0;
    let previousTime: number | null = null;
    let observer: IntersectionObserver | null = null;
    const setActive = (active: boolean) => {
      activeRef.current = active;
      if (!active && frameRef.current !== null) {
        cancelAnimationFrame(frameRef.current);
        frameRef.current = null;
        previousTime = null;
      }
      if (active && frameRef.current === null) frameRef.current = requestAnimationFrame(tick);
    };

    const tick = (now: number) => {
      frameRef.current = null;
      if (!activeRef.current) return;
      if (previousTime !== null && !interactionRef.current) {
        phase = (phase + (now - previousTime) / 4200) % 1;
      }
      previousTime = now;
      const cycleScale = 4 - 4 * Math.cos(phase * Math.PI * 2);
      const currentScale = Number(displacementRef.current?.getAttribute('scale') ?? 0);
      const targetScale = interactionRef.current ? 8 : cycleScale;
      const scale = currentScale + (targetScale - currentScale) * 0.08;
      displacementRef.current?.setAttribute('scale', scale.toFixed(2));
      turbulenceRef.current?.setAttribute('baseFrequency', '0.4');
      frameRef.current = requestAnimationFrame(tick);
    };

    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(([entry]) => setActive(entry.isIntersecting));
      observer.observe(host);
    } else {
      setActive(true);
    }

    return () => {
      observer?.disconnect();
      if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
    };
  }, []);

  const setInteracting = (interacting: boolean) => {
    interactionRef.current = interacting;
  };

  return (
    <div
      className="image-texture-reveal"
      onPointerEnter={() => setInteracting(true)}
      onPointerLeave={() => setInteracting(false)}
      onFocus={() => setInteracting(true)}
      onBlur={() => setInteracting(false)}
    >
      <svg className="image-texture-filter" aria-hidden="true" focusable="false">
        <filter id={filterId} x="-8%" y="-8%" width="116%" height="116%">
          <feTurbulence
            ref={turbulenceRef}
            type="fractalNoise"
            baseFrequency="0.4"
            numOctaves="2"
            seed="3"
            result="noise"
          />
          <feDisplacementMap
            ref={displacementRef}
            in="SourceGraphic"
            in2="noise"
            scale="0"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </svg>
      <div className="image-texture-reveal__image" style={{ filter: `url(#${filterId})` }}>
        <LoadingImage {...props} />
      </div>
    </div>
  );
};

export default ImageTextureReveal;
