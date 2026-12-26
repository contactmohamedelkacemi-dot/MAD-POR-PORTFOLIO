// A flat plot of phase-shifted signals. Each line has its own envelope.
function trace(row: number, phase: number) {
  const offset = (row - 20) / 20;
  const points = [];
  for (let x = 0; x <= 600; x += 3) {
    const t = x / 600;
    const envelope = Math.sin(Math.PI * t) ** 1.4;
    const wave = Math.sin(t * 10 + phase + offset * 1.8);
    const harmonic = Math.sin(t * 22 - phase + offset * .75);
    const y = 195 + offset * 18 + envelope * (126 * wave + 44 * harmonic);
    points.push(x + "," + y.toFixed(1));
  }
  return points.join(" ");
}

export default function Signal() {
  return (
    <div className="hero-signal" aria-hidden="true">
      <svg viewBox="0 0 600 390" preserveAspectRatio="none" fill="none"
           stroke="currentColor" strokeWidth="1">
        {Array.from({ length: 41 }, (_, i) => (
          <polyline key={i} vectorEffect="non-scaling-stroke"
            points={trace(i, 185 * Math.PI / 180)} />
        ))}
      </svg>
    </div>
  );
}
