/**
 * Logotipo FR Parafusos — marca vetorial própria.
 * Um parafuso sextavado estilizado em âmbar sobre grafite.
 */
export default function Logo({
  size = 40,
  light = false,
}: {
  size?: number;
  light?: boolean;
}) {
  return (
    <div className="flex items-center gap-2.5">
      <svg
        width={size}
        height={size}
        viewBox="0 0 48 48"
        fill="none"
        aria-hidden="true"
      >
        {/* Fundo hexagonal (cabeça de parafuso sextavado) */}
        <path
          d="M24 2 L42.5 12.5 L42.5 35.5 L24 46 L5.5 35.5 L5.5 12.5 Z"
          fill={light ? "#f97316" : "#0f1e35"}
        />
        <path
          d="M24 7 L38.5 15.2 L38.5 32.8 L24 41 L9.5 32.8 L9.5 15.2 Z"
          fill="none"
          stroke={light ? "#0a1526" : "#f97316"}
          strokeWidth="2"
        />
        {/* Rosca estilizada */}
        <path
          d="M20 16 H28 M18 22 H30 M20 28 H28 M22 34 H26"
          stroke={light ? "#0a1526" : "#f97316"}
          strokeWidth="2.6"
          strokeLinecap="round"
        />
      </svg>
      <div className="leading-tight">
        <span
          className={`block text-lg font-extrabold tracking-tight ${
            light ? "text-white" : "text-gray-900"
          }`}
        >
          FR <span className="text-orange-500">Parafusos</span>
        </span>
        <span
          className={`block text-[11px] font-medium uppercase tracking-widest ${
            light ? "text-gray-400" : "text-gray-500"
          }`}
        >
          Fixadores &amp; Ferramentas
        </span>
      </div>
    </div>
  );
}