"use client";
import Galaxy from "./Galaxy";

export default function Background() {
  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 0,
        pointerEvents: "none",
      }}
    >
      <Galaxy
        mouseInteraction={false}
        mouseRepulsion={false}
        density={1.2}
        glowIntensity={0.25}
        saturation={0.0}
        hueShift={210}
        twinkleIntensity={0.4}
        rotationSpeed={0.03}
        starSpeed={0.3}
        speed={0.8}
        transparent={true}
      />
    </div>
  );
}