import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { easterEggConfig } from "../data/story";

export default function EasterEgg() {
  const [pressedCount, setPressedCount] = useState(0);
  const [found, setFound] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    if (pressedCount >= easterEggConfig.triggerCount) {
      setFound(true);
    }
  }, [pressedCount]);

  const handlePressStart = useCallback(() => {
    clearTimeout(timerRef.current);
    setPressedCount((c) => c + 1);
    timerRef.current = setTimeout(() => setPressedCount(0), 3000);
  }, []);

  useEffect(() => {
    return () => clearTimeout(timerRef.current);
  }, []);

  return (
    <>
      {/* Visible but subtle heart trigger */}
      <motion.div
        className="easter-egg-trigger"
        onClick={handlePressStart}
        aria-label="彩蛋触发器"
        whileHover={{ opacity: 0.6 }}
        whileTap={{ scale: 0.9 }}
      >
        💗
      </motion.div>

      <AnimatePresence>
        {found && (
          <motion.div
            className="easter-egg-modal romantic-card"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.5 }}
          >
            <div className="easter-egg-icon" aria-hidden="true">🎉</div>
            <div className="easter-egg-message">
              {easterEggConfig.hiddenMessage}
            </div>
            <button
              className="easter-egg-close"
              onClick={() => setFound(false)}
              aria-label="关闭彩蛋"
            >
              关掉它
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
