import React from "react";
import { motion } from "framer-motion";
import { useLanguage } from "../context/LanguageContext";

export default function AnimatedIntro({ className = "animated-intro-svg" }) {
  const { lang } = useLanguage();

  if (lang === "ko") {
    return <KoreanIntroSVG className={className} />;
  }

  return <EnglishIntroSVG className={className} />;
}

/* =========================================================
   ENGLISH INTRO: "Sumin Jo" (Prominent Continuous Gradient)
   ========================================================= */
function EnglishIntroSVG({ className }) {
  return (
    <motion.svg
      viewBox="0 0 426 110"
      fill="none"
      className={className}
      initial={{ x: 160 }}
      animate={{ x: 0 }}
      transition={{
        delay: 0.75,
        duration: 0.65,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <defs>
        <linearGradient
          id="en-brand-gradient"
          gradientUnits="userSpaceOnUse"
          x1="28"
          y1="55"
          x2="355"
          y2="55"
        >
          <stop offset="0%" stopColor="#221933" />
          <stop offset="30%" stopColor="#5b21b6" />
          <stop offset="65%" stopColor="#db2777" />
          <stop offset="100%" stopColor="#ff2a6d" />
        </linearGradient>

        <clipPath id="clip-s">
          <motion.circle
            cx="52"
            cy="34"
            initial={{ r: 7 }}
            animate={{ r: 70 }}
            transition={{ delay: 0.5, duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
          />
        </clipPath>
        <clipPath id="clip-u">
          <motion.rect
            x="66"
            y="38"
            height="54"
            initial={{ width: 0 }}
            animate={{ width: 46 }}
            transition={{ delay: 0.75, duration: 0.32, ease: "easeOut" }}
          />
        </clipPath>
        <clipPath id="clip-m">
          <motion.rect
            x="114"
            y="38"
            height="54"
            initial={{ width: 0 }}
            animate={{ width: 68 }}
            transition={{ delay: 0.85, duration: 0.36, ease: "easeOut" }}
          />
        </clipPath>
        <clipPath id="clip-i">
          <motion.rect
            x="184"
            y="38"
            width="20"
            initial={{ height: 0 }}
            animate={{ height: 54 }}
            transition={{ delay: 0.95, duration: 0.25, ease: "easeOut" }}
          />
        </clipPath>
        <clipPath id="clip-n">
          <motion.rect
            x="206"
            y="38"
            height="54"
            initial={{ width: 0 }}
            animate={{ width: 46 }}
            transition={{ delay: 1.02, duration: 0.32, ease: "easeOut" }}
          />
        </clipPath>
        <clipPath id="clip-j">
          <motion.rect
            x="262"
            y="22"
            width="46"
            initial={{ height: 0 }}
            animate={{ height: 70 }}
            transition={{ delay: 1.12, duration: 0.32, ease: "easeOut" }}
          />
        </clipPath>
        <clipPath id="clip-o">
          <motion.circle
            cx="336"
            cy="64"
            initial={{ r: 0 }}
            animate={{ r: 26 }}
            transition={{ delay: 1.22, duration: 0.34, ease: "easeOut" }}
          />
        </clipPath>
      </defs>

      {/* 1. BALL-TO-"S" */}
      <motion.g
        clipPath="url(#clip-s)"
        initial={{ y: -50, scale: 0.5 }}
        animate={{ y: [-50, 0, -14, 0], scale: [0.5, 1.15, 0.95, 1] }}
        style={{ transformOrigin: "52px 34px" }}
        transition={{ duration: 0.5, times: [0, 0.45, 0.75, 1], ease: "easeOut" }}
      >
        <path
          d="M 52 34 C 26 26, 20 50, 44 55 C 68 60, 64 84, 32 79"
          stroke="url(#en-brand-gradient)"
          strokeWidth="11"
          strokeLinecap="round"
        />
      </motion.g>

      {/* 2. "u" (Pulled 10px closer to "S") */}
      <g clipPath="url(#clip-u)">
        <path
          d="M 76 48 L 76 66 C 76 84, 102 84, 102 66 M 102 48 L 102 80"
          stroke="url(#en-brand-gradient)"
          strokeWidth="11"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>

      {/* 3. "m" */}
      <g clipPath="url(#clip-m)">
        <path
          d="M 124 80 L 124 61 C 124 44, 148 44, 148 61 L 148 80 M 148 61 C 148 44, 172 44, 172 61 L 172 80"
          stroke="url(#en-brand-gradient)"
          strokeWidth="11"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>

      {/* 4. "i" */}
      <g clipPath="url(#clip-i)">
        <path
          d="M 194 48 L 194 80"
          stroke="url(#en-brand-gradient)"
          strokeWidth="11"
          strokeLinecap="round"
        />
      </g>
      <motion.circle
        cx="194"
        cy="31"
        r="6"
        fill="url(#en-brand-gradient)"
        initial={{ scale: 0, y: -14 }}
        animate={{ scale: 1, y: 0 }}
        transition={{ delay: 1.05, type: "spring", stiffness: 420, damping: 16 }}
      />

      {/* 5. "n" */}
      <g clipPath="url(#clip-n)">
        <path
          d="M 216 80 L 216 61 C 216 44, 242 44, 242 61 L 242 80"
          stroke="url(#en-brand-gradient)"
          strokeWidth="11"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>

      {/* 6. "J" */}
      <g clipPath="url(#clip-j)">
        <path
          d="M 298 32 L 298 66 C 298 83, 278 85, 272 73"
          stroke="url(#en-brand-gradient)"
          strokeWidth="11"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>

      {/* 7. "o" */}
      <g clipPath="url(#clip-o)">
        <circle
          cx="336"
          cy="64"
          r="16"
          stroke="url(#en-brand-gradient)"
          strokeWidth="11"
        />
      </g>
    </motion.svg>
  );
}

/* =========================================================
   KOREAN INTRO: "조수민" (Prominent Continuous Gradient)
   ========================================================= */
function KoreanIntroSVG({ className }) {
  return (
    <motion.svg
      viewBox="0 0 280 110"
      fill="none"
      className={className}
      initial={{ x: 88 }}
      animate={{ x: 0 }}
      transition={{
        delay: 0.78,
        duration: 0.65,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <defs>
        {/* Continuous horizontal gradient across "조수민" */}
        <linearGradient
          id="ko-brand-gradient"
          gradientUnits="userSpaceOnUse"
          x1="26"
          y1="55"
          x2="250"
          y2="55"
        >
          <stop offset="0%" stopColor="#221933" />
          <stop offset="32%" stopColor="#5b21b6" />
          <stop offset="68%" stopColor="#db2777" />
          <stop offset="100%" stopColor="#ff2a6d" />
        </linearGradient>

        <clipPath id="clip-ko-jo">
          <motion.circle
            cx="34"
            cy="30"
            initial={{ r: 7 }}
            animate={{ r: 75 }}
            transition={{ delay: 0.5, duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
          />
        </clipPath>

        <clipPath id="clip-ko-su">
          <motion.rect
            x="104"
            y="18"
            width="68"
            initial={{ height: 0 }}
            animate={{ height: 78 }}
            transition={{ delay: 0.85, duration: 0.38, ease: "easeOut" }}
          />
        </clipPath>

        <clipPath id="clip-ko-min">
          <motion.rect
            x="184"
            y="18"
            height="78"
            initial={{ width: 0 }}
            animate={{ width: 76 }}
            transition={{ delay: 1.05, duration: 0.42, ease: "easeOut" }}
          />
        </clipPath>
      </defs>

      {/* 1. BALL-TO-"조" (ㅈ + ㅗ) */}
      <motion.g
        clipPath="url(#clip-ko-jo)"
        initial={{ y: -50, scale: 0.5 }}
        animate={{ y: [-50, 0, -14, 0], scale: [0.5, 1.15, 0.95, 1] }}
        style={{ transformOrigin: "34px 30px" }}
        transition={{ duration: 0.5, times: [0, 0.45, 0.75, 1], ease: "easeOut" }}
      >
        <path
          d="M 34 30 L 70 30 M 52 30 C 48 44, 38 54, 30 58 M 52 40 C 57 48, 64 54, 72 58"
          stroke="url(#ko-brand-gradient)"
          strokeWidth="10.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M 52 64 L 52 78 M 26 78 L 78 78"
          stroke="url(#ko-brand-gradient)"
          strokeWidth="10.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </motion.g>

      {/* 2. "수" (ㅅ + ㅜ) */}
      <g clipPath="url(#clip-ko-su)">
        <path
          d="M 138 28 C 134 42, 124 52, 114 56 M 138 38 C 144 46, 152 52, 162 56"
          stroke="url(#ko-brand-gradient)"
          strokeWidth="10.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M 112 68 L 164 68 M 138 68 L 138 86"
          stroke="url(#ko-brand-gradient)"
          strokeWidth="10.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>

      {/* 3. "민" (ㅁ + ㅣ + ㄴ) */}
      <g clipPath="url(#clip-ko-min)">
        <rect
          x="196"
          y="28"
          width="30"
          height="26"
          rx="4"
          stroke="url(#ko-brand-gradient)"
          strokeWidth="10.5"
          strokeLinejoin="round"
        />
        <path
          d="M 244 24 L 244 62"
          stroke="url(#ko-brand-gradient)"
          strokeWidth="10.5"
          strokeLinecap="round"
        />
        <path
          d="M 200 68 L 200 84 L 246 84"
          stroke="url(#ko-brand-gradient)"
          strokeWidth="10.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </motion.svg>
  );
}
