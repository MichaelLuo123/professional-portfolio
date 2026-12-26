// A decorative surface drawn with dotted contour lines, independent of study data.
export function Surface() {
  return (
    <svg
      className="pointer-events-none absolute -right-3 top-1/2 hidden w-[39%] -translate-y-1/2 md:block"
      viewBox="0 0 340 240"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="contour" x1="0" x2="1" y1=".7" y2=".3">
          <stop stopColor="currentColor" stopOpacity=".06" />
          <stop offset=".3" stopColor="currentColor" stopOpacity=".95" />
          <stop offset=".64" stopColor="currentColor" />
          <stop offset="1" stopColor="currentColor" stopOpacity=".16" />
        </linearGradient>
      </defs>
      <g stroke="url(#contour)" strokeLinecap="round">
        {Array.from({ length: 53 }, (_, i) => {
          const depth = i / 52;
          const crest = 148 * Math.sin(depth * Math.PI);
          return (
            <path
              key={i}
              transform={`translate(${(64 * depth).toFixed(2)} ${(103 + 100 * depth).toFixed(2)})`}
              d={`M0 0 C61 -19 65 38 97 -9 S142 ${(-crest - 38).toFixed(2)} 186 ${(-crest * 0.56 - 25).toFixed(2)} S222 16 274 -23`}
              strokeDasharray="0.1 4"
              strokeWidth={(1 + depth).toFixed(2)}
              opacity={(0.4 + depth * 0.6).toFixed(2)}
            />
          );
        })}
      </g>
    </svg>
  );
}
