import Section from "./Section.jsx";
import { skills, toolbox, learning } from "../data.js";
export default function Skills() {
  return (
    <Section id="skills" title="Skills" sub="Tools I reach for every day.">
      <div className="grid">
        <article className="card w2">
          <h3>Core skills</h3>
          {skills.map((s) => (
            <div className="skill" key={s.name}>
              <div>
                <span>{s.name}</span>
                <span>{s.level}%</span>
              </div>
              <div className="track">
                <i style={{ "--w": s.level + "%" }} />
              </div>
            </div>
          ))}
        </article>

        <article className="card w2 toolbox">
          <h3>Tech toolbox</h3>
          <div className="tgroups">
            {toolbox.map((g) => (
              <div className="tg" key={g.title} style={{ "--k": g.color }}>
                <small>{g.title}</small>
                <div className="tchips">
                  {g.items.map((i) => (
                    <span key={i}>{i}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="learn">
            <div className="lrow">
              <i className="dot" /> Currently learning
            </div>
            <div>
              {learning.map((l) => (
                <span className="chip" key={l}>
                  {l}
                </span>
              ))}
            </div>
          </div>
        </article>
      </div>
    </Section>
  );
}
