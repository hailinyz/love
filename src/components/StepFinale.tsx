import { useEffect, useRef, useState, useCallback } from "react";
import { motion } from "framer-motion";
import { confession } from "../data/story";
import { launchConfetti } from "../lib/confetti";

export default function StepFinale() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const cleanupRef = useRef<(() => void) | null>(null);
  const [phase, setPhase] = useState(0);
  const [showConfetti, setShowConfetti] = useState(false);

  const triggerConfetti = useCallback(() => {
    if (canvasRef.current && !cleanupRef.current) {
      cleanupRef.current = launchConfetti(canvasRef.current);
    }
  }, []);

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 800),
      setTimeout(() => setPhase(2), 2000),
      setTimeout(() => setPhase(3), 3200),
      setTimeout(() => setPhase(4), 4400),
      setTimeout(() => {
        setPhase(5);
        setShowConfetti(true);
        triggerConfetti();
      }, 5600),
    ];

    return () => {
      timers.forEach(clearTimeout);
      cleanupRef.current?.();
      cleanupRef.current = null;
    };
  }, [triggerConfetti]);

  const detailLines = confession.details;

  return (
    <div className="finale-wrapper">
      {/* Confetti canvas */}
      {showConfetti && (
        <canvas
          ref={canvasRef}
          className="finale-canvas"
        />
      )}

      {/* Main text */}
      <motion.div
        className="finale-content"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        {/* Her name */}
        {phase >= 1 && (
          <motion.h1
            className="finale-main-text"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            {confession.mainText}
          </motion.h1>
        )}

        {/* Sub text */}
        {phase >= 2 && (
          <motion.div
            className="finale-sub-text"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {confession.subText}
            <span className="heartbeat" style={{ marginLeft: 8 }}>
              ❤️
            </span>
          </motion.div>
        )}

        {/* Details */}
        {phase >= 3 &&
          detailLines.map((line, i) => (
            <motion.div
              key={i}
              className="finale-detail-line"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.3 + 0.3, duration: 0.5 }}
            >
              {line}
            </motion.div>
          ))}

        {/* Question */}
        {phase >= 4 && (
          <motion.div
            className="finale-question"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            {confession.finalQuestion}
          </motion.div>
        )}

        {/* Final answer */}
        {phase >= 5 && (
          <motion.div
            className="finale-answer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
          >
            {confession.finalAnswer}
          </motion.div>
        )}
      </motion.div>

      {/* Bottom decoration */}
      {phase >= 5 && (
        <motion.div
          className="finale-footer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          Made with ❤️
        </motion.div>
      )}
    </div>
  );
}
