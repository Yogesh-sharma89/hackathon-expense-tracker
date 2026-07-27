import React, { useEffect, useState } from "react";
import { Wallet } from "lucide-react";


export default function GlobalLoader({
  duration = 2000,
  onComplete,
  label = "Loading your Dashboard",
}) {

  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const start = performance.now();
    let raf;

    const tick = (now) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);

      if (pct < 100) {
        raf = requestAnimationFrame(tick);
      } else {
        setExiting(true);
        setTimeout(() => onComplete && onComplete(), 500);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [duration, onComplete]);

  return (
    <div style={{ ...styles.overlay, opacity: exiting ? 0 : 1 }}>
      <style>{keyframes}</style>

      <div style={styles.glowA} />
      <div style={styles.glowB} />

      <div style={styles.center}>
        {/* Logo mark */}
        <div style={styles.logoWrap}>
          <div style={styles.ring} />
          <div style={styles.ringDim} />
          <div style={styles.logoBox}>
            <Wallet size={30} color="#ffffff" strokeWidth={2.2} />
          </div>
        </div>

        {/* Wordmark */}
        <div style={styles.wordmarkRow}>
          {"Pocketwise".split("").map((ch, i) => (
            <span
              key={i}
              style={{
                ...styles.letter,
                animationDelay: `${0.35 + i * 0.045}s`,
              }}
            >
              {ch}
            </span>
          ))}
        </div>

        <p style={styles.subtitle}>{label}</p>

        {/* Progress bar */}
        <div style={styles.barTrack}>
          <div style={{ ...styles.barFill, width: `${progress}%` }}>
            <div style={styles.barShine} />
          </div>
        </div>
        <div style={styles.pctRow}>
          <span style={styles.pctText}>{progress}%</span>
        </div>

        {/* Dots */}
        <div style={styles.dotsRow}>
          <span style={{ ...styles.dot, animationDelay: "0s" }} />
          <span style={{ ...styles.dot, animationDelay: "0.15s" }} />
          <span style={{ ...styles.dot, animationDelay: "0.3s" }} />
        </div>
      </div>
    </div>
  );
}

const ACCENT = "#6d5ef8";
const ACCENT_LIGHT = "#9b8afb";

const keyframes = `
@keyframes pw-spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
@keyframes pw-spin-rev { from { transform: rotate(360deg); } to { transform: rotate(0deg); } }
@keyframes pw-pulse {
  0%, 100% { transform: scale(1); box-shadow: 0 0 0 0 rgba(109, 94, 248, 0.55); }
  50% { transform: scale(1.05); box-shadow: 0 0 0 14px rgba(109, 94, 248, 0); }
}
@keyframes pw-letter-in {
  0% { opacity: 0; transform: translateY(10px); }
  100% { opacity: 1; transform: translateY(0); }
}
@keyframes pw-float {
  0%, 100% { transform: translate(0, 0); }
  50% { transform: translate(0, -18px); }
}
@keyframes pw-shine {
  0% { transform: translateX(-100%); }
  100% { transform: translateX(220%); }
}
@keyframes pw-dot {
  0%, 80%, 100% { transform: scale(0.6); opacity: 0.35; }
  40% { transform: scale(1); opacity: 1; }
}
@keyframes pw-fade-up {
  0% { opacity: 0; transform: translateY(8px); }
  100% { opacity: 1; transform: translateY(0); }
}
`;

const styles = {
  overlay: {
    position: "fixed",
    inset: 0,
    zIndex: 9999,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "#0a0a0a",
    transition: "opacity 0.5s ease",
    overflow: "hidden",
    fontFamily:
      "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
  },
  glowA: {
    position: "absolute",
    top: "-10%",
    left: "-8%",
    width: "clamp(220px, 40vw, 480px)",
    height: "clamp(220px, 40vw, 480px)",
    borderRadius: "50%",
    background:
      "radial-gradient(circle, rgba(109,94,248,0.22) 0%, rgba(109,94,248,0) 70%)",
    animation: "pw-float 7s ease-in-out infinite",
    pointerEvents: "none",
  },
  glowB: {
    position: "absolute",
    bottom: "-12%",
    right: "-10%",
    width: "clamp(240px, 45vw, 520px)",
    height: "clamp(240px, 45vw, 520px)",
    borderRadius: "50%",
    background:
      "radial-gradient(circle, rgba(157,138,251,0.18) 0%, rgba(157,138,251,0) 70%)",
    animation: "pw-float 9s ease-in-out infinite reverse",
    pointerEvents: "none",
  },
  center: {
    position: "relative",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    width: "min(90vw, 360px)",
  },
  logoWrap: {
    position: "relative",
    width: "clamp(84px, 22vw, 108px)",
    height: "clamp(84px, 22vw, 108px)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: "clamp(20px, 5vw, 32px)",
  },
  ring: {
    position: "absolute",
    inset: 0,
    borderRadius: "50%",
    border: "2.5px solid transparent",
    borderTopColor: ACCENT,
    borderRightColor: ACCENT_LIGHT,
    animation: "pw-spin 1.4s linear infinite",
  },
  ringDim: {
    position: "absolute",
    inset: "10px",
    borderRadius: "50%",
    border: "2px dashed rgba(109,94,248,0.25)",
    animation: "pw-spin-rev 6s linear infinite",
  },
  logoBox: {
    width: "56%",
    height: "56%",
    borderRadius: "18px",
    background: `linear-gradient(145deg, ${ACCENT}, #4c3fd6)`,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    animation: "pw-pulse 2s ease-in-out infinite",
  },
  wordmarkRow: {
    display: "flex",
    marginBottom: "8px",
  },
  letter: {
    fontSize: "clamp(24px, 6vw, 32px)",
    fontWeight: 700,
    color: "#ffffff",
    letterSpacing: "-0.02em",
    opacity: 0,
    display: "inline-block",
    animation: "pw-letter-in 0.5s ease forwards",
  },
  subtitle: {
    margin: 0,
    fontSize: "clamp(13px, 3.2vw, 14px)",
    color: "#8b8b95",
    opacity: 0,
    animation: "pw-fade-up 0.6s ease 1s forwards",
    marginBottom: "clamp(24px, 6vw, 36px)",
  },
  barTrack: {
    width: "100%",
    height: "6px",
    borderRadius: "999px",
    background: "rgba(255,255,255,0.08)",
    overflow: "hidden",
    position: "relative",
  },
  barFill: {
    height: "100%",
    borderRadius: "999px",
    background: `linear-gradient(90deg, ${ACCENT}, ${ACCENT_LIGHT})`,
    position: "relative",
    overflow: "hidden",
    transition: "width 0.15s ease-out",
  },
  barShine: {
    position: "absolute",
    top: 0,
    left: 0,
    width: "40%",
    height: "100%",
    background:
      "linear-gradient(90deg, transparent, rgba(255,255,255,0.5), transparent)",
    animation: "pw-shine 1.3s ease-in-out infinite",
  },
  pctRow: {
    width: "100%",
    display: "flex",
    justifyContent: "flex-end",
    marginTop: "8px",
  },
  pctText: {
    fontSize: "12px",
    fontWeight: 600,
    color: "#6d5ef8",
    fontVariantNumeric: "tabular-nums",
  },
  dotsRow: {
    display: "flex",
    gap: "6px",
    marginTop: "clamp(20px, 5vw, 28px)",
  },
  dot: {
    width: "6px",
    height: "6px",
    borderRadius: "50%",
    background: ACCENT_LIGHT,
    animation: "pw-dot 1.2s ease-in-out infinite",
  },
};
