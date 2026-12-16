import { useEffect, useRef } from "react";
import Section from "./Section.jsx";
import { journey } from "../data.js";

export default function Journey() {
  const root = useRef(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const items = [...el.querySelectorAll(".jr-item")];
    let raf = 0;

    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const line = window.innerHeight * 0.55;
      const fill = Math.min(Math.max(line - (r.top + 8), 0), r.height - 16);
      el.style.setProperty("--fill", `${fill}px`);
      items.forEach((it) => {
        it.classList.toggle("on", it.getBoundingClientRect().top + 40 < line);
      });
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <Section id="journey" title="Journey" sub="Education and experience.">
      <div className="jr" ref={root}>
        <div className="jr-rail" aria-hidden="true">
          <i />
        </div>
        <ol className="jr-list">
          {journey.map((j) => (
            <li
              className={`jr-item ${j.kind === "edu" ? "edu" : "work"}`}
              key={j.title}
            >
              <span className="jr-node" aria-hidden="true" />
              <article className="jr-card">
                <span className="jr-year" aria-hidden="true">
                  {j.year}
                </span>
                <div className="jr-meta">
                  <small>{j.when}</small>
                  <span className="jr-kind">
                    {j.kind === "edu" ? "Education" : "Work"}
                  </span>
                  {j.current && <span className="jr-now">Now</span>}
                </div>
                <h3>{j.title}</h3>
                <p>{j.text}</p>
                {j.tags && (
                  <div className="jr-tags">
                    {j.tags.map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </div>
                )}
                {j.link && (
                  <a
                    className="jr-link"
                    href={j.link.url}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {j.link.label}
                  </a>
                )}
              </article>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
