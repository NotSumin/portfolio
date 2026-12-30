import React from "react";
import { motion } from "framer-motion";

export default function LanguageModal({ onSelect }) {
  return (
    <motion.div
      key="language-modal"
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.35, ease: "easeInOut" } }}
      className="lang-modal-backdrop"
    >
      <motion.div
        initial={{ scale: 0.94, opacity: 0, y: 10 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.95, opacity: 0, y: -8 }}
        transition={{ type: "spring", stiffness: 320, damping: 24 }}
        className="lang-modal-card"
      >
        <h2 className="lang-modal-title">Select a language</h2>
        <p className="lang-modal-subtitle">언어를 선택하세요</p>

        <div className="lang-modal-actions">
          <button
            onClick={() => onSelect("en")}
            className="lang-btn lang-btn-secondary"
          >
            English
          </button>
          <button
            onClick={() => onSelect("ko")}
            className="lang-btn lang-btn-secondary"
          >
            한국어
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}