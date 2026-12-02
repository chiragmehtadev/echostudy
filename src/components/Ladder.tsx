"use client";
import { useState } from "react";

const rungs = [
  { n: "A nudge", d: "One question to point you the right way.", say: "Look at the two branches. How many paths can the current take from here?" },
  { n: "A hint", d: "Narrows it down, still leaves the thinking to you.", say: "Each path has its own resistor. Which path lets more current through, and why?" },
  { n: "Walk me through it", d: "Step by step, when you’ve tried and you’re stuck.", say: "Current divides in inverse proportion to resistance. With 9 V across 3 Ω and 6 Ω, work out each branch with I = V ÷ R." },
];

export default function Ladder() {
  const [k, setK] = useState(0);
  return (
    <section className="fog" id="ladder"><div className="wrap">
      <h2 style={{ maxWidth: "14ch" }}>You decide how much help.</h2>
      <p className="lede" style={{ marginTop: 16, maxWidth: "40ch" }}>Echo starts small. Ask for more whenever you want it.</p>
      <div className="ladder">
        <div className="rungs" role="group" aria-label="Level of help">
          {rungs.map((r, i) => (
            <button key={r.n} aria-pressed={i === k} onClick={() => setK(i)}><b>{r.n}</b><span>{r.d}</span></button>
          ))}
        </div>
        <div className="answer">
          <div className="ask">You asked: “Why does the current split here?”</div>
          <p className="say" aria-live="polite" key={k}>{rungs[k].say}</p>
        </div>
      </div>
    </div></section>
  );
}
