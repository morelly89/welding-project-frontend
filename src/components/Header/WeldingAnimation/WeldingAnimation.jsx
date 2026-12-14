import { useId } from "react";
import "./WeldingAnimation.css";

const particles = Array.from({ length: 90 }, (_, index) => {
  const angle = 3.2 + ((index * 0.731) % 2.9);
  const distance = 45 + ((index * 37) % 190);

  return {
    id: index,
    radius: 0.6 + (index % 7) * 0.23,
    dx: Math.cos(angle) * distance,
    dy: Math.sin(angle) * distance,
    duration: 0.5 + (index % 13) * 0.06,
    delay: -index * 0.071,
    color: index % 4 === 0 ? "#fff3c4" : "#fb923c",
  };
});

function WeldingAnimation() {
  const id = useId();

  return (
    <div className="welding-animation" aria-hidden="true">
      <svg
        className="welding-animation__scene"
        viewBox="0 0 500 220"
        xmlns="http://www.w3.org/2000/svg"
        focusable="false"
      >
        <defs>
          <linearGradient
            id={`${id}-helmet`}
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#646464" />
            <stop offset="100%" stopColor="#151515" />
          </linearGradient>

          <linearGradient id={`${id}-jacket`}>
            <stop offset="0%" stopColor="#4c4238" />
            <stop offset="100%" stopColor="#151515" />
          </linearGradient>

          <radialGradient id={`${id}-arc`}>
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="10%" stopColor="#fff5cd" />
            <stop offset="25%" stopColor="#f97316" />
            <stop offset="100%" stopColor="#f97316" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Welder's body */}

        <path
          d="M300 85 Q350 66 386 108
             L449 215 H252 Q250 146 300 85Z"
          fill={`url(#${id}-jacket)`}
          stroke="#66574a"
        />

        {/* Welding helmet */}

        <g transform="rotate(20 308 65)">
          <path
            d="M262 23 Q302 2 341 25
               L349 75 Q341 103 297 112
               L261 86Z"
            fill={`url(#${id}-helmet)`}
            stroke="#777777"
            strokeWidth="2"
          />

          <path
            d="M257 40 L300 43 L308 77 L260 78Z"
            fill="#111111"
            stroke="#858585"
            strokeWidth="3"
          />

          <path d="M264 48 L294 50 L300 69 L266 70Z" fill="#29414a" />

          <circle cx="326" cy="66" r="7" fill="#202020" stroke="#777777" />
        </g>

        {/* Right arm */}

        <path
          d="M336 112 Q310 152 268 162 L218 151"
          fill="none"
          stroke="#4f4035"
          strokeWidth="29"
          strokeLinecap="round"
        />

        {/* Welding glove */}

        <path
          d="M225 151 L205 157"
          stroke="#92775e"
          strokeWidth="21"
          strokeLinecap="round"
        />

        {/* Welding torch */}

        <path
          d="M210 152 L183 177"
          stroke="#777777"
          strokeWidth="7"
          strokeLinecap="round"
        />

        {/* Left arm */}

        <path
          d="M369 132 Q346 180 271 181 L211 181"
          fill="none"
          stroke="#493e35"
          strokeWidth="25"
          strokeLinecap="round"
        />

        {/* Left glove */}

        <path
          d="M215 181 L194 181"
          stroke="#92775e"
          strokeWidth="16"
          strokeLinecap="round"
        />

        {/* Filler rod */}

        <path d="M194 181 L183 177" stroke="#cccccc" strokeWidth="2" />

        {/* Steel workbench */}

        <path d="M90 181 H335 L400 207 H130Z" fill="#343434" stroke="#777777" />

        {/* Welding arc */}

        <circle
          className="welding-animation__arc"
          cx="183"
          cy="177"
          r="65"
          fill={`url(#${id}-arc)`}
        />

        <circle cx="183" cy="177" r="3" fill="#ffffff" />

        {/* Animated molten spatter */}

        <g className="welding-animation__particles">
          {particles.map((particle) => (
            <circle
              key={particle.id}
              className="welding-animation__particle"
              cx="183"
              cy="177"
              r={particle.radius}
              fill={particle.color}
              style={{
                "--particle-x": `${particle.dx}px`,
                "--particle-y": `${particle.dy}px`,
                "--particle-duration": `${particle.duration}s`,
                "--particle-delay": `${particle.delay}s`,
              }}
            />
          ))}
        </g>
      </svg>
    </div>
  );
}

export default WeldingAnimation;
