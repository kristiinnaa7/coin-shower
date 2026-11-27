import React from "react";

export default function CoinShower() {
  return (
    <iframe
      className="coin-shower-frame"
      src="/coin-shower/index.html"
      title="Decorative coin shower animation"
      aria-hidden="true"
      tabIndex={-1}
    />
  );
}
