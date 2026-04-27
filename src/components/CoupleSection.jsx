import { motion, useInView } from "motion/react";
import { useRef } from "react";

function CoupleCard({ name, title, relation, side, delay }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      className="w-full max-w-[320px] flex flex-col items-center text-center px-6 sm:px-8 py-8 sm:py-10"
      style={{
        background: "rgba(90,10,26,0.4)",
        border: "1px solid rgba(201,164,92,0.2)",
        borderRadius: 2,
      }}
      initial={{
        opacity: 0,
        x: side === "left" ? -40 : 40,
      }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="relative mb-5 sm:mb-6">
        <svg viewBox="0 0 100 100" className="w-20 h-20 sm:w-24 sm:h-24">
          <defs>
            <radialGradient id={`grad-${side}`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#7a1528" />
              <stop offset="100%" stopColor="#3d0610" />
            </radialGradient>
          </defs>

          <circle
            cx="50"
            cy="50"
            r="46"
            fill="none"
            stroke="#c9a45c"
            strokeWidth="0.8"
            strokeDasharray="3 4"
          />

          <circle
            cx="50"
            cy="50"
            r="38"
            fill={`url(#grad-${side})`}
            stroke="#c9a45c"
            strokeWidth="0.5"
          />

          {[0, 60, 120, 180, 240, 300].map((angle) => (
            <ellipse
              key={angle}
              cx="50"
              cy="50"
              rx="4"
              ry="10"
              fill="none"
              stroke="#c9a45c"
              strokeWidth="0.5"
              opacity="0.5"
              transform={`rotate(${angle} 50 50) translate(0 -24)`}
            />
          ))}

          <text
            x="50"
            y="56"
            textAnchor="middle"
            fontFamily="Great Vibes, cursive"
            fontSize="28"
            fill="#e8c97e"
          >
            {name.charAt(0)}
          </text>
        </svg>
      </div>

      <p
        className="font-script text-3xl sm:text-4xl mb-1"
        style={{ color: "#e8c97e" }}
      >
        {name.split(" ")[0]}
      </p>

      <p
        className="font-script text-xl sm:text-2xl mb-3"
        style={{ color: "#c9a45c" }}
      >
        {name.split(" ").slice(1).join(" ")}
      </p>

      <div className="gold-line w-16 mx-auto mb-3" />

      <p
        className="text-[10px] sm:text-xs tracking-widest uppercase mb-1"
        style={{
          color: "rgba(201,164,92,0.5)",
          fontFamily: "Cinzel, serif",
        }}
      >
        {title}
      </p>

      <p
        className="text-xs sm:text-sm leading-relaxed"
        style={{ color: "rgba(245,232,196,0.7)" }}
      >
        {relation}
      </p>
    </motion.div>
  );
}

export default function CoupleSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section
      className="relative overflow-hidden px-4 sm:px-6 py-16 sm:py-20 md:py-24"
      style={{
        background: "linear-gradient(180deg, #2a0408 0%, #3d0610 100%)",
      }}
    >
      <motion.div
        ref={ref}
        className="text-center mb-10 sm:mb-14 md:mb-16 max-w-3xl mx-auto"
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
      >
        <p
          className="font-arabic text-base sm:text-xl leading-loose mb-2 px-2"
          style={{ color: "rgba(201,164,92,0.7)" }}
        >
          وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا
        </p>

        <p
          className="text-[11px] sm:text-xs italic tracking-wide mt-1 leading-relaxed px-4"
          style={{ color: "rgba(245,232,196,0.5)" }}
        >
          "And of His signs is that He created for you from yourselves mates" —
          Quran 30:21
        </p>

        <div className="gold-line mt-6 sm:mt-8 max-w-xs mx-auto" />
      </motion.div>

      <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-center gap-6 md:gap-8 lg:gap-12">
        <CoupleCard
          name="Shahira Muhammed"
          title="Bride"
          relation="D/O Late Muhammed Umer AP"
          side="left"
          delay={0}
        />

        <motion.div
          className="flex flex-row md:flex-col items-center justify-center gap-3 my-1 md:my-0"
          initial={{ opacity: 0, scale: 0 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ delay: 0.4, type: "spring", stiffness: 200 }}
        >
          <svg
            viewBox="0 0 60 80"
            className="w-9 h-12 sm:w-10 sm:h-14 md:w-12 md:h-16"
            fill="none"
          >
            <path
              d="M30 26 C30 26 10 18 10 8 C10 2 15 0 20 0 C24 0 28 3 30 6 C32 3 36 0 40 0 C45 0 50 2 50 8 C50 18 30 26 30 26Z"
              fill="#c0454e"
              opacity="0.7"
            />
            <path
              d="M30 26 C30 26 10 18 10 8 C10 2 15 0 20 0 C24 0 28 3 30 6 C32 3 36 0 40 0 C45 0 50 2 50 8 C50 18 30 26 30 26Z"
              fill="none"
              stroke="#c9a45c"
              strokeWidth="1"
            />
            <line
              x1="30"
              y1="28"
              x2="30"
              y2="78"
              stroke="#c9a45c"
              strokeWidth="0.5"
              strokeDasharray="2 3"
            />
          </svg>

          <p
            className="font-script text-4xl sm:text-5xl leading-none"
            style={{ color: "#c9a45c" }}
          >
            &amp;
          </p>
        </motion.div>

        <CoupleCard
          name="Shafeeq Siddiq"
          title="Groom"
          relation="S/O Siddiq AP"
          side="right"
          delay={0.2}
        />
      </div>
    </section>
  );
}