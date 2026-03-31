import { useState, useRef, useEffect, useCallback } from "react";
import type { Phase, GameData } from "./types";
import { generateGameData, checkEquation } from "./mockData";
import SetupPhase from "./components/SetupPhase";
import ReadyPhase from "./components/ReadyPhase";
import NumberPhase from "./components/NumberPhase";
import CombinePhase from "./components/CombinePhase";
import ResultPhase from "./components/ResultPhase";
import LockPhase from "./components/LockPhase";
import WinPhase from "./components/WinPhase";

export default function App() {
  const [phase, setPhase] = useState<Phase>("setup");
  const [names, setNames] = useState(["", "", "", ""]);
  const [gameData, setGameData] = useState<GameData | null>(null);
  const [round, setRound] = useState(0);
  const [player, setPlayer] = useState(0);
  const [earned, setEarned] = useState<number[]>([]);

  // Combine phase state
  const [inputs, setInputs] = useState(["", "", ""]);
  const [focusedSlot, setFocusedSlot] = useState(0);
  const [eqError, setEqError] = useState(false);
  const [shaking, setShaking] = useState(false);
  const [digit, setDigit] = useState(0);

  // Lock phase state
  const [lockInputs, setLockInputs] = useState(["", "", "", ""]);
  const [lockFocused, setLockFocused] = useState(0);
  const [lockFail, setLockFail] = useState(false);

  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  const shake = useCallback(() => {
    setShaking(true);
    setTimeout(() => setShaking(false), 450);
  }, []);

  // ── Actions ──

  const handleStart = () => {
    const filled = names.map((n, i) => n.trim() || `학생${i + 1}`);
    setNames(filled);
    setGameData(generateGameData());
    setRound(0);
    setPlayer(0);
    setEarned([]);
    setPhase("ready");
  };

  const handleReveal = () => {
    setPhase("number");
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      if (player < 3) {
        setPlayer((p) => p + 1);
        setPhase("ready");
      } else {
        setInputs(["", "", ""]);
        setFocusedSlot(0);
        setEqError(false);
        setPhase("combine");
      }
    }, 3000);
  };

  // Combine keypad
  const handleCombineKey = (key: string) => {
    if (focusedSlot < 0 || focusedSlot > 2) return;
    setEqError(false);
    const updated = [...inputs];
    if (key === "backspace") {
      updated[focusedSlot] = updated[focusedSlot].slice(0, -1);
    } else {
      if (updated[focusedSlot].length < 3) {
        updated[focusedSlot] += key;
      }
    }
    setInputs(updated);
  };

  const handleCombineCheck = () => {
    if (!gameData || inputs.some((v) => v === "")) return;
    const a = parseInt(inputs[0]);
    const b = parseInt(inputs[1]);
    const c = parseInt(inputs[2]);
    const r = gameData.rounds[round];

    if (checkEquation(a, b, c, r.operation, r)) {
      const d = gameData.lockCode[round];
      setEarned((prev) => [...prev, d]);
      setDigit(d);
      setPhase("result");
    } else {
      shake();
      setEqError(true);
    }
  };

  const handleNext = () => {
    if (round < 3) {
      setRound((r) => r + 1);
      setPlayer(0);
      setInputs(["", "", ""]);
      setFocusedSlot(0);
      setEqError(false);
      setDigit(0);
      setPhase("ready");
    } else {
      setLockInputs(["", "", "", ""]);
      setLockFocused(0);
      setLockFail(false);
      setPhase("lock");
    }
  };

  // Lock keypad
  const handleLockKey = (key: string) => {
    if (lockFocused < 0 || lockFocused > 3) return;
    setLockFail(false);
    const updated = [...lockInputs];
    if (key === "backspace") {
      if (updated[lockFocused] === "" && lockFocused > 0) {
        setLockFocused(lockFocused - 1);
        const prev = [...lockInputs];
        prev[lockFocused - 1] = "";
        setLockInputs(prev);
      } else {
        updated[lockFocused] = "";
        setLockInputs(updated);
      }
    } else {
      updated[lockFocused] = key;
      setLockInputs(updated);
      if (lockFocused < 3) setLockFocused(lockFocused + 1);
    }
  };

  const handleLockCheck = () => {
    if (!gameData || lockInputs.some((v) => v === "")) return;
    const attempt = lockInputs.map(Number);
    if (attempt.every((d, i) => d === gameData.lockCode[i])) {
      setPhase("win");
    } else {
      shake();
      setLockFail(true);
    }
  };

  const handleRestart = () => {
    setPhase("setup");
    setNames(["", "", "", ""]);
    setGameData(null);
    setEarned([]);
  };

  // ── Render ──

  switch (phase) {
    case "setup":
      return <SetupPhase names={names} setNames={setNames} onStart={handleStart} />;

    case "ready":
      return <ReadyPhase round={round} player={player} names={names} onReveal={handleReveal} />;

    case "number":
      return gameData ? (
        <NumberPhase
          round={round}
          player={player}
          names={names}
          number={gameData.rounds[round].assignments[player].number}
        />
      ) : null;

    case "combine":
      return gameData ? (
        <CombinePhase
          round={round}
          operation={gameData.rounds[round].operation}
          inputs={inputs}
          focusedSlot={focusedSlot}
          shaking={shaking}
          error={eqError}
          onFocus={setFocusedSlot}
          onKey={handleCombineKey}
          onCheck={handleCombineCheck}
        />
      ) : null;

    case "result":
      return <ResultPhase round={round} digit={digit} earned={earned} onNext={handleNext} />;

    case "lock":
      return (
        <LockPhase
          earned={earned}
          lockInputs={lockInputs}
          lockFocused={lockFocused}
          shaking={shaking}
          fail={lockFail}
          onFocus={setLockFocused}
          onKey={handleLockKey}
          onCheck={handleLockCheck}
        />
      );

    case "win":
      return gameData ? <WinPhase lockCode={gameData.lockCode} onRestart={handleRestart} /> : null;

    default:
      return null;
  }
}
