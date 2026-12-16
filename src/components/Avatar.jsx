import { learning } from "../data.js";
import { useRef } from "react";

const P = {
  code: (
    <>
      <rect x="6" y="9" width="36" height="30" rx="4" />
      <path d="M6 17h36" />
      <path d="M20 24l-4 4 4 4M28 24l4 4-4 4" />
    </>
  ),
  cloud: <path d="M14 34a8 8 0 010-16 10 10 0 0119-3 9 9 0 011 19z" />,
  wifi: (
    <>
      <path d="M6 20a26 26 0 0136 0M12 27a17 17 0 0124 0M18 34a8 8 0 0112 0" />
      <circle cx="24" cy="40" r="2" fill="currentColor" />
    </>
  ),
  laptop: (
    <>
      <rect x="10" y="12" width="28" height="19" rx="2" />
      <path d="M5 36h38l-3-5H8z" />
      <path d="M21 19l-3 3 3 3M27 19l3 3-3 3" />
    </>
  ),
  gear: (
    <>
      <circle cx="24" cy="24" r="6" />
      <circle cx="24" cy="24" r="13" />
      <path d="M24 5v6M24 37v6M5 24h6M37 24h6M10.6 10.6l4.2 4.2M33.2 33.2l4.2 4.2M37.4 10.6l-4.2 4.2M14.8 33.2l-4.2 4.2" />
    </>
  ),
  phone: (
    <>
      <rect x="14" y="5" width="20" height="38" rx="4" />
      <path d="M22 15l-3 3 3 3M26 15l3 3-3 3" />
      <path d="M22 37h4" />
    </>
  ),
  binary: (
    <>
      <path d="M7 9h34v22H22l-8 7v-7H7z" />
      <text
        x="24"
        y="25"
        textAnchor="middle"
        fontSize="10"
        fill="currentColor"
        stroke="none"
        fontFamily="monospace"
      >
        1010
      </text>
    </>
  ),
  chip: (
    <>
      <rect x="13" y="13" width="22" height="22" rx="3" />
      <rect x="19" y="19" width="10" height="10" rx="1.5" />
      <path d="M19 7v6M29 7v6M19 35v6M29 35v6M7 19h6M7 29h6M35 19h6M35 29h6" />
    </>
  ),
};
const order = [
  "code",
  "cloud",
  "wifi",
  "laptop",
  "gear",
  "phone",
  "binary",
  "chip",
];
const colors = ["var(--b)", "var(--c)", "var(--a)"];

export default function Avatar() {
  const ref = useRef(null);
  const move = (e) => {
    const r = ref.current.getBoundingClientRect();
    ref.current.style.setProperty(
      "--px",
      ((e.clientX - r.left) / r.width - 0.5).toFixed(3),
    );
    ref.current.style.setProperty(
      "--py",
      ((e.clientY - r.top) / r.height - 0.5).toFixed(3),
    );
  };
  const leave = () => {
    ref.current.style.setProperty("--px", 0);
    ref.current.style.setProperty("--py", 0);
  };

  return (
    <div className="ha" ref={ref} onMouseMove={move} onMouseLeave={leave}>
      <svg
        width="0"
        height="0"
        style={{ position: "absolute" }}
        aria-hidden="true"
      >
        <filter id="defringe">
          <feMorphology
            in="SourceAlpha"
            operator="erode"
            radius="1"
            result="a"
          />
          <feComposite in="SourceGraphic" in2="a" operator="in" />
        </filter>
      </svg>
      <div className="orb" />
      <div className="dash" />
      <div className="orbit">
        {order.map((k, i) => (
          <div
            className="slot"
            key={k}
            style={{ "--a": -112 + i * 45 + "deg" }}
          >
            <div className="arm">
              <div className="ico" style={{ color: colors[i % 3] }}>
                <div className="ib" style={{ animationDelay: -i * 0.7 + "s" }}>
                  <svg
                    viewBox="0 0 48 48"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    {P[k]}
                  </svg>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      <span className="spark s1">✦</span>
      <span className="spark s2">✦</span>
      <span className="spark s3">✦</span>
      <div className="floor" />
      <div className="gw">
        <div className="pop">
          <img className="girl" src="/avatar2.png" alt="Nita Subedi" />
        </div>
      </div>
      <a className="badge b1" href="#contact">
        <i className="dot" />
        <span>Let's build something</span>
        <em>→</em>
      </a>
      <div className="badge b2">
        <span>Now learning</span>
        <b>{learning.join(" · ")}</b>
      </div>
    </div>
  );
}
