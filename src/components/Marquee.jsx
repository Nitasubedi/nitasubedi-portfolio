import { ticker } from "../data.js";

export default function Marquee() {
  return (
    <div className="marq">
      <div>
        {[...ticker, ...ticker].map((t, i) => (
          <span key={i}>✦ {t}</span>
        ))}
      </div>
    </div>
  );
}
