import Layout from "./Layout";
import RoundPips from "./RoundPips";
import Numpad from "./Numpad";
import type { Operation } from "../types";

interface CombinePhaseProps {
  round: number;
  operation: Operation;
  inputs: string[];
  focusedSlot: number;
  shaking: boolean;
  error: boolean;
  onFocus: (slot: number) => void;
  onKey: (key: string) => void;
  onCheck: () => void;
}

export default function CombinePhase({
  round,
  operation,
  inputs,
  focusedSlot,
  shaking,
  error,
  onFocus,
  onKey,
  onCheck,
}: CombinePhaseProps) {
  const allFilled = inputs.every((v) => v !== "");
  const labels = ["첫 번째", "두 번째", "결과"];

  return (
    <Layout>
      <RoundPips current={round} />

      <div className="text-center">
        <div className="text-3xl font-bold text-gray-900">수식을 완성하세요</div>
        <div className="text-lg font-semibold text-red-500 mt-2">
          한 명은 가짜 숫자를 갖고 있어요!
        </div>
      </div>

      {/* Equation display */}
      <div
        className={`flex items-center justify-center gap-3 ${shaking ? "animate-shake" : ""}`}
      >
        {[0, 1, 2].map((i) => {
          const isFocused = focusedSlot === i;
          const hasValue = inputs[i] !== "";
          return (
            <div key={i} className="flex items-center gap-3">
              <button
                onClick={() => onFocus(i)}
                className="flex flex-col items-center gap-1 cursor-pointer"
              >
                <div
                  className="w-24 h-24 rounded-2xl flex items-center justify-center text-4xl font-bold transition-all duration-150"
                  style={{
                    background: hasValue ? "#eff6ff" : "#ffffff",
                    border: isFocused
                      ? "3px solid #3b82f6"
                      : hasValue
                        ? "3px solid #93c5fd"
                        : "3px dashed #d5cec5",
                    color: hasValue ? "#1e40af" : "#d5cec5",
                    boxShadow: isFocused ? "0 0 0 4px #3b82f620" : "none",
                  }}
                >
                  {hasValue ? inputs[i] : "?"}
                </div>
                <span className="text-xs text-gray-400 font-medium">{labels[i]}</span>
              </button>

              {i < 2 && (
                <div
                  className="text-4xl font-bold"
                  style={{ color: "#3b82f6" }}
                >
                  {i === 0 ? operation : "="}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {error && (
        <div className="text-lg font-semibold text-red-500 bg-red-50 rounded-2xl px-8 py-4 animate-fade-up">
          수식이 맞지 않아요! 다시 시도해보세요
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
        확인
      </button>
    </Layout>
  );
}
