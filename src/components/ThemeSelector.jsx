
const themes = [
  {
    id: "pink",
    name: "Pink Dream",
    primary: "#EC80B5",
    background: "#FFF0F6",
    surface: "#FFFFFF",
    text: "#713B59",
  },
  {
    id: "blue",
    name: "Blue Ocean",
    primary: "#65B8E8",
    background: "#EDF8FF",
    surface: "#FFFFFF",
    text: "#285477",
  },
  {
    id: "green",
    name: "Green Nature",
    primary: "#79B982",
    background: "#F0FAF0",
    surface: "#FFFFFF",
    text: "#315D3A",
  },
  {
    id: "black",
    name: "Dark Night",
    primary: "#B18BE8",
    background: "#181720",
    surface: "#292735",
    text: "#FFFFFF",
  },
  {
    id: "white",
    name: "Minimal White",
    primary: "#333333",
    background: "#F7F7F7",
    surface: "#FFFFFF",
    text: "#222222",
  },
];

export default function ThemeSelector({ selected, onSelect }) {
  return (
    <div className="theme-list">
      {themes.map((theme) => (
        <button
          key={theme.id}
          className={`theme-card ${
            selected.id === theme.id ? "active" : ""
          }`}
          onClick={() => onSelect(theme)}
        >
          <span
            className="theme-color"
            style={{ background: theme.primary }}
          />
          <span>{theme.name}</span>
          {selected.id === theme.id && <span>✓</span>}
        </button>
      ))}
    </div>
  );
}
