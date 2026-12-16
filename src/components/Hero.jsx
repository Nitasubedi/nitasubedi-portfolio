import { profile } from "../data.js";
import Avatar from "./Avatar.jsx";

export default function Hero() {
  return (
    <section className="hero">
      <div>
        <span className="pill">Computer Engineer</span>
        <div className="tag">// hello, world</div>
        <h1>
          I'm <span className="gr">{profile.name}</span>.<br />
          Crafting modern web experiences.
        </h1>
        <p className="lead">{profile.lead}</p>
        <div className="btns">
          <a className="btn p" href="#work">
            Explore my work
          </a>
          <a
            className="btn"
            href="https://github.com/Nitasubedi"
            target="_blank"
            rel="noreferrer"
          >
            GitHub ↗
          </a>
          <a className="btn" href="/resume.pdf" download>
            Resume ↓
          </a>
        </div>
      </div>
      <div className="visual">
        <Avatar />
      </div>
    </section>
  );
}
