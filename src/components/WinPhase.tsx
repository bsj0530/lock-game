import Layout from "./Layout";

interface WinPhaseProps {
  lockCode: number[];
  onRestart: () => void;
}

export default function WinPhase({ lockCode, onRestart }: WinPhaseProps) {
  return (
    <Layout>
      <div style={{ fontSize: 120 }} className="animate-pop">🔓</div>

      <div className="text-center">
        <div className="text-5xl font-bold text-emerald-500">
          자물쇠가 열렸습니다!
        </div>
        <div className="text-2xl text-gray-400 mt-4">축하합니다!</div>
      </div>

      <div className="flex gap-4">
        {lockCode.map((d, i) => (
          <div
            key={i}
            className="w-20 h-24 rounded-2xl flex items-center justify-center text-4xl font-bold bg-emerald-50 text-emerald-700"
            style={{ border: "3px solid #10b981" }}
          >
            {d}
          </div>
        ))}
      </div>

      <button
        onClick={onRestart}
        className="w-full py-6 rounded-2xl text-2xl font-bold text-white bg-emerald-500 cursor-pointer transition-all duration-200 hover:opacity-90 active:scale-[0.98]"
      >
        다시 하기
      </button>
    </Layout>
  );
}
