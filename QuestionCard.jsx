import { useState } from "react";

export default function QuestionCard({ item, index, categoryIndex }) {
  const key = `${categoryIndex}-${index}`;
  const storageKey = `note-${key}`;

  const [note, setNote] = useState(() => localStorage.getItem(storageKey) || "");
  const [showTip, setShowTip] = useState(false);

  const handleNoteChange = (e) => {
    setNote(e.target.value);
    localStorage.setItem(storageKey, e.target.value);
  };

  const answered = note.trim().length > 0;

  return (
    <div style={{
      background: "#161412",
      border: `1px solid ${answered ? "#3a3020" : "#242118"}`,
      borderLeft: `3px solid ${answered ? "#c8a96e" : "#2e2b26"}`,
      borderRadius: 10,
      overflow: "hidden",
      transition: "border-color 0.3s",
      marginBottom: "1.2rem",
    }}>
      <div style={{ padding: "1.2rem 1.4rem" }}>
        {/* Question */}
        <div style={{ display: "flex", gap: "0.8rem", alignItems: "flex-start" }}>
          <span style={{
            minWidth: 26,
            height: 26,
            borderRadius: "50%",
            background: answered ? "#c8a96e" : "#1e1b17",
            border: `1px solid ${answered ? "#c8a96e" : "#2e2b26"}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "0.65rem",
            fontWeight: 700,
            color: answered ? "#0f0e0c" : "#8a7f6e",
            marginTop: 3,
            flexShrink: 0,
          }}>
            {answered ? "✓" : index + 1}
          </span>
          <p style={{
            margin: 0,
            fontSize: "1rem",
            lineHeight: 1.6,
            color: "#e8e0d0",
            fontWeight: 500,
            fontFamily: "'Lora', serif",
          }}>
            {item.q}
          </p>
        </div>

        {/* Tip toggle */}
        <div style={{ marginTop: "1rem", marginLeft: 34 }}>
          <button
            onClick={() => setShowTip(!showTip)}
            style={{
              background: "none",
              border: "none",
              color: "#7a6f5e",
              cursor: "pointer",
              fontSize: "0.72rem",
              fontFamily: "inherit",
              letterSpacing: "0.05em",
              padding: 0,
              display: "flex",
              alignItems: "center",
              gap: "0.3rem",
              transition: "color 0.2s",
            }}
          >
            {showTip ? "▾" : "▸"} Coaching tip
          </button>

          {showTip && (
            <div style={{
              marginTop: "0.6rem",
              background: "#1a1714",
              border: "1px solid #2e2b26",
              borderRadius: 6,
              padding: "0.9rem 1rem",
              animation: "fadeIn 0.2s ease",
            }}>
              <p style={{
                margin: 0,
                fontSize: "0.83rem",
                color: "#a89880",
                lineHeight: 1.65,
                fontFamily: "'Lora', serif",
              }}>
                💡 {item.tip}
              </p>
              <p style={{
                margin: "0.6rem 0 0",
                fontSize: "0.78rem",
                color: "#7a6f5e",
                fontStyle: "italic",
                fontFamily: "'Lora', serif",
              }}>
                Follow-up they might ask: "{item.follow}"
              </p>
            </div>
          )}
        </div>

        {/* Notes */}
        <div style={{ marginTop: "0.9rem", marginLeft: 34 }}>
          <textarea
            placeholder="Jot your answer notes here…"
            value={note}
            onChange={handleNoteChange}
            style={{
              width: "100%",
              minHeight: 75,
              background: "#0f0e0c",
              border: "1px solid #242118",
              borderRadius: 6,
              color: "#c8bfb0",
              fontFamily: "'Lora', serif",
              fontSize: "0.83rem",
              padding: "0.7rem 0.9rem",
              resize: "vertical",
              outline: "none",
              lineHeight: 1.6,
              transition: "border-color 0.2s, box-shadow 0.2s",
            }}
          />
        </div>
      </div>
    </div>
  );
}
