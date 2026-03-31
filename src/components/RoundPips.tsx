interface RoundPipsProps {
  current: number;
}

export default function RoundPips({ current }: RoundPipsProps) {
  return (
    <div className="flex items-center gap-2.5">
      {[0, 1, 2, 3].map((i) => (
        <div
          key={i}
          className="h-3 rounded-full transition-all duration-300"
          style={{
            width: i === current ? 32 : 12,
            background:
              i < current ? "#10b981" : i === current ? "#3b82f6" : "#d5cec5",
          }}
        />
      ))}
      <span className="text-base text-beige-300 ml-3 font-medium">
        문제 {current + 1} / 4
      </span>
    </div>
  );
}
