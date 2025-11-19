import { useState } from "react";

const ruleIcons = [
  "🗺️",
  "⚖️",
  "🌨️",
  "❄️",
  "🎒",
  "⚠️",
  "🧭",
  "↩️",
  "🏕️",
];

const fjellvettregler = [
  "Planlegg turen og meld fra hvor du går.",
  "Tilpass turen etter evne og forhold.",
  "Ta hensyn til vær- og skredvarsel.",
  "Vær forberedt på uvær og kulde, selv på korte turer.",
  "Ta med nødvendig utstyr for å kunne hjelpe deg selv og andre.",
  "Ta trygge veivalg. Gjenkjenn skredfarlig terreng og usikker is.",
  "Bruk kart og kompass. Vit alltid hvor du er.",
  "Vend i tide, det er ingen skam å snu.",
  "Spar på kreftene og søk ly om nødvendig."
];

export default function MountainRules() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const changeRule = (direction: "prev" | "next") => {
    if (isAnimating) return;

    setIsAnimating(true);

    setTimeout(() => {
      setCurrentIndex((prev) => {
        if (direction === "prev") return Math.max(prev - 1, 0);
        return Math.min(prev + 1, fjellvettregler.length - 1);
      });

      setTimeout(() => setIsAnimating(false), 10);
    }, 200);
  };

  const handlePrev = () => changeRule("prev");
  const handleNext = () => changeRule("next");

  return (
    <section className="mountain-rules section">
      <h2 className="section-title">Fjellvettreglene</h2>

      <article className="mountain-rules-shell">
        <article className="mountain-rules-inner">

          <article className="mountain-rules-nav">
            <button
              type="button"
              className="circle-nav-btn"
              onClick={handlePrev}
              disabled={currentIndex === 0}
            >
              ↑
            </button>

            <article className="mountain-rules-links">
              <span className="mountain-rules-link">
                Fjellvettregel {currentIndex + 1} av {fjellvettregler.length}
              </span>
            </article>

            <button
              type="button"
              className="circle-nav-btn"
              onClick={handleNext}
              disabled={currentIndex === fjellvettregler.length - 1}
            >
              ↓
            </button>
          </article>
        
          <aside
            className={`mountain-rule-box ${isAnimating ? "fade-out" : "fade-in"}`}
            aria-live="polite"
          >
            <p className="mountain-rule-label">Fjellvettreglene</p>
            <p className="mountain-rule-text">{fjellvettregler[currentIndex]}</p>
          </aside>

            <article className="mountain-rules-symbol">
              <span className="mountain-rules-symbol">
                {ruleIcons[currentIndex]}
              </span>
            </article>

        </article>
      </article>
    </section>
  );
}
