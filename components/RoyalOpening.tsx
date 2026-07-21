"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { assets } from "@/lib/assets";
import { CanvasParticles } from "@/components/CanvasParticles";

type RoyalOpeningProps = {
  onOpening: () => void;
  onComplete: () => void;
  startAmbient: () => Promise<void>;
  playPaper: () => Promise<void>;
  playSeal: () => Promise<void>;
  reducedMotion: boolean;
};

export function RoyalOpening({
  onOpening,
  onComplete,
  startAmbient,
  playPaper,
  playSeal,
  reducedMotion,
}: RoyalOpeningProps) {
  const rootRef = useRef<HTMLElement | null>(null);
  const cameraRef = useRef<HTMLDivElement | null>(null);
  const leftPanelRef = useRef<HTMLDivElement | null>(null);
  const rightPanelRef = useRef<HTMLDivElement | null>(null);
  const sealRef = useRef<HTMLButtonElement | null>(null);
  const shadeRef = useRef<HTMLDivElement | null>(null);
  const sparkRefs = useRef<HTMLSpanElement[]>([]);
  const openedRef = useRef(false);
  const [isReady, setIsReady] = useState(false);
  const promptRef = useRef<HTMLParagraphElement | null>(null);

  useEffect(() => {
    setIsReady(true);
  }, []);

  const openInvitation = () => {
    if (openedRef.current) {
      return;
    }

    const root = rootRef.current;
    const camera = cameraRef.current;
    const leftPanel = leftPanelRef.current;
    const rightPanel = rightPanelRef.current;
    const seal = sealRef.current;
    const shade = shadeRef.current;
    const prompt = promptRef.current;

    if (!root || !camera || !leftPanel || !rightPanel || !seal || !shade || !prompt) {
      return;
    }

    openedRef.current = true;
    onOpening();
    void startAmbient();
    void playSeal();
    window.setTimeout(() => void playPaper(), 300);

    const burstDuration = reducedMotion ? 0.12 : 0.3;
    const openDuration = reducedMotion ? 0.5 : 3.85;
    const sparks = sparkRefs.current.filter(Boolean);

    const timeline = gsap.timeline({
      defaults: { ease: "power3.inOut" },
      onComplete,
    });

    timeline
      .set(seal, { pointerEvents: "none" })
      .to(prompt, { autoAlpha: 0, duration: 0.2, ease: "power2.out", }, 0)
      .to(seal, { scale: 0.9, duration: reducedMotion ? 0.08 : 0.2, ease: "power2.in" })
      .to(seal, { scale: 1.055, duration: reducedMotion ? 0.08 : 0.12, ease: "back.out(2.3)" })
      .fromTo(
        sparks,
        { autoAlpha: 0, scale: 0.15, x: 0, y: 0 },
        {
          autoAlpha: 1,
          scale: (index) => 0.55 + (index % 3) * 0.18,
          x: (index) => Math.cos((index / sparks.length) * Math.PI * 2) * (62 + (index % 4) * 12),
          y: (index) => Math.sin((index / sparks.length) * Math.PI * 2) * (62 + (index % 4) * 12),
          duration: burstDuration,
          stagger: 0.008,
          ease: "power2.out",
        },
        reducedMotion ? 0.08 : 0.17,
      )
      .to(sparks, { autoAlpha: 0, scale: 0.1, duration: reducedMotion ? 0.06 : 0.18, ease: "power2.in" }, reducedMotion ? 0.16 : 0.38)
      .to(seal, { autoAlpha: 0, scale: 0.82, duration: reducedMotion ? 0.1 : 0.26, ease: "power2.out" }, reducedMotion ? 0.15 : 0.92)
      .to(leftPanel, { xPercent: -102, duration: openDuration, ease: "power4.inOut" }, reducedMotion ? 0.18 : 0.68)
      .to(rightPanel, { xPercent: 102, duration: openDuration, ease: "power4.inOut" }, reducedMotion ? 0.18 : 0.68)
      .to(camera, { scale: 1.035, duration: openDuration, ease: "power3.out" }, reducedMotion ? 0.18 : 0.38)
      .to(shade, { autoAlpha: 0, duration: reducedMotion ? 0.28 : 1.18, ease: "sine.out" }, reducedMotion ? 0.26 : 0.66)
      .to(root, { autoAlpha: 0, duration: reducedMotion ? 0.1 : 0.36, ease: "sine.out" }, reducedMotion ? 0.8 : 2.02);
  };

  if (!isReady) {
    return null;
  }

  return (
    <section ref={rootRef} className="royal-opening" aria-label="Royal invitation cover">
      <div ref={cameraRef} className="royal-opening-camera">
        <div className="royal-opening-background" />
        <CanvasParticles variant="dust" density={0.42} intensity={0.42} className="royal-opening-dust" />
        <CanvasParticles variant="gold" density={0.24} intensity={0.28} className="royal-opening-gold" />
        <div ref={shadeRef} className="royal-opening-shade" />

        <div ref={leftPanelRef} className="royal-panel royal-panel-left">
          <Image src={assets.royalDoorPanel} alt="" fill priority sizes="50vw" className="royal-panel-art" />
        </div>
        <div ref={rightPanelRef} className="royal-panel royal-panel-right">
          <Image src={assets.royalDoorPanel} alt="" fill priority sizes="50vw" className="royal-panel-art royal-panel-art-mirrored" />
        </div>

        <div className="royal-opening-border" aria-hidden="true" />
        <div className="royal-opening-border-shimmer" aria-hidden="true" />

        <button ref={sealRef} className="royal-seal" type="button" onClick={openInvitation} aria-label="Open invitation">
          <span className="royal-seal-glow" />
          <Image src={assets.emeraldWaxSeal} alt="" fill priority sizes="176px" className="royal-seal-image" />
          {Array.from({ length: 16 }, (_, index) => (
            <span
              key={index}
              ref={(node) => {
                if (node) {
                  sparkRefs.current[index] = node;
                }
              }}
              className="royal-seal-spark"
            />
          ))}
        </button>
        <p ref={promptRef} className="royal-opening-prompt">Touch to Open</p>
      </div>
    </section>
  );
}
