import Layout from "./Layout";
import RoundPips from "./RoundPips";
import { PLAYER_STYLES } from "../mockData";

interface NumberPhaseProps {
  round: number;
  player: number;
  names: string[];
  number: number;
}

export default function NumberPhase({ round, player, names, number }: NumberPhaseProps) {
  const ps = PLAYER_STYLES[player];

  return (
    <Layout>
      <RoundPips current={round} />

      <div className="text-2xl font-semibold" style={{ color: ps.accent }}>
        {names[player]}의 숫자
      </div>

      <div
        className="w-56 h-56 rounded-3xl flex items-center justify-center bg-white animate-pulse-grow"
        style={{
          border: `5px solid ${ps.accent}`,
          color: ps.text,
          boxShadow: `0 16px 64px ${ps.accent}22`,
          fontSize: 120,
          fontWeight: 700,
          lineHeight: 1,
        }}
      >
        {number}
      </div>

      <div className="text-center flex flex-col items-center gap-4">
        <div className="text-2xl font-bold text-red-500">잘 기억하세요!</div>
        <div className="w-56 h-2 rounded-full bg-beige-200 overflow-hidden">
          <div
            className="h-full rounded-full animate-countdown"
            style={{ background: ps.accent }}
          />
        </div>
        <div className="text-base text-beige-300">3초 후 사라집니다</div>
      </div>
    </Layout>
  );
}
