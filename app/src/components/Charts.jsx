export const Spark = ({ data = [3,5,4,6,5,7,6,8,7,9], w = 120, h = 28, color = 'currentColor' }) => {
  const max = Math.max(...data), min = Math.min(...data), range = max - min || 1;
  const pts = data.map((v, i) => `${(i / (data.length-1)) * w},${h - ((v - min) / range) * (h-2) - 1}`).join(' ');
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{ display: 'block' }}>
      <polyline points={pts} fill="none" stroke={color} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
};

export const Donut = ({ size = 120, value = 0.86, label, sub, color = 'var(--navy)', track = 'var(--rule)' }) => {
  const r = size/2 - 8, c = 2 * Math.PI * r;
  const off = c * (1 - value);
  return (
    <div style={{ position: 'relative', width: size, height: size }}>
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={track} strokeWidth="6"/>
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={color} strokeWidth="6"
                strokeLinecap="round" strokeDasharray={c} strokeDashoffset={off}/>
      </svg>
      <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column',
                    alignItems: 'center', justifyContent: 'center', gap: 1 }}>
        <div className="serif" style={{ fontSize: size*0.26, fontWeight: 600 }}>{label}</div>
        {sub && <div className="eyebrow" style={{ fontSize: 9 }}>{sub}</div>}
      </div>
    </div>
  );
};
