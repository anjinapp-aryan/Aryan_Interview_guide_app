import { useState, useEffect } from "react";
import questions from "./questions";
import QuestionCard from "./QuestionCard";

function getProgress() {
  let count = 0;
  const total = questions.reduce((sum, cat) => sum + cat.items.length, 0);
  for (let c = 0; c < questions.length; c++) {
    for (let i = 0; i < questions[c].items.length; i++) {
      const val = localStorage.getItem(`note-${c}-${i}`);
      if (val && val.trim()) count++;
    }
  }
  return { count, total };
}

export default function App() {
  const [activeCategory, setActiveCategory] = useState(0);
  const [progress, setProgress] = useState({ count: 0, total: 0 });

  useEffect(() => {
    setProgress(getProgress());
  }, []);

  const handleActivity = () => {
    setProgress(getProgress());
  };

  const cat = questions[activeCategory];
  const pct = progress.total > 0 ? Math.round((progress.count / progress.total) * 100) : 0;

  return (
    <div style={{ minHeight: "100vh", background: "#0f0e0c" }} onKeyUp={handleActivity} onClick={handleActivity}>
      {/* Header */}
      <header style={{
        background: "linear-gradient(135deg, #1a1714 0%, #0f0e0c 100%)",
        borderBottom: "1px solid #2e2b26",
        padding: "2rem 1.5rem 0",
        position: "sticky",
        top: 0,
        zIndex: 100,
      }}>
        <div style={{ maxWidth: 820, margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", flexWrap: "wrap", gap: "1rem", paddingBottom: "1.2rem" }}>
            <div>
              <p style={{
                fontSize: "0.68rem",
                letterSpacing: "0.25em",
                color: "#8a7f6e",
                textTransform: "uppercase",
                marginBottom: "0.4rem",
                fontFamily: "'Lora', serif",
              }}>
                Candidate Prep Kit
              </p>
              <h1 style={{
                fontSize: "clamp(1.5rem, 4vw, 2rem)",
                fontWeight: 700,
                color: "#f0ece4",
                letterSpacing: "-0.02em",
                fontFamily: "'Playfair Display', serif",
              }}>
                Leadership Interview
              </h1>
            </div>

            {/* Progress badge */}
            <div style={{
              background: "#1e1b17",
              border: "1px solid #2e2b26",
              borderRadius: 10,
              padding: "0.7rem 1.2rem",
              textAlign: "center",
              minWidth: 90,
            }}>
              <div style={{ fontSize: "1.5rem", fontWeight: 700, color: "#c8a96e", fontFamily: "'Playfair Display', serif" }}>
                {pct}%
              </div>
              <div style={{ fontSize: "0.62rem", color: "#8a7f6e", letterSpacing: "0.1em", textTransform: "uppercase" }}>
                {progress.count} / {progress.total}
              </div>
              {/* Progress bar */}
              <div style={{ marginTop: "0.5rem", height: 3, background: "#2e2b26", borderRadius: 2 }}>
                <div style={{
                  height: "100%",
                  width: `${pct}%`,
                  background: "#c8a96e",
                  borderRadius: 2,
                  transition: "width 0.4s ease",
                }} />
              </div>
            </div>
          </div>

          {/* Category tabs */}
          <nav style={{ display: "flex", gap: "0.35rem", overflowX: "auto", paddingBottom: "1px" }}>
            {questions.map((cat, i) => (
              <button
                key={i}
                onClick={() => setActiveCategory(i)}
                style={{
                  background: activeCategory === i ? "#c8a96e" : "transparent",
                  color: activeCategory === i ? "#0f0e0c" : "#8a7f6e",
                  border: activeCategory === i ? "1px solid #c8a96e" : "1px solid #2e2b26",
                  borderBottom: activeCategory === i ? "1px solid #c8a96e" : "1px solid transparent",
                  borderRadius: "6px 6px 0 0",
                  padding: "0.45rem 0.9rem",
                  fontSize: "0.78rem",
                  fontFamily: "'Lora', serif",
                  cursor: "pointer",
                  fontWeight: activeCategory === i ? 700 : 400,
                  letterSpacing: "0.03em",
                  whiteSpace: "nowrap",
                  transition: "all 0.2s",
                }}
              >
                {cat.emoji} {cat.category}
              </button>
            ))}
          </nav>
        </div>
      </header>

      {/* Main content */}
      <main style={{ maxWidth: 820, margin: "0 auto", padding: "2rem 1.5rem" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", marginBottom: "1.4rem" }}>
          <span style={{ fontSize: "1.4rem" }}>{cat.emoji}</span>
          <h2 style={{
            fontSize: "1.1rem",
            fontFamily: "'Playfair Display', serif",
            color: "#c8bfb0",
            fontWeight: 600,
          }}>
            {cat.category}
          </h2>
          <span style={{ fontSize: "0.7rem", color: "#5a5248", marginLeft: "auto" }}>
            {cat.items.length} questions
          </span>
        </div>

        {cat.items.map((item, i) => (
          <QuestionCard
            key={`${activeCategory}-${i}`}
            item={item}
            index={i}
            categoryIndex={activeCategory}
          />
        ))}

        {/* STAR tip */}
        <div style={{
          marginTop: "1rem",
          padding: "1.1rem 1.3rem",
          background: "#161412",
          border: "1px solid #242118",
          borderRadius: 8,
          display: "flex",
          gap: "0.8rem",
          alignItems: "flex-start",
        }}>
          <span style={{ fontSize: "1.1rem", flexShrink: 0 }}>📌</span>
          <p style={{
            margin: 0,
            fontSize: "0.8rem",
            color: "#7a6f5e",
            lineHeight: 1.65,
            fontFamily: "'Lora', serif",
          }}>
            <strong style={{ color: "#a89880" }}>Pro tip:</strong> Structure answers using the{" "}
            <strong style={{ color: "#c8a96e" }}>STAR method</strong> —{" "}
            <em>Situation, Task, Action, Result</em>. Keep stories under 2 minutes and end with what you learned.
          </p>
        </div>

        {/* Reset button */}
        <div style={{ textAlign: "center", marginTop: "2.5rem", paddingBottom: "2rem" }}>
          <button
            onClick={() => {
              if (window.confirm("Clear all notes? This cannot be undone.")) {
                for (let c = 0; c < questions.length; c++) {
                  for (let i = 0; i < questions[c].items.length; i++) {
                    localStorage.removeItem(`note-${c}-${i}`);
                  }
                }
                window.location.reload();
              }
            }}
            style={{
              background: "none",
              border: "1px solid #2e2b26",
              borderRadius: 6,
              color: "#5a5248",
              fontSize: "0.72rem",
              fontFamily: "'Lora', serif",
              cursor: "pointer",
              padding: "0.4rem 1rem",
              letterSpacing: "0.05em",
            }}
          >
            Reset all notes
          </button>
        </div>
      </main>
    </div>
  );
}
