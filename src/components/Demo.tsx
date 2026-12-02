"use client";
import { useEffect, useRef, useState } from "react";
import { Circuit, List } from "./Sketch";

type Line = { who: "you" | "echo"; text: string; mark?: boolean };
const topics: Record<string, { label: string; Art: typeof Circuit; lines: Line[] }> = {
  circuit: {
    label: "Circuits", Art: Circuit,
    lines: [
      { who: "you", text: "Hey Echo, I don’t get why the current splits here." },
      { who: "echo", mark: true, text: "I can see two resistors side by side, so the current has two paths. It splits, and the path with less resistance takes the bigger share." },
      { who: "you", text: "So what if I take R₂ out?" },
      { who: "echo", text: "Try that one yourself first. Where does all the current go, and what happens to the total?" },
      { who: "you", text: "It all goes through R₁, so the total current drops?" },
      { who: "echo", text: "Yes. Total resistance went up, so total current went down. Want one more like it?" },
    ],
  },
  list: {
    label: "Linked lists", Art: List,
    lines: [
      { who: "you", text: "Hey Echo, why does my delete function lose the rest of the list?" },
      { who: "echo", mark: true, text: "Your sketch shows node B being removed. Once you change A’s pointer, what is still pointing at C?" },
      { who: "you", text: "Nothing. So C is gone." },
      { who: "echo", text: "Right. Save C first, then rewire. Walk me through the order of the three assignments." },
    ],
  },
};

export default function Demo() {
  const [key, setKey] = useState<keyof typeof topics>("circuit");
  const [n, setN] = useState(0);
  const [snap, setSnap] = useState(0);
  const timers = useRef<number[]>([]);
  const t = topics[key];
  const clear = () => { timers.current.forEach(clearTimeout); timers.current = []; };
  useEffect(() => clear, []);

  const start = () => {
    clear(); setN(0); setSnap((s) => s + 1);
    t.lines.forEach((_, k) => timers.current.push(window.setTimeout(() => setN(k + 1), 900 + k * 2300)));
  };
  const pick = (k: keyof typeof topics) => { clear(); setN(0); setSnap(0); setKey(k); };
  const marked = t.lines.slice(0, n).some((l) => l.mark);
  const running = n > 0 && n < t.lines.length;

  return (
    <section id="demo" className="fog"><div className="wrap">
      <div className="demohead">
        <h2>Point at your notes. Ask out loud.</h2>
        <p className="lede">Pick a subject, then tap Hey Echo to hear how a session goes.</p>
      </div>
      <div className="tabs" role="group" aria-label="Subject">
        {Object.entries(topics).map(([k, v]) => <button key={k} aria-pressed={k === key} onClick={() => pick(k as keyof typeof topics)}>{v.label}</button>)}
      </div>
      <div className="demo">
        <div className="page">
          <t.Art mark={marked} />
          <div key={"s" + snap} className={"shot" + (snap ? " on" : "")}><i /><i /><i /><i /></div>
          <div key={"f" + snap} className={"flash" + (snap ? " on" : "")} />
        </div>
        <div className="talk">
          <div className="log" aria-live="polite">
            {n === 0 && <p className="empty">Nothing yet. Echo only listens after you say its name.</p>}
            {t.lines.slice(0, n).map((l, k) => <p key={key + k} className={l.who + " in"}>{l.text}</p>)}
          </div>
          <button className="btn say" onClick={start} disabled={running} style={running ? { opacity: .85 } : undefined}>
            {running ? "Echo is listening" : n ? "Hear it again" : "Hey Echo"}
            {running && <span className="wave" aria-hidden><i /><i /><i /><i /></span>}
          </button>
        </div>
      </div>
    </div></section>
  );
}
