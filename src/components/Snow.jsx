import { useMemo } from "react";

// Neve caindo bem de leve (some para quem prefere menos movimento).
export default function Snow({ quantidade = 28 }) {
  const flocos = useMemo(
    () =>
      Array.from({ length: quantidade }).map((_, i) => ({
        id: i,
        left: Math.random() * 100,
        size: 4 + Math.random() * 7,
        duration: 9 + Math.random() * 10,
        delay: -Math.random() * 18,
        drift: Math.random() * 40 - 20,
        opacity: 0.35 + Math.random() * 0.45,
      })),
    [quantidade]
  );

  return (
    <div className="snow pointer-events-none fixed inset-0 z-[2] overflow-hidden" aria-hidden="true">
      {flocos.map((f) => (
        <span
          key={f.id}
          className="snowflake"
          style={{
            left: `${f.left}%`,
            width: f.size,
            height: f.size,
            opacity: f.opacity,
            animationDuration: `${f.duration}s`,
            animationDelay: `${f.delay}s`,
            "--drift": `${f.drift}px`,
          }}
        />
      ))}
    </div>
  );
}
