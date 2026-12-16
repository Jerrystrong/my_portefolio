// components/TextureFilter.tsx : à monter UNE fois dans l'app
export function TextureFilter() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
      <filter id="texture" x="-5%" y="-5%" width="110%" height="110%">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.4"   // grain fin (≈ Size 4 dans Figma)
          numOctaves="2"
          seed="3"
          result="noise"
        />
        <feDisplacementMap
          in="SourceGraphic"
          in2="noise"
          scale="8"              // amplitude du déplacement (≈ Radius 4-6)
          xChannelSelector="R"
          yChannelSelector="G"
        />
      </filter>
    </svg>
  );
}