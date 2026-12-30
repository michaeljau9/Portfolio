import { useEffect, useState, useCallback, useRef, forwardRef } from "react";

export function shouldSkipLetterIntro() {
  // The sealed-letter intro plays on every page load / refresh.
  return false;
}

export default function LetterIntro({ onComplete }) {
  const [phase, setPhase] = useState("seal");
  const [visible, setVisible] = useState(true);
  const sealRef = useRef(null);

  useEffect(() => {
    document.body.classList.add("intro-active");
    return () => document.body.classList.remove("intro-active");
  }, []);

  useEffect(() => {
    if (phase === "seal" && sealRef.current) {
      sealRef.current.focus({ preventScroll: true });
    }
  }, [phase]);

  const dismiss = useCallback(() => {
    if (phase !== "seal" && phase !== "opening") return;
    setPhase("opening");
    window.setTimeout(() => {
      setVisible(false);
      document.body.classList.remove("intro-active");
      onComplete();
    }, 1650);
  }, [onComplete, phase]);

  const skip = useCallback(() => {
    document.body.classList.remove("intro-active");
    setVisible(false);
    onComplete();
  }, [onComplete]);

  useEffect(() => {
    if (phase !== "seal") return undefined;
    const onKey = (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        dismiss();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [phase, dismiss]);

  if (!visible) return null;

  const sealReady = phase === "seal" || phase === "opening";

  return (
    <div
      className={`letter-intro letter-intro--missive-intro${phase === "opening" ? " letter-intro--opening" : ""}${phase === "seal" ? " letter-intro--seal" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-label="Opening missive"
    >
      <div className="letter-intro__sky" aria-hidden="true" />

      <div
        className={`letter-intro__missive${sealReady ? " letter-intro__missive--show letter-intro__missive--delivered" : ""}`}
      >
        <div className={`letter-intro__parchment${phase === "opening" ? " letter-intro__parchment--open" : ""}`}>
          <div className="letter-intro__envelope">
            <span className="letter-intro__sheet" aria-hidden="true">
              <span className="letter-intro__sheet-lines" />
            </span>
            <span className="letter-intro__envelope-flap" aria-hidden="true" />
            <div className="letter-intro__envelope-body">
              <WaxSeal
                ref={sealRef}
                breaking={phase === "opening"}
                interactive={phase === "seal"}
                onBreak={dismiss}
              />
              <div className="letter-intro__inner letter-intro__inner--plain" aria-hidden="true" />
            </div>
            <span className="letter-intro__envelope-front" aria-hidden="true" />
          </div>
        </div>

        <button type="button" className="letter-intro__skip" onClick={skip} aria-label="Skip intro">
          Skip
        </button>
      </div>
    </div>
  );
}

const WaxSeal = forwardRef(function WaxSeal({ breaking, interactive, onBreak }, ref) {
  return (
    <button
      type="button"
      ref={ref}
      className={`letter-intro__wax${breaking ? " letter-intro__wax--break" : ""}${interactive ? " letter-intro__wax--interactive" : ""}`}
      onClick={interactive ? onBreak : undefined}
      disabled={!interactive}
      aria-label="Break the wax seal"
    >
      <span className="letter-intro__wax-disc" />
      <span className="letter-intro__wax-drip" aria-hidden="true" />
      <span className="letter-intro__wax-ring" aria-hidden="true">
        MJ
      </span>
    </button>
  );
});
