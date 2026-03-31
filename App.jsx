import { useState, useEffect } from "react";
import FloatingLines from "./FloatingLines";
import Shuffle from "./Shuffle";
import "./App.css";

function App() {
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    let interval;

    if (isRunning) {
      interval = setInterval(() => {
        setSeconds(prev => prev + 1);
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [isRunning]);

  const formatTime = () => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;

    return (
      String(hrs).padStart(2, "0") + ":" +
      String(mins).padStart(2, "0") + ":" +
      String(secs).padStart(2, "0")
    );
  };

  return (
    <div className="app">

      {/* Background */}
      <FloatingLines />

      {/* Center UI */}
      <div className="overlay">
        <div className="card">

          {/* FIXED TEXT */}
          <Shuffle text="STOPWATCH" />

          <div className="time">{formatTime()}</div>

          <div className="buttons">
            <button className="start" onClick={() => setIsRunning(true)}>
              ▶ Start
            </button>

            <button className="stop" onClick={() => setIsRunning(false)}>
              ⏸ Stop
            </button>

            <button
              className="reset"
              onClick={() => {
                setIsRunning(false);
                setSeconds(0);
              }}
            >
              🔄 Reset
            </button>
          </div>

        </div>
      </div>

    </div>
  );
}

export default App;
