"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Volume2, VolumeX } from "lucide-react";
import { BalconyInvitation } from "@/components/BalconyInvitation";
import { RoyalOpening } from "@/components/RoyalOpening";
import { ScrollExperience } from "@/components/ScrollExperience";
import { useAudioEngine } from "@/hooks/useAudioEngine";
import { useLenis } from "@/hooks/useLenis";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

export function CinematicInvitation() {
  const reducedMotion = usePrefersReducedMotion();
  const [introComplete, setIntroComplete] = useState(false);
  const [showOpening, setShowOpening] = useState(true);
  const audio = useAudioEngine();

  useLenis(!introComplete || reducedMotion);

  useEffect(() => {
    document.documentElement.classList.toggle("intro-active", !introComplete);
    return () => document.documentElement.classList.remove("intro-active");
  }, [introComplete]);

  const handleIntroOpening = () => {
    setIntroComplete(true);
    requestAnimationFrame(() => {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    });
  };

  const handleIntroComplete = () => setShowOpening(false);

  return (
    <>
      <main className={introComplete ? "experience-shell is-revealed" : "experience-shell"}>
        <BalconyInvitation ready={introComplete} reducedMotion={reducedMotion} />
        <ScrollExperience />
      </main>

      {showOpening && (
        <RoyalOpening
          onOpening={handleIntroOpening}
          onComplete={handleIntroComplete}
          startAmbient={audio.startAmbient}
          playPaper={audio.playPaper}
          playSeal={audio.playSeal}
          reducedMotion={reducedMotion}
        />
      )}

      <motion.button
        whileTap={{ scale: 0.94 }}
        whileHover={{ y: -2 }}
        className="sound-toggle"
        type="button"
        onClick={audio.toggle}
        aria-label={audio.enabled ? "Mute ambient music" : "Play ambient music"}
      >
        {audio.enabled ? <Volume2 size={20} /> : <VolumeX size={20} />}
      </motion.button>
    </>
  );
}
