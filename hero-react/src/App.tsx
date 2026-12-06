import type { ReactNode } from "react";

type NavLink = { label: string; href: string };
type Cta = { label: string; href: string; variant: "primary" | "ghost" };
type Stat = { value: string; suffix?: string; label: string };
type FloatCardData = { kicker: string; value: string; suffix?: string };
type Product = { name: string; price: string; gradient: string };

interface HeroProps {
  eyebrow: string;
  eyebrowAccent: string;
  headline: ReactNode;
  lead: ReactNode;
  ctas: Cta[];
  stats: Stat[];
  object: ReactNode;
}

const NAV_LINKS: NavLink[] = [
  { label: "Work", href: "#" },
  { label: "Studio", href: "#" },
  { label: "Services", href: "#" },
  { label: "Journal", href: "#" }
];

const CTAS: Cta[] = [
  { label: "Start a project \u2192", href: "#", variant: "primary" },
  { label: "See the work", href: "#", variant: "ghost" }
];

const STATS: Stat[] = [
  { value: "128", label: "Projects shipped" },
  { value: "+41", suffix: "%", label: "Avg. conversion" },
  { value: "3", suffix: "wks", label: "Typical build" },
  { value: "4.9", label: "Clutch rating" }
];

const PRODUCTS: Product[] = [
  { name: "Ridge mug", price: "$38", gradient: "linear-gradient(140deg,#e7d3bf,#b58e6f)" },
  { name: "Ash bowl", price: "$72", gradient: "linear-gradient(140deg,#cbb49f,#7d5843)" },
  { name: "Pour jug", price: "$96", gradient: "linear-gradient(140deg,#efe0cf,#c39a78)" }
];

const MARQUEE_WORDS: string[] = ["Landing pages", "Storefronts", "Shopify", "Design systems", "Motion", "Brand sites"];

const CARDS: FloatCardData[] = [
  { kicker: "Checkout rebuilt", value: "+64", suffix: "%" },
  { kicker: "Lighthouse \u00b7 LCP 0.9s", value: "99", suffix: "/100" }
];

function Nav({ links }: { links: NavLink[] }): JSX.Element {
  return (
    <nav className="nav">
      <div className="brand">
        Kero<i>sene</i>
      </div>
      <div className="navlinks">
        {links.map((link) => (
          <a key={link.label} href={link.href}>
            {link.label}
          </a>
        ))}
      </div>
      <div className="navright">
        <div className="avail">
          <s />2 slots open &middot; Q1
        </div>
        <a className="pill ghost small" href="#">
          Book a call
        </a>
      </div>
    </nav>
  );
}

function StatRow({ stats }: { stats: Stat[] }): JSX.Element {
  return (
    <div className="stats">
      {stats.map((stat) => (
        <div className="stat" key={stat.label}>
          <b>
            {stat.value}
            {stat.suffix ? <i>{stat.suffix}</i> : null}
          </b>
          <span>{stat.label}</span>
        </div>
      ))}
    </div>
  );
}

function CtaRow({ ctas }: { ctas: Cta[] }): JSX.Element {
  return (
    <div className="ctas">
      {ctas.map((cta) => (
        <a key={cta.label} className={`pill ${cta.variant}`} href={cta.href}>
          {cta.label}
        </a>
      ))}
    </div>
  );
}

function Hero({ eyebrow, eyebrowAccent, headline, lead, ctas, stats, object }: HeroProps): JSX.Element {
  return (
    <section className="hero">
      <div className="copy">
        <div className="eyebrow">
          {eyebrow} <b>{eyebrowAccent}</b>
        </div>
        <h1>{headline}</h1>
        <p className="lede">{lead}</p>
        <CtaRow ctas={ctas} />
        <StatRow stats={stats} />
      </div>
      {object}
    </section>
  );
}

