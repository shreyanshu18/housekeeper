/** The design's waveform bars: x, y and height, as drawn on the Speak artboard. */
const BARS: ReadonlyArray<readonly [number, number, number]> = [
  [6, 18, 12], [26, 10, 28], [46, 4, 40], [66, 14, 20], [86, 8, 32], [106, 16, 16], [126, 2, 44],
  [146, 12, 24], [166, 6, 36], [186, 16, 16], [206, 10, 28], [226, 18, 12], [246, 20, 8],
];

export type MicState = "starting" | "listening" | "off";

/** Still when the mic is off, gently moving while listening, lively while words arrive. */
export function Waveform({ state, hearing }: { readonly state: MicState; readonly hearing: boolean }) {
  const moving = state === "listening";
  return (
    <g fill="#F0B94D" opacity={moving ? 1 : 0.35}>
      {BARS.map(([x, y, height], index) => (
        <rect
          key={x}
          className="hk-wave-bar"
          x={x}
          y={y}
          width={5}
          height={height}
          rx={2.5}
          style={{
            transformBox: "fill-box",
            transformOrigin: "center",
            animation: moving ? `hk-wave ${hearing ? 0.55 : 1.3}s ease-in-out ${(index % 5) * 0.11}s infinite` : "none",
          }}
        />
      ))}
    </g>
  );
}

/** Inside the design's big gold button: a stop square while listening, a microphone otherwise. */
export function MicButtonFace({ state }: { readonly state: MicState }) {
  const active = state !== "off";
  return (
    <span style={{ position: "relative", display: "flex", alignItems: "center", justifyContent: "center", width: "100%", height: "100%" }}>
      {state === "listening" ? (
        <span className="hk-ping" aria-hidden="true" style={{ position: "absolute", inset: "-5px", borderRadius: "50%", border: "3px solid #F0B94D", animation: "hk-ping 1.6s ease-out infinite" }} />
      ) : null}
      {active ? (
        <span aria-hidden="true" style={{ width: "26px", height: "26px", borderRadius: "8px", background: "#0F1B33" }} />
      ) : (
        <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#0F1B33" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="9" y="3" width="6" height="11" rx="3" />
          <path d="M5 11a7 7 0 0014 0M12 18v3" />
        </svg>
      )}
      <span style={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden", clipPath: "inset(50%)" }}>
        {active ? "Finish" : "Start listening"}
      </span>
    </span>
  );
}
