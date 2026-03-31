import type { GameData, Round, PlayerStyle, Operation } from "./types";

function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

/**
 * 라운드 하나를 생성합니다.
 * 랜덤 연산(+, -, ×, ÷) 중 하나를 골라
 * 3개의 진짜 숫자와 1개의 가짜 숫자를 배정합니다.
 */
export function generateRound(): Round {
  const ops: Operation[] = ["+", "-", "×", "÷"];
  const operation = ops[randInt(0, 3)];

  let a: number, b: number, c: number;

  switch (operation) {
    case "+":
      a = randInt(1, 9);
      b = randInt(1, 9);
      c = a + b;
      break;
    case "-":
      b = randInt(1, 9);
      c = randInt(1, 9);
      a = b + c; // a - b = c → a는 항상 b+c
      break;
    case "×":
      a = randInt(2, 9);
      b = randInt(2, 9);
      c = a * b;
      break;
    case "÷":
      b = randInt(2, 9);
      c = randInt(1, 9);
      a = b * c; // a ÷ b = c → 나누어떨어지도록
      break;
  }

  const real = [a, b, c];

  let fake: number;
  do {
    fake = randInt(1, Math.max(...real) + 5);
  } while (real.includes(fake));

  const fakeIdx = randInt(0, 3);
  let ri = 0;
  const assignments = Array.from({ length: 4 }, (_, i) => {
    if (i === fakeIdx) return { number: fake, isFake: true };
    return { number: real[ri++], isFake: false };
  });

  return { assignments, operation };
}

/**
 * 게임 전체 데이터를 생성합니다.
 */
export function generateGameData(): GameData {
  return {
    lockCode: Array.from({ length: 4 }, () => randInt(0, 9)),
    rounds: Array.from({ length: 4 }, () => generateRound()),
  };
}

/**
 * 수식이 올바른지 + 진짜 숫자 3개를 사용했는지 검증합니다.
 */
export function checkEquation(
  a: number,
  b: number,
  c: number,
  operation: Operation,
  round: Round
): boolean {
  // 1) 수식 검증
  let correct = false;
  switch (operation) {
    case "+": correct = a + b === c; break;
    case "-": correct = a - b === c; break;
    case "×": correct = a * b === c; break;
    case "÷": correct = b !== 0 && a / b === c; break;
  }
  if (!correct) return false;

  // 2) 진짜 숫자 3개와 일치하는지 확인
  const realNumbers = round.assignments
    .filter((a) => !a.isFake)
    .map((a) => a.number)
    .sort((x, y) => x - y);
  const inputNumbers = [a, b, c].sort((x, y) => x - y);

  return (
    realNumbers.length === inputNumbers.length &&
    realNumbers.every((val, idx) => val === inputNumbers[idx])
  );
}

/** 플레이어별 스타일 */
export const PLAYER_STYLES: PlayerStyle[] = [
  { accent: "#3b82f6", bg: "#dbeafe", text: "#1e40af", border: "#93c5fd" },
  { accent: "#10b981", bg: "#d1fae5", text: "#065f46", border: "#6ee7b7" },
  { accent: "#f59e0b", bg: "#fef3c7", text: "#92400e", border: "#fcd34d" },
  { accent: "#ec4899", bg: "#fce7f3", text: "#9d174d", border: "#f9a8d4" },
];

/** 게임 규칙 */
export const GAME_RULES = [
  "각자 차례에 숫자를 한 번만 볼 수 있어요",
  "4명 중 1명은 가짜 숫자를 갖고 있어요",
  "진짜 3개로 ◯ ＋－×÷ ◯ ＝ ◯ 수식을 만들어요",
  "문제를 풀면 자물쇠 숫자 1개를 얻어요!",
];
