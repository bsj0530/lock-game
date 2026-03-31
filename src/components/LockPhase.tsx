import Layout from "./Layout";
import Numpad from "./Numpad";

interface LockPhaseProps {
  earned: number[];
  lockInputs: string[];
  lockFocused: number;
  shaking: boolean;
  fail: boolean;
  onFocus: (idx: number) => void;
  onKey: (key: string) => void;
  onCheck: () => void;
}

export default function LockPhase({
  earned,
  lockInputs,
  lockFocused,
  shaking,
  fail,
  onFocus,
  onKey,
  onCheck,
}: LockPhaseProps) {
  const allFilled = lockInputs.every((v) => v !== "");

  return (
    <Layout>
      <div className="text-8xl animate-float">🔒</div>

      <div className="text-center">
        <div className="text-4xl font-bold text-gray-900">자물쇠 열기</div>
        <div className="text-xl text-gray-400 mt-3">
          비밀번호 4자리를 입력하세요
        </div>
      </div>

      {/* Input display */}
      <div className={`flex gap-5 ${shaking ? "animate-shake" : ""}`}>
        {lockInputs.map((val, i) => {
          const isFocused = lockFocused === i;
          const hasValue = val !== "";
          return (
            <button
              key={i}
              onClick={() => onFocus(i)}
              className="w-20 h-24 rounded-2xl flex items-center justify-center text-4xl font-bold transition-all duration-150 cursor-pointer"
              style={{
                background: hasValue ? "#eff6ff" : "#ffffff",
                border: isFocused
                  ? "3px solid #3b82f6"
                  : hasValue
                    ? "3px solid #93c5fd"
                    : "3px dashed #d5cec5",
                color: hasValue ? "#3b82f6" : "#d5cec5",
                boxShadow: isFocused ? "0 0 0 4px #3b82f620" : "none",
              }}
            >
              {hasValue ? val : ""}
            </button>
          );
        })}
      </div>

      {/* Hint: earned digits */}
      <div className="flex gap-3">
        {earned.map((d, i) => (
          <div
            key={i}
            className="px-5 py-2 rounded-xl text-lg font-bold"
            style={{
              background: "#eff6ff",
              color: "#3b82f6",
              border: "2px solid #93c5fd",
            }}
          >
            Round {i + 1}: {d}
          </div>
        ))}
      </div>

      {fail && (
        <div className="text-lg font-semibold text-red-500 bg-red-50 rounded-2xl px-8 py-4 animate-fade-up">
          틀렸어요! 다시 시도해보세요
        </div>
      )}

      {/* Numpad */}
      <div className="w-full max-w-sm">
        <Numpad onKey={onKey} />
      </div>

      <button
        onClick={onCheck}
        disabled={!allFilled}
        className="w-full py-6 rounded-2xl text-2xl font-bold text-white transition-all duration-200 disabled:bg-beige-200 disabled:text-beige-300 disabled:cursor-default cursor-pointer"
        style={{
          background: allFilled ? "#3b82f6" : undefined,
        }}
      >
        열기
      </button>
    </Layout>
  );
}
