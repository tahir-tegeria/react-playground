// Explore: useState, useEffect, useCallback
// These are the three hooks you'll use most in React.

import { useState, useCallback } from "react";
import { useCounter, useWindowSize } from "../hooks";
import Button from "../components/Button/Button";

const HooksSection = () => {
  const { count, increment, decrement, reset } = useCounter(0);
  const { width, height } = useWindowSize();

  // useCallback: memoises the function so it isn't recreated on every render.
  // Useful when passing callbacks to child components as props.
  const [log, setLog] = useState<string[]>([]);
  const addLog = useCallback((message: string) => {
    setLog((prev) => [`[${new Date().toLocaleTimeString()}] ${message}`, ...prev.slice(0, 4)]);
  }, []);

  return (
    <section>
      <h2>Hooks</h2>

      <h3>useState — Counter</h3>
      <p style={{ color: "#6b7280", fontSize: 14 }}>
        useState stores a value and re-renders the component when it changes.
      </p>
      <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
        <Button label="-" onClick={decrement} variant="secondary" />
        <span style={{ fontSize: 24, fontWeight: 700, minWidth: 40, textAlign: "center" }}>{count}</span>
        <Button label="+" onClick={increment} />
        <Button label="Reset" onClick={reset} variant="secondary" />
      </div>

      <h3>useEffect — Window Size</h3>
      <p style={{ color: "#6b7280", fontSize: 14 }}>
        useEffect runs after render. Try resizing your browser window.
      </p>
      <p style={{ fontFamily: "monospace", background: "#f3f4f6", padding: "8px 12px", borderRadius: 6, display: "inline-block" }}>
        {width} × {height}px
      </p>

      <h3>useCallback — Event Log</h3>
      <p style={{ color: "#6b7280", fontSize: 14 }}>
        useCallback prevents a function from being recreated on every render.
      </p>
      <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
        <Button label="Log event" onClick={() => addLog("Button clicked")} />
        <Button label="Log another" onClick={() => addLog("Another event")} variant="secondary" />
      </div>
      {log.length > 0 && (
        <ul style={{ fontFamily: "monospace", fontSize: 13, color: "#374151", padding: 0, listStyle: "none" }}>
          {log.map((entry, i) => <li key={i}>{entry}</li>)}
        </ul>
      )}
    </section>
  );
};

export default HooksSection;
