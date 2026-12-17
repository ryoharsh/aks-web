export function Filaments({ id }: { id: string }) {
  return (
    <svg
      className="filaments"
      viewBox="0 0 1440 520"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden
    >
      <defs>
        <linearGradient id={id}>
          <stop stopColor="#ff8051" />
          <stop offset=".32" stopColor="#fa837b" stopOpacity=".18" />
          <stop offset=".66" stopColor="#ef70bd" stopOpacity=".16" />
          <stop offset="1" stopColor="#9772ff" />
        </linearGradient>
      </defs>
      <g stroke={"url(#" + id + ")"} strokeWidth=".8">
        {Array.from({ length: 68 }, (_, i) => (
          <path
            key={i}
            d={`M-50 ${75 + i * 4} C300 ${600 - i * 9} 400 ${70 + i * 5} 720 ${260 + i} S1130 ${555 - i * 9} 1500 ${90 + i * 5}`}
          />
        ))}
      </g>
    </svg>
  );
}

export function Brand({ href = "#top" }: { href?: string }) {
  return (
    <a className="signature" href={href} aria-label="Aks home">
      <span className="brandOrb" aria-hidden />
      Aks
    </a>
  );
}
