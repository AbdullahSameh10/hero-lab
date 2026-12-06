type Link = { label: string; href: string };
type Cta = { label: string; variant: "primary" | "ghost" };
type Stat = { value: string; suffix?: string; label: string };
type Info = { kicker: string; value: string; suffix?: string; note?: string };

const LINKS: Link[] = [
  { label: "The house", href: "#" },
  { label: "Atelier", href: "#" },
  { label: "Ingredients", href: "#" },
  { label: "Journal", href: "#" }
];
const CTAS: Cta[] = [
  { label: "Discover the house \u2192", variant: "primary" },
  { label: "Our story", variant: "ghost" }
];
const STATS: Stat[] = [
  { value: "1974", label: "House founded" },
  { value: "3", label: "Ateliers" },
  { value: "22", suffix: "yrs", label: "Oldest oud" },
  { value: "48", label: "Compositions" }
];
const NOTES: string[] = ["Cambodi oud", "Taif rose", "Amber resin", "Sandalwood", "Saffron", "Incense", "Musk", "Bergamot"];
const CARDS: Info[] = [
  { kicker: "Heart note", value: "Taif", suffix: " rose", note: "Hand-picked at dawn in the Saudi highlands." },
  { kicker: "Matured", value: "2", suffix: " years", note: "Rested in copper before it meets glass." }
];

function Nav(): JSX.Element {
  return (
    <nav className="nav">
      <div className="brand">Maj<i>al</i></div>
      <div className="links">{LINKS.map((l) => <a key={l.label} href={l.href}>{l.label}</a>)}</div>
      <a className="pill ghost sm" href="#">Visit the atelier</a>
    </nav>
  );
}

function Flacon(): JSX.Element {
  const body = "M70,120 H270 Q300,120 300,150 V400 Q300,440 260,440 H80 Q40,440 40,400 V150 Q40,120 70,120 Z";
  return (
    <svg viewBox="0 0 340 480" role="img" aria-label="Majal flacon">
      <defs>
        <linearGradient id="gl" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity=".75" />
          <stop offset=".3" stopColor="#e4d6ff" stopOpacity=".38" />
          <stop offset=".7" stopColor="#b79bff" stopOpacity=".32" />
          <stop offset="1" stopColor="#ffffff" stopOpacity=".6" />
        </linearGradient>
        <linearGradient id="lq" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffb25a" />
          <stop offset=".5" stopColor="#ff5aa8" />
          <stop offset="1" stopColor="#7a3dff" />
        </linearGradient>
        <linearGradient id="br" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#8a5a1e" />
          <stop offset=".25" stopColor="#f6d58f" />
          <stop offset=".45" stopColor="#fff4d2" />
          <stop offset=".7" stopColor="#d9a64e" />
          <stop offset="1" stopColor="#8a5a1e" />
        </linearGradient>
        <linearGradient id="hl" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".95" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <filter id="b3"><feGaussianBlur stdDeviation="3" /></filter>
        <filter id="b8"><feGaussianBlur stdDeviation="9" /></filter>
        <clipPath id="cp"><path d={body} /></clipPath>
      </defs>
      <ellipse cx="170" cy="452" rx="130" ry="14" fill="#1a0050" opacity=".5" filter="url(#b8)" />
      <path d={body} fill="url(#gl)" />
      <g clipPath="url(#cp)">
        <rect x="30" y="215" width="280" height="240" fill="url(#lq)" opacity=".92" />
        <ellipse cx="170" cy="215" rx="130" ry="9" fill="#ffd2a0" opacity=".7" />
        <ellipse cx="170" cy="430" rx="110" ry="40" fill="#ffd9a8" opacity=".35" filter="url(#b8)" />
        <rect x="150" y="215" width="120" height="240" fill="#fff" opacity=".08" />
      </g>
      <path d={body} fill="none" stroke="#fff" strokeOpacity=".75" strokeWidth="2" />
      <rect x="54" y="136" width="18" height="270" rx="9" fill="url(#hl)" opacity=".85" filter="url(#b3)" />
      <rect x="276" y="150" width="6" height="240" rx="3" fill="#fff" opacity=".6" filter="url(#b3)" />
      <rect x="95" y="270" width="150" height="120" rx="6" fill="#fffaf0" opacity=".95" />
      <rect x="95" y="270" width="150" height="120" rx="6" fill="none" stroke="#d9a64e" strokeWidth="1" />
      <text x="170" y="316" textAnchor="middle" fontFamily="Bricolage Grotesque, sans-serif" fontWeight="800" fontSize="22" letterSpacing="5" fill="#2b0f7a">MAJAL</text>
      <line x1="130" y1="328" x2="210" y2="328" stroke="#d9a64e" />
      <text x="170" y="349" textAnchor="middle" fontFamily="Inter Tight, sans-serif" fontSize="9" letterSpacing="3" fill="#4b1ca8">OUD ROYAL</text>
      <text x="170" y="368" textAnchor="middle" fontFamily="Instrument Serif, serif" fontStyle="italic" fontSize="11" fill="#8a6a4e">Cairo, MMXXVI</text>
      <rect x="135" y="96" width="70" height="30" rx="4" fill="url(#br)" />
      <rect x="112" y="30" width="116" height="74" rx="14" fill="url(#br)" />
      <ellipse cx="170" cy="30" rx="58" ry="8" fill="#fff4d2" />
      <rect x="122" y="40" width="14" height="56" rx="7" fill="#fff" opacity=".5" filter="url(#b3)" />
      <rect x="204" y="40" width="12" height="56" rx="6" fill="#5a3508" opacity=".35" filter="url(#b3)" />
    </svg>
  );
}

export default function App(): JSX.Element {
  const loop = [...NOTES, ...NOTES];
  return (
    <div className="stage">
      <div className="grain" />
      <Nav />
      <section className="hero">
        <h1 className="title">
          <span>Scent with</span>
          <span><em>a memory.</em></span>
        </h1>
        <p className="lead">A Cairo house of aged oud, Taif rose and amber resin, composed in small batches and matured two years before it meets the glass.</p>
        <div className="ctas">
          {CTAS.map((c) => <a key={c.label} className={`pill ${c.variant}`} href="#">{c.label}</a>)}
        </div>
        <div className="stagebox">
          <div className="ring" />
          <div className="blob" />
          <div className="bottle"><Flacon /></div>
        </div>
        {CARDS.map((c, i) => (
          <div key={c.kicker} className={`card c${i + 1}`}>
            <small>{c.kicker}</small>
            <b>{c.value}{c.suffix ? <i>{c.suffix}</i> : null}</b>
            {c.note ? <p>{c.note}</p> : null}
          </div>
        ))}
      </section>
      <div className="tiles">
        {STATS.map((s) => (
          <div className="tile" key={s.label}>
            <b>{s.value}{s.suffix ? <i>{s.suffix}</i> : null}</b>
            <span>{s.label}</span>
          </div>
        ))}
      </div>
      <div className="marq"><div className="track">{loop.map((n, i) => <span key={n + i}>{n}</span>)}</div></div>
    </div>
  );
}
