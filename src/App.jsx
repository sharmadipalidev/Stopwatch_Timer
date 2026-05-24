import React, { useState } from "react";
import Stopwatch from "./components/Stopwatch";
import Timer from "./components/Timer";

export default function App() {
  const [mode, setMode] = useState("stopwatch");
  const modeCopy =
    mode === "stopwatch"
      ? "Clean elapsed time tracking."
      : "Simple countdown controls.";

  return (
    <div className="app">
      <div className="outer-frame">
        <div className="card large">
          <div className="title-block">
            <p className="eyebrow">Vintage timekeeper</p>
          </div>

          <div className="toolbar">
            <div className="tabs" role="tablist" aria-label="Timer mode">
              <button
                className={"tab " + (mode === "stopwatch" ? "active" : "")}
                onClick={() => setMode("stopwatch")}
              >
                Stopwatch
              </button>

              <button
                className={"tab " + (mode === "timer" ? "active" : "")}
                onClick={() => setMode("timer")}
              >
                Timer
              </button>
            </div>

            <p className="mode-copy">{modeCopy}</p>
          </div>

          <div className="content-shell">
            <div className="content">
              {mode === "stopwatch" ? <Stopwatch /> : <Timer />}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
