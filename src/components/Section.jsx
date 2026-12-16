import useReveal from "../hooks/useReveal.js";

export default function Section({ id, title, sub, children }) {
  const [ref, shown] = useReveal();
  return (
    <section id={id} ref={ref} className={"rv " + (shown ? "in" : "")}>
      <h2>{title}</h2>
      <p className="sub">{sub}</p>
      {children}
    </section>
  );
}
