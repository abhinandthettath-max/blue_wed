"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { assets } from "@/lib/assets";
import { CanvasParticles } from "@/components/CanvasParticles";
import { invitation } from "@/data/invitation";

type OpeningEnvelopeProps = {
  onComplete: () => void;
  startAmbient: () => Promise<void>;
  playPaper: () => Promise<void>;
  playSeal: () => Promise<void>;
  reducedMotion: boolean;
};

export function OpeningEnvelope({
  onComplete,
  startAmbient,
  playPaper,
  playSeal,
  reducedMotion,
}: OpeningEnvelopeProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const cameraRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const backRef = useRef<HTMLDivElement | null>(null);
  const frontRef = useRef<HTMLDivElement | null>(null);
  const flapRef = useRef<HTMLDivElement | null>(null);
  const letterRef = useRef<HTMLDivElement | null>(null);
  const sealRef = useRef<HTMLButtonElement | null>(null);
  const bloomRef = useRef<HTMLDivElement | null>(null);
  const idleTimelineRef = useRef<gsap.core.Timeline | null>(null);
  const sealPieces = useRef<HTMLSpanElement[]>([]);
  const openedRef = useRef(false);
  const [particleIntensity, setParticleIntensity] = useState(0.78);

  useEffect(() => {
    const root = rootRef.current;
    const camera = cameraRef.current;
    const stage = stageRef.current;

    if (!root || !camera || !stage) {
      return;
    }

    const context = gsap.context(() => {
      gsap.set(camera, { transformPerspective: 1200, transformStyle: "preserve-3d" });
      gsap.set(stage, { autoAlpha: 0, y: 34, scale: 0.92, rotateX: 4 });
      gsap.set(backRef.current, { z: 2, transformOrigin: "50% 50%" });
      gsap.set(frontRef.current, { z: 32, transformOrigin: "50% 72%" });
      gsap.set(flapRef.current, { transformOrigin: "50% 43%", rotateX: 0, z: 56 });
      gsap.set(letterRef.current, {
        autoAlpha: 0,
        yPercent: 3,
        scale: 1.018,
        z: 12,
        filter: "blur(0px)",
        transformOrigin: "50% 50%",
      });
      gsap.set(sealRef.current, { xPercent: -50, yPercent: -50 });
      gsap.set(bloomRef.current, { autoAlpha: 0 });

      const intro = gsap.timeline({ defaults: { ease: "power3.out" } });
      intro
        .to(stage, { autoAlpha: 1, y: 0, scale: 1, rotateX: 0, duration: reducedMotion ? 0.45 : 2.1 })
        .fromTo(".phone-cover-piece", { y: 26, autoAlpha: 0, filter: "blur(12px)" }, { y: 0, autoAlpha: 1, filter: "blur(0px)", duration: reducedMotion ? 0.35 : 1.35, stagger: 0.08 }, "-=1.2")
        .set(letterRef.current, { autoAlpha: 1 })
        .fromTo(sealRef.current, { scale: 0.65, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: reducedMotion ? 0.2 : 0.9, ease: "back.out(1.7)" }, "-=0.55");

      if (!reducedMotion) {
        idleTimelineRef.current = gsap.timeline({ repeat: -1, yoyo: true, defaults: { ease: "sine.inOut" } })
          .to(stage, { y: -8, rotation: -0.18, duration: 4.8 }, 0)
          .to(flapRef.current, { y: -5, rotation: 0.18, duration: 4.4 }, 0)
          .to(frontRef.current, { y: 4, rotation: -0.12, duration: 4.8 }, 0);
      }

      const rotateX = gsap.quickTo(camera, "rotationX", { duration: 0.75, ease: "power3.out" });
      const rotateY = gsap.quickTo(camera, "rotationY", { duration: 0.75, ease: "power3.out" });

      const handlePointerMove = (event: PointerEvent) => {
        if (openedRef.current || reducedMotion) {
          return;
        }

        const x = event.clientX / window.innerWidth - 0.5;
        const y = event.clientY / window.innerHeight - 0.5;
        rotateY(x * 9);
        rotateX(y * -7);
      };

      const resetTilt = () => {
        rotateX(0);
        rotateY(0);
      };

      window.addEventListener("pointermove", handlePointerMove);
      window.addEventListener("pointerleave", resetTilt);

      return () => {
        window.removeEventListener("pointermove", handlePointerMove);
        window.removeEventListener("pointerleave", resetTilt);
      };
    }, root);

    return () => context.revert();
  }, [reducedMotion]);

  const openEnvelope = async () => {
    if (openedRef.current) {
      return;
    }

    openedRef.current = true;
    idleTimelineRef.current?.kill();
    void startAmbient();
    void playSeal();
    window.setTimeout(() => void playPaper(), 260);

    const camera = cameraRef.current;
    const stage = stageRef.current;

    if (!camera || !stage) {
      onComplete();
      return;
    }

    gsap.killTweensOf([backRef.current, frontRef.current, flapRef.current, letterRef.current]);

    const timeline = gsap.timeline({
      defaults: { ease: "power3.inOut" },
      onComplete,
    });

    // This is the hero sequence: seal fracture, paper mechanics, then a layered camera push into bloom.
    timeline
      .add(() => setParticleIntensity(reducedMotion ? 1.15 : 2.25), 0)
      .set(letterRef.current, { autoAlpha: 1, filter: "blur(0px)" }, 0)
      .to(sealRef.current, { scale: 0.94, duration: 0.16, ease: "power2.in" }, 0)
      .to(".seal-crack", { strokeDashoffset: 0, duration: reducedMotion ? 0.1 : 0.34, ease: "power2.out" }, 0.05)
      .to(
        sealPieces.current,
        {
          x: (index) => [-34, 32, -22, 28][index] ?? 0,
          y: (index) => [-25, -19, 26, 22][index] ?? 0,
          rotate: (index) => [-26, 31, 19, -22][index] ?? 0,
          scale: 0.74,
          autoAlpha: 0,
          duration: reducedMotion ? 0.18 : 1.05,
          stagger: 0.035,
          ease: "expo.out",
        },
        0.12,
      )
      .to(sealRef.current, { pointerEvents: "none", duration: 0.01 }, 0.12)
      .to(
        flapRef.current,
        {
          rotateX: -106,
          y: -28,
          z: 118,
          filter: "brightness(1.12) saturate(1.04) drop-shadow(0 30px 36px rgba(60, 24, 42, 0.22))",
          duration: reducedMotion ? 0.35 : 2.75,
          ease: "expo.inOut",
        },
        reducedMotion ? 0.22 : 0.5,
      )
      .to(sealRef.current, { autoAlpha: 0, scale: 0.72, duration: reducedMotion ? 0.15 : 0.55, ease: "power2.out" }, reducedMotion ? 0.36 : 0.66)
      .to(
        letterRef.current,
        {
          yPercent: 0,
          scale: 1,
          z: 38,
          duration: reducedMotion ? 0.42 : 2.25,
          ease: "power4.inOut",
        },
        reducedMotion ? 0.35 : 0.95,
      )
      .to(backRef.current, { autoAlpha: 0, duration: reducedMotion ? 0.18 : 0.95, ease: "sine.out" }, reducedMotion ? 0.62 : 2.35)
      .to(frontRef.current, { yPercent: 5, autoAlpha: 0, filter: "blur(1px)", duration: reducedMotion ? 0.2 : 1.1, ease: "power3.inOut" }, reducedMotion ? 0.64 : 2.48)
      .to(flapRef.current, { autoAlpha: 0, duration: reducedMotion ? 0.2 : 0.92, ease: "sine.out" }, reducedMotion ? 0.78 : 3.05)
      .to(
        camera,
        {
          scale: 1.055,
          yPercent: 0,
          rotateX: 0,
          rotateY: 0,
          duration: reducedMotion ? 0.55 : 1.8,
          ease: "power4.inOut",
        },
        reducedMotion ? 1.2 : 4.55,
      )
      .to(".intro-background-depth", { scale: 1.08, yPercent: -2, duration: reducedMotion ? 0.55 : 1.8, ease: "power4.inOut" }, "<")
      .to(bloomRef.current, { autoAlpha: 1, duration: reducedMotion ? 0.18 : 1.1, ease: "sine.inOut" }, "-=0.74")
      .to(rootRef.current, { autoAlpha: 0, duration: reducedMotion ? 0.12 : 0.72, ease: "sine.out" }, "-=0.15");
  };

  return (
    <section ref={rootRef} className="intro-scene" aria-label="Interactive envelope opening">
      <div className="intro-background-depth absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_36%,rgba(255,239,190,0.18),transparent_34%),linear-gradient(140deg,#071225_0%,#10264f_46%,#21142a_100%)]" />
        <div className="luxury-grain" />
      </div>
      <CanvasParticles className="opacity-90" density={1.2} intensity={particleIntensity} />

      <div ref={cameraRef} className="intro-camera">
        <div ref={stageRef} className="envelope-stage phone-card-stage">
          <div className="envelope-shadow" />

          <div ref={letterRef} className="intro-layer envelope-layer envelope-letter phone-open-card">
            <Image src={assets.phoneInvitationCard} alt="" fill priority sizes="(max-width: 768px) 100vw, 430px" />
            <div className="letter-glow" />
            <div className="phone-invitation-copy">
              <p className="phone-copy-kicker">Wedding Invitation</p>
              <h1>{invitation.couple.jointName}</h1>
              <p className="phone-copy-script">Together with their families</p>
              <div className="phone-copy-divider" />
              <p>{invitation.displayDate}</p>
              <p>{invitation.displayTime}</p>
              <p className="phone-copy-venue">{invitation.venue.name}</p>
            </div>
          </div>

          <div ref={backRef} className="intro-layer envelope-layer envelope-back phone-cover-piece phone-cover-base">
            <Image src={assets.phoneEnvelopeCover} alt="" fill priority sizes="(max-width: 768px) 100vw, 430px" />
          </div>

          <div ref={flapRef} className="intro-layer envelope-layer envelope-flap phone-cover-piece phone-cover-flap">
            <div className="phone-flap-face phone-flap-front">
              <Image src={assets.phoneEnvelopeCover} alt="" fill priority sizes="(max-width: 768px) 100vw, 430px" />
            </div>
            <div className="phone-flap-face phone-flap-back" />
          </div>

          <div ref={frontRef} className="intro-layer envelope-layer envelope-front phone-cover-piece phone-cover-pocket">
            <Image src={assets.phoneEnvelopeCover} alt="" fill priority sizes="(max-width: 768px) 100vw, 430px" />
            <div className="phone-cover-copy">
              <span>You are invited</span>
            </div>
          </div>

          <button ref={sealRef} className="wax-seal phone-wax-seal" type="button" onClick={openEnvelope} aria-label="Open invitation">
            {[0, 1, 2, 3].map((piece) => (
              <span
                key={piece}
                ref={(node) => {
                  if (node) {
                    sealPieces.current[piece] = node;
                  }
                }}
                className={`seal-piece seal-piece-${piece + 1}`}
              />
            ))}
            <svg className="seal-cracks" viewBox="0 0 96 96" aria-hidden="true">
              {["M48 9 L43 35 L52 48 L45 70 L49 88", "M16 43 L41 38 L49 49 L77 45", "M30 18 L43 35 L36 52 L20 69", "M64 21 L53 47 L66 59 L78 78"].map((path) => (
                <path key={path} className="seal-crack" d={path} />
              ))}
            </svg>
            <span className="seal-monogram seal-open-text">Tap<br />to open</span>
          </button>
        </div>
      </div>

      <div ref={bloomRef} className="white-bloom" />
    </section>
  );
}
