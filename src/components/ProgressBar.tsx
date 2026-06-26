import { motion } from "framer-motion";

interface Props {
  current: number;
  total: number;
}

const LABELS = ["甜蜜事实", "我们的故事", "一封情书", "终章"];

export default function ProgressBar({ current, total }: Props) {
  return (
    <motion.div
      className="progress-dots"
      role="progressbar"
      aria-valuenow={current + 1}
      aria-valuemin={1}
      aria-valuemax={total}
      aria-label={`进度：${LABELS[current] || "终章"}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.3 }}
    >
      <div className="progress-dots-inner">
        {Array.from({ length: total }, (_, i) => (
          <div
            key={i}
            className={`progress-dot ${
              i < current ? "done" : i === current ? "active" : ""
            }`}
            role="listitem"
            aria-label={LABELS[i]}
            aria-current={i === current ? "step" : undefined}
          />
        ))}
      </div>
    </motion.div>
  );
}
