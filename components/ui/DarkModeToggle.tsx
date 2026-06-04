"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useUI } from "@/components/providers/UIProvider";

export default function DarkModeToggle() {
  const { darkMode, toggleDarkMode } = useUI();

  return (
    <button
      type="button"
      role="switch"
      aria-checked={darkMode}
      aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
      data-cursor=""
      onClick={toggleDarkMode}
      className="relative h-8 w-[70px] rounded-full border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fg/30 focus-visible:ring-offset-1"
      style={{
        backgroundColor: darkMode ? "#1f1f1f" : "#e3e3e3",
        borderColor: darkMode ? "#333130" : "#c2b9a8",
        boxShadow: darkMode
          ? "inset 0 1px 4px rgba(0,0,0,0.6)"
          : "inset 0 1px 2px rgba(0,0,0,0.06), 0 1px 3px rgba(0,0,0,0.1)",
      }}
    >
      {/* ON label */}
      <AnimatePresence>
        {darkMode && (
          <motion.span
            key="on"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, delay: 0.12 }}
            className="absolute inset-y-0 left-2.5 flex items-center text-[9px] font-bold uppercase tracking-[0.1em] text-[#efe7da]"
          >
            ON
          </motion.span>
        )}
      </AnimatePresence>

      {/* OFF label */}
      <AnimatePresence>
        {!darkMode && (
          <motion.span
            key="off"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, delay: 0.12 }}
            className="absolute inset-y-0 right-2.5 flex items-center text-[9px] font-bold uppercase tracking-[0.1em]"
            style={{ color: "#1f1f1f" }}
          >
            OFF
          </motion.span>
        )}
      </AnimatePresence>

      {/* Thumb */}
      <motion.div
        className="absolute top-1 left-1 h-6 w-6 rounded-full"
        animate={{ x: darkMode ? 38 : 0 }}
        transition={{ type: "spring", stiffness: 520, damping: 36, mass: 0.7 }}
        style={{
          background:
            darkMode
            ? "radial-gradient(circle at 38% 32%, #efe7da 0%, #c2b9a8 100%)"
            : "radial-gradient(circle at 38% 32%, #efe7da 0%, #ddd4c3 100%)",
          boxShadow: darkMode
            ? "0 2px 8px rgba(0,0,0,0.7), inset 0 1px 2px rgba(255,255,255,0.2)"
            : "0 2px 6px rgba(0,0,0,0.14), 0 1px 2px rgba(0,0,0,0.08), inset 0 1px 2px rgba(255,255,255,0.95)",
        }}
      />
    </button>
  );
}
