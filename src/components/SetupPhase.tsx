import Layout from "./Layout";
import { PLAYER_STYLES, GAME_RULES } from "../mockData";

interface SetupPhaseProps {
  names: string[];
  setNames: (names: string[]) => void;
  onStart: () => void;
}

export default function SetupPhase({ names, setNames, onStart }: SetupPhaseProps) {
  const allFilled = names.every((n) => n.trim().length > 0);

  return (
    <Layout>
      <div className="text-8xl animate-float">🔒</div>

      <div className="text-center">
        <h1 className="text-5xl font-bold text-gray-900 tracking-tight">
          자물쇠 게임
        </h1>
        <p className="text-xl text-gray-400 mt-4">
          참여할 학생 이름을 입력해주세요
        </p>
      </div>

      <div className="w-full flex flex-col gap-4">
        {names.map((name, i) => {
          const ps = PLAYER_STYLES[i];
          return (
            <div
              key={i}
              className="flex items-center gap-5 bg-white rounded-2xl px-6 py-5 transition-all duration-200"
              style={{
                border: `2px solid ${name.trim() ? ps.border : "#e8e2db"}`,
              }}
            >
              <div
                className="w-14 h-14 rounded-full flex items-center justify-center text-xl font-bold shrink-0"
                style={{ background: ps.bg, color: ps.text }}
              >
                {i + 1}
              </div>
              <input
                type="text"
                placeholder={`학생 ${i + 1} 이름`}
                value={name}
                onChange={(e) => {
                  const updated = [...names];
                  updated[i] = e.target.value;
                  setNames(updated);
                }}
                className="flex-1 border-none outline-none text-xl font-medium text-gray-900 bg-transparent placeholder:text-gray-300"
              />
            </div>
          );
        })}
      </div>

      <div className="w-full bg-white rounded-2xl p-7 border-2 border-beige-200">
        <div className="text-sm text-gray-400 font-semibold tracking-widest mb-5">
          게임 규칙
        </div>
        {GAME_RULES.map((rule, i) => (
          <div key={i} className="flex gap-3 mb-4 items-start">
            <span
              className="text-base font-bold min-w-[22px]"
              style={{ color: PLAYER_STYLES[i].accent }}
            >
              {i + 1}
            </span>
            <span className="text-lg text-gray-500 leading-relaxed">
              {rule}
            </span>
          </div>
        ))}
      </div>

      <button
        onClick={onStart}
        disabled={!allFilled}
        className="w-full py-6 rounded-2xl text-2xl font-bold text-white transition-all duration-200 disabled:bg-beige-200 disabled:text-beige-300 disabled:cursor-default cursor-pointer"
        style={{
          background: allFilled ? "#3b82f6" : undefined,
        }}
      >
        게임 시작
      </button>
    </Layout>
  );
}
