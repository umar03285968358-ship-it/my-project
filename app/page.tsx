"use client";

import { useState, useEffect, useRef } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";

const NAV_LINKS = ["Models", "Performance", "Legacy", "Experience", "Contact"];

const MODELS = [
  {
    name: "BMW M3 Competition",
    category: "M SERIES",
    hp: "503",
    speed: "3.9s",
    img: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=900&q=80",
    color: "#C0392B",
  },
  {
    name: "BMW 7 Series",
    category: "LUXURY SEDAN",
    hp: "536",
    speed: "4.1s",
    img: "https://images.unsplash.com/photo-1617469767053-d3b523a0b982?w=900&q=80",
    color: "#2980B9",
  },
  {
    name: "BMW iX",
    category: "ELECTRIC SUV",
    hp: "619",
    speed: "3.8s",
    img: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=900&q=80",
    color: "#27AE60",
  },
];

const SPECS = [
  { value: "503", unit: "HP", label: "Peak Power" },
  { value: "3.9", unit: "sec", label: "0–100 km/h" },
  { value: "250", unit: "km/h", label: "Top Speed" },
  { value: "100", unit: "yrs", label: "Engineering Legacy" },
];

const GALLERY = [
  "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=1200&q=80",
  "https://images.unsplash.com/photo-1518987048-93e29699e79a?w=1200&q=80",
  "https://images.unsplash.com/photo-1543796076-c8a9e2b8b374?w=1200&q=80",
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1200&q=80",
  "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=1200&q=80",
  "https://images.unsplash.com/photo-1471479917193-f00955256257?w=1200&q=80",
];

