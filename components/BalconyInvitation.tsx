"use client";

import Image from "next/image";
import { useEffect, useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChevronDown, Heart } from "lucide-react";
import { assets } from "@/lib/assets";
import { invitation } from "@/data/invitation";
import { CanvasParticles } from "@/components/CanvasParticles";
import { SVGDivider } from "@/components/SVGDivider";

type BalconyInvitationProps = {
  ready: boolean;
  reducedMotion: boolean;
};

export function BalconyInvitation({ ready, reducedMotion }: BalconyInvitationProps) {
  const sceneRef = useRef<HTMLElement | null>(null);
  const bgRef = useRef<HTMLDivElement | null>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);
  const lightRefs = useRef<HTMLDivElement[]>([]);

  useLayoutEffect(() => {
    const scene = sceneRef.current;
    if (!scene) {
      return;
    }

    gsap.registerPlugin(ScrollTrigger);
    gsap.set(scene, { autoAlpha: 0 });
    gsap.set(scene.querySelectorAll("[data-draw-path]"), { strokeDasharray: 400, strokeDashoffset: 400 });

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => {
        if (trigger.trigger === scene) {
          trigger.kill();
        }
      });
    };
  }, []);

  useEffect(() => {
    const scene = sceneRef.current;
    if (!scene || !ready) {
      return;
    }

    const context = gsap.context(() => {
      const paths = gsap.utils.toArray<SVGPathElement>("[data-draw-path]", scene);
      paths.forEach((path) => {
        const length = path.getTotalLength();
        gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });
      });
      gsap.set(".scroll-cue", { xPercent: -50 });

      const letters = scene.querySelectorAll(".hero-name-letter");
      const reveal = gsap.timeline({ defaults: { ease: "power3.out" } });

      reveal
        .to(scene, { autoAlpha: 1, duration: reducedMotion ? 0.15 : 0.55 })
        .fromTo(bgRef.current, { scale: 1.12, filter: "blur(14px)", yPercent: 3 }, { scale: 1, filter: "blur(0px)", yPercent: 0, duration: reducedMotion ? 0.4 : 2.2, ease: "power4.out" }, 0)
        .fromTo(".balcony-floral", { y: 54, autoAlpha: 0, scale: 0.95 }, { y: 0, autoAlpha: 1, scale: 1, duration: reducedMotion ? 0.35 : 1.55, stagger: 0.12 }, 0.5)
        .fromTo(cardRef.current, { y: 42, autoAlpha: 0, scale: 0.96, filter: "blur(16px)" }, { y: 0, autoAlpha: 1, scale: 1, filter: "blur(0px)", duration: reducedMotion ? 0.35 : 1.5 }, 0.85)
        .fromTo(".hero-kicker, .hero-details", { y: 20, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: reducedMotion ? 0.2 : 0.85, stagger: 0.12 }, 1.1)
        .fromTo(letters, { yPercent: 120, rotateX: -65, autoAlpha: 0 }, { yPercent: 0, rotateX: 0, autoAlpha: 1, duration: reducedMotion ? 0.2 : 0.88, stagger: reducedMotion ? 0.005 : 0.035, ease: "back.out(1.45)" }, 1.24)
        .to(paths, { strokeDashoffset: 0, duration: reducedMotion ? 0.25 : 1.25, stagger: 0.08 }, 1.42)
        .fromTo(".scroll-cue", { y: -8, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: reducedMotion ? 0.2 : 0.8 }, 1.9);

      if (!reducedMotion) {
        gsap.timeline({ repeat: -1, yoyo: true, defaults: { ease: "sine.inOut" } })
          .to(cardRef.current, { y: -10, duration: 4.6 }, 0)
          .to(".balcony-floral", { y: -12, rotation: 0.9, duration: 5.2, stagger: 0.1 }, 0)
          .to(lightRefs.current, { rotation: (index) => (index % 2 === 0 ? 2.4 : -2.4), transformOrigin: "50% 0%", duration: 3.9, stagger: 0.22 }, 0);
      }

      gsap.to(bgRef.current, {
        yPercent: 12,
        scale: 1.08,
        ease: "none",
        scrollTrigger: {
          trigger: scene,
          start: "top top",
          end: "bottom top",
          scrub: 1.2,
        },
      });

      gsap.to(".balcony-foreground", {
        yPercent: -10,
        ease: "none",
        scrollTrigger: {
          trigger: scene,
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });
    }, scene);

    return () => context.revert();
  }, [ready, reducedMotion]);

  const name = invitation.couple.jointName;

  return (
    <section ref={sceneRef} className="balcony-scene" aria-label="Wedding invitation reveal">
      <div ref={bgRef} className="balcony-background">
        <Image src={assets.palace} alt="" fill priority sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,18,37,0.2)_0%,rgba(7,18,37,0.16)_46%,rgba(7,18,37,0.78)_100%)]" />
      </div>

      <Image className="balcony-ray" src={assets.lightRay} alt="" width={1376} height={768} priority />
      <div className="balcony-fog" />
      <CanvasParticles variant="dust" density={1.1} intensity={0.92} className="opacity-75" />
      <CanvasParticles variant="petals" density={0.9} intensity={0.74} className="opacity-80" />

      {[0, 1, 2].map((light) => (
        <div
          key={light}
          ref={(node) => {
            if (node) {
              lightRefs.current[light] = node;
            }
          }}
          className={`hanging-light hanging-light-${light + 1}`}
        >
          <span />
        </div>
      ))}

      <div className="balcony-foreground">
        <Image className="balcony-floral balcony-floral-left" src={assets.floralLeft} alt="" width={520} height={284} priority />
        <Image className="balcony-floral balcony-floral-right" src={assets.floralRight} alt="" width={520} height={284} priority />
      </div>

      <div ref={cardRef} className="invitation-card">
        <Heart className="mx-auto mb-4 text-ivory-50/90" fill="currentColor" size={27} strokeWidth={1.3} />
        <p className="hero-kicker font-script text-2xl text-ivory-50 sm:text-3xl">We are honoured to welcome you to</p>
        <p className="hero-kicker mt-1 font-script text-2xl text-ivory-50 sm:text-3xl">the wedding ceremony of</p>
        <SVGDivider className="mx-auto my-1 max-w-sm" />
        <h1 className="hero-name font-script text-[clamp(4.2rem,15vw,8.7rem)] leading-none text-ivory-50">
          {name.split("").map((letter, index) => (
            <span key={`${letter}-${index}`} className="hero-name-letter">
              {letter === " " ? "\u00A0" : letter}
            </span>
          ))}
        </h1>
        <div className="hero-details mt-2 grid gap-5 text-sm leading-6 text-ivory-50/88 sm:grid-cols-[1fr_auto_1fr] sm:text-base">
          <div>
            {invitation.couple.groomDetails.map((detail) => (
              <p key={detail}>{detail}</p>
            ))}
          </div>
          <span className="hidden self-center font-script text-5xl text-gold-100 sm:block">&</span>
          <div>
            {invitation.couple.brideDetails.map((detail) => (
              <p key={detail}>{detail}</p>
            ))}
          </div>
        </div>
        <p className="hero-details mt-6 text-xs uppercase text-gold-100/80 sm:text-sm">
          {invitation.displayDate} · {invitation.displayTime}
        </p>
      </div>

      <div className="scroll-cue">
        <span>SCROLL</span>
        <ChevronDown size={22} />
      </div>
    </section>
  );
}
