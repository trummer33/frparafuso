import { useId } from "react";

function profile(id: string) {
  const hole = <circle fill="#edf0f3" r="13" />;
  switch (id) {
    case "pc-hex":
    case "pc-trava":
      return (
        <>
          <path d="M-43 0l22-36h42L43 0 21 36h-42Z" />
          <circle r="32" />
          <circle fill={id === "pc-hex" ? "#edf0f3" : "#6b7786"} r="21" />
          {id === "pc-trava" && hole}
        </>
      );
    case "pc-por":
      return (
        <path d="M-32-25H28Q47-25 42 0L37 25H-32V14H27V-14H-32ZM-20-25V-36H0V-25" />
      );
    case "ar-lisa":
    case "ar-dente":
    case "ar-onda":
    case "ft-fita":
      return (
        <>
          <circle
            r="35"
            strokeDasharray={id === "ar-dente" ? "7 4" : undefined}
            strokeWidth={id === "ar-dente" ? 9 : 2}
          />
          <circle fill="#edf0f3" r="18" />
          {id === "ar-onda" && <path d="M-35 0Q-26-13-18 0M18 0Q26 13 35 0" />}
          {id === "ft-fita" && <path d="M0 35H67V21H28M0 30H67" />}
        </>
      );
    case "ft-chave":
      return (
        <path
          fillRule="evenodd"
          d="M-40-8H39A20 20 0 1 1 39 8H-40Q-60 30-75 10H-55V-10H-75Q-60-30-40-8ZM48 0l6-10h11l6 10-6 10H54Z"
        />
      );
    case "ft-serra":
      return (
        <path d="M-65-6H-32V-31H35l-8 8 8 8-8 8 8 8-8 8 8 8-8 8 8 6H-32V6H-65ZM35 0H64M-13-18H9V-11H-13ZM-13 11H9V18H-13Z" />
      );
    case "ac-cantoneira":
      return (
        <path d="M-36-39H-11V10H43V35H-36ZM-29-25h10v10h-10ZM18 18h10v10H18Z" />
      );
    case "fx-borracha":
      return (
        <path d="M-27-30H-15L30-19V19L-15 30H-27ZM-15-30V30M-15-8H30M-15 8H30" />
      );
    case "bu-nylon":
    case "bu-chumbadora":
      return (
        <>
          <path d="M-60-24H-52V-16H42L58-10V10L42 16H-52V24H-60ZM58 0H-26M-52-16V16" />
          {[0, 12, 24, 36].map((x) => (
            <path
              key={x}
              transform={`translate(${x})`}
              d="M0-16L5-5M0 5L5 16"
            />
          ))}
        </>
      );
    default: {
      const point = id === "ps-wood" || id === "fr-bussola";
      return (
        <>
          {point ? (
            <path d="M-74-30H-68L-46-13V13L-68 30H-74ZM-74 0H-68" />
          ) : (
            <path d="M-74-22L-69-28H-48L-44-23V23L-48 28H-69L-74 22ZM-74-13H-44M-74 13H-44M-69-28V28" />
          )}
          {id === "ac-parafuso-roseta" && <path d="M-44-35H-36V35H-44Z" />}
          <path
            d={
              "M-45-13H55" +
              (point
                ? "L79 0 55 13"
                : id === "ps-self"
                  ? "L79-5 55 13"
                  : "L64-9V9L55 13") +
              "H-45"
            }
          />
          {Array.from({ length: id === "ps-maq" ? 14 : 10 }, (_, i) => (
            <path
              key={i}
              transform={`translate(${55 - i * 7})`}
              d="M0-13L-6 13M-3-13L-9 13"
              strokeWidth="1.3"
            />
          ))}
        </>
      );
    }
  }
}

export default function ProductDrawing({
  id,
  hero = false,
}: {
  id: string;
  hero?: boolean;
}) {
  const gradient = useId();
  return (
    <svg
      aria-hidden="true"
      viewBox="-105 -64 210 128"
      className={hero ? "hidden md:block w-2/5 h-60" : "h-32 w-full"}
    >
      <defs>
        <linearGradient id={gradient} x2="0" y2="1">
          {["#566170", "#dae0e7", "#929da9", "#414c59", "#7d8794"].map(
            (color, i) => (
              <stop key={color} offset={i / 4} stopColor={color} />
            ),
          )}
        </linearGradient>
      </defs>
      <g
        transform="rotate(-22)"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      >
        {hero && (
          <path
            stroke="#fa822f"
            strokeWidth=".65"
            d="M-94 0H91M-74 31V44M64 17V44M-74 40H64M-71 37L-77 43M61 43L67 37"
            strokeDasharray="4 2"
          />
        )}
        <g
          stroke={hero ? "#f0f3fa" : "#222b37"}
          strokeWidth={hero ? 0.7 : 2}
          fill={hero ? "#1b2028" : `url(#${gradient})`}
        >
          {profile(id)}
        </g>
      </g>
    </svg>
  );
}
