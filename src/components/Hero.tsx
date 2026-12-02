"use client";
import { useEffect, useRef, useState } from "react";
import Echo from "./Echo";
import { Circuit } from "./Sketch";

const Bars = ({ n = 28 }: { n?: number }) => (
  <svg viewBox="0 0 280 60" width="100%" aria-hidden>
    {Array.from({ length: n }).map((_, i) => {
      const h = 8 + Math.abs(Math.sin(i * 1.3) * 34) * (i > 6 && i < 22 ? 1 : 0.35);
      return <rect key={i} x={i * 10} y={30 - h / 2} width="5" height={h} rx="2.5" fill="#fff" opacity={0.9} />;
    })}
  </svg>
);

const slides = [
  { c0: "s1", t: "Study with a tutor you can talk to.", c: "EchoStudy on Dash Echo.", art: <div className="stage"><Echo className="echo" tilt={-4} /></div> },
  { c0: "s2", t: "Look at the page you’re stuck on.", c: "Say “Hey Echo”. One photo of your notebook, only when you ask.", art: <div className="stage"><div className="notebook"><Circuit mark /><div className="shot on still"><i /><i /><i /><i /></div></div></div> },
  { c0: "s3", t: "Ask it out loud.", c: "Eyes on the problem. Hands on the pen.", art: <div className="stage" style={{ alignContent: "center", justifyItems: "start", gap: 18 }}><p className="q">“Why does the current split here?”</p><div style={{ width: "70%" }}><Bars /></div></div> },
  { c0: "s4", t: "A hint, not the answer.", c: "Echo asks the next question and lets you get there.", art: <div className="stage"><div className="mini"><div className="on">A nudge</div><div>A hint</div><div>Walk me through it</div></div></div> },
  { c0: "s5", t: "Say it back.", c: "Explain it in your own words. Echo catches what’s shaky.", art: <div className="stage"><div className="say2"><p className="y">So the total current drops?</p><p className="e">Yes. Can you say <mark>why</mark> it drops?</p></div></div> },
  { c0: "s6", t: "Revise from your phone.", c: "Every session ends with a summary of your weak spots.", art: <div className="stage"><div style={{ width: 150, height: "100%", background: "#fff", borderRadius: 28, boxShadow: "0 0 0 6px #1d1d1f, 0 24px 40px rgba(0,0,0,.18)", padding: 14, fontSize: 12, lineHeight: 1.35, textAlign: "left", transform: "translateY(10%)" }}><b style={{ fontSize: 13 }}>Parallel circuits</b><div style={{ color: "#6e6e73", margin: "6px 0 10px" }}>Today, 11:42 pm</div><div style={{ background: "#ffe14d", borderRadius: 6, padding: "4px 6px", marginBottom: 6 }}>Shaky: current division</div><div>Solid: equivalent resistance</div></div></div> },
];

export default function Hero() {
  const rail = useRef<HTMLDivElement>(null);
  const cta = useRef<HTMLAnchorElement>(null);
  const [i, setI] = useState(0);
  const [bar, setBar] = useState(false);
  const [open, setOpen] = useState(false);
  const dlg = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const el = cta.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => setBar(!e.isIntersecting && e.boundingClientRect.top < 0));
    io.observe(el); return () => io.disconnect();
  }, []);
  useEffect(() => { if (open) dlg.current?.showModal(); else dlg.current?.close(); }, [open]);

  const onScroll = () => {
    const r = rail.current; if (!r) return;
    const s = r.children[0] as HTMLElement;
    setI(Math.round(r.scrollLeft / (s.offsetWidth + 12)));
  };
  const go = (n: number) => {
    const r = rail.current; if (!r) return;
    const s = r.children[0] as HTMLElement;
    r.scrollTo({ left: n * (s.offsetWidth + 12), behavior: "smooth" });
  };

  return (
    <>
      <header className="nav"><div className="wrap">
        <a className="brand" href="#top">EchoStudy</a>
        <nav><a className="l hide" href="#demo">Try it</a><a className="l hide" href="#faq">Questions</a><a className="l" href="#buy" onClick={(e) => { e.preventDefault(); setOpen(true); }}>Buy</a></nav>
      </div></header>

      <main id="top" className="pdp">
        <div className="gal">
          <div className="dots" role="group" aria-label="Choose slide">
            {slides.map((_, k) => <button key={k} aria-label={`Slide ${k + 1}`} aria-current={k === i} onClick={() => go(k)} />)}
          </div>
          <div className="rail" ref={rail} onScroll={onScroll} tabIndex={0} aria-label="Product images">
            {slides.map((s, k) => (
              <div key={k} className={"slide " + s.c0}>{s.art}<h3>{s.t}</h3><p className="cap">{s.c}</p></div>
            ))}
          </div>
        </div>
        <div className="buy" id="buy">
          <h1>EchoStudy</h1>
          <p className="lede">A voice tutor on Dash Echo that helps you understand the concept, not just copy it.</p>
          <div className="price"><b>₹24,999</b><span>Dash Echo with EchoStudy</span></div>
          <a ref={cta} href="#buy" className="btn block" onClick={(e) => { e.preventDefault(); setOpen(true); }}>Buy now</a>
          <ul className="incl">
            <li>Dash Echo smart glasses <span>Voice, camera, open-ear audio</span></li>
            <li>EchoStudy tutor <span>Included</span></li>
            <li>Session summaries <span>On your phone</span></li>
          </ul>
        </div>
      </main>

      <div className={"sticky" + (bar ? " on" : "")} aria-hidden={!bar}>
        <div><b>EchoStudy</b><div style={{ fontSize: 13, color: "var(--mute)" }}>₹24,999</div></div>
        <button className="btn" tabIndex={bar ? 0 : -1} onClick={() => setOpen(true)}>Buy now</button>
      </div>

      <dialog ref={dlg} onClose={() => setOpen(false)} onClick={(e) => { if (e.target === dlg.current) setOpen(false); }}>
        <h3>This is a demo checkout.</h3>
        <p>EchoStudy is a concept built for the Dash Glasses partner program. No payment is taken and nothing is ordered.</p>
        <button className="btn block" onClick={() => setOpen(false)}>Got it</button>
      </dialog>
    </>
  );
}