export default function BMWLanding() {
  const [activeModel, setActiveModel] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      style={{
        background: "#080808",
        color: "#fff",
        fontFamily: "'Cormorant Garamond', Georgia, serif",
        overflowX: "hidden",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;0,700;1,300;1,400&family=Barlow+Condensed:wght@300;400;500;600;700&display=swap');

        * { box-sizing: border-box; margin: 0; padding: 0; }
        
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #080808; }
        ::-webkit-scrollbar-thumb { background: #444; border-radius: 2px; }

        .nav-link {
          font-family: 'Barlow Condensed', sans-serif;
          font-size: 13px;
          font-weight: 500;
          letter-spacing: 3px;
          text-transform: uppercase;
          color: rgba(255,255,255,0.6);
          text-decoration: none;
          transition: color 0.3s;
          cursor: pointer;
        }
        .nav-link:hover { color: #fff; }

        .stat-num {
          font-family: 'Barlow Condensed', sans-serif;
          font-size: clamp(3rem, 8vw, 6rem);
          font-weight: 700;
          letter-spacing: -2px;
          line-height: 1;
          background: linear-gradient(135deg, #fff 0%, rgba(255,255,255,0.4) 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .model-tab {
          font-family: 'Barlow Condensed', sans-serif;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 4px;
          text-transform: uppercase;
          padding: 10px 24px;
          border: 1px solid rgba(255,255,255,0.15);
          background: transparent;
          color: rgba(255,255,255,0.4);
          cursor: pointer;
          transition: all 0.3s;
        }
        .model-tab.active {
          border-color: rgba(255,255,255,0.7);
          color: #fff;
          background: rgba(255,255,255,0.05);
        }
        .model-tab:hover { color: #fff; border-color: rgba(255,255,255,0.4); }

        .btn-primary {
          font-family: 'Barlow Condensed', sans-serif;
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 4px;
          text-transform: uppercase;
          padding: 16px 48px;
          background: #fff;
          color: #080808;
          border: none;
          cursor: pointer;
          transition: all 0.4s;
          text-decoration: none;
          display: inline-block;
        }
        .btn-primary:hover {
          background: transparent;
          color: #fff;
          box-shadow: inset 0 0 0 1px rgba(255,255,255,0.6);
        }

        .btn-outline {
          font-family: 'Barlow Condensed', sans-serif;
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 4px;
          text-transform: uppercase;
          padding: 16px 48px;
          background: transparent;
          color: #fff;
          border: 1px solid rgba(255,255,255,0.3);
          cursor: pointer;
          transition: all 0.4s;
          text-decoration: none;
          display: inline-block;
        }
        .btn-outline:hover { border-color: #fff; background: rgba(255,255,255,0.05); }

        .gallery-item {
          overflow: hidden;
          cursor: pointer;
        }
        .gallery-item img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94);
        }
        .gallery-item:hover img { transform: scale(1.08); }

        .spec-card {
          border: 1px solid rgba(255,255,255,0.08);
          padding: 40px 32px;
          background: rgba(255,255,255,0.02);
          transition: all 0.4s;
          position: relative;
          overflow: hidden;
        }
        .spec-card::before {
          content: '';
          position: absolute;
          bottom: 0; left: 0;
          width: 0; height: 1px;
          background: rgba(255,255,255,0.5);
          transition: width 0.5s;
        }
        .spec-card:hover::before { width: 100%; }
        .spec-card:hover { background: rgba(255,255,255,0.04); border-color: rgba(255,255,255,0.2); }

        .overline {
          font-family: 'Barlow Condensed', sans-serif;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 5px;
          text-transform: uppercase;
          color: rgba(255,255,255,0.4);
        }

        .section-title {
          font-size: clamp(2.5rem, 6vw, 5rem);
          font-weight: 300;
          line-height: 1.05;
          letter-spacing: -1px;
        }

        .divider {
          width: 40px;
          height: 1px;
          background: rgba(255,255,255,0.3);
        }

        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-12px); }
        }
        .float { animation: float 6s ease-in-out infinite; }

        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .spin-slow { animation: spin-slow 30s linear infinite; }

        .noise-overlay {
          position: fixed; inset: 0; z-index: 9999;
          pointer-events: none;
          opacity: 0.025;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E");
        }
      `}</style>

      {/* Noise overlay */}
      <div className="noise-overlay" />

      {/* ─── NAVBAR ─── */}
      <motion.nav
        style={{
          position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
          padding: "0 40px",
          height: 72,
          display: "flex", alignItems: "center", justifyContent: "space-between",
          background: scrolled ? "rgba(8,8,8,0.95)" : "transparent",
          backdropFilter: scrolled ? "blur(20px)" : "none",
          borderBottom: scrolled ? "1px solid rgba(255,255,255,0.06)" : "none",
          transition: "all 0.5s",
        }}
      >
        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <svg width="48" height="48" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="48" fill="none" stroke="rgba(255,255,255,0.8)" strokeWidth="2"/>
            <circle cx="50" cy="50" r="40" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="1"/>
            <path d="M50 10 L50 50 L10 50" fill="rgba(255,255,255,0.9)"/>
            <path d="M50 50 L90 50 L90 90 L50 90" fill="rgba(255,255,255,0.9)"/>
            <path d="M50 10 L90 10 L90 50 L50 50" fill="rgba(180,180,200,0.5)"/>
            <path d="M10 50 L50 50 L50 90 L10 90" fill="rgba(180,180,200,0.5)"/>
            <text x="50" y="38" textAnchor="middle" fontFamily="'Barlow Condensed',sans-serif" fontWeight="700" fontSize="13" fill="#080808">BMW</text>
          </svg>
          <div>
            <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: 20, letterSpacing: 6, color: "#fff" }}>BMW</div>
            <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 300, fontSize: 9, letterSpacing: 5, color: "rgba(255,255,255,0.4)", textTransform: "uppercase", marginTop: -2 }}>Showroom</div>
          </div>
        </div>

        {/* Links */}
        <div style={{ display: "flex", gap: 40, alignItems: "center" }}>
          {NAV_LINKS.map((l) => <span key={l} className="nav-link">{l}</span>)}
          <button className="btn-primary" style={{ padding: "10px 28px", fontSize: 11 }}>Book a Drive</button>
        </div>
      </motion.nav>

      {/* ─── HERO ─── */}
      <section ref={heroRef} style={{ position: "relative", height: "100vh", overflow: "hidden" }}>
        <motion.div style={{ y: heroY, opacity: heroOpacity, position: "absolute", inset: 0 }}>
          <img
            src="https://images.unsplash.com/photo-1555215695-3004980ad54e?w=1800&q=85"
            alt="BMW M3"
            style={{ width: "100%", height: "100%", objectFit: "cover", filter: "brightness(0.45)" }}
          />
          <div style={{
            position: "absolute", inset: 0,
            background: "linear-gradient(to right, rgba(8,8,8,0.9) 0%, rgba(8,8,8,0.2) 50%, rgba(8,8,8,0.05) 100%)"
          }} />
          <div style={{
            position: "absolute", bottom: 0, left: 0, right: 0,
            height: "40%",
            background: "linear-gradient(to top, #080808 0%, transparent 100%)"
          }} />
        </motion.div>

        {/* Rotating ring decoration */}
        <div style={{ position: "absolute", right: "8%", top: "50%", transform: "translateY(-50%)", opacity: 0.06 }}>
          <svg width="500" height="500" className="spin-slow">
            {[...Array(24)].map((_, i) => (
              <line key={i}
                x1="250" y1="250"
                x2={250 + 250 * Math.cos(i * Math.PI / 12)}
                y2={250 + 250 * Math.sin(i * Math.PI / 12)}
                stroke="white" strokeWidth="0.5"
              />
            ))}
            <circle cx="250" cy="250" r="248" fill="none" stroke="white" strokeWidth="1"/>
            <circle cx="250" cy="250" r="180" fill="none" stroke="white" strokeWidth="0.5"/>
          </svg>
        </div>

        {/* Hero text */}
        <div style={{ position: "relative", zIndex: 2, height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 8vw", paddingTop: 80 }}>
          <motion.div initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1, delay: 0.2 }}>
            <div className="overline" style={{ marginBottom: 24 }}>Est. 1916 · Munich, Germany</div>
          </motion.div>
          <motion.h1
            className="section-title"
            initial={{ opacity: 0, y: 60 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.4 }}
            style={{ maxWidth: 620, marginBottom: 24, fontWeight: 300 }}
          >
            Sheer<br /><em style={{ fontStyle: "italic", fontWeight: 600 }}>Driving</em><br />Pleasure.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.6 }}
            style={{ color: "rgba(255,255,255,0.5)", fontSize: 18, fontWeight: 300, maxWidth: 440, lineHeight: 1.7, marginBottom: 48, fontFamily: "'Cormorant Garamond', serif" }}
          >
            A century of precision engineering. A legacy of performance. The art of the automobile, perfected.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.8 }}
            style={{ display: "flex", gap: 16, flexWrap: "wrap" }}
          >
            <a href="#models" className="btn-primary">Explore Models</a>
            <a href="#experience" className="btn-outline">Watch Film</a>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }}
          style={{ position: "absolute", bottom: 48, left: "50%", transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}
        >
          <div className="overline" style={{ fontSize: 9 }}>Scroll to Discover</div>
          <motion.div
            animate={{ y: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 2 }}
            style={{ width: 1, height: 60, background: "linear-gradient(to bottom, rgba(255,255,255,0.5), transparent)" }}
          />
        </motion.div>

        {/* Stats strip */}
        <div style={{
          position: "absolute", bottom: 0, right: 0,
          display: "grid", gridTemplateColumns: "repeat(4, 1fr)",
          width: "min(640px, 48vw)",
          borderTop: "1px solid rgba(255,255,255,0.08)",
          borderLeft: "1px solid rgba(255,255,255,0.08)",
        }}>
          {SPECS.map((s, i) => (
            <div key={i} style={{
              padding: "20px 24px",
              borderRight: i < 3 ? "1px solid rgba(255,255,255,0.08)" : "none",
              textAlign: "center",
              background: "rgba(8,8,8,0.6)",
              backdropFilter: "blur(10px)",
            }}>
              <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 28, fontWeight: 700, color: "#fff", lineHeight: 1 }}>
                {s.value}<span style={{ fontSize: 13, fontWeight: 400, color: "rgba(255,255,255,0.4)", marginLeft: 2 }}>{s.unit}</span>
              </div>
              <div className="overline" style={{ fontSize: 9, marginTop: 4 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ─── MODELS ─── */}
      <section id="models" style={{ padding: "120px 8vw" }}>
        <motion.div
          initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}
          style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 80, flexWrap: "wrap", gap: 32 }}
        >
          <div>
            <div className="overline" style={{ marginBottom: 16 }}>02 / Our Lineup</div>
            <h2 className="section-title">The Models</h2>
          </div>
          <div style={{ maxWidth: 360 }}>
            <p style={{ color: "rgba(255,255,255,0.4)", lineHeight: 1.8, fontSize: 16 }}>
              From the thunderous M series to the serene electric revolution—every BMW is a statement.
            </p>
          </div>
        </motion.div>

        {/* Tabs */}
        <div style={{ display: "flex", gap: 0, marginBottom: 60, flexWrap: "wrap" }}>
          {MODELS.map((m, i) => (
            <button key={i} className={`model-tab ${activeModel === i ? "active" : ""}`} onClick={() => setActiveModel(i)}>
              {m.category}
            </button>
          ))}
        </div>

        {/* Model display */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeModel}
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.6 }}
            style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "center" }}
          >
            {/* Image */}
            <div style={{ position: "relative", overflow: "hidden", aspectRatio: "16/10" }}>
              <img
                src={MODELS[activeModel].img}
                alt={MODELS[activeModel].name}
                style={{ width: "100%", height: "100%", objectFit: "cover", filter: "brightness(0.85)" }}
              />
              <div style={{
                position: "absolute", inset: 0,
                background: `linear-gradient(135deg, rgba(8,8,8,0.2) 0%, transparent 100%)`
              }} />
              {/* color accent */}
              <div style={{
                position: "absolute", bottom: 0, left: 0,
                width: "100%", height: 3,
                background: MODELS[activeModel].color,
              }} />
            </div>

            {/* Info */}
            <div style={{ padding: "20px 0" }}>
              <div className="overline" style={{ marginBottom: 16 }}>{MODELS[activeModel].category}</div>
              <h3 style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)", fontWeight: 300, lineHeight: 1.1, marginBottom: 32 }}>
                {MODELS[activeModel].name}
              </h3>
              <div className="divider" style={{ marginBottom: 40 }} />
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32, marginBottom: 48 }}>
                <div>
                  <div className="overline" style={{ marginBottom: 8 }}>Engine Power</div>
                  <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 48, fontWeight: 700, lineHeight: 1 }}>
                    {MODELS[activeModel].hp}<span style={{ fontSize: 18, color: "rgba(255,255,255,0.4)", fontWeight: 300, marginLeft: 4 }}>hp</span>
                  </div>
                </div>
                <div>
                  <div className="overline" style={{ marginBottom: 8 }}>0–100 km/h</div>
                  <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 48, fontWeight: 700, lineHeight: 1 }}>
                    {MODELS[activeModel].speed}<span style={{ fontSize: 18, color: "rgba(255,255,255,0.4)", fontWeight: 300, marginLeft: 4 }}>sec</span>
                  </div>
                </div>
              </div>
              <p style={{ color: "rgba(255,255,255,0.4)", lineHeight: 1.9, marginBottom: 48, fontSize: 16 }}>
                Engineered for those who demand more from every drive. Precision-tuned suspension, aerodynamic mastery, and a cockpit built around the driver.
              </p>
              <div style={{ display: "flex", gap: 16 }}>
                <a href="#" className="btn-primary">Configure Now</a>
                <a href="#" className="btn-outline">View Details</a>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </section>

      {/* ─── PERFORMANCE / FULL-BLEED ─── */}
      <section id="performance" style={{ position: "relative", height: "80vh", overflow: "hidden" }}>
        <img
          src="https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=1800&q=80"
          alt="BMW Performance"
          style={{ width: "100%", height: "100%", objectFit: "cover", filter: "brightness(0.3)" }}
        />
        <div style={{
          position: "absolute", inset: 0,
          background: "linear-gradient(to right, rgba(8,8,8,0.85) 30%, transparent 80%)"
        }} />

        <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", padding: "0 8vw" }}>
          <motion.div
            initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 1 }}
            style={{ maxWidth: 580 }}
          >
            <div className="overline" style={{ marginBottom: 24 }}>03 / Performance</div>
            <h2 className="section-title" style={{ marginBottom: 32 }}>
              Born on the<br /><em style={{ fontStyle: "italic" }}>Nürburgring.</em>
            </h2>
            <p style={{ color: "rgba(255,255,255,0.5)", lineHeight: 1.9, fontSize: 18, marginBottom: 48, maxWidth: 440 }}>
              Every BMW is track-tested on the world's most demanding circuit. Not as a formality—as a promise. That the road you drive is already conquered.
            </p>
            <div style={{ display: "flex", gap: 60 }}>
              {[{ n: "24/7", l: "Track Testing" }, { n: "350+", l: "Engineers" }, { n: "12M", l: "Test Kilometers" }].map((s, i) => (
                <div key={i}>
                  <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 36, fontWeight: 700, lineHeight: 1 }}>{s.n}</div>
                  <div className="overline" style={{ marginTop: 4, fontSize: 9 }}>{s.l}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ─── LEGACY ─── */}
      <section id="legacy" style={{ padding: "140px 8vw", background: "rgba(255,255,255,0.015)" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1.4fr", gap: 80, alignItems: "center" }}>
          <motion.div
            initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.9 }}
          >
            <div className="overline" style={{ marginBottom: 24 }}>04 / Heritage</div>
            <h2 className="section-title" style={{ marginBottom: 32, lineHeight: 1.1 }}>
              A Century<br />of <em style={{ fontStyle: "italic" }}>Excellence.</em>
            </h2>
            <div className="divider" style={{ marginBottom: 40 }} />
            <p style={{ color: "rgba(255,255,255,0.5)", lineHeight: 1.9, fontSize: 17, marginBottom: 24 }}>
              Since 1916, BMW has been the definitive expression of automotive artistry. Not merely cars—moving sculptures, each one a testament to what happens when obsession meets engineering.
            </p>
            <p style={{ color: "rgba(255,255,255,0.35)", lineHeight: 1.9, fontSize: 16, marginBottom: 48 }}>
              From the banks of the River Isar, a dream was born: to build the finest driving machines the world had ever seen. A century later, that dream continues to evolve.
            </p>
            <a href="#" className="btn-outline">Discover Our Story</a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 1 }}
            style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}
          >
            {[
              "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=600&q=80",
              "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=600&q=80",
              "https://images.unsplash.com/photo-1607853202273-797f1c22a38e?w=600&q=80",
              "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600&q=80",
            ].map((src, i) => (
              <div key={i} className="gallery-item" style={{ aspectRatio: i % 2 === 0 ? "1/1.2" : "1/0.85", marginTop: i === 1 ? 40 : 0 }}>
                <img src={src} alt="BMW Heritage" style={{ filter: "brightness(0.75) sepia(0.1)" }} />
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ─── GALLERY ─── */}
      <section style={{ padding: "0 0 140px" }}>
        <motion.div
          initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}
          style={{ padding: "0 8vw", marginBottom: 60 }}
        >
          <div className="overline" style={{ marginBottom: 16 }}>05 / Gallery</div>
          <h2 className="section-title">The Artistry</h2>
        </motion.div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gridTemplateRows: "300px 300px", gap: 4 }}>
          {GALLERY.map((src, i) => (
            <motion.div
              key={i} className="gallery-item"
              style={{ gridColumn: i === 0 ? "span 2" : "span 1", gridRow: i === 2 ? "span 2" : "span 1" }}
              initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: i * 0.1 }}
            >
              <img src={src} alt={`BMW ${i}`} style={{ filter: "brightness(0.7)" }} />
            </motion.div>
          ))}
        </div>
      </section>

      {/* ─── EXPERIENCE / TESTIMONIAL ─── */}
      <section id="experience" style={{ position: "relative", overflow: "hidden", padding: "160px 8vw", background: "rgba(255,255,255,0.01)" }}>
        {/* Big bg number */}
        <div style={{
          position: "absolute", right: "4vw", top: "50%", transform: "translateY(-50%)",
          fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800,
          fontSize: "clamp(200px, 25vw, 360px)", lineHeight: 1,
          color: "rgba(255,255,255,0.02)", userSelect: "none", pointerEvents: "none",
          letterSpacing: -10,
        }}>
          BMW
        </div>

        <div style={{ maxWidth: 720, position: "relative", zIndex: 2 }}>
          <div className="overline" style={{ marginBottom: 32 }}>Experience</div>
          <blockquote style={{ fontSize: "clamp(1.8rem, 4vw, 3.2rem)", fontWeight: 300, lineHeight: 1.3, fontStyle: "italic", marginBottom: 48, color: "rgba(255,255,255,0.85)" }}>
            "The moment you press the throttle, every mile of test track, every hour of engineering obsession—you feel it all at once."
          </blockquote>
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            <div style={{ width: 48, height: 48, borderRadius: "50%", overflow: "hidden", border: "1px solid rgba(255,255,255,0.2)" }}>
              <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80" alt="Driver" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            </div>
            <div>
              <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 600, fontSize: 14, letterSpacing: 2 }}>HANS MÜLLER</div>
              <div className="overline" style={{ fontSize: 9, marginTop: 2 }}>BMW M Sport Driver, 2024</div>
            </div>
          </div>
        </div>

        {/* Floating car */}
        <motion.div
          initial={{ opacity: 0, x: 80 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 1.2 }}
          style={{ position: "absolute", right: "3vw", bottom: 0, width: "45vw", maxWidth: 700 }}
          className="float"
        >
          <img
            src="https://images.unsplash.com/photo-1623005329892-a8c84b479870?w=900&q=80"
            alt="BMW"
            style={{ width: "100%", objectFit: "cover", filter: "brightness(0.6)" }}
          />
        </motion.div>
      </section>

      {/* ─── SPECS CARDS ─── */}
      <section style={{ padding: "0 8vw 140px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 0, border: "1px solid rgba(255,255,255,0.08)" }}>
          {[
            { icon: "⚙️", title: "Twin-Turbo Engine", desc: "Unleashing 503 HP of pure engineering fury" },
            { icon: "🏁", title: "Adaptive M Sport", desc: "Suspension that reads every curve in the road" },
            { icon: "🔊", title: "Sound Design", desc: "An exhaust note tuned like a musical instrument" },
            { icon: "🌿", title: "Efficient Dynamics", desc: "High performance. Low emissions. No compromise." },
          ].map((item, i) => (
            <motion.div
              key={i} className="spec-card"
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: i * 0.1 }}
              style={{ borderRight: i < 3 ? "1px solid rgba(255,255,255,0.08)" : "none", borderTop: "none" }}
            >
              <div style={{ fontSize: 28, marginBottom: 24 }}>{item.icon}</div>
              <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 600, fontSize: 16, letterSpacing: 2, textTransform: "uppercase", marginBottom: 16 }}>{item.title}</div>
              <p style={{ color: "rgba(255,255,255,0.4)", lineHeight: 1.7, fontSize: 15 }}>{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section id="contact" style={{ position: "relative", overflow: "hidden" }}>
        <img
          src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1800&q=80"
          alt="BMW showroom"
          style={{ width: "100%", height: "600px", objectFit: "cover", objectPosition: "center 40%", filter: "brightness(0.2)" }}
        />
        <div style={{
          position: "absolute", inset: 0,
          display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
          textAlign: "center", padding: "0 20px",
          background: "linear-gradient(to bottom, rgba(8,8,8,0.3), rgba(8,8,8,0.7))"
        }}>
          <motion.div
            initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.9 }}
          >
            <div className="overline" style={{ marginBottom: 24 }}>Visit Our Showroom</div>
            <h2 className="section-title" style={{ marginBottom: 24, maxWidth: 640 }}>
              Experience the Legend.<br /><em style={{ fontStyle: "italic" }}>In Person.</em>
            </h2>
            <p style={{ color: "rgba(255,255,255,0.5)", fontSize: 17, maxWidth: 480, marginBottom: 56, lineHeight: 1.8 }}>
              Schedule a private viewing. Our specialists are ready to guide you through every detail of your perfect machine.
            </p>
            <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
              <a href="#" className="btn-primary">Book a Private Viewing</a>
              <a href="#" className="btn-outline">Call +49 89 382 0</a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ─── FOOTER ─── */}
      <footer style={{
        padding: "60px 8vw 40px",
        borderTop: "1px solid rgba(255,255,255,0.06)",
        background: "#080808",
      }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 40, flexWrap: "wrap", gap: 24 }}>
          <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: 28, letterSpacing: 8 }}>BMW</div>
          <div style={{ display: "flex", gap: 32 }}>
            {["Privacy", "Imprint", "Cookies", "Careers"].map(l => (
              <span key={l} className="nav-link" style={{ fontSize: 11 }}>{l}</span>
            ))}
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16 }}>
          <p style={{ color: "rgba(255,255,255,0.2)", fontSize: 13, fontFamily: "'Barlow Condensed', sans-serif", letterSpacing: 1 }}>
            © 2025 Bayerische Motoren Werke AG. All rights reserved.
          </p>
          <p style={{ color: "rgba(255,255,255,0.15)", fontSize: 12, fontFamily: "'Barlow Condensed', sans-serif", letterSpacing: 1, fontStyle: "italic" }}>
            Freude am Fahren.
          </p>
        </div>
      </footer>
    </div>
  );
}