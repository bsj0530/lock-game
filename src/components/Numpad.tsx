interface NumpadProps {
  onKey: (key: string) => void;
}

export default function Numpad({ onKey }: NumpadProps) {
  const rows = [
    ["1", "2", "3"],
    ["4", "5", "6"],
    ["7", "8", "9"],
    ["", "0", "backspace"],
  ];

  return (
    <div className="w-full grid grid-cols-3 gap-3">
      {rows.flat().map((key, i) => {
        if (key === "") return <div key={i} />;
        const isBackspace = key === "backspace";
        return (
          <button
            key={i}
            onClick={() => onKey(key)}
            className="h-16 rounded-2xl text-2xl font-bold transition-all duration-100 active:scale-95 cursor-pointer select-none"
            style={{
              background: isBackspace ? "#f5f0eb" : "#ffffff",
              border: "2px solid #e8e2db",
              color: isBackspace ? "#999" : "#1a1a1a",
            }}
          >
            {isBackspace ? "⌫" : key}
          </button>
        );
      })}
    </div>
  );
}
