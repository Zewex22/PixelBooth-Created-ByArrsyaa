
const characters = [
  { id: "bunny", name: "Pink Bunny", emoji: "🐰", type: "Chibi" },
  { id: "bear", name: "Blue Bear", emoji: "🧸", type: "Cute" },
  { id: "frog", name: "Green Frog", emoji: "🐸", type: "Cartoon" },
  { id: "cat", name: "Black Cat", emoji: "🐈‍⬛", type: "Pixel Style" },
  { id: "ghost", name: "White Ghost", emoji: "👻", type: "Kawaii" },
  { id: "star", name: "Star Buddy", emoji: "⭐", type: "Fantasy" },
];

export default function CharacterSelector({
  selected,
  onSelect,
}) {
  return (
    <div className="character-grid">
      {characters.map((character) => (
        <button
          key={character.id}
          className={`character-card ${
            selected.id === character.id ? "active" : ""
          }`}
          onClick={() => onSelect(character)}
        >
          <span className="character-emoji">
            {character.emoji}
          </span>

          <strong>{character.name}</strong>
          <small>{character.type}</small>
        </button>
      ))}
    </div>
  );
}
