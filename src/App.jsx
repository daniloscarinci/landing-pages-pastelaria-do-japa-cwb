import { useState, useEffect, useRef } from "react";

/* ─────────────────────────────────────────────────────────────
   PASTELARIA DO JAPONÊS — landing page
   Aesthetic: warm editorial · alegre · hand-crafted feel
   Fonts: Fraunces (display) · Plus Jakarta Sans (body)
   ───────────────────────────────────────────────────────────── */

const C = {
  red:        "#D81E0E",
  redDeep:    "#9B0A04",
  redInk:     "#1A0606",
  bgCream:    "#FFF4E2",
  bgWarm:     "#FFE8C2",
  bgDeep:     "#FCD6A0",
  yellow:     "#F5C200",
  yellowSoft: "#FFD84D",
  orange:     "#F07830",
  orangeSoft: "#FFA659",
  ink:        "#2A0F08",
  inkSoft:    "#5C2E1F",
  white:      "#FFFBF3",
};

const WHATSAPP  = "5541999999999";
const MAPS_URL  = "https://maps.app.goo.gl/RCpg3JvtkYcBrLvCA";
const INSTAGRAM = "https://www.instagram.com/pastelaria_do_japones/";
const wa        = `https://wa.me/${WHATSAPP}`;

const reviews = [
  { name:"Thiago R.", stars:5,
    text:"Pedi um pastel médio de calabresa com cheddar, vem bem recheado muito bom e preço justo. Vem um brinde com alguns pasteizinhos de carne e um copinho de maionese verde. O atendente é muito gente boa, lugar ótimo!" },
  { name:"Ana Paula M.", stars:5,
    text:"Muito gostoso tudo que fazem, pastel, caldo de cana e yakisoba, amo e recomendo, atendimento 10000." },
  { name:"Lucas F.", stars:5,
    text:"Pastel grande, gostosinho e com bom custo benefício. Não sou especialista, mas acho que o veinho japonês tá com a margem de lucro baixa kkkk" },
];

/* ── INLINE STYLES (CSS-in-JS as a styled-sheet) ── */
const css = `
@import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300..900;1,9..144,300..900&family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=Caveat:wght@500;700&display=swap');

* { box-sizing: border-box; }
html, body { margin:0; padding:0; }
body {
  font-family: 'Plus Jakarta Sans', system-ui, sans-serif;
  background: ${C.bgCream};
  color: ${C.ink};
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  overflow-x: hidden;
}

/* ── ANIMATIONS ── */
@keyframes fadeUp {
  from { opacity:0; transform: translateY(28px); }
  to   { opacity:1; transform: translateY(0); }
}
@keyframes fadeIn {
  from { opacity:0; }
  to   { opacity:1; }
}
@keyframes float {
  0%,100% { transform: translateY(0) rotate(var(--rot, 0deg)); }
  50%     { transform: translateY(-14px) rotate(var(--rot, 0deg)); }
}
@keyframes drift {
  0%,100% { transform: translate(0,0) rotate(var(--rot,0deg)); }
  33%     { transform: translate(8px,-12px) rotate(calc(var(--rot,0deg) + 3deg)); }
  66%     { transform: translate(-6px,8px) rotate(calc(var(--rot,0deg) - 2deg)); }
}
@keyframes spinSlow { from {transform:rotate(0)} to {transform:rotate(360deg)} }
@keyframes marqueeX {
  from { transform: translateX(0); }
  to   { transform: translateX(-50%); }
}
@keyframes wave {
  0%,100% { transform: rotate(0deg); }
  20% { transform: rotate(-12deg); }
  40% { transform: rotate(12deg); }
  60% { transform: rotate(-8deg); }
  80% { transform: rotate(8deg); }
}
@keyframes pulse {
  0%,100% { box-shadow: 0 0 0 0 rgba(37,211,102,0.45); }
  50%     { box-shadow: 0 0 0 18px rgba(37,211,102,0); }
}
@keyframes shimmer {
  0% { background-position: -200% 0; }
  100% { background-position: 200% 0; }
}

/* Reveal on scroll */
.reveal { opacity:0; transform: translateY(28px); transition: opacity .9s cubic-bezier(.2,.7,.2,1), transform .9s cubic-bezier(.2,.7,.2,1); }
.reveal.in { opacity:1; transform: translateY(0); }

/* Hero text staggered entrance */
.hero-anim > * { opacity:0; animation: fadeUp .9s cubic-bezier(.2,.7,.2,1) forwards; }
.hero-anim > *:nth-child(1) { animation-delay: .05s; }
.hero-anim > *:nth-child(2) { animation-delay: .2s; }
.hero-anim > *:nth-child(3) { animation-delay: .35s; }
.hero-anim > *:nth-child(4) { animation-delay: .5s; }
.hero-anim > *:nth-child(5) { animation-delay: .7s; }

/* CTA pulse */
.cta-wa { animation: pulse 2.2s ease-out infinite; }
.cta-wa:hover { transform: translateY(-2px) scale(1.02); }
.cta-wa, .cta-ghost { transition: transform .25s ease, background .25s ease; }
.cta-ghost:hover { transform: translateY(-2px); background: ${C.yellow} !important; color: ${C.redInk} !important; }

/* Floating decorations */
.float-1 { animation: float 6s ease-in-out infinite; --rot: -8deg; }
.float-2 { animation: float 7s ease-in-out infinite .8s; --rot: 12deg; }
.float-3 { animation: drift 9s ease-in-out infinite; --rot: -4deg; }
.spin-slow { animation: spinSlow 30s linear infinite; }

/* Wave hand emoji */
.wave-hand { display:inline-block; transform-origin: 70% 70%; animation: wave 2.4s ease-in-out infinite; animation-delay: 1s; }

/* Marquee */
.marquee-track { animation: marqueeX 32s linear infinite; }

/* Photo card hover */
.photo-card { transition: transform .5s cubic-bezier(.2,.7,.2,1), box-shadow .5s; }
.photo-card:hover { transform: translateY(-6px) rotate(0deg) scale(1.02); box-shadow: 0 30px 60px -20px rgba(154,10,4,0.4); }

/* Review card */
.review-card { transition: transform .4s cubic-bezier(.2,.7,.2,1), box-shadow .4s; }
.review-card:hover { transform: translateY(-4px); box-shadow: 0 24px 50px -15px rgba(154,10,4,0.25); }

/* Stat number tick */
.stat-num { background: linear-gradient(90deg, ${C.red}, ${C.orange}, ${C.red}); background-size: 200% auto; background-clip: text; -webkit-background-clip: text; -webkit-text-fill-color: transparent; animation: shimmer 4s linear infinite; }

/* Underline draw */
.underline-draw { position: relative; display: inline-block; }
.underline-draw::after {
  content: ""; position: absolute; left: -4%; right: -4%; bottom: -8px; height: 14px;
  background: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 14' preserveAspectRatio='none'><path d='M2 8 Q 50 0, 100 7 T 198 6' fill='none' stroke='${encodeURIComponent(C.yellow)}' stroke-width='6' stroke-linecap='round'/></svg>") no-repeat center/100% 100%;
  z-index: -1;
}

/* Star bounce */
.star-bounce > svg { transition: transform .3s; }
.star-bounce:hover > svg { transform: rotate(-12deg) scale(1.15); }
.star-bounce:hover > svg:nth-child(2) { transition-delay: .04s; }
.star-bounce:hover > svg:nth-child(3) { transition-delay: .08s; }
.star-bounce:hover > svg:nth-child(4) { transition-delay: .12s; }
.star-bounce:hover > svg:nth-child(5) { transition-delay: .16s; }

/* Noise grain overlay */
.grain { position: relative; }
.grain::before {
  content: ""; position: absolute; inset: 0; pointer-events: none; opacity: .035;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3'/></filter><rect width='200' height='200' filter='url(%23n)'/></svg>");
  mix-blend-mode: multiply;
}

/* Mobile */
@media (max-width: 768px) {
  .hide-mobile { display: none !important; }
  .hero-title { font-size: clamp(48px, 12vw, 72px) !important; }
  .grid-2 { grid-template-columns: 1fr !important; gap: 40px !important; }
  .hero-pad { padding-left: 24px !important; padding-right: 24px !important; padding-bottom: 60px !important; }
  .section-pad { padding-left: 24px !important; padding-right: 24px !important; }
  .stats-row { flex-wrap: wrap !important; gap: 20px !important; }
  .stats-row > div { flex: 1 1 45% !important; border-right: none !important; padding-left: 0 !important; padding-right: 0 !important; }
}
`;

