import { useState } from "react";
import Section from "./Section.jsx";
import { projects, socials } from "../data.js";
import WorkDots from "./WorkDots.jsx";

const labels = { client: "Client", intern: "Internship", personal: "Personal" };

export default function Projects() {
  const [f, setF] = useState("all");

  // Only show filters that actually have projects.
  const filters = [
    ["all", "All"],
    ...Object.entries(labels).filter(([k]) =>
      projects.some((p) => p.cat === k),
    ),
  ];
  const list = projects.filter((p) => f === "all" || p.cat === f);
  const github = socials.find((s) => s.icon === "github");

  // Soft spotlight that follows the cursor inside a card.
  const glow = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <Section
      id="work"
      title="Selected work"
      sub="Live client sites, internship builds and personal projects."
    >
      <div className="filters">
        {filters.map(([k, label]) => (
          <button
            key={k}
            className={f === k ? "on" : ""}
            onClick={() => setF(k)}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="wk-grid">
        {list.map((p) => (
          <article
            key={p.title}
            className={`wk ${f === "all" && p.featured ? "wk-lg" : "wk-sm"}`}
            style={{ "--k": `var(--${p.accent || "a"})` }}
            onMouseMove={glow}
          >
            <div className="wk-shot">
              <div className="wk-bar">
                <i />
                <i />
                <i />
                <span>{p.host || `${labels[p.cat]} project`}</span>
              </div>
              <div className="wk-stage">
                {p.image ? (
                  <img
                    src={p.image}
                    alt={`${p.title} homepage`}
                    loading="lazy"
                  />
                ) : (
                  <b aria-hidden="true">{p.mark}</b>
                )}
              </div>
            </div>

            <div className="wk-body">
              <span className="wk-kind">{labels[p.cat]}</span>
              <h3>{p.title}</h3>
              <p>{p.desc}</p>
              {p.tech?.length > 0 && (
                <div className="wk-tags">
                  {p.tech.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
              )}
              {(p.live || p.code) && (
                <div className="wk-acts">
                  {p.live && (
                    <a
                      className="wk-btn p"
                      href={p.live}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Visit site
                    </a>
                  )}
                  {p.code && (
                    <a
                      className="wk-btn"
                      href={p.code}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Source code
                    </a>
                  )}
                </div>
              )}
            </div>
          </article>
        ))}

        {github && (
          <a
            className="wk-more"
            href={github.url}
            target="_blank"
            rel="noreferrer"
          >
            <span>
              <b>More on GitHub</b>
              <small>Personal projects and experiments live here.</small>
            </span>
            <span className="go">↗</span>
          </a>
        )}
      </div>
      <WorkDots />
    </Section>
  );
}
