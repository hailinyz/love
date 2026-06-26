import { useCallback, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { milestones } from "../data/story";

function MilestoneTracker({ onInView }: { onInView: () => void }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) onInView();
  }, [isInView, onInView]);

  return <span ref={ref} style={{ display: "none" }} />;
}

export default function StepTimeline({
  onComplete,
}: {
  onComplete?: () => void;
}) {
  const [allVisible, setAllVisible] = useState(false);
  const [visibleCount, setVisibleCount] = useState(0);

  const handleMilestoneInView = useCallback(() => {
    setVisibleCount((c) => {
      const next = c + 1;
      if (next >= milestones.length) {
        setAllVisible(true);
      }
      return next;
    });
  }, []);

  return (
    <motion.div
      className="timeline-wrapper"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
    >
      <motion.h2
        className="timeline-heading"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        我们的故事
      </motion.h2>
      <motion.p
        className="timeline-subtitle"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        每一个瞬间都值得记住 📖
      </motion.p>

      {/* Timeline line */}
      <div className="timeline-track">
        {milestones.map((m, i) => (
          <motion.div
            key={i}
            className="timeline-entry"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
          >
            <MilestoneTracker onInView={handleMilestoneInView} />
            <div className="timeline-dot" />
            <div className="timeline-date">{m.date}</div>
            <div className="timeline-title">{m.title}</div>
            <div className="timeline-desc">{m.description}</div>
          </motion.div>
        ))}
      </div>

      {/* Continue button appears after all milestones are visible */}
      <AnimatePresence>
        {allVisible && (
          <motion.button
            key="continue"
            className="btn-next bounce"
            onClick={() => {
              setAllVisible(true);
              onComplete?.();
            }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            style={{ marginTop: 32 }}
            aria-label="继续阅读，进入下一段"
          >
            继续 →
          </motion.button>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
