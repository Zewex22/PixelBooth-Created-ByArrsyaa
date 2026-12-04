
export const frames = [
  {
    id: "pink-love",
    name: "Pink Love",
    background: "#FFF0F6",
    primary: "#F08AB8",
    secondary: "#FFD0E4",
    text: "#9C456D",
    decorations: ["🎀", "💗", "🌸", "🐰", "💕", "✨"],
    pattern: "love",
  },
  {
    id: "blue-sky",
    name: "Blue Sky",
    background: "#EAF6FF",
    primary: "#76BCEB",
    secondary: "#C7E9FF",
    text: "#376B91",
    decorations: ["☁️", "⭐", "🧸", "🫧", "💙", "🐳"],
    pattern: "sky",
  },
  {
    id: "green-garden",
    name: "Green Garden",
    background: "#EFF8E9",
    primary: "#8DBB82",
    secondary: "#D2E9C8",
    text: "#426C3B",
    decorations: ["🐸", "🌼", "🍀", "🌿", "🐝", "🌷"],
    pattern: "garden",
  },
  {
    id: "midnight-cat",
    name: "Midnight Cat",
    background: "#24232D",
    primary: "#C5A9F2",
    secondary: "#454052",
    text: "#FFFFFF",
    decorations: ["🐈‍⬛", "🌙", "⭐", "🖤", "✦", "✨"],
    pattern: "night",
  },
  {
    id: "white-minimal",
    name: "White Minimal",
    background: "#FFFFFF",
    primary: "#B9A4D9",
    secondary: "#F0EAF8",
    text: "#494052",
    decorations: ["🌷", "♡", "✿", "⭐", "🦋", "🤍"],
    pattern: "minimal",
  },
];

export default function FrameSelector({
  selected,
  onSelect,
}) {
  return (
    <div className="frame-grid">
      {frames.map((frame) => (
        <button
          key={frame.id}
          className={`frame-card ${
            selected.id === frame.id ? "active" : ""
          }`}
          onClick={() => onSelect(frame)}
        >
          <div
            className="frame-thumbnail"
            style={{
              background: frame.background,
              borderColor: frame.primary,
            }}
          >
            <span>{frame.decorations[0]}</span>
            <div className="thumbnail-photo" />
            <div className="thumbnail-photo" />
            <div className="thumbnail-photo" />
            <span>{frame.decorations[1]}</span>
          </div>

          <strong>{frame.name}</strong>

          <small>
            {selected.id === frame.id
              ? "✓ Selected"
              : "Choose frame"}
          </small>
        </button>
      ))}
    </div>
  );
}
