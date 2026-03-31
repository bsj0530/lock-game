import Layout from "./Layout";
import RoundPips from "./RoundPips";

interface ResultPhaseProps {
  round: number;
  digit: number;
  earned: number[];
  onNext: () => void;
}

export default function ResultPhase({ round, digit, earned, onNext }: ResultPhaseProps) {
  const isLast = round >= 3;

  return (
    <Layout>
      <RoundPips current={round} />

      <div className="px-8 py-3 rounded-full bg-emerald-50 text-xl font-bold text-emerald-500">
        정답!
      </div>

      <div className="text-center">
        <div className="text-2xl text-gray-400">자물쇠 숫자 획득</div>
        <div
          className="font-bold text-blue-500 animate-pop leading-tight mt-3"
          style={{ fontSize: 96 }}
        >
          {digit}
        </div>
      </div>

      {/* Lock progress */}
      <div className="flex gap-4">
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            className="w-18 h-22 rounded-2xl flex items-center justify-center text-3xl font-bold transition-all duration-300"
            style={{
              width: 72,
              height: 84,
              background: i < earned.length ? "#eff6ff" : "#ffffff",
              border:
                i < earned.length
                  ? "3px solid #3b82f6"
                  : "3px dashed #d5cec5",
              color: i < earned.length ? "#3b82f6" : "#d5cec5",
            }}
          >
            {i < earned.length ? earned[i] : "?"}
          </div>
        ))}
      </div>

      <div className="text-lg text-gray-400">
        {isLast ? "모든 숫자를 모았어요!" : `${3 - round}문제 남았어요`}
      </div>

      <button
        onClick={onNext}
        className="w-full py-6 rounded-2xl text-2xl font-bold text-white cursor-pointer transition-all duration-200 hover:opacity-90 active:scale-[0.98]"
        style={{ background: isLast ? "#10b981" : "#3b82f6" }}
      >
        {isLast ? "자물쇠 열기" : "다음 문제"}
      </button>
    </Layout>
  );
}
