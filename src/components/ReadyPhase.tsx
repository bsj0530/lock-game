import Layout from "./Layout";
import RoundPips from "./RoundPips";
import { PLAYER_STYLES } from "../mockData";

interface ReadyPhaseProps {
  round: number;
  player: number;
  names: string[];
  onReveal: () => void;
}

export default function ReadyPhase({ round, player, names, onReveal }: ReadyPhaseProps) {
  const ps = PLAYER_STYLES[player];

  return (
    <Layout>
      <RoundPips current={round} />

      <div
        className="w-36 h-36 rounded-full flex items-center justify-center text-2xl font-bold"
        style={{
          background: ps.bg,
          border: `4px solid ${ps.accent}`,
          color: ps.text,
          boxShadow: `0 12px 48px ${ps.accent}25`,
        }}
      >
        {names[player]}
      </div>

      <div className="text-center">
        <div className="text-4xl font-bold text-gray-900">
          {names[player]}의 차례
        </div>
        <div className="text-xl text-gray-400 mt-3">
          {names[player]}에게 화면을 보여주세요
        </div>
      </div>

      <div className="flex gap-3 flex-wrap justify-center">
        {names.map((nm, i) => {
          const s = PLAYER_STYLES[i];
          const isActive = i === player;
          const isDone = i < player;
          return (
            <div
              key={i}
              className="px-5 py-2.5 rounded-full text-base font-semibold transition-all duration-300"
              style={{
                background: isActive ? s.bg : isDone ? `${s.bg}80` : "#f0ebe5",
                border: isActive ? `2px solid ${s.accent}` : "2px solid transparent",
                color: isActive ? s.text : isDone ? s.accent : "#ccc",
                opacity: isDone ? 0.5 : 1,
              }}
            >
              {nm}
            </div>
          );
        })}
      </div>

      <button
        onClick={onReveal}
        className="w-full py-6 rounded-2xl text-2xl font-bold text-white cursor-pointer transition-all duration-200 hover:opacity-90 active:scale-[0.98]"
        style={{
          background: ps.accent,
          boxShadow: `0 8px 32px ${ps.accent}30`,
        }}
      >
        숫자 확인하기
      </button>
    </Layout>
  );
}
