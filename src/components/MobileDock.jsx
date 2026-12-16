import { useEffect, useState } from "react";

const items = [
  {
    id: "about",
    label: "About",
    d: "M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2M12 11a4 4 0 100-8 4 4 0 000 8z",
  },
  { id: "work", label: "Work", d: "M3 7h18v13H3zM8 7V4h8v3" },
  { id: "skills", label: "Skills", d: "M8 8l-5 4 5 4M16 8l5 4-5 4M14 5l-4 14" },
  { id: "journey", label: "Journey", d: "M5 21V4M5 4h12l-2 4 2 4H5" },
  { id: "contact", label: "Contact", d: "M3 6h18v12H3zM3 7l9 6 9-6" },
];

export default function MobileDock() {
  const [on, setOn] = useState("");

  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setOn(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    items.forEach((i) => {
      const el = document.getElementById(i.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  return (
    <nav className="dock" aria-label="Quick navigation">
      {items.map((i) => (
        <a
          key={i.id}
          href={"#" + i.id}
          className={on === i.id ? "on" : ""}
          aria-label={i.label}
        >
          <svg viewBox="0 0 24 24">
            <path d={i.d} />
          </svg>
          <span>{i.label}</span>
        </a>
      ))}
    </nav>
  );
}
