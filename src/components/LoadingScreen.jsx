import { motion, AnimatePresence } from "motion/react";
import { useEffect, useState } from "react";

export default function LoadingScreen({ onComplete }) {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 250),
      setTimeout(() => setPhase(2), 850),
      setTimeout(() => setPhase(3), 1450),
      setTimeout(() => setPhase(4), 2050),
      setTimeout(() => onComplete(), 2500),
    ];
    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  const petals = Array.from({ length: 8 }, (_, i) => i);

  return (
    <motion.div
      className="fixed inset-0 z-9999 flex flex-col items-center justify-center"
      style={{
        background:
          "linear-gradient(160deg, #3d0610 0%, #5a0a1a 50%, #2a0408 100%)",
      }}
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
    >
      {/* Rotating rings */}
      <div className="relative" style={{ width: 280, height: 280 }}>
        {/* Outer ring */}
        <motion.div
          className="absolute inset-0 rounded-full spin-slow"
          style={{
            border: "1px dashed rgba(201,164,92,0.4)",
          }}
        />
        {/* Inner ring */}
        <motion.div
          className="absolute rounded-full spin-slow-reverse"
          style={{
            inset: 16,
            border: "0.5px dashed rgba(201,164,92,0.25)",
          }}
        />

        <svg viewBox="0 0 280 280" className="absolute inset-0 w-full h-full">
          {/* Arch */}
          <motion.path
            d="M 50 140 A 90 90 0 0 1 230 140"
            fill="none"
            stroke="#c9a45c"
            strokeWidth="1.2"
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{
              pathLength: phase >= 1 ? 1 : 0,
              opacity: phase >= 1 ? 1 : 0,
            }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
          />

          {/* 8 petals */}
          {/* {[
            "M140 78 Q158 104 140 128 Q122 104 140 78",
            "M195 88 Q188 115 165 118 Q166 92 195 88",
            "M207 140 Q182 155 162 140 Q182 125 207 140",
            "M195 192 Q168 185 162 162 Q188 165 195 192",
            "M140 202 Q122 176 140 152 Q158 176 140 202",
            "M85 192 Q92 165 118 162 Q112 185 85 192",
            "M73 140 Q98 125 118 140 Q98 155 73 140",
            "M85 88 Q114 92 115 118 Q92 115 85 88",
          ].map((d, i) => (
            <motion.path
              key={i}
              d={d}
              fill="none"
              stroke="#c9a45c"
              strokeWidth="1"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: phase >= 2 ? 1 : 0, opacity: phase >= 2 ? 1 : 0 }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: 'easeOut' }}
            />
          ))} */}

          {/* Heart outline */}
          <motion.path
            d="M140 168 C140 168 96 146 96 118 C96 103 107 94 118 94 C127 94 136 100 140 108 C144 100 153 94 162 94 C173 94 184 103 184 118 C184 146 140 168 140 168 Z"
            fill="none"
            stroke="#c0454e"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{
              pathLength: phase >= 2 ? 1 : 0,
              opacity: phase >= 2 ? 1 : 0,
            }}
            transition={{ duration: 1.2, delay: 0.5, ease: "easeInOut" }}
          />

          {/* Heart fill */}
          <motion.path
            d="M140 168 C140 168 96 146 96 118 C96 103 107 94 118 94 C127 94 136 100 140 108 C144 100 153 94 162 94 C173 94 184 103 184 118 C184 146 140 168 140 168 Z"
            fill="#c0454e"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{
              opacity: phase >= 3 ? 0.2 : 0,
              scale: phase >= 3 ? 1 : 0.8,
            }}
            transition={{ duration: 0.5 }}
            style={{ transformOrigin: "140px 130px" }}
          />

          {/* 6 dots */}
          {[
            [140, 52],
            [212, 94],
            [212, 186],
            [140, 228],
            [68, 186],
            [68, 94],
          ].map(([cx, cy], i) => (
            <motion.circle
              key={i}
              cx={cx}
              cy={cy}
              r="3"
              fill="#c9a45c"
              initial={{ scale: 0, opacity: 0 }}
              animate={{
                scale: phase >= 3 ? 1 : 0,
                opacity: phase >= 3 ? 0.85 : 0,
              }}
              transition={{ delay: i * 0.08, duration: 0.3, type: "spring" }}
              style={{ transformOrigin: `${cx}px ${cy}px` }}
            />
          ))}

          {/* Stars */}
          {[
            [140, 38],
            [226, 98],
            [226, 182],
            [140, 242],
            [54, 182],
            [54, 98],
          ].map(([x, y], i) => (
            <motion.path
              key={i}
              d={`M${x} ${y - 5} l2 4 4 2 -4 2 -2 4 -2 -4 -4 -2 4 -2z`}
              fill="#c9a45c"
              initial={{ opacity: 0, scale: 0 }}
              animate={{
                opacity: phase >= 4 ? [0, 1, 0] : 0,
                scale: phase >= 4 ? 1 : 0,
              }}
              transition={{ delay: i * 0.15, duration: 1.5, repeat: Infinity }}
              style={{ transformOrigin: `${x}px ${y}px` }}
            />
          ))}

          {/* Arabic text */}
          <motion.text
            x="140"
            y="194"
            textAnchor="middle"
            fontFamily="Amiri, serif"
            fontSize="16"
            fill="#c9a45c"
            initial={{ opacity: 0, y: 200 }}
            animate={{ opacity: phase >= 3 ? 1 : 0, y: phase >= 3 ? 194 : 200 }}
            transition={{ duration: 0.8 }}
          >
            بسم الله
          </motion.text>

          <motion.text
            x="140"
            y="222"
            textAnchor="middle"
            fontFamily="Cinzel, serif"
            fontSize="8"
            fill="#c9a45c"
            letterSpacing="4"
            initial={{ opacity: 0 }}
            animate={{ opacity: phase >= 4 ? 1 : 0 }}
            transition={{ duration: 0.8 }}
          >
            LOADING
          </motion.text>
        </svg>
      </div>

      {/* Pulse dots */}
      <div className="flex gap-2 mt-8">
        {[0, 0.25, 0.5].map((delay, i) => (
          <motion.div
            key={i}
            className="w-1.5 h-1.5 rounded-full"
            style={{ background: "#c9a45c" }}
            animate={{ opacity: [0.2, 1, 0.2], scale: [0.8, 1.2, 0.8] }}
            transition={{ duration: 1.5, repeat: Infinity, delay }}
          />
        ))}
      </div>

      <motion.p
        className="mt-4 text-xs tracking-[0.4em] uppercase"
        style={{ color: "#c9a45c", fontFamily: "Cinzel, serif", opacity: 0.7 }}
        initial={{ opacity: 0 }}
        animate={{ opacity: phase >= 4 ? 0.7 : 0 }}
        transition={{ duration: 1 }}
      >
        Nikkah Invitation
      </motion.p>
    </motion.div>
  );
}