function VaseArt(): JSX.Element {
  return (
    <svg viewBox="0 0 200 220" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="vase" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f6efe6" />
          <stop offset="0.45" stopColor="#d9c3ad" />
          <stop offset="1" stopColor="#9c7358" />
        </linearGradient>
        <linearGradient id="vase2" x1="0.2" y1="0" x2="0.9" y2="1">
          <stop offset="0" stopColor="#3a2a22" />
          <stop offset="1" stopColor="#170f0c" />
        </linearGradient>
        <radialGradient id="hl" cx="0.34" cy="0.26" r="0.5">
          <stop offset="0" stopColor="#fff" stopOpacity="0.85" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="100" cy="196" rx="62" ry="12" fill="#a98a71" opacity="0.45" />
      <path d="M74 40c0 26-18 34-18 62 0 40 20 66 44 66s44-26 44-66c0-28-18-36-18-62z" fill="url(#vase)" />
      <ellipse cx="100" cy="40" rx="26" ry="8" fill="#e8dccd" />
      <ellipse cx="100" cy="40" rx="18" ry="5" fill="#2a1c16" />
      <ellipse cx="86" cy="98" rx="17" ry="36" fill="url(#hl)" opacity="0.5" />
      <path d="M118 46c0 24 16 34 16 60 0 34-14 58-32 64 16-14 24-36 24-64 0-26-12-36-12-60z" fill="#5d4436" opacity="0.28" />
    </svg>
  );
}

function StorefrontDevice({ products }: { products: Product[] }): JSX.Element {
  return (
    <div className="device">
      <div className="screen">
        <div className="sbar">
          <u /> Aura Ceramics
          <div className="snav">
            <em>Shop</em>
            <em>Story</em>
            <em>Journal</em>
            <div className="scart">Cart &middot; 2</div>
          </div>
        </div>
        <div className="sbody">
          <div>
            <div className="slabel">New season &middot; 2026</div>
            <div className="shead">
              Slow made,
              <br />
              <em>made to hold.</em>
            </div>
            <p className="scopy">Small-batch stoneware thrown in Cairo. Each piece keeps the marks of the hand that made it.</p>
            <div className="sprice">
              <b>$184</b>
              <span>Add to cart</span>
            </div>
          </div>
          <div className="sproduct">
            <VaseArt />
            <div className="stag">Hand-thrown</div>
          </div>
        </div>
        <div className="srow">
          {products.map((product) => (
            <div className="pcard" key={product.name}>
              <div className="pthumb" style={{ background: product.gradient }} />
              <b>{product.name}</b>
              <i>{product.price}</i>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Sparkline(): JSX.Element {
  return (
    <svg className="spark" width="104" height="26" viewBox="0 0 104 26" fill="none" aria-hidden="true">
      <path d="M1 22 14 18 27 20 40 12 53 15 66 9 79 11 92 4 103 6" stroke="#ffb073" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function FloatingCard({ card, className, children }: { card: FloatCardData; className: string; children?: ReactNode }): JSX.Element {
  return (
    <div className={`fcard ${className}`}>
      <span>{card.kicker}</span>
      <b>
        {card.value}
        {card.suffix ? <i>{card.suffix}</i> : null}
      </b>
      {children}
    </div>
  );
}

function HeroObject({ products }: { products: Product[] }): JSX.Element {
  return (
    <div className="visual">
      <div className="blob" />
      <div className="floor" />
      <StorefrontDevice products={products} />
      <FloatingCard card={CARDS[0]} className="fc1">
        <Sparkline />
      </FloatingCard>
      <FloatingCard card={CARDS[1]} className="fc2" />
    </div>
  );
}

function Marquee({ words }: { words: string[] }): JSX.Element {
  const loop = [...words, ...words];
  return (
    <div className="marquee">
      <div className="mtrack">
        {loop.map((word, index) => (
          <span key={`${word}-${index}`} className="mword">
            {word}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function App(): JSX.Element {
  return (
    <div className="stage">
      <div className="bg">
        <div className="bloom b1" />
        <div className="bloom b2" />
        <div className="bloom b3" />
        <div className="vign" />
      </div>
      <Nav links={NAV_LINKS} />
      <Hero
        eyebrow="Web design & build"
        eyebrowAccent="&middot; Cairo &middot; since 2019"
        headline={
          <>
            Sites that
            <br />
            <em>sell</em> the thing.
          </>
        }
        lead={
          <>
            Conversion-first storefronts and landing pages for brands that can&apos;t afford to blend in.{" "}
            <b>Strategy, design and front-end</b> in one studio, shipped in three weeks.
          </>
        }
        ctas={CTAS}
        stats={STATS}
        object={<HeroObject products={PRODUCTS} />}
      />
      <Marquee words={MARQUEE_WORDS} />
    </div>
  );
}
