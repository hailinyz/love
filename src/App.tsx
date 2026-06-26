import { useState, useCallback, useEffect, useRef } from "react";
import { AnimatePresence } from "framer-motion";
import ParticleField from "./components/ParticleField";
import ProgressBar from "./components/ProgressBar";
import Envelope from "./components/Envelope";
import StepFacts from "./components/StepFacts";
import StepTimeline from "./components/StepTimeline";
import StepLetter from "./components/StepLetter";
import StepFinale from "./components/StepFinale";
import EasterEgg from "./components/EasterEgg";

type Phase = "envelope" | "facts" | "timeline" | "letter" | "finale";

const TOTAL_STEPS = 4;
const PHASE_LABELS: Record<Phase, string> = {
  envelope: "信封",
  facts: "甜蜜事实",
  timeline: "我们的故事",
  letter: "一封情书",
  finale: "表白终章",
};

export default function App() {
  const [phase, setPhase] = useState<Phase>("envelope");
  const phaseRef = useRef<HTMLDivElement>(null);

  // Move focus to phase container on transition for accessibility
  useEffect(() => {
    phaseRef.current?.focus();
  }, [phase]);

  const handleEnvelopeOpen = useCallback(() => setPhase("facts"), []);
  const handleNextFacts = useCallback(() => setPhase("timeline"), []);
  const handleTimelineDone = useCallback(() => setPhase("letter"), []);
  const handleNextLetter = useCallback(() => setPhase("finale"), []);

  const stepIndex = phase === "envelope" ? -1 : ["facts", "timeline", "letter", "finale"].indexOf(phase);

  return (
    <div style={{
      position: "relative",
      width: "100%",
      minHeight: "100dvh",
      overflow: "hidden",
    }}>
      <ParticleField />

      {phase !== "envelope" && (
        <ProgressBar current={stepIndex} total={TOTAL_STEPS} />
      )}

      <main
        ref={phaseRef}
        tabIndex={-1}
        role="region"
        aria-label={PHASE_LABELS[phase]}
        aria-live="polite"
        style={{
          position: "relative",
          zIndex: 1,
          width: "100%",
          minHeight: "100dvh",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <AnimatePresence mode="wait">
          {phase === "envelope" && (
            <div
              key="envelope"
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                minHeight: "100dvh",
              }}
            >
              <Envelope key="env" onOpen={handleEnvelopeOpen} />
            </div>
          )}

          {phase === "facts" && (
            <StepFacts key="facts" onNext={handleNextFacts} />
          )}

          {phase === "timeline" && (
            <StepTimeline key="timeline" onComplete={handleTimelineDone} />
          )}

          {phase === "letter" && (
            <StepLetter key="letter" onNext={handleNextLetter} />
          )}

          {phase === "finale" && (
            <StepFinale key="finale" />
          )}
        </AnimatePresence>
      </main>

      {phase !== "envelope" && <EasterEgg />}
    </div>
  );
}
