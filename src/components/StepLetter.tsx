import { useEffect, useState, useCallback, useMemo } from "react";
import { motion } from "framer-motion";
import { loveLetter } from "../data/story";

export default function StepLetter({ onNext }: { onNext: () => void }) {
  const [displayed, setDisplayed] = useState("");
  const [typingDone, setTypingDone] = useState(false);

  const fullText = useMemo(
    () => `${loveLetter.greeting}\n\n${loveLetter.body}\n\n${loveLetter.closing}`,
    []
  );

  useEffect(() => {
    let i = 0;
    const timer = setInterval(() => {
      if (i < fullText.length) {
        setDisplayed(fullText.slice(0, i + 1));
        i++;
      } else {
        clearInterval(timer);
        setTypingDone(true);
      }
    }, 50);
    return () => clearInterval(timer);
  }, [fullText]);

  const handleSkip = useCallback(() => {
    setDisplayed(fullText);
    setTypingDone(true);
  }, [fullText]);

  return (
    <motion.div
      className="letter-wrapper"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
    >
      <h2 className="letter-heading">一封情书 💌</h2>

      <button
        className="btn-skip"
        onClick={handleSkip}
        style={{ opacity: typingDone ? 0 : 1, pointerEvents: typingDone ? "none" : "auto" }}
        aria-label="跳过打字动画"
      >
        跳过
      </button>

      <motion.div
        className="romantic-card love-letter-body"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.6 }}
      >
        {displayed}
        {!typingDone && <span className="cursor-blink" aria-hidden="true" />}
      </motion.div>

      {typingDone && (
        <motion.button
          className="btn-next bounce"
          onClick={onNext}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          style={{ marginTop: 24 }}
        >
          还有最后一句话 →
        </motion.button>
      )}
    </motion.div>
  );
}