/* ── SVG COMPONENTS ── */
function Star({ size = 16, color = "#F5C200", filled = true }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={filled ? color : "none"} stroke={color} strokeWidth="1.5">
      <path d="M12 2.5l2.7 6.4 6.9.6-5.2 4.6 1.6 6.8L12 17.3l-6 3.6 1.6-6.8L2.4 9.5l6.9-.6L12 2.5z" />
    </svg>
  );
}

function Stars({ n = 5, size = 16, hover = false }) {
  return (
    <span className={hover ? "star-bounce" : ""} style={{ display: "inline-flex", gap: 3 }}>
      {Array.from({ length: n }).map((_, i) => <Star key={i} size={size} />)}
    </span>
  );
}

function WaIcon({ size = 20 }) {
  return (
    <svg width={size} height={size} fill="currentColor" viewBox="0 0 24 24" aria-hidden>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
      <path d="M12 0C5.373 0 0 5.373 0 12c0 2.117.549 4.107 1.513 5.843L.052 23.5l5.826-1.528A11.945 11.945 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.818 9.818 0 01-5.006-1.366l-.358-.213-3.717.975.993-3.625-.234-.372A9.818 9.818 0 0112 2.182c5.426 0 9.818 4.392 9.818 9.818 0 5.426-4.392 9.818-9.818 9.818z" />
    </svg>
  );
}

function GoogleLogo({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden>
      <path fill="#FFC107" d="M43.6 20.1H42V20H24v8h11.3C33.9 32.3 29.4 35 24 35c-6.1 0-11-4.9-11-11s4.9-11 11-11c2.8 0 5.3 1 7.2 2.7l5.7-5.7C33.9 7.1 29.2 5 24 5 12.9 5 4 13.9 4 25s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.6-.4-3.9z" />
      <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.5 16 19 13 24 13c2.8 0 5.3 1 7.2 2.7l5.7-5.7C33.9 7.1 29.2 5 24 5 16.3 5 9.7 9.1 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 45c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.4 36.3 26.8 37 24 37c-5.4 0-9.9-2.7-11.3-6.9l-6.5 5C9.6 40.8 16.3 45 24 45z" />
      <path fill="#1976D2" d="M43.6 20.1H42V20H24v8h11.3c-.7 2-2.1 3.7-3.9 4.9l6.2 5.2C37.1 38.7 44 33.2 44 25c0-1.3-.1-2.6-.4-3.9z" />
    </svg>
  );
}

