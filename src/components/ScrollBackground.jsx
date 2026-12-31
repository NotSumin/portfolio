import React, { useEffect, useState, useCallback } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { useLanguage } from "../context/LanguageContext";

const SECTION_IDS = ["about", "skills", "projects", "contact"];
const NODE_COLORS = ["#0f2942", "#0284c7", "#0d9488", "#16a34a"];

export default function ScrollBackground({ containerRef }) {
  const { lang } = useLanguage();

  const [layout, setLayout] = useState({
    width: 1152,
    height: 1800,
    points: [],
    cards: [],
    scrollStops: Array.of(0, 400, 900, 1400),
    lineYStops: Array.of(28, 500, 1000, 1500),
  });

  const measureNodes = useCallback(() => {
    const container = containerRef?.current;
    if (!container) return;

    const containerRect = container.getBoundingClientRect();
    const width = container.offsetWidth;
    const height = container.offsetHeight;
    const navbarOffset = 88;

    const cards = [];
    const rawScrollAnchors = [];

    const points = SECTION_IDS.map((id, index) => {
      const sectionEl = document.getElementById(id);
      const cardEl = sectionEl?.querySelector(".section-card") || sectionEl;
      const isOdd = index % 2 === 0;

      if (!cardEl) {
        const fallbackY = index * 480 + 36;
        rawScrollAnchors.push(index * 450);
        return {
          id,
          x: isOdd ? 28 : width - 28,
          y: fallbackY,
          color: NODE_COLORS[index],
        };
      }

      const rect = cardEl.getBoundingClientRect();
      const cardLeft = rect.left - containerRect.left;
      const cardRight = rect.right - containerRect.left;
      const cardTop = rect.top - containerRect.top;
      const cardBottom = rect.bottom - containerRect.top;

      // Exact window.scrollY when the top of this card sits right below the sticky navbar
      const absCardTop = window.scrollY + rect.top;
      rawScrollAnchors.push(Math.max(0, absCardTop - navbarOffset));

      cards.push({
        id,
        x: cardLeft,
        y: cardTop,
        width: rect.width,
        height: rect.height,
      });

      const inset = 28;
      const x = isOdd ? cardLeft + inset : cardRight - inset;

      let y;
      if (index === 0) {
        y = cardTop + inset;
      } else if (index === SECTION_IDS.length - 1) {
        y = cardBottom - inset;
      } else {
        y = cardTop + rect.height / 2;
      }

      return {
        id,
        x,
        y,
        color: NODE_COLORS[index],
      };
    });

    if (points.length >= 2 && cards.length >= 2) {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );

      // Use the exact same scrollY targets as Navbar.jsx (absCardTop - 88)
      const s0 = 0;
      const s1 = Math.min(maxScroll, Math.max(1, rawScrollAnchors[1]));
      const s2 = Math.min(maxScroll, Math.max(s1 + 1, rawScrollAnchors[2]));
      const s3 = Math.max(s2 + 1, maxScroll - 6);

      const lastCardBottom =
        cards[cards.length - 1].y + cards[cards.length - 1].height + 16;

      const scrollStops = Array.of(s0, s1, s2, s3);
      const lineYStops = Array.of(
        points[0].y,
        points[1].y,
        points[2].y,
        lastCardBottom
      );

      setLayout({ width, height, points, cards, scrollStops, lineYStops });
    }
  }, [containerRef]);

  useEffect(() => {
    measureNodes();

    const resizeObserver = new ResizeObserver(() => measureNodes());
    if (containerRef?.current) {
      resizeObserver.observe(containerRef.current);
    }
    // Also observe document.body so total scrollHeight changes trigger re-measurement
    resizeObserver.observe(document.body);

    window.addEventListener("resize", measureNodes);
    const rafId = requestAnimationFrame(() => measureNodes());
    const settleTimer = setTimeout(measureNodes, 150);

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("resize", measureNodes);
      cancelAnimationFrame(rafId);
      clearTimeout(settleTimer);
    };
  }, [measureNodes, containerRef, lang]);

  // Track raw pixel scrollY and smooth it
  const { scrollY } = useScroll();
  const smoothScrollY = useSpring(scrollY, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.5,
  });

  useEffect(() => {
    smoothScrollY.jump(window.scrollY);
  }, [lang, layout, smoothScrollY]);


  // Piecewise interpolation from scrollY -> exact vertical Y of the lit line tip
  const currentLineY = useTransform(smoothScrollY, (y) => {
    const s = layout.scrollStops;
    const ly = layout.lineYStops;
    if (s.length < 2) return 28;

    if (y <= s[0]) return ly[0];
    if (y >= s[s.length - 1]) return ly[ly.length - 1];

    for (let i = 0; i < s.length - 1; i++) {
      if (y >= s[i] && y <= s[i + 1]) {
        const ratio = (y - s[i]) / Math.max(s[i + 1] - s[i], 0.001);
        return ly[i] + ratio * (ly[i + 1] - ly[i]);
      }
    }
    return ly[ly.length - 1];
  });

  const startClipY = layout.cards[0]?.y ?? 0;
  const endClipY =
    layout.cards.length > 0
      ? layout.cards[layout.cards.length - 1].y +
        layout.cards[layout.cards.length - 1].height +
        4
      : layout.height;

  const clipRectHeight = useTransform(currentLineY, (lineY) =>
    Math.max(0, lineY - startClipY + 2)
  );

  const pathD = layout.points
    .map((pt, i) => `${i === 0 ? "M" : "L"} ${pt.x} ${pt.y}`)
    .join(" ");

  return (
    <div className="zigzag-bg-layer" aria-hidden="true">
      <svg
        width="100%"
        height={layout.height}
        viewBox={`0 0 ${layout.width} ${layout.height}`}
        fill="none"
        preserveAspectRatio="none"
        className="zigzag-svg"
      >
        <defs>
          <linearGradient
            id="zigzag-scroll-gradient"
            gradientUnits="userSpaceOnUse"
            x1="0"
            y1={startClipY}
            x2="0"
            y2={endClipY}
          >
            <stop offset="0%" stopColor="#0f2942" />
            <stop offset="35%" stopColor="#0284c7" />
            <stop offset="70%" stopColor="#0d9488" />
            <stop offset="100%" stopColor="#16a34a" />
          </linearGradient>

          {/* Lightweight cloud gradient */}
          <radialGradient id="soft-cloud-grad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.65" />
            <stop offset="60%" stopColor="#ffffff" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </radialGradient>

          <clipPath id="global-scroll-clip">
            <motion.rect
              x={-20}
              y={startClipY - 4}
              width={layout.width + 40}
              height={clipRectHeight}
            />
          </clipPath>
        </defs>

        {/* 0. SUBTLE EARTH TEXTURE: Cartographic grid, soft landmasses & wispy clouds */}
        <g opacity="0.85">
          {/* Organic sage-emerald landmass silhouettes */}
          <path
            d={`M ${layout.width * 0.72} 60 C ${layout.width * 0.88} 40, ${layout.width * 1.05} 140, ${layout.width * 0.96} 290 C ${layout.width * 0.86} 410, ${layout.width * 0.7} 360, ${layout.width * 0.66} 230 Z`}
            fill="rgba(167, 243, 208, 0.32)"
          />
          <path
            d={`M -40 ${layout.height * 0.38} C ${layout.width * 0.14} ${layout.height * 0.34}, ${layout.width * 0.28} ${layout.height * 0.44}, ${layout.width * 0.22} ${layout.height * 0.56} C ${layout.width * 0.14} ${layout.height * 0.66}, -20 ${layout.height * 0.62}, -40 ${layout.height * 0.52} Z`}
            fill="rgba(167, 243, 208, 0.3)"
          />
          <path
            d={`M ${layout.width * 0.68} ${layout.height * 0.74} C ${layout.width * 0.86} ${layout.height * 0.7}, ${layout.width * 1.04} ${layout.height * 0.8}, ${layout.width * 0.95} ${layout.height * 0.92} C ${layout.width * 0.82} ${layout.height * 0.98}, ${layout.width * 0.64} ${layout.height * 0.9}, ${layout.width * 0.68} ${layout.height * 0.74} Z`}
            fill="rgba(167, 243, 208, 0.3)"
          />

          {/* Faint latitude & longitude curves */}
          <path
            d={`M -120 ${layout.height * 0.22} Q ${layout.width * 0.5} ${layout.height * 0.28}, ${layout.width + 120} ${layout.height * 0.22}`}
            stroke="rgba(2, 132, 199, 0.12)"
            strokeWidth="1.5"
            strokeDasharray="6 8"
          />
          <path
            d={`M -120 ${layout.height * 0.54} Q ${layout.width * 0.5} ${layout.height * 0.6}, ${layout.width + 120} ${layout.height * 0.54}`}
            stroke="rgba(2, 132, 199, 0.12)"
            strokeWidth="1.5"
            strokeDasharray="6 8"
          />
          <path
            d={`M -120 ${layout.height * 0.84} Q ${layout.width * 0.5} ${layout.height * 0.9}, ${layout.width + 120} ${layout.height * 0.84}`}
            stroke="rgba(2, 132, 199, 0.12)"
            strokeWidth="1.5"
            strokeDasharray="6 8"
          />

          {/* Lightweight wispy cloud wisps */}
          <ellipse
            cx={layout.width * 0.22}
            cy={layout.height * 0.14}
            rx={240}
            ry={65}
            fill="url(#soft-cloud-grad)"
          />
          <ellipse
            cx={layout.width * 0.78}
            cy={layout.height * 0.32}
            rx={260}
            ry={70}
            fill="url(#soft-cloud-grad)"
          />
          <ellipse
            cx={layout.width * 0.28}
            cy={layout.height * 0.68}
            rx={250}
            ry={68}
            fill="url(#soft-cloud-grad)"
          />
          <ellipse
            cx={layout.width * 0.75}
            cy={layout.height * 0.88}
            rx={230}
            ry={60}
            fill="url(#soft-cloud-grad)"
          />
        </g>

        {/* 1. UNLIT BASE LAYER */}
        {pathD && (
          <path
            d={pathD}
            stroke="rgba(91, 33, 182, 0.14)"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}
        {layout.cards.map((card) => (
          <rect
            key={`unlit-${card.id}`}
            x={card.x - 1}
            y={card.y - 1}
            width={card.width + 2}
            height={card.height + 2}
            rx="25"
            ry="25"
            stroke="#e6e1ef"
            strokeWidth="2"
          />
        ))}

        {/* 2. LIT GRADIENT LAYER */}
        <g clipPath="url(#global-scroll-clip)">
          {pathD && (
            <path
              d={pathD}
              stroke="url(#zigzag-scroll-gradient)"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          )}
          {layout.cards.map((card) => (
            <rect
              key={`lit-${card.id}`}
              x={card.x - 1}
              y={card.y - 1}
              width={card.width + 2}
              height={card.height + 2}
              rx="25"
              ry="25"
              stroke="url(#zigzag-scroll-gradient)"
              strokeWidth="3"
            />
          ))}
        </g>

        {/* 3. SECTION DOTS */}
        {layout.points.map((pt, idx) => (
          <ZigzagNodeDot
            key={pt.id}
            x={pt.x}
            y={pt.y}
            color={pt.color}
            isFirst={idx === 0}
            currentLineY={currentLineY}
          />
        ))}
      </svg>
    </div>
  );
}

function ZigzagNodeDot({ x, y, color, isFirst, currentLineY }) {
  // Dot reaches full opacity (1) right as currentLineY hits y
  const fillOpacity = useTransform(currentLineY, (lineY) => {
    if (isFirst) return 1;
    const raw = (lineY - (y - 10)) / 10;
    return Math.max(0, Math.min(1, raw));
  });

  return (
    <g>
      <circle
        cx={x}
        cy={y}
        r="7.5"
        fill="#dcf0ff"
        stroke="rgba(91, 33, 182, 0.32)"
        strokeWidth="2.5"
      />
      <motion.circle
        cx={x}
        cy={y}
        r="7.5"
        fill={color}
        stroke={color}
        strokeWidth="2.5"
        style={{ opacity: fillOpacity }}
      />
    </g>
  );
}
