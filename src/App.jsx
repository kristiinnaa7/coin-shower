import { useState } from "react";
import { Sparkles } from "lucide-react";
import CoinShower from "./components/CoinShower.jsx";

export default function App() {
  const [showShower, setShowShower] = useState(false);

  return (
    <div className="app-shell">
      {showShower && <CoinShower />}

      <header className="topbar">
        <span className="topbar-note">
          <span className="status-dot" /> PIXI.JS ANIMATION
        </span>
      </header>

      <main className="hero">
        <h1>Make it <span>rain.</span></h1>

        <button
          className={`pot-button${showShower ? " is-active" : ""}`}
          onClick={() => setShowShower((visible) => !visible)}
          aria-label={showShower ? "Stop the coin shower" : "Start the coin shower"}
          aria-pressed={showShower}
        >
          <img src="/images/gold-pot.png" alt="A golden pot overflowing with coins" />
          <span className="pot-prompt">
            <Sparkles size={17} />
            {showShower ? "Click the pot to stop" : "Click the pot to make it rain"}
          </span>
        </button>
      </main>
    </div>
  );
}
