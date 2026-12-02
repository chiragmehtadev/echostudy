export function Problem() {
  return (
    <section className="problem ink"><div className="wrap">
      <p className="big">Your professor covered it in thirty seconds. You’ll spend thirty minutes on it tonight.</p>
      <p className="lede">You have the textbook, the slides and three YouTube tabs. What you don’t have is someone to ask at 11 pm while the notebook is still open in front of you.</p>
    </div></section>
  );
}

export function Compare() {
  const rows = [
    ["You start by", "Typing a question, or uploading a photo", "Saying “Hey Echo” while looking at the page"],
    ["You get", "A complete answer to copy", "A hint, then a question to check you understood"],
    ["You take it in by", "Reading a long reply on a screen", "Listening to short explanations"],
    ["Afterwards", "The chat scrolls away", "A summary on your phone with the parts you got wrong"],
  ];
  return (
    <section><div className="wrap">
      <h2 style={{ maxWidth: "16ch" }}>Built to make you better at it, not faster at skipping it.</h2>
      <table className="cmp">
        <thead><tr><th></th><th>A chat app</th><th>EchoStudy</th></tr></thead>
        <tbody>{rows.map((r) => <tr key={r[0]}><th scope="row">{r[0]}</th><td>{r[1]}</td><td>{r[2]}</td></tr>)}</tbody>
      </table>
    </div></section>
  );
}

export function Specs() {
  const items = [
    ["You choose when it looks.", "Echo takes a photo only when you ask. There is no video and the camera is never recording in the background."],
    ["It talks, so you can write.", "Answers play through open-ear speakers, so you can still hear the room. There is no display in the lenses."],
    ["Made for how courses are taught.", "Circuits, data structures, mechanics and mathematics, from the notes and diagrams you already have."],
    ["Respects your classroom.", "Check your college’s rules before using a camera in lectures. EchoStudy works just as well at your desk."],
  ];
  return (
    <section><div className="wrap">
      <h2 style={{ maxWidth: "15ch" }}>Designed around what Echo can actually do.</h2>
      <div className="specs">{items.map(([h, p]) => <div key={h}><h3>{h}</h3><p>{p}</p></div>)}</div>
    </div></section>
  );
}

export function Faq() {
  const q = [
    ["Does it just give me the answers?", "It starts with a hint and a question. If you’re still stuck after trying, it walks you through the next step. You can always ask it to go further."],
    ["Do I need my phone?", "Yes. Echo pairs with your phone, which is where session summaries and your weak spots are saved."],
    ["Can it watch me while I study?", "No. Echo takes photos only when you ask, and it can’t stream video."],
    ["Which subjects does it cover?", "EchoStudy is aimed at first- and second-year engineering topics such as circuits, data structures, operating systems, mechanics and engineering mathematics."],
    ["Is this a real product I can order?", "It’s a concept built for the Dash Glasses partner program. The checkout is a demo and no payment is taken."],
  ];
  return (
    <section id="faq"><div className="wrap">
      <h2>Questions</h2>
      <div className="faq">{q.map(([a, b]) => <details key={a}><summary>{a}</summary><p>{b}</p></details>)}</div>
    </div></section>
  );
}

export function Footer() {
  return (
    <>
      <section className="fog final"><div className="wrap">
        <h2>Stop rereading the same paragraph.</h2>
        <a href="#top" className="btn">Back to Buy now</a>
      </div></section>
      <footer><div className="wrap">EchoStudy is a concept for the Dash Glasses partner program. Dash Echo and Dash Glasses belong to their owners. Pricing shown is a placeholder.</div></footer>
    </>
  );
}
