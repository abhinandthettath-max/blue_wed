"use client";

import { PropsWithChildren, useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SVGDivider } from "@/components/SVGDivider";
import { cn } from "@/lib/cn";

type SceneSectionProps = PropsWithChildren<{
  id: string;
  kicker: string;
  title: string;
  className?: string;
}>;

export function SceneSection({ id, kicker, title, className, children }: SceneSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) {
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const context = gsap.context(() => {
      const paths = gsap.utils.toArray<SVGPathElement>("[data-draw-path]", section);
      paths.forEach((path) => {
        const length = path.getTotalLength();
        gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });
      });

      const reveal = gsap.timeline({
        defaults: { ease: "power3.out" },
        scrollTrigger: {
          trigger: section,
          start: "top 76%",
          end: "bottom 36%",
          toggleActions: "play none none reverse",
        },
      });

      reveal
        .fromTo(section, { autoAlpha: 0.42, scale: 0.965, filter: "blur(12px)" }, { autoAlpha: 1, scale: 1, filter: "blur(0px)", duration: 1.15 })
        .fromTo(section.querySelectorAll(".scene-copy"), { y: 36, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.9, stagger: 0.08 }, "-=0.75")
        .to(paths, { strokeDashoffset: 0, duration: 1.25, stagger: 0.08 }, "-=0.8")
        .fromTo(section.querySelectorAll(".scene-item"), { y: 64, autoAlpha: 0, filter: "blur(10px)" }, { y: 0, autoAlpha: 1, filter: "blur(0px)", duration: 1.05, stagger: 0.12 }, "-=0.65");

      gsap.utils.toArray<HTMLElement>("[data-depth]", section).forEach((layer) => {
        const depth = Number(layer.dataset.depth ?? 1);
        gsap.to(layer, {
          yPercent: -16 * depth,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top bottom",
            end: "bottom top",
            scrub: 1.1,
          },
        });
      });
    }, section);

    return () => context.revert();
  }, []);

  return (
    <section ref={sectionRef} id={id} className={cn("scene-section", className)}>
      <div data-depth="0.6" className="scene-orb scene-orb-left" />
      <div data-depth="1.1" className="scene-orb scene-orb-right" />
      <div className="scene-inner">
        <div className="scene-copy mx-auto max-w-3xl text-center">
          <p className="eyebrow">{kicker}</p>
          <h2 className="font-display text-4xl text-ivory-50 sm:text-5xl md:text-6xl">{title}</h2>
          <SVGDivider className="mx-auto mt-3 max-w-md" />
        </div>
        <div className="mt-10 md:mt-14">{children}</div>
      </div>
    </section>
  );
}
