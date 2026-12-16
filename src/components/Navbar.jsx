import { useEffect, useState } from "react";

const links = ["about", "work", "skills", "journey", "contact"];
const cap = (s) => s[0].toUpperCase() + s.slice(1);

export default function Navbar({ toggle }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const esc = (e) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", esc);
    return () => {
      document.body.style.overflow = "";
      removeEventListener("keydown", esc);
    };
  }, [open]);

  return (
    <>
      <header>
        <a className="logo" href={import.meta.env.BASE_URL} aria-label="Home">
          &lt;NS/&gt;
        </a>{" "}
        <nav>
          {links.map((l) => (
            <a key={l} href={"#" + l}>
              {cap(l)}
            </a>
          ))}
          <button onClick={toggle} aria-label="Toggle theme">
            ◐
          </button>
          <button
            className={"burger " + (open ? "open" : "")}
            aria-label="Menu"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            <i />
            <i />
          </button>
        </nav>
      </header>

      <div
        className={"mwrap " + (open ? "show" : "")}
        onClick={() => setOpen(false)}
      >
        <div className="mpanel">
          {links.map((l) => (
            <a key={l} href={"#" + l}>
              {cap(l)}
            </a>
          ))}
        </div>
      </div>
    </>
  );
}
