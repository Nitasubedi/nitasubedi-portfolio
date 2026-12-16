import { useEffect, useState } from "react";

export default function WorkDots() {
  const [n, setN] = useState(0);
  const [i, setI] = useState(0);

  useEffect(() => {
    const grid = document.querySelector(".wk-grid");
    if (!grid) return;
    const cards = () => [...grid.querySelectorAll(".wk")];

    const update = () => {
      const list = cards();
      setN(list.length);
      if (!list.length) return;
      if (grid.scrollLeft + grid.clientWidth >= grid.scrollWidth - 4) {
        setI(list.length - 1);
        return;
      }
      const gl = grid.getBoundingClientRect().left;
      let best = 0,
        d = Infinity;
      list.forEach((c, k) => {
        const diff = Math.abs(c.getBoundingClientRect().left - gl - 16);
        if (diff < d) {
          d = diff;
          best = k;
        }
      });
      setI(best);
    };

    const onFilter = () => {
      grid.scrollLeft = 0;
      update();
    };

    update();
    grid.addEventListener("scroll", update, { passive: true });
    addEventListener("resize", update);
    const mo = new MutationObserver(onFilter);
    mo.observe(grid, { childList: true });

    return () => {
      grid.removeEventListener("scroll", update);
      removeEventListener("resize", update);
      mo.disconnect();
    };
  }, []);

  const go = (k) => {
    const c = document.querySelectorAll(".wk-grid .wk")[k];
    c?.scrollIntoView({
      behavior: "smooth",
      inline: "start",
      block: "nearest",
    });
  };

  if (n < 2) return null;
  return (
    <div className="wk-dots" role="tablist" aria-label="Project slides">
      {Array.from({ length: n }, (_, k) => (
        <button
          key={k}
          className={k === i ? "on" : ""}
          onClick={() => go(k)}
          aria-label={`Project ${k + 1}`}
        />
      ))}
    </div>
  );
}
