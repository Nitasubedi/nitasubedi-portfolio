import { useEffect, useState } from "react";
import Section from "./Section.jsx";
import { profile, socials } from "../data.js";

const topics = ["Freelance project", "Collaboration", "Just saying hi"];

function Icon({ name }) {
  const p = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round",
    strokeLinejoin: "round",
  };
  if (name === "github")
    return (
      <svg viewBox="0 0 16 16" fill="currentColor">
        <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
      </svg>
    );
  if (name === "linkedin")
    return (
      <svg viewBox="0 0 24 24" {...p}>
        <rect x="3" y="3" width="18" height="18" rx="4" />
        <path d="M8 11v6M8 7.5v.01M12 17v-6M12 13.5a3 3 0 016 0V17" />
      </svg>
    );
  if (name === "pin")
    return (
      <svg viewBox="0 0 24 24" {...p}>
        <path d="M12 21s7-6.2 7-11.5A7 7 0 005 9.5C5 14.8 12 21 12 21z" />
        <circle cx="12" cy="9.5" r="2.5" />
      </svg>
    );
  return (
    <svg viewBox="0 0 24 24" {...p}>
      <path d="M7 17L17 7M9 7h8v8" />
    </svg>
  );
}

function useClock(tz) {
  const [t, setT] = useState("");
  useEffect(() => {
    const fmt = (zone) =>
      new Intl.DateTimeFormat("en-US", {
        hour: "numeric",
        minute: "2-digit",
        timeZone: zone,
      }).format(new Date());
    const f = () => {
      try {
        setT(fmt(tz));
      } catch {
        setT(fmt("Asia/Kathmandu"));
      }
    };
    f();
    const id = setInterval(f, 20000);
    return () => clearInterval(id);
  }, [tz]);
  return t;
}

export default function Contact() {
  const [f, setF] = useState({ name: "", email: "", msg: "" });
  const [topic, setTopic] = useState(topics[0]);
  const [copied, setCopied] = useState(false);
  const time = useClock(profile.timezone || "Asia/Kathmandu");
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const [status, setStatus] = useState("idle");
  const send = async (e) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: import.meta.env.VITE_WEB3FORMS_KEY,
          subject: `${topic}: message from ${f.name}`,
          topic,
          name: f.name,
          email: f.email,
          message: f.msg,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setStatus("sent");
        setF({ name: "", email: "", msg: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard access can be blocked by browser permissions.
    }
  };

  return (
    <Section
      id="contact"
      title="Let's build something"
      sub="Freelance, collabs, or just a hello. My inbox is open."
    >
      <div className="grid">
        <article className="card cta">
          <div>
            <small className="eyebrow">Have a project or an idea?</small>
            <a className="mail gr" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
            <div className="acts">
              <button className="btn p" onClick={copy}>
                {copied ? "Copied ✓" : "Copy email"}
              </button>
              <a className="btn" href={`mailto:${profile.email}`}>
                Open mail app
              </a>
            </div>
          </div>
          {profile.availability && (
            <div className="status">
              <i className="dot" /> {profile.availability}
            </div>
          )}
        </article>

        <article className="card w2">
          <form onSubmit={send}>
            <div className="topics">
              {topics.map((t) => (
                <button
                  type="button"
                  key={t}
                  className={topic === t ? "on" : ""}
                  onClick={() => setTopic(t)}
                >
                  {t}
                </button>
              ))}
            </div>
            <div className="fld">
              <input
                id="cn"
                placeholder=" "
                value={f.name}
                onChange={set("name")}
                required
              />
              <label htmlFor="cn">Your name</label>
            </div>
            <div className="fld">
              <input
                id="ce"
                type="email"
                placeholder=" "
                value={f.email}
                onChange={set("email")}
                required
              />
              <label htmlFor="ce">Your email</label>
            </div>
            <div className="fld">
              <textarea
                id="cm"
                rows="5"
                placeholder=" "
                value={f.msg}
                onChange={set("msg")}
                required
              />
              <label htmlFor="cm">Tell me about your idea</label>
            </div>
            <button
              className="btn p"
              type="submit"
              disabled={status === "sending"}
            >
              {status === "sending" ? "Sending…" : "Send message →"}
            </button>
            <p
              className={"note" + (status === "error" ? " err" : "")}
              role="status"
            >
              {status === "sent" &&
                "Thanks! Your message is on its way. I'll reply soon."}
              {status === "error" &&
                "Something went wrong. Please try again, or use “Copy email” above."}
            </p>
          </form>
        </article>

        <div className="w2 side">
          <div className="tiles">
            {socials.map((s) => (
              <a
                className="card tile"
                key={s.label}
                href={s.url}
                target="_blank"
                rel="noreferrer"
              >
                <span className="ti">
                  <Icon name={s.icon} />
                </span>
                <div>
                  <small>{s.label}</small>
                  <b>{s.handle}</b>
                </div>
                <span className="go">↗</span>
              </a>
            ))}
          </div>
          <article className="card loc">
            <div className="mapbg" />
            <div className="pin">
              <Icon name="pin" />
            </div>
            <div className="locfoot">
              <div>
                <small>Based in</small>
                <b>{profile.location}</b>
              </div>
              <div className="clock">
                {time}
                <span>NPT · UTC+5:45</span>
              </div>
            </div>
          </article>
        </div>
      </div>
    </Section>
  );
}
