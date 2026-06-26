import { useMemo } from "react";
import { motion } from "framer-motion";
import { facts, coupleInfo } from "../data/story";

// Calculate days together
function getDaysTogether(): string {
  const since = coupleInfo.togetherSince;
  const match = since.match(/(\d{4})年(\d{1,2})月(\d{1,2})日/);
  if (!match) return "???";
  const start = new Date(+match[1], +match[2] - 1, +match[3]);
  const now = new Date();
  const diff = Math.floor((now.getTime() - start.getTime()) / 86400000);
  return diff > 0 ? String(diff) : "0";
}

export default function StepFacts({ onNext }: { onNext: () => void }) {
  const days = getDaysTogether();

  const factItems = useMemo(
    () => facts.map((f) => f.replace("{days}", days)),
    [days]
  );

  return (
    <motion.div
      className="facts-wrapper"
      initial={{ opacity: 0, y: 60 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -60 }}
      transition={{ duration: 0.6 }}
    >
      <motion.h2
        className="facts-heading"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2, duration: 0.5 }}
      >
        你知道吗？
      </motion.h2>

      <motion.div
        className="facts-subtitle"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.5 }}
      >
        关于我们的事 💫
      </motion.div>

      <div className="facts-list">
        {factItems.map((fact, i) => (
          <motion.div
            key={i}
            className="romantic-card fact-card"
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 + i * 0.15, duration: 0.5 }}
          >
            <div className="fact-text">{fact}</div>
          </motion.div>
        ))}
      </div>

      <motion.button
        className="btn-next bounce"
        onClick={onNext}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.5 }}
        style={{ marginTop: 16 }}
      >
        继续 →
      </motion.button>
    </motion.div>
  );
}
