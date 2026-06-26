import { useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { coupleInfo } from "../data/story";

export default function Envelope({ onOpen }: { onOpen: () => void }) {
  const [hovered, setHovered] = useState(false);
  const { scrollY } = useScroll();

  // GPU-composited parallax values
  const parallaxY = useTransform(scrollY, [0, 400], [0, -120]);
  const scale = useTransform(scrollY, [0, 400], [1, 0.7]);
  const opacity = useTransform(scrollY, [0, 400], [1, 0]);

  return (
    <motion.div
      className="envelope-container"
      style={{ y: parallaxY, scale, opacity }}
      onClick={onOpen}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      tabIndex={0}
      role="button"
      aria-label={`打开给${coupleInfo.herName}的信`}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onOpen();
        }
      }}
    >
      {/* Envelope body */}
      <div className="envelope-body">
        <div className="envelope-seal pulse-glow">
          <span aria-hidden="true">💌</span>
        </div>
        <div className="envelope-text">
          给 {coupleInfo.herName} 的一封信
        </div>
        <div className="envelope-hint" aria-hidden="true">
          轻触开启 ✨
        </div>
      </div>

      {/* Flap (triangle) — hover rotation via framer-motion */}
      <motion.div
        className="envelope-flap"
        style={{ rotateX: hovered ? 30 : 0 }}
      />
      <div className="envelope-flap-inner" />
    </motion.div>
  );
}