/* Decorative sun-burst, like a chop seal */
function SunBurst({ size = 220, color = C.red }) {
  const rays = 24;
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden>
      {Array.from({ length: rays }).map((_, i) => {
        const a = (i * 360) / rays;
        return (
          <rect
            key={i}
            x="49"
            y="2"
            width="2"
            height="14"
            fill={color}
            transform={`rotate(${a} 50 50)`}
            opacity={i % 2 ? 0.6 : 1}
          />
        );
      })}
    </svg>
  );
}

/* Hand-drawn arrow */
function ScribbleArrow({ size = 60, color = C.redDeep }) {
  return (
    <svg width={size} height={size * 0.6} viewBox="0 0 100 60" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M5 30 Q 30 10, 60 35 T 90 30" />
      <path d="M80 22 L 90 30 L 82 40" />
    </svg>
  );
}

/* ── HOOK: reveal on scroll ── */
function useReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("in")),
      { threshold: 0.15 }
    );
    el.querySelectorAll(".reveal").forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, []);
  return ref;
}

/* ─────────────────────────────────────────────────────────── */
export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [activeMenu, setActiveMenu] = useState(0); // kept for menu (commented section)
  const rootRef = useReveal();

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  const menu = [
    { cat:"Tradicionais", emoji:"🥟", items:[
      { name:"Carne", price:"14,90", desc:"Carne bovina temperada" },
      { name:"Queijo", price:"14,90", desc:"Queijo mussarela derretido" },
      { name:"Pizza", price:"15,90", desc:"Mussarela, tomate e orégano" },
      { name:"Frango c/ Catupiry", price:"17,90", desc:"Frango desfiado cremoso" },
    ]},
    { cat:"Especiais", emoji:"⭐", items:[
      { name:"Carne com Queijo", price:"18,90", desc:"A dupla clássica irresistível" },
      { name:"4 Queijos", price:"20,90", desc:"Blend especial da casa" },
      { name:"Palmito Especial", price:"19,90", desc:"Palmito ao creme" },
      { name:"Calabresa Especial", price:"18,90", desc:"Calabresa com cheddar" },
    ]},
    { cat:"Doces", emoji:"🍫", items:[
      { name:"Chocolate", price:"16,90", desc:"Chocolate cremoso" },
      { name:"Banana c/ Canela", price:"16,90", desc:"Banana caramelizada" },
      { name:"Romeu e Julieta", price:"17,90", desc:"Goiabada com queijo" },
    ]},
  ];

  return (
    <div ref={rootRef}>
      <style>{css}</style>

      {/* ─── NAV ─── */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        padding: "0 32px", height: 68,
        display: "flex", alignItems: "center", justifyContent: "space-between",
        background: scrolled ? "rgba(255,244,226,0.92)" : "transparent",
        backdropFilter: scrolled ? "blur(20px) saturate(140%)" : "none",
        borderBottom: scrolled ? `1px solid rgba(216,30,14,0.12)` : "none",
        transition: "all .4s cubic-bezier(.2,.7,.2,1)",
      }}>
        <a href="#top" style={{
          fontFamily: "'Fraunces', serif", fontWeight: 700, fontSize: 22,
          letterSpacing: "-0.02em", color: scrolled ? C.redDeep : C.white,
          textDecoration: "none", transition: "color .3s",
          display: "flex", alignItems: "center", gap: 10,
        }}>
          <span style={{
            display: "inline-flex", alignItems: "center", justifyContent: "center",
            width: 36, height: 36, borderRadius: "50%",
            background: C.red, color: C.yellow,
            fontFamily: "'Fraunces', serif", fontWeight: 900, fontSize: 16,
            boxShadow: "0 4px 12px rgba(216,30,14,0.3)",
          }}>P</span>
          <span style={{ fontStyle: "italic" }}>do Japonês</span>
        </a>
        <a href={wa} target="_blank" rel="noreferrer" className="cta-wa"
          style={{
            display: "flex", alignItems: "center", gap: 8,
            background: "#25D366", color: "#fff",
            padding: "10px 22px", borderRadius: 999,
            fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: 13,
            textDecoration: "none", letterSpacing: "0.01em",
          }}>
          <WaIcon size={16} /> Pedir agora
        </a>
      </nav>

      {/* ─── HERO ─── */}
      <section id="top" className="grain" style={{
        position: "relative", minHeight: "100vh",
        display: "flex", flexDirection: "column", justifyContent: "flex-end",
        overflow: "hidden",
        background: `linear-gradient(160deg, ${C.redDeep} 0%, ${C.red} 55%, ${C.orange} 100%)`,
      }}>
        {/* Background photo */}
        <div style={{
          position: "absolute", inset: 0,
          backgroundImage: "url('https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=1800&q=85')",
          backgroundSize: "cover", backgroundPosition: "center",
          opacity: 0.18, mixBlendMode: "luminosity",
          transform: "scale(1.05)",
        }} />

        {/* Sunburst seal */}
        <div className="spin-slow hide-mobile" style={{
          position: "absolute", top: -80, right: -80,
          opacity: 0.25, pointerEvents: "none",
        }}>
          <SunBurst size={420} color={C.yellow} />
        </div>

        {/* Floating decorative shapes */}
        <div className="float-1" style={{
          position: "absolute", top: "18%", right: "8%",
          fontSize: 64, opacity: 0.85, filter: "drop-shadow(0 8px 24px rgba(0,0,0,0.3))",
        }}>🥟</div>
        <div className="float-2 hide-mobile" style={{
          position: "absolute", top: "55%", right: "22%",
          fontSize: 42, opacity: 0.7,
        }}>⭐</div>
        <div className="float-3 hide-mobile" style={{
          position: "absolute", top: "30%", right: "30%",
          fontSize: 36, opacity: 0.6,
        }}>🌶️</div>

        {/* Dark gradient bottom for legibility */}
        <div style={{
          position: "absolute", inset: 0,
          background: `linear-gradient(180deg, transparent 30%, rgba(26,6,6,0.4) 70%, ${C.redInk} 100%)`,
        }} />

        {/* Content */}
        <div className="hero-pad hero-anim" style={{
          position: "relative", zIndex: 10,
          maxWidth: 1280, margin: "0 auto",
          padding: "120px 48px 100px",
          width: "100%",
        }}>
          {/* Eyebrow with Google badge */}
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 12,
            background: "rgba(255,251,243,0.95)",
            backdropFilter: "blur(12px)",
            borderRadius: 999, padding: "8px 18px 8px 10px",
            boxShadow: "0 10px 30px -10px rgba(0,0,0,0.3)",
            marginBottom: 32,
          }}>
            <GoogleLogo size={24} />
            <Stars n={5} size={14} hover />
            <span style={{
              fontFamily: "'Fraunces', serif", fontWeight: 700, fontSize: 16,
              color: C.redDeep,
            }}>4.9</span>
            <span style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 12,
              color: C.inkSoft, fontWeight: 500,
            }}>· no Google Maps</span>
          </div>

          {/* Title */}
          <h1 className="hero-title" style={{
            fontFamily: "'Fraunces', serif",
            fontSize: "clamp(64px, 9.5vw, 132px)",
            fontWeight: 600,
            lineHeight: 0.95,
            letterSpacing: "-0.035em",
            margin: 0, color: C.white,
            textShadow: "0 4px 30px rgba(0,0,0,0.3)",
          }}>
            <span style={{ display: "block" }}>
              O pastel <span className="wave-hand" style={{ fontSize: "0.7em" }}>👋</span>
            </span>
            <span style={{
              display: "block",
              fontStyle: "italic", fontWeight: 300,
              color: C.yellow,
            }}>que faz você</span>
            <span className="underline-draw" style={{
              display: "inline-block",
              color: C.white,
            }}>voltar sempre.</span>
          </h1>

          {/* Sub */}
          <p style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontSize: 20, fontWeight: 400,
            color: "rgba(255,251,243,0.85)",
            margin: "36px 0 44px",
            maxWidth: 580, lineHeight: 1.55,
          }}>
            Massa crocante, recheio generoso e o melhor atendimento de Curitiba —
            tudo isso por trás de uma das pastelarias mais queridas da cidade.
          </p>

          {/* CTAs */}
          <div style={{ display: "flex", gap: 14, flexWrap: "wrap", alignItems: "center" }}>
            <a href={wa} target="_blank" rel="noreferrer" className="cta-wa"
              style={{
                display: "inline-flex", alignItems: "center", gap: 12,
                background: "#25D366", color: "#fff",
                padding: "20px 36px", borderRadius: 999,
                fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: 17,
                textDecoration: "none",
                boxShadow: "0 12px 40px rgba(37,211,102,0.45)",
              }}>
              <WaIcon size={22} /> Pedir pelo WhatsApp
            </a>
            <a href={MAPS_URL} target="_blank" rel="noreferrer" className="cta-ghost"
              style={{
                display: "inline-flex", alignItems: "center", gap: 10,
                background: "rgba(255,251,243,0.12)",
                border: "1.5px solid rgba(255,251,243,0.4)",
                color: C.white, padding: "20px 36px", borderRadius: 999,
                fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: 17,
                textDecoration: "none", backdropFilter: "blur(8px)",
              }}>
              📍 Como chegar
            </a>
            <div style={{
              fontFamily: "'Caveat', cursive", color: C.yellowSoft, fontSize: 28,
              transform: "rotate(-4deg)", marginLeft: 8, lineHeight: 1,
            }}>
              é rapidinho!
              <div style={{ marginTop: -8 }}>
                <ScribbleArrow size={70} color={C.yellowSoft} />
              </div>
            </div>
          </div>

          {/* Stats row */}
          <div className="stats-row" style={{
            display: "flex", marginTop: 72,
            borderTop: "1px solid rgba(255,251,243,0.2)",
            paddingTop: 32,
          }}>
            {[
              ["4.9", "Nota no Google", "estrelas"],
              ["+900", "Avaliações", "felizes"],
              ["10min", "Atendimento", "rapidinho"],
              ["Tradição", "Em Curitiba", "há anos"],
            ].map((s, i) => (
              <div key={i} style={{
                flex: 1,
                paddingRight: 24,
                borderRight: i < 3 ? "1px solid rgba(255,251,243,0.2)" : "none",
                paddingLeft: i > 0 ? 24 : 0,
              }}>
                <div style={{
                  fontFamily: "'Fraunces', serif",
                  fontSize: "clamp(26px, 3.6vw, 42px)",
                  fontWeight: 600,
                  color: C.yellow, lineHeight: 1,
                  letterSpacing: "-0.02em",
                }}>{s[0]}</div>
                <div style={{
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontSize: 13, color: "rgba(255,251,243,0.7)",
                  marginTop: 10, fontWeight: 500,
                }}>{s[1]}</div>
                <div style={{
                  fontFamily: "'Caveat', cursive",
                  fontSize: 18, color: C.yellowSoft,
                  marginTop: 2,
                }}>{s[2]}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="hide-mobile" style={{
          position: "absolute", bottom: 24, left: "50%", transform: "translateX(-50%)",
          color: "rgba(255,251,243,0.6)", fontSize: 12,
          fontFamily: "'Plus Jakarta Sans', sans-serif", letterSpacing: "0.2em",
          textTransform: "uppercase", animation: "fadeIn 1s 1.5s both",
        }}>
          ↓ deslize
        </div>
      </section>

      {/* ─── MARQUEE TICKER ─── */}
      <section style={{
        background: C.yellow, color: C.redInk,
        padding: "18px 0", overflow: "hidden",
        borderTop: `4px solid ${C.redDeep}`, borderBottom: `4px solid ${C.redDeep}`,
      }}>
        <div className="marquee-track" style={{
          display: "flex", whiteSpace: "nowrap", gap: 0,
          fontFamily: "'Fraunces', serif", fontSize: 28,
          fontWeight: 700, fontStyle: "italic",
        }}>
          {Array.from({ length: 2 }).map((_, dup) => (
            <div key={dup} style={{ display: "flex", gap: 40, paddingRight: 40 }}>
              {["Crocante por fora", "★", "Recheado por dentro", "★", "Atendimento gente boa", "★", "Tradição em Curitiba", "★", "Feito na hora", "★", "Massa artesanal", "★"]
                .map((w, i) => (
                  <span key={i} style={{
                    display: "inline-flex", alignItems: "center", gap: 8,
                    color: w === "★" ? C.red : C.redInk,
                  }}>{w}</span>
                ))}
            </div>
          ))}
        </div>
      </section>

      {/* ─── FOTOS DO GOOGLE ─── */}
      <section className="section-pad" style={{
        background: C.bgCream, padding: "120px 48px 80px",
      }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <div className="reveal" style={{
            display: "flex", alignItems: "flex-end", justifyContent: "space-between",
            flexWrap: "wrap", gap: 20, marginBottom: 56,
          }}>
            <div>
              <p style={{
                fontFamily: "'Caveat', cursive",
                fontSize: 24, color: C.red, margin: 0, transform: "rotate(-1deg)",
              }}>direto do Google ↘</p>
              <h2 style={{
                fontFamily: "'Fraunces', serif",
                fontSize: "clamp(40px, 5.5vw, 72px)", fontWeight: 600,
                color: C.redInk, margin: "8px 0 0", lineHeight: 0.95,
                letterSpacing: "-0.03em",
              }}>
                Olha que <em style={{ color: C.red }}>delícia</em>.
              </h2>
            </div>
            <a href={MAPS_URL} target="_blank" rel="noreferrer"
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 14, fontWeight: 600,
                color: C.redDeep, textDecoration: "none",
                display: "inline-flex", alignItems: "center", gap: 8,
                padding: "10px 18px", borderRadius: 999,
                background: C.bgWarm, border: `1.5px solid ${C.redDeep}`,
                transition: "transform .25s",
              }}
              onMouseEnter={e => e.currentTarget.style.transform = "translateX(4px)"}
              onMouseLeave={e => e.currentTarget.style.transform = "translateX(0)"}
            >
              Ver no Maps →
            </a>
          </div>
        </div>

        {/* Photo collage – asymmetric */}
        <div style={{
          display: "flex", gap: 18, overflowX: "auto",
          paddingLeft: "max(48px, calc((100vw - 1280px)/2 + 48px))",
          paddingRight: 48, paddingBottom: 24,
          scrollbarWidth: "none",
        }}>
          {[
            ["https://images.unsplash.com/photo-1574894709920-11b28e7367e3?w=800&q=80", 440, 460, -2],
            ["https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=800&q=80", 340, 380, 1.5],
            ["https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=800&q=80", 360, 460, -1],
            ["https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=800&q=80", 320, 360, 2],
            ["https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&q=80", 380, 440, -1.5],
            ["https://images.unsplash.com/photo-1613514785940-daed07799d9b?w=800&q=80", 340, 380, 1],
          ].map(([src, w, h, rot], i) => (
            <div key={i} className="photo-card reveal" style={{
              flexShrink: 0, width: w, height: h,
              alignSelf: i % 2 === 0 ? "flex-start" : "flex-end",
              borderRadius: 8, overflow: "hidden",
              transform: `rotate(${rot}deg)`,
              boxShadow: "0 20px 40px -15px rgba(154,10,4,0.25)",
              border: `1px solid rgba(216,30,14,0.08)`,
            }}>
              <img src={src} alt="" loading="lazy" style={{
                width: "100%", height: "100%", objectFit: "cover", display: "block",
              }} />
            </div>
          ))}
        </div>
      </section>

      {/* ─── POR QUE SOMOS DIFERENTES ─── */}
      <section className="section-pad" style={{
        background: C.bgWarm, padding: "120px 48px",
        position: "relative", overflow: "hidden",
      }}>
        {/* Decorative sun seal */}
        <div className="spin-slow hide-mobile" style={{
          position: "absolute", top: -100, left: -100,
          opacity: 0.1, pointerEvents: "none",
        }}>
          <SunBurst size={400} color={C.redDeep} />
        </div>

        <div className="grid-2" style={{
          maxWidth: 1280, margin: "0 auto",
          display: "grid", gridTemplateColumns: "1.05fr 1fr",
          gap: 100, alignItems: "center", position: "relative",
        }}>
          <div className="reveal">
            <p style={{
              fontFamily: "'Caveat', cursive", fontSize: 24,
              color: C.red, margin: 0, transform: "rotate(-1.5deg)", display: "inline-block",
            }}>o que faz a gente especial</p>
            <h2 style={{
              fontFamily: "'Fraunces', serif",
              fontSize: "clamp(40px, 5.5vw, 70px)", fontWeight: 600,
              color: C.redInk, lineHeight: 0.96,
              letterSpacing: "-0.03em", margin: "16px 0 32px",
            }}>
              Feito na hora.<br />
              <em style={{ color: C.red, fontWeight: 400 }}>Sem pressa.</em><br />
              Com <span className="underline-draw" style={{ color: C.redInk }}>carinho.</span>
            </h2>
            <p style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: 18, color: C.inkSoft, lineHeight: 1.7,
              margin: "0 0 36px", maxWidth: 500,
            }}>
              Cada pastel é frito na hora, no seu pedido. Massa artesanal, recheios
              generosos, e aquele atendimento que faz todo mundo querer voltar. É o que
              transforma um pastel comum em{" "}
              <strong style={{ color: C.redDeep, fontStyle: "italic" }}>o pastel</strong>.
            </p>
            <a href={wa} target="_blank" rel="noreferrer"
              style={{
                display: "inline-flex", alignItems: "center", gap: 10,
                color: C.redDeep, fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontWeight: 700, fontSize: 16, textDecoration: "none",
                borderBottom: `2px solid ${C.redDeep}`, paddingBottom: 4,
                transition: "gap .25s",
              }}
              onMouseEnter={e => e.currentTarget.style.gap = "16px"}
              onMouseLeave={e => e.currentTarget.style.gap = "10px"}
            >
              quero provar agora →
            </a>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            {[
              { icon:"🔥", title:"Frito na hora", desc:"Massa crocante garantida em cada pedido", color: C.red },
              { icon:"🫰", title:"Recheio generoso", desc:"Proporção honesta, sem economia no recheio", color: C.orange },
              { icon:"⭐", title:"4.9 no Google", desc:"A pastelaria mais bem avaliada da região", color: C.yellow },
              { icon:"💛", title:"Atendimento top", desc:"O dono é gente boa de verdade — você vai sentir", color: C.redDeep },
            ].map((item, i) => (
              <div key={i} className="reveal" style={{
                background: C.white, padding: "32px 26px",
                borderRadius: 24, position: "relative",
                border: `1.5px solid ${C.bgDeep}`,
                transitionDelay: `${i * 0.08}s`,
                transition: "transform .35s, box-shadow .35s",
                cursor: "default",
              }}
                onMouseEnter={e => {
                  e.currentTarget.style.transform = "translateY(-6px)";
                  e.currentTarget.style.boxShadow = "0 20px 40px -15px rgba(154,10,4,0.25)";
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                <div style={{
                  width: 52, height: 52, borderRadius: 16,
                  background: `${item.color}22`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 28, marginBottom: 16,
                }}>{item.icon}</div>
                <h3 style={{
                  fontFamily: "'Fraunces', serif", fontWeight: 600, fontSize: 22,
                  color: C.redInk, margin: "0 0 8px", letterSpacing: "-0.01em",
                }}>{item.title}</h3>
                <p style={{
                  fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 14,
                  color: C.inkSoft, lineHeight: 1.55, margin: 0,
                }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── MENU (oculto — descomente para exibir) ──────
      <section id="cardapio" className="section-pad" style={{background:C.bgDeep,padding:"120px 48px"}}>
        <div style={{maxWidth:1280,margin:"0 auto"}}>
          <div className="reveal" style={{textAlign:"center",marginBottom:56}}>
            <p style={{fontFamily:"'Caveat',cursive",fontSize:24,color:C.red,margin:0}}>com fome?</p>
            <h2 style={{fontFamily:"'Fraunces',serif",fontSize:"clamp(40px,5.5vw,72px)",fontWeight:600,color:C.redInk,lineHeight:0.95,letterSpacing:"-0.03em",margin:"8px 0 0"}}>
              Os favoritos da casa
            </h2>
          </div>
          <div style={{display:"flex",justifyContent:"center",gap:8,marginBottom:48,flexWrap:"wrap"}}>
            {menu.map((cat,i)=>(
              <button key={i} onClick={()=>setActiveMenu(i)} style={{
                background: activeMenu===i ? C.red : "transparent",
                color: activeMenu===i ? "#fff" : C.redInk,
                border: activeMenu===i ? "none" : `1.5px solid ${C.redDeep}`,
                padding:"12px 24px", borderRadius:999,
                fontFamily:"'Plus Jakarta Sans',sans-serif", fontWeight:600, fontSize:14,
                cursor:"pointer", transition:"all .25s",
                display:"flex", alignItems:"center", gap:8,
              }}>
                <span>{cat.emoji}</span> {cat.cat}
              </button>
            ))}
          </div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))",gap:2,background:C.white,borderRadius:24,overflow:"hidden",border:`1.5px solid ${C.redDeep}33`}}>
            {menu[activeMenu].items.map((item,i)=>(
              <div key={i}
                style={{padding:"32px 28px",background:C.white,display:"flex",flexDirection:"column",gap:8,transition:"background .2s",cursor:"default"}}
                onMouseEnter={e=>e.currentTarget.style.background=C.bgCream}
                onMouseLeave={e=>e.currentTarget.style.background=C.white}
              >
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"baseline",gap:16}}>
                  <div style={{fontFamily:"'Fraunces',serif",fontSize:22,fontWeight:600,color:C.redInk}}>{item.name}</div>
                  <div style={{fontFamily:"'Fraunces',serif",fontSize:22,fontWeight:600,color:C.red,flexShrink:0}}>R$ {item.price}</div>
                </div>
                <div style={{fontFamily:"'Plus Jakarta Sans',sans-serif",fontSize:13,color:C.inkSoft,lineHeight:1.5}}>{item.desc}</div>
              </div>
            ))}
          </div>
          <div style={{textAlign:"center",marginTop:48}}>
            <a href={wa} target="_blank" rel="noreferrer" className="cta-wa"
              style={{display:"inline-flex",alignItems:"center",gap:10,background:"#25D366",color:"#fff",padding:"18px 36px",borderRadius:999,fontFamily:"'Plus Jakarta Sans',sans-serif",fontWeight:700,fontSize:16,textDecoration:"none",boxShadow:"0 12px 40px rgba(37,211,102,0.4)"}}>
              <WaIcon/> Fazer pedido
            </a>
          </div>
        </div>
      </section>
      ── FIM DO MENU OCULTO ── */}

      {/* ─── DEPOIMENTOS ─── */}
      <section className="section-pad" style={{
        background: C.bgCream, padding: "120px 48px",
        position: "relative", overflow: "hidden",
      }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <div className="grid-2 reveal" style={{
            display: "grid", gridTemplateColumns: "1.2fr 1fr",
            gap: 80, alignItems: "end", marginBottom: 56,
          }}>
            <div>
              <p style={{
                fontFamily: "'Caveat', cursive", fontSize: 26,
                color: C.red, margin: 0, transform: "rotate(-1deg)",
              }}>direto do coração ♥</p>
              <h2 style={{
                fontFamily: "'Fraunces', serif",
                fontSize: "clamp(40px, 5.5vw, 72px)", fontWeight: 600,
                color: C.redInk, lineHeight: 0.95,
                letterSpacing: "-0.03em", margin: "8px 0 0",
              }}>
                O que nossos<br />
                <em style={{ color: C.red, fontWeight: 400 }}>clientes contam</em>
              </h2>
            </div>

            {/* Big 4.9 display */}
            <div style={{
              background: C.white, padding: "28px 32px", borderRadius: 24,
              border: `2px solid ${C.redDeep}`,
              boxShadow: "0 20px 40px -15px rgba(154,10,4,0.2)",
              display: "flex", alignItems: "center", gap: 24,
              transform: "rotate(1deg)",
            }}>
              <div>
                <div style={{
                  fontFamily: "'Fraunces', serif",
                  fontSize: 76, fontWeight: 600, color: C.red, lineHeight: 1,
                  letterSpacing: "-0.04em",
                }}>4.9</div>
                <div style={{ marginTop: 4 }}>
                  <Stars n={5} size={18} hover />
                </div>
              </div>
              <div style={{
                width: 1, height: 60, background: C.bgDeep,
              }} />
              <div>
                <GoogleLogo size={32} />
                <div style={{
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontSize: 12, fontWeight: 600, color: C.inkSoft,
                  marginTop: 8, lineHeight: 1.3,
                }}>nota média<br />no Google Maps</div>
              </div>
            </div>
          </div>

          {/* Reviews grid */}
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: 20,
          }}>
            {reviews.map((r, i) => (
              <div key={i} className="review-card reveal" style={{
                background: C.white,
                border: `1.5px solid ${C.bgDeep}`,
                borderRadius: 24, padding: "36px 32px",
                position: "relative",
                transitionDelay: `${i * 0.08}s`,
              }}>
                {/* Quote mark */}
                <div style={{
                  position: "absolute", top: 18, right: 24,
                  fontFamily: "'Fraunces', serif",
                  fontSize: 90, color: C.yellow, lineHeight: 0.5,
                  opacity: 0.6, fontStyle: "italic", pointerEvents: "none",
                }}>"</div>

                <Stars n={r.stars} size={16} hover />

                <p style={{
                  fontFamily: "'Fraunces', serif",
                  fontSize: 18, lineHeight: 1.55,
                  color: C.redInk, margin: "18px 0 28px",
                  fontStyle: "italic", fontWeight: 400,
                  position: "relative", zIndex: 1,
                }}>
                  {r.text}
                </p>

                <div style={{
                  display: "flex", alignItems: "center", gap: 14,
                  paddingTop: 20, borderTop: `1px solid ${C.bgDeep}`,
                }}>
                  <div style={{
                    width: 44, height: 44, borderRadius: "50%",
                    background: `linear-gradient(135deg, ${C.red}, ${C.orange})`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    color: C.white, fontFamily: "'Fraunces', serif",
                    fontWeight: 700, fontSize: 18, flexShrink: 0,
                    boxShadow: "0 6px 16px -6px rgba(216,30,14,0.5)",
                  }}>{r.name[0]}</div>
                  <div>
                    <div style={{
                      fontFamily: "'Plus Jakarta Sans', sans-serif",
                      fontWeight: 700, fontSize: 14, color: C.redInk,
                    }}>{r.name}</div>
                    <div style={{
                      display: "flex", alignItems: "center", gap: 6,
                      fontFamily: "'Plus Jakarta Sans', sans-serif",
                      fontSize: 12, color: C.inkSoft, marginTop: 2,
                    }}>
                      <GoogleLogo size={12} /> avaliação no Google
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA FINAL ─── */}
      <section className="section-pad grain" style={{
        position: "relative", overflow: "hidden",
        padding: "140px 48px",
        background: `linear-gradient(140deg, ${C.red} 0%, ${C.redDeep} 60%, ${C.redInk} 100%)`,
        textAlign: "center",
      }}>
        {/* Background image */}
        <div style={{
          position: "absolute", inset: 0,
          backgroundImage: "url('https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=1800&q=85')",
          backgroundSize: "cover", backgroundPosition: "center",
          opacity: 0.15, mixBlendMode: "luminosity",
        }} />

        {/* Floating decorations */}
        <div className="float-1" style={{
          position: "absolute", top: "20%", left: "12%",
          fontSize: 56, opacity: 0.6,
        }}>🥟</div>
        <div className="float-2 hide-mobile" style={{
          position: "absolute", bottom: "18%", right: "10%",
          fontSize: 48, opacity: 0.7,
        }}>⭐</div>
        <div className="float-3 hide-mobile" style={{
          position: "absolute", top: "30%", right: "20%",
          fontSize: 32, opacity: 0.5,
        }}>🌶️</div>

        {/* Radial glow */}
        <div style={{
          position: "absolute", left: "50%", top: "50%",
          width: 800, height: 800,
          transform: "translate(-50%,-50%)",
          background: `radial-gradient(circle, ${C.yellow}25 0%, transparent 60%)`,
          pointerEvents: "none",
        }} />

        <div className="reveal" style={{ position: "relative", zIndex: 10, maxWidth: 900, margin: "0 auto" }}>
          <p style={{
            fontFamily: "'Caveat', cursive",
            fontSize: 32, color: C.yellow,
            margin: 0, transform: "rotate(-2deg)",
          }}>ei, psiu...</p>
          <h2 style={{
            fontFamily: "'Fraunces', serif",
            fontSize: "clamp(48px, 7vw, 96px)", fontWeight: 600,
            lineHeight: 0.95, letterSpacing: "-0.035em",
            margin: "12px 0 32px", color: C.white,
          }}>
            Seu próximo pastel<br />
            <em style={{ color: C.yellow, fontWeight: 400 }}>favorito</em>{" "}
            <span className="underline-draw">te espera.</span>
          </h2>
          <p style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontSize: 20, fontWeight: 400,
            color: "rgba(255,251,243,0.85)",
            margin: "0 auto 48px", maxWidth: 580, lineHeight: 1.6,
          }}>
            Peça pelo WhatsApp ou venha nos visitar — o dono vai te receber com aquele sorrisão.
          </p>

          <div style={{
            display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap",
          }}>
            <a href={wa} target="_blank" rel="noreferrer" className="cta-wa"
              style={{
                display: "inline-flex", alignItems: "center", gap: 12,
                background: "#25D366", color: "#fff",
                padding: "22px 44px", borderRadius: 999,
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontWeight: 700, fontSize: 18,
                textDecoration: "none",
                boxShadow: "0 16px 50px rgba(37,211,102,0.5)",
              }}>
              <WaIcon size={24} /> Pedir no WhatsApp
            </a>
            <a href={MAPS_URL} target="_blank" rel="noreferrer" className="cta-ghost"
              style={{
                display: "inline-flex", alignItems: "center", gap: 12,
                background: "rgba(255,251,243,0.12)",
                border: "1.5px solid rgba(255,251,243,0.4)",
                color: C.white, padding: "22px 44px", borderRadius: 999,
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontWeight: 600, fontSize: 18,
                textDecoration: "none", backdropFilter: "blur(8px)",
              }}>
              📍 Ver no mapa
            </a>
          </div>
        </div>
      </section>

      {/* ─── FOOTER ─── */}
      <footer style={{
        background: C.redInk, color: C.bgCream,
        padding: "56px 48px 32px",
        borderTop: `4px solid ${C.yellow}`,
      }}>
        <div style={{
          maxWidth: 1280, margin: "0 auto",
          display: "flex", alignItems: "center", justifyContent: "space-between",
          flexWrap: "wrap", gap: 32,
        }}>
          <div>
            <div style={{
              display: "flex", alignItems: "center", gap: 14,
              marginBottom: 8,
            }}>
              <span style={{
                display: "inline-flex", alignItems: "center", justifyContent: "center",
                width: 44, height: 44, borderRadius: "50%",
                background: C.red, color: C.yellow,
                fontFamily: "'Fraunces', serif", fontWeight: 900, fontSize: 20,
              }}>P</span>
              <div style={{
                fontFamily: "'Fraunces', serif", fontWeight: 600, fontSize: 24,
                letterSpacing: "-0.02em",
              }}>
                Pastelaria <em style={{ color: C.yellow, fontWeight: 400 }}>do Japonês</em>
              </div>
            </div>
            <p style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: 13, color: "rgba(255,244,226,0.55)",
              margin: 0, marginLeft: 58,
            }}>Curitiba · crocância perfeita, sempre.</p>
          </div>

          <div style={{
            display: "flex", gap: 28,
            fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 14, fontWeight: 600,
          }}>
            {[["WhatsApp", wa], ["Instagram", INSTAGRAM], ["Google Maps", MAPS_URL]].map(([label, href]) => (
              <a key={label} href={href} target="_blank" rel="noreferrer"
                style={{
                  color: "rgba(255,244,226,0.7)",
                  textDecoration: "none",
                  transition: "color .25s, transform .25s",
                  display: "inline-block",
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.color = C.yellow;
                  e.currentTarget.style.transform = "translateY(-2px)";
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.color = "rgba(255,244,226,0.7)";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >{label}</a>
            ))}
          </div>
        </div>

        <div style={{
          maxWidth: 1280, margin: "40px auto 0", paddingTop: 24,
          borderTop: "1px solid rgba(255,244,226,0.12)",
          fontFamily: "'Plus Jakarta Sans', sans-serif",
          fontSize: 12, color: "rgba(255,244,226,0.4)",
          display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 12,
        }}>
          <span>© Pastelaria do Japonês · Todos os direitos reservados</span>
          <span style={{ fontFamily: "'Caveat', cursive", fontSize: 16, color: C.yellowSoft }}>
            feito com 💛 em Curitiba
          </span>
        </div>
      </footer>
    </div>
  );
}
