import { useMemo } from "react";

export default function ParticleField() {
  const particles = useMemo(() => {
    const items: Array<{
      id: number;
      emoji: string;
      left: number;
      delay: number;
      duration: number;
      size: number;
    }> = [];
    const emojis = ["❤️", "💕", "💗", "✨", "🌸", "💖"];
    for (let i = 0; i < 20; i++) {
      items.push({
        id: i,
        emoji: emojis[i % emojis.length],
        left: 5 + Math.random() * 90,
        delay: Math.random() * 10,
        duration: 12 + Math.random() * 10,
        size: 12 + Math.random() * 16,
      });
    }
    return items;
  }, []);

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        pointerEvents: "none",
        zIndex: 0,
        overflow: "hidden",
      }}
    >
      {particles.map((p) => (
        <span
          key={`${p.id}-${p.emoji}`}
          className="particle"
          style={{
            left: `${p.left}%`,
            fontSize: p.size,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
          }}
        >
          {p.emoji}
        </span>
      ))}
    </div>
  );
}
