import React, { useEffect, useRef, useState } from "react";

function formatTime(ms) {
  const totalSeconds = Math.floor(ms / 1000);
  const seconds = totalSeconds % 60;
  const totalMinutes = Math.floor(totalSeconds / 60);
  const minutes = totalMinutes % 60;
  const hours = Math.floor(totalMinutes / 60);
  const pad = (n, z = 2) => String(n).padStart(z, "0");
  return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
}

export default function Stopwatch() {
  const [running, setRunning] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const startRef = useRef(0);
  const intervalRef = useRef(null);

  useEffect(() => {
    return () => clearInterval(intervalRef.current);
  }, []);

  const handleStart = () => {
    startRef.current = performance.now() - elapsed;
    setRunning(true);
    clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      setElapsed(performance.now() - startRef.current);
    }, 200);
  };

  const handlePause = () => {
    clearInterval(intervalRef.current);
    setRunning(false);
  };

  const handleReset = () => {
    clearInterval(intervalRef.current);
    setRunning(false);
    setElapsed(0);
  };

  return (
    <div className="stopwatch">
      <div className="display">{formatTime(elapsed)}</div>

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
      </div>
    </div>
  );
}
