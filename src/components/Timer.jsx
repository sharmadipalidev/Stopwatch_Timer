import React, { useEffect, useRef, useState } from "react";

function formatTime(ms) {
  if (ms <= 0) return "00:00.00";
  const totalCentis = Math.floor(ms / 10);
  const centis = totalCentis % 100;
  const totalSeconds = Math.floor(totalCentis / 100);
  const seconds = totalSeconds % 60;
  const minutes = Math.floor(totalSeconds / 60);
  const pad = (n, z = 2) => String(n).padStart(z, "0");
  return `${pad(minutes)}:${pad(seconds)}.${pad(centis)}`;
}

export default function Timer() {
  const [hourInput, setHourInput] = useState("");
  const [minInput, setMinInput] = useState("");
  const [secInput, setSecInput] = useState("");
  const [remaining, setRemaining] = useState(0);
  const [initial, setInitial] = useState(0);
  const [running, setRunning] = useState(false);
  const intervalRef = useRef(null);
  const endRef = useRef(0);

  useEffect(() => {
    return () => clearInterval(intervalRef.current);
  }, []);

  const totalMsFromInputs = () => {
    const h = parseInt(hourInput || "0", 10);
    const m = parseInt(minInput || "0", 10);
    const s = parseInt(secInput || "0", 10);
    if (Number.isNaN(m) || Number.isNaN(s)) return 0;
    if (Number.isNaN(h)) return 0;
    return Math.max(0, (h * 3600 + m * 60 + s) * 1000);
  };

  const handleSetTime = () => {
    const ms = totalMsFromInputs();
    setInitial(ms);
    setRemaining(ms);
  };

  const tick = () => {
    const rem = Math.max(0, Math.round(endRef.current - performance.now()));
    setRemaining(rem);
    if (rem <= 0) {
      clearInterval(intervalRef.current);
      setRunning(false);
    }
  };

  const handleStart = () => {
    if (remaining <= 0) return;
    endRef.current = performance.now() + remaining;
    setRunning(true);
    clearInterval(intervalRef.current);
    intervalRef.current = setInterval(tick, 100);
  };

  const handlePause = () => {
    clearInterval(intervalRef.current);
    setRunning(false);
    // snapshot remaining already updated by tick
  };

  const handleReset = () => {
    clearInterval(intervalRef.current);
    setRunning(false);
    setRemaining(initial);
  };

  const handleClear = () => {
    clearInterval(intervalRef.current);
    setRunning(false);
    setRemaining(0);
    setInitial(0);
    setMinInput("");
    setSecInput("");
  };

  return (
    <div className="timer">
      <div className="inputs">
        <label>
          Hours
          <input
            type="number"
            min="0"
            value={hourInput}
            onChange={(e) =>
              setHourInput(e.target.value.replace(/[^0-9]/g, ""))
            }
            placeholder="0"
          />
        </label>

        <label>
          Min
          <input
            type="number"
            min="0"
            value={minInput}
            onChange={(e) => setMinInput(e.target.value.replace(/[^0-9]/g, ""))}
            placeholder="0"
          />
        </label>

        <label>
          Sec
          <input
            type="number"
            min="0"
            max="59"
            value={secInput}
            onChange={(e) => setSecInput(e.target.value.replace(/[^0-9]/g, ""))}
            placeholder="0"
          />
        </label>

        <button className="btn" onClick={handleSetTime}>
          Set
        </button>
      </div>

      <div className="display timer-display">{formatTime(remaining)}</div>

      <div className="progress" aria-hidden>
        <div
          className="progress-fill"
          style={{
            width:
              initial > 0
                ? `${Math.round((remaining / initial) * 100)}%`
                : "0%",
          }}
        />
      </div>

      <div className="controls">
        {!running ? (
          <button className="btn primary" onClick={handleStart}>
            Start
          </button>
        ) : (
          <button className="btn warning" onClick={handlePause}>
            Pause
          </button>
        )}

        <button className="btn" onClick={handleReset}>
          Reset
        </button>

        <button className="btn danger" onClick={handleClear}>
          Clear
        </button>
      </div>
    </div>
  );
}
