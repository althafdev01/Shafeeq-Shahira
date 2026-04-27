"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";

type BackgroundMusicProps = {
  src: string;
  title?: string;
  startOnFirstInteraction?: boolean;
  enabled?: boolean;
};

export function BackgroundMusic({
  src,
  title = "Ala jabili sa'adati",
  startOnFirstInteraction = true,
  enabled = true,
}: BackgroundMusicProps) {
  const reduce = useReducedMotion();
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [hasArmed, setHasArmed] = useState(false);

  const tryPlay = useCallback(async (muted = false) => {
    const audio = audioRef.current;
    if (!audio) return false;

    try {
      audio.volume = 0.45;
      audio.muted = muted;
      await audio.play();
      setIsMuted(muted);
      setIsPlaying(true);
      return true;
    } catch {
      setIsPlaying(false);
      return false;
    }
  }, []);

  const pause = useCallback(() => {
    audioRef.current?.pause();
    setIsPlaying(false);
  }, []);

  const enableSound = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.muted = false;
    setIsMuted(false);
    void tryPlay(false);
  }, [tryPlay]);

  const toggle = useCallback(() => {
    if (isPlaying) {
      pause();
      return;
    }

    void tryPlay(false);
  }, [isPlaying, pause, tryPlay]);

  useEffect(() => {
    if (!enabled) return;

    const startPlayback = async () => {
      const startedWithSound = await tryPlay(false);
      if (!startedWithSound) {
        void tryPlay(true);
      }
    };

    void startPlayback();
  }, [enabled, tryPlay]);

  useEffect(() => {
    if (!enabled || !startOnFirstInteraction || hasArmed) return;

    const armPlayback = () => {
      setHasArmed(true);

      if (isMuted) {
        enableSound();
        return;
      }

      void tryPlay(false);
    };

    const events: Array<keyof DocumentEventMap> = [
      "click",
      "pointerdown",
      "keydown",
      "touchstart",
    ];

    events.forEach((eventName) => {
      document.addEventListener(eventName, armPlayback, {
        once: true,
        capture: true,
      });
    });

    return () => {
      events.forEach((eventName) => {
        document.removeEventListener(eventName, armPlayback, true);
      });
    };
  }, [enabled, enableSound, hasArmed, isMuted, startOnFirstInteraction, tryPlay]);

  return (
    <>
      <audio
        ref={audioRef}
        src={src}
        loop
        preload="auto"
        playsInline
        autoPlay
        onCanPlayThrough={() => {
          if (!enabled || isPlaying) return;
          void tryPlay(false);
        }}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        aria-hidden="true"
      />

      <motion.button
        type="button"
        onClick={toggle}
        aria-label={isPlaying ? `Pause ${title}` : `Play ${title}`}
        aria-pressed={isPlaying}
        title={`${title} - ${isPlaying ? "playing" : "paused"}${isMuted ? " (muted)" : ""}`}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        whileHover={reduce ? undefined : { scale: 1.05 }}
        whileTap={reduce ? undefined : { scale: 0.95 }}
        className="fixed right-4 bottom-4 z-[10000] flex h-12 w-12 items-center justify-center rounded-full border text-[#f5e8c4] outline-none backdrop-blur transition duration-200 hover:bg-[#5a0a1a] focus-visible:ring-2 focus-visible:ring-[#c9a45c] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f0e8d5] sm:right-6 sm:bottom-6"
        style={{
          borderColor: "rgba(201, 164, 92, 0.45)",
          background: "rgba(61, 6, 16, 0.9)",
          boxShadow: "0 14px 30px rgba(42, 4, 8, 0.32)",
        }}
      >
        {isPlaying && !reduce ? (
          <>
            <motion.span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-full border border-white/40"
              animate={{ scale: [1, 1.45], opacity: [0.55, 0] }}
              transition={{ duration: 2, ease: "easeOut", repeat: Infinity }}
            />
            <motion.span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-full border border-white/30"
              animate={{ scale: [1, 1.7], opacity: [0.4, 0] }}
              transition={{
                duration: 2,
                ease: "easeOut",
                repeat: Infinity,
                delay: 0.6,
              }}
            />
          </>
        ) : null}

        {isPlaying ? (
          <svg
            viewBox="0 0 24 24"
            className="relative h-5 w-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M9 5v14" />
            <path d="M15 5v14" />
          </svg>
        ) : (
          <svg
            viewBox="0 0 24 24"
            className="relative h-5 w-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M9 18V6l11 6-11 6Z" />
            <path d="M5 5v14" opacity="0.45" />
          </svg>
        )}
      </motion.button>
    </>
  );
}
