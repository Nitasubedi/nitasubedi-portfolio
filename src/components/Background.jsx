import { useEffect, useRef } from "react";

export default function Background() {
  const glow = useRef(null);
  const bar = useRef(null);
  useEffect(() => {
    const move = (e) => {
      glow.current.style.left = e.clientX + "px";
      glow.current.style.top = e.clientY + "px";
    };
    const scroll = () => {
      const h = document.documentElement;
      bar.current.style.width =
        (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100 + "%";
    };
    addEventListener("pointermove", move);
    addEventListener("scroll", scroll);
    return () => {
      removeEventListener("pointermove", move);
      removeEventListener("scroll", scroll);
    };
  }, []);
  return (
    <>
      <div id="bar" ref={bar} />
      <div className="aurora">
        <i />
        <i />
        <i />
      </div>
      <div id="glow" ref={glow} />
    </>
  );
}
