import { useEffect, useState } from "react";
import Section from "./Section.jsx";
import useReveal from "../hooks/useReveal.js";
import { profile } from "../data.js";

function Counter({ n, label }) {
  const [ref, shown] = useReveal();
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!shown) return;
    let c = 0;
    const id = setInterval(() => {
      c++;
      setV(c);
      if (c >= n) clearInterval(id);
    }, 90);
    return () => clearInterval(id);
  }, [shown, n]);
  return (
    <article className="card" ref={ref}>
      <div className="stat">{v}+</div>
      <p>{label}</p>
    </article>
  );
}

export default function About() {
  return (
    <Section
      id="about"
      title="About me"
      sub="Computer engineer by degree, web developer by craft."
    >
      <div className="grid">
        <article className="card big story">
          <h3>Who I am</h3>
          {profile.about.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </article>

        {profile.stats.map((s) => (
          <Counter key={s.label} {...s} />
        ))}

        <article className="card w2">
          <h3>Currently</h3>
          <p>
            💼 Web Developer @ {profile.company}
            <br />
            📍 {profile.location1}
            <br />
            🎓 {profile.role}
          </p>
        </article>

        {profile.focus.map((f) => (
          <article className="card" key={f.title}>
            <div className="ficon">{f.icon}</div>
            <h3>{f.title}</h3>
            <p>{f.text}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}
