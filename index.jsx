import { useState, useEffect, useRef } from "react";

const timelineData = [
  {
    year: "1871",
    era: "Era Kolonial",
    title: "Observatorium Bosscha Didirikan",
    description:
      "Observatorium Bosscha di Lembang, Jawa Barat, didirikan sebagai pusat pengamatan bintang pertama di Asia Tenggara. Bosscha menjadi tonggak penting ilmu astronomi di Indonesia dan hingga kini masih aktif beroperasi.",
    icon: "✦",
    color: "#8B5E3C",
    highlight: "Astronomi",
  },
  {
    year: "1945",
    era: "Era Kemerdekaan",
    title: "LAPAN & Riset Nasional Dimulai",
    description:
      "Pasca kemerdekaan, Indonesia mulai membangun fondasi lembaga riset nasional. Pemerintah membentuk berbagai badan penelitian demi mengembangkan ilmu pengetahuan dan teknologi secara mandiri.",
    icon: "★",
    color: "#C4862A",
    highlight: "Kelembagaan",
  },
  {
    year: "1958",
    era: "Era Pembangunan",
    title: "BATAN — Tenaga Nuklir Indonesia",
    description:
      "Badan Tenaga Nuklir Nasional (BATAN) didirikan, menjadikan Indonesia salah satu negara pertama di Asia yang mengembangkan teknologi nuklir untuk tujuan damai, termasuk reaktor nuklir pertama di Asia Tenggara.",
    icon: "⚛",
    color: "#6B7F3A",
    highlight: "Nuklir",
  },
  {
    year: "1976",
    era: "Era Teknologi Luar Angkasa",
    title: "Satelit PALAPA — Kebanggaan Nusantara",
    description:
      "Indonesia menjadi negara berkembang pertama di dunia yang memiliki sistem satelit komunikasi domestik sendiri. Satelit Palapa menghubungkan ribuan pulau Indonesia dari Sabang sampai Merauke.",
    icon: "◎",
    color: "#2A6BC4",
    highlight: "Komunikasi",
  },
  {
    year: "1995",
    era: "Era Industri Dirgantara",
    title: "Pesawat N250 — Karya Anak Bangsa",
    description:
      "IPTN (kini PT DI) meluncurkan N250, pesawat turboprop pertama buatan Indonesia rancangan B.J. Habibie. Ini merupakan bukti kemampuan rekayasa teknologi tinggi putra-putri Indonesia.",
    icon: "✈",
    color: "#7B3AC4",
    highlight: "Dirgantara",
  },
  {
    year: "2007",
    era: "Era Digital",
    title: "Indonesia Memasuki Era Internet Massal",
    description:
      "Penetrasi internet meluas ke seluruh pelosok Indonesia. Lahirnya startup teknologi lokal menandai babak baru inovasi digital, memicu pertumbuhan ekonomi digital yang kini menjadi terbesar di Asia Tenggara.",
    icon: "◈",
    color: "#C4392A",
    highlight: "Digital",
  },
  {
    year: "2019",
    era: "Era Modern",
    title: "Vaksin Merah Putih & Bioteknologi",
    description:
      "Indonesia mengembangkan vaksin Merah Putih secara mandiri, menunjukkan kemajuan pesat di bidang bioteknologi dan farmasi. Riset genomik dan bioinformatika kian berkembang di berbagai institusi nasional.",
    icon: "⬡",
    color: "#2AC48A",
    highlight: "Bioteknologi",
  },
];

const tokohData = [
  {
    name: "B.J. Habibie",
    role: "Bapak Teknologi Indonesia",
    contribution: "Rekayasa pesawat terbang, crack propagation theory",
    years: "1936–2019",
    icon: "✦",
  },
  {
    name: "R.A. Kartini",
    role: "Pelopor Emansipasi & Pendidikan",
    contribution: "Mendorong pendidikan sains bagi perempuan Indonesia",
    years: "1879–1904",
    icon: "★",
  },
  {
    name: "Tjokorda Raka Sukawati",
    role: "Penemu Teknologi Sosrobahu",
    contribution: "Teknologi konstruksi Sosrobahu yang dipakai di seluruh dunia",
    years: "1931–2012",
    icon: "◎",
  },
  {
    name: "Yogi Ahmad Erlangga",
    role: "Matematikawan Indonesia",
    contribution: "Memecahkan persamaan Helmholtz yang 30 tahun tak terpecahkan",
    years: "1974–sekarang",
    icon: "⬡",
  },
];

function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, inView];
}

function AnimatedSection({ children, delay = 0, className = "" }) {
  const [ref, inView] = useInView();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0px)" : "translateY(40px)",
        transition: `opacity 0.8s ease ${delay}s, transform 0.8s ease ${delay}s`,
      }}
    >
      {children}
    </div>
  );
}

function Ornament({ size = 24, color = "#C4862A" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M12 2L14 9H21L15.5 13.5L17.5 21L12 16.5L6.5 21L8.5 13.5L3 9H10L12 2Z" fill={color} opacity="0.8" />
    </svg>
  );
}

function NavBar({ activeSection, setActiveSection }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const navItems = ["Beranda", "Linimasa", "Tokoh", "Pencapaian"];
  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000,
      background: scrolled ? "rgba(251,246,236,0.96)" : "transparent",
      backdropFilter: scrolled ? "blur(12px)" : "none",
      borderBottom: scrolled ? "1px solid rgba(196,134,42,0.2)" : "none",
      transition: "all 0.4s ease",
      padding: "0 5%",
    }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", height: 72 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <Ornament size={20} color="#8B5E3C" />
          <span style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: 17, color: "#3D2B1F", letterSpacing: "0.02em" }}>
            IPTEK Nusantara
          </span>
        </div>
        <div style={{ display: "flex", gap: 32 }}>
          {navItems.map((item) => (
            <button key={item} onClick={() => setActiveSection(item)}
              style={{
                background: "none", border: "none", cursor: "pointer",
                fontFamily: "'Cormorant Garamond', serif", fontSize: 15, fontWeight: 600,
                color: activeSection === item ? "#C4862A" : "#5D4037",
                letterSpacing: "0.08em", textTransform: "uppercase",
                borderBottom: activeSection === item ? "1.5px solid #C4862A" : "1.5px solid transparent",
                paddingBottom: 2, transition: "all 0.3s ease",
              }}>
              {item}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}

function HeroSection() {
  const [loaded, setLoaded] = useState(false);
  useEffect(() => { setTimeout(() => setLoaded(true), 100); }, []);
  return (
    <section style={{
      minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center",
      background: "linear-gradient(160deg, #FBF6EC 0%, #F5E9C8 40%, #EDD89A 100%)",
      position: "relative", overflow: "hidden",
    }}>
      {/* Decorative background patterns */}
      <div style={{ position: "absolute", inset: 0, opacity: 0.05 }}>
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="batik" x="0" y="0" width="60" height="60" patternUnits="userSpaceOnUse">
              <circle cx="30" cy="30" r="2" fill="#8B5E3C" />
              <path d="M0 30 Q15 15 30 30 Q45 45 60 30" stroke="#C4862A" strokeWidth="0.5" fill="none" />
              <path d="M30 0 Q45 15 30 30 Q15 45 30 60" stroke="#8B5E3C" strokeWidth="0.5" fill="none" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#batik)" />
        </svg>
      </div>

      {/* Left decorative line */}
      <div style={{
        position: "absolute", left: "6%", top: "15%", bottom: "15%",
        width: 1, background: "linear-gradient(to bottom, transparent, #C4862A60, transparent)",
      }} />
      <div style={{
        position: "absolute", right: "6%", top: "15%", bottom: "15%",
        width: 1, background: "linear-gradient(to bottom, transparent, #C4862A60, transparent)",
      }} />

      <div style={{ textAlign: "center", maxWidth: 800, padding: "0 5%", position: "relative" }}>
        <div style={{
          opacity: loaded ? 1 : 0, transform: loaded ? "translateY(0)" : "translateY(20px)",
          transition: "all 1.2s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
        }}>
          <div style={{ display: "flex", justifyContent: "center", gap: 16, marginBottom: 28 }}>
            <Ornament size={18} color="#C4862A" />
            <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 13, letterSpacing: "0.25em", textTransform: "uppercase", color: "#8B5E3C", fontWeight: 600 }}>
              Warisan Pengetahuan Bangsa
            </span>
            <Ornament size={18} color="#C4862A" />
          </div>

          <h1 style={{
            fontFamily: "'Playfair Display', serif", fontSize: "clamp(44px, 7vw, 82px)",
            fontWeight: 800, color: "#2C1810", lineHeight: 1.1, marginBottom: 12,
            textShadow: "0 2px 40px rgba(196,134,42,0.15)",
          }}>
            Sejarah Ilmu Pengetahuan
          </h1>
          <h1 style={{
            fontFamily: "'Playfair Display', serif", fontSize: "clamp(44px, 7vw, 82px)",
            fontWeight: 400, fontStyle: "italic", color: "#C4862A", lineHeight: 1.1, marginBottom: 36,
          }}>
            & Teknologi Indonesia
          </h1>

          <p style={{
            fontFamily: "'Cormorant Garamond', serif", fontSize: 20, color: "#5D4037",
            lineHeight: 1.8, maxWidth: 580, margin: "0 auto 48px", fontWeight: 400,
          }}>
            Menelusuri perjalanan panjang inovasi dan penemuan yang membentuk
            identitas bangsa Indonesia sebagai pewaris peradaban yang agung.
          </p>

          <div style={{ display: "flex", gap: 20, justifyContent: "center", flexWrap: "wrap" }}>
            <button style={{
              background: "#2C1810", color: "#F5E9C8", border: "none", cursor: "pointer",
              padding: "14px 36px", fontFamily: "'Cormorant Garamond', serif",
              fontSize: 16, fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase",
              borderRadius: 2, transition: "all 0.3s ease",
            }}
              onMouseEnter={e => { e.target.style.background = "#C4862A"; }}
              onMouseLeave={e => { e.target.style.background = "#2C1810"; }}>
              Jelajahi Sejarah
            </button>
            <button style={{
              background: "transparent", color: "#2C1810",
              border: "1.5px solid #C4862A", cursor: "pointer",
              padding: "14px 36px", fontFamily: "'Cormorant Garamond', serif",
              fontSize: 16, fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase",
              borderRadius: 2, transition: "all 0.3s ease",
            }}>
              Tokoh Inspiratif
            </button>
          </div>
        </div>

        {/* Scroll indicator */}
        <div style={{
          position: "absolute", bottom: -120, left: "50%", transform: "translateX(-50%)",
          display: "flex", flexDirection: "column", alignItems: "center", gap: 8,
          opacity: loaded ? 1 : 0, transition: "opacity 1.5s ease 1s",
        }}>
          <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 12, color: "#8B5E3C", letterSpacing: "0.2em", textTransform: "uppercase" }}>Gulir</span>
          <div style={{ width: 1, height: 48, background: "linear-gradient(to bottom, #C4862A, transparent)", animation: "pulse 2s infinite" }} />
        </div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;0,800;1,400;1,700&family=Cormorant+Garamond:ital,wght@0,400;0,600;1,400;1,600&display=swap');
        @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.3} }
        @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-8px)} }
      `}</style>
    </section>
  );
}

function StatsBar() {
  const [ref, inView] = useInView();
  const stats = [
    { value: "150+", label: "Tahun Perjalanan IPTEK" },
    { value: "47", label: "Lembaga Riset Nasional" },
    { value: "1976", label: "Tahun Satelit Palapa" },
    { value: "N250", label: "Pesawat Karya Bangsa" },
  ];
  return (
    <div ref={ref} style={{
      background: "#2C1810", padding: "56px 5%",
    }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 40 }}>
        {stats.map((stat, i) => (
          <div key={i} style={{
            textAlign: "center",
            opacity: inView ? 1 : 0, transform: inView ? "translateY(0)" : "translateY(30px)",
            transition: `all 0.7s ease ${i * 0.15}s`,
          }}>
            <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 42, fontWeight: 800, color: "#C4862A", lineHeight: 1 }}>{stat.value}</div>
            <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 15, color: "#D4B896", marginTop: 8, letterSpacing: "0.08em" }}>{stat.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function TimelineSection() {
  const [active, setActive] = useState(null);
  return (
    <section style={{ background: "#FBF6EC", padding: "100px 5%" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <AnimatedSection>
          <div style={{ textAlign: "center", marginBottom: 72 }}>
            <div style={{ display: "flex", justifyContent: "center", gap: 12, marginBottom: 16 }}>
              <div style={{ width: 40, height: 1, background: "#C4862A", alignSelf: "center" }} />
              <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 13, letterSpacing: "0.25em", color: "#8B5E3C", textTransform: "uppercase", fontWeight: 600 }}>Kronik Bangsa</span>
              <div style={{ width: 40, height: 1, background: "#C4862A", alignSelf: "center" }} />
            </div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(32px, 4vw, 52px)", fontWeight: 700, color: "#2C1810", marginBottom: 16 }}>
              Linimasa Sejarah IPTEK
            </h2>
            <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 18, color: "#5D4037", maxWidth: 500, margin: "0 auto" }}>
              Dari observatorium pertama hingga era digital — perjalanan panjang inovasi Indonesia
            </p>
          </div>
        </AnimatedSection>

        {/* Timeline */}
        <div style={{ position: "relative" }}>
          {/* Center line */}
          <div style={{
            position: "absolute", left: "50%", top: 0, bottom: 0,
            width: 1, background: "linear-gradient(to bottom, transparent, #C4862A80 10%, #C4862A80 90%, transparent)",
            transform: "translateX(-50%)",
          }} />

          {timelineData.map((item, i) => {
            const isLeft = i % 2 === 0;
            return (
              <AnimatedSection key={i} delay={i * 0.1}>
                <div style={{
                  display: "grid", gridTemplateColumns: "1fr 60px 1fr",
                  marginBottom: 48, alignItems: "center",
                }}>
                  {/* Left content */}
                  <div style={{ gridColumn: isLeft ? 1 : 3, gridRow: 1, padding: isLeft ? "0 40px 0 0" : "0 0 0 40px", textAlign: isLeft ? "right" : "left" }}>
                    <div
                      onClick={() => setActive(active === i ? null : i)}
                      style={{
                        background: "#fff", border: `1px solid ${active === i ? item.color : "rgba(196,134,42,0.2)"}`,
                        borderRadius: 4, padding: "28px 32px", cursor: "pointer",
                        transition: "all 0.4s ease",
                        boxShadow: active === i ? `0 8px 40px ${item.color}25` : "0 2px 12px rgba(0,0,0,0.04)",
                        transform: active === i ? "scale(1.02)" : "scale(1)",
                      }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 10, justifyContent: isLeft ? "flex-end" : "flex-start", marginBottom: 8 }}>
                        <span style={{ background: `${item.color}15`, color: item.color, padding: "3px 10px", borderRadius: 2, fontFamily: "'Cormorant Garamond', serif", fontSize: 12, letterSpacing: "0.1em", fontWeight: 600 }}>{item.highlight}</span>
                      </div>
                      <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 13, color: "#8B5E3C", marginBottom: 6, letterSpacing: "0.05em" }}>{item.era}</div>
                      <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 20, fontWeight: 700, color: "#2C1810", marginBottom: 10, lineHeight: 1.3 }}>{item.title}</h3>
                      <div style={{
                        maxHeight: active === i ? 200 : 0, overflow: "hidden",
                        transition: "max-height 0.5s ease",
                      }}>
                        <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 16, color: "#5D4037", lineHeight: 1.7, marginTop: 8 }}>{item.description}</p>
                      </div>
                      <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 13, color: "#C4862A", marginTop: 10 }}>
                        {active === i ? "Tutup ↑" : "Baca selengkapnya ↓"}
                      </div>
                    </div>
                  </div>

                  {/* Center dot */}
                  <div style={{ gridColumn: 2, gridRow: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
                    <div style={{
                      width: 44, height: 44, borderRadius: "50%",
                      background: "#fff", border: `2px solid ${item.color}`,
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontSize: 18, transition: "all 0.3s ease",
                      boxShadow: `0 0 0 6px ${item.color}18`,
                    }}>{item.icon}</div>
                    <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 15, fontWeight: 700, color: item.color }}>{item.year}</div>
                  </div>

                  {/* Empty side */}
                  {isLeft && <div style={{ gridColumn: 3, gridRow: 1 }} />}
                  {!isLeft && <div style={{ gridColumn: 1, gridRow: 1 }} />}
                </div>
              </AnimatedSection>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function TokohSection() {
  return (
    <section style={{ background: "#F5E9C8", padding: "100px 5%" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <AnimatedSection>
          <div style={{ textAlign: "center", marginBottom: 64 }}>
            <div style={{ display: "flex", justifyContent: "center", gap: 12, marginBottom: 16 }}>
              <div style={{ width: 40, height: 1, background: "#C4862A", alignSelf: "center" }} />
              <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 13, letterSpacing: "0.25em", color: "#8B5E3C", textTransform: "uppercase", fontWeight: 600 }}>Pahlawan Sains</span>
              <div style={{ width: 40, height: 1, background: "#C4862A", alignSelf: "center" }} />
            </div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(32px, 4vw, 52px)", fontWeight: 700, color: "#2C1810" }}>
              Tokoh-Tokoh Inspiratif
            </h2>
          </div>
        </AnimatedSection>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 28 }}>
          {tokohData.map((tokoh, i) => (
            <AnimatedSection key={i} delay={i * 0.12}>
              <div style={{
                background: "#fff", borderRadius: 4, padding: "36px 28px",
                border: "1px solid rgba(196,134,42,0.2)",
                transition: "all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
                cursor: "default",
                position: "relative", overflow: "hidden",
              }}
                onMouseEnter={e => {
                  e.currentTarget.style.transform = "translateY(-6px)";
                  e.currentTarget.style.boxShadow = "0 20px 60px rgba(196,134,42,0.15)";
                  e.currentTarget.style.borderColor = "#C4862A";
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "none";
                  e.currentTarget.style.borderColor = "rgba(196,134,42,0.2)";
                }}>
                <div style={{
                  position: "absolute", top: 0, left: 0, right: 0, height: 3,
                  background: "linear-gradient(to right, #C4862A, #8B5E3C)",
                }} />
                <div style={{
                  width: 56, height: 56, borderRadius: "50%", background: "#FBF6EC",
                  border: "2px solid #C4862A", display: "flex", alignItems: "center",
                  justifyContent: "center", fontSize: 24, marginBottom: 20,
                }}>{tokoh.icon}</div>
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, fontWeight: 700, color: "#2C1810", marginBottom: 4 }}>{tokoh.name}</div>
                <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 14, color: "#C4862A", fontWeight: 600, letterSpacing: "0.05em", marginBottom: 12 }}>{tokoh.role}</div>
                <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 15, color: "#5D4037", lineHeight: 1.6, marginBottom: 16 }}>{tokoh.contribution}</div>
                <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 13, color: "#8B5E3C", borderTop: "1px solid rgba(196,134,42,0.15)", paddingTop: 12 }}>{tokoh.years}</div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}

function PencapaianSection() {
  const categories = [
    { title: "Riset & Sains", items: ["Reaktor nuklir pertama di ASEAN", "Pemetaan genom manusia Indonesia", "Riset kelautan terdepan di kawasan", "Matematika Helmholtz Erlangga"] },
    { title: "Teknologi Industri", items: ["Pesawat N250 buatan IPTN", "Kapal perang KRI produksi lokal", "Teknologi Sosrobahu untuk jalan layang", "Industri baja dan semen nasional"] },
    { title: "Komunikasi & Digital", items: ["Satelit Palapa generasi pertama", "Startup unicorn terbanyak ASEAN", "Ekosistem fintech terbesar Asia Tenggara", "Program 1 Juta Domain Indonesia"] },
    { title: "Kesehatan & Pangan", items: ["Vaksin Merah Putih mandiri", "Bibit unggul padi varietas nasional", "Produksi obat generik skala besar", "Teknologi pupuk berimbang Pusri"] },
  ];
  return (
    <section style={{ background: "#2C1810", padding: "100px 5%" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <AnimatedSection>
          <div style={{ textAlign: "center", marginBottom: 64 }}>
            <div style={{ display: "flex", justifyContent: "center", gap: 12, marginBottom: 16 }}>
              <div style={{ width: 40, height: 1, background: "#C4862A", alignSelf: "center" }} />
              <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 13, letterSpacing: "0.25em", color: "#D4B896", textTransform: "uppercase", fontWeight: 600 }}>Kebanggaan Nasional</span>
              <div style={{ width: 40, height: 1, background: "#C4862A", alignSelf: "center" }} />
            </div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(32px, 4vw, 52px)", fontWeight: 700, color: "#F5E9C8" }}>
              Pencapaian Bersejarah
            </h2>
          </div>
        </AnimatedSection>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 24 }}>
          {categories.map((cat, i) => (
            <AnimatedSection key={i} delay={i * 0.1}>
              <div style={{
                border: "1px solid rgba(196,134,42,0.25)", borderRadius: 4,
                padding: "32px 28px", transition: "all 0.4s ease",
              }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = "#C4862A"; e.currentTarget.style.background = "rgba(196,134,42,0.06)"; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(196,134,42,0.25)"; e.currentTarget.style.background = "transparent"; }}>
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 18, fontWeight: 700, color: "#C4862A", marginBottom: 20 }}>{cat.title}</div>
                {cat.items.map((item, j) => (
                  <div key={j} style={{ display: "flex", gap: 12, marginBottom: 14, alignItems: "flex-start" }}>
                    <div style={{ width: 5, height: 5, borderRadius: "50%", background: "#C4862A", marginTop: 7, flexShrink: 0 }} />
                    <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 15, color: "#D4B896", lineHeight: 1.5 }}>{item}</span>
                  </div>
                ))}
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer style={{ background: "#1A0E09", padding: "48px 5% 32px", textAlign: "center" }}>
      <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 12, marginBottom: 20 }}>
        <Ornament size={16} color="#C4862A" />
        <span style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: 16, color: "#D4B896" }}>IPTEK Nusantara</span>
        <Ornament size={16} color="#C4862A" />
      </div>
      <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 15, color: "#8B5E3C", lineHeight: 1.7, maxWidth: 480, margin: "0 auto 20px" }}>
        Mengabadikan warisan ilmu pengetahuan dan teknologi Indonesia untuk generasi yang akan datang.
      </p>
      <div style={{ width: 60, height: 1, background: "#C4862A40", margin: "20px auto" }} />
      <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 13, color: "#5D4037" }}>
        © 2024 Sejarah IPTEK Indonesia — Untuk Kejayaan Nusantara
      </p>
    </footer>
  );
}

export default function App() {
  const [activeSection, setActiveSection] = useState("Beranda");
  return (
    <div style={{ fontFamily: "'Cormorant Garamond', serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;0,800;1,400;1,700&family=Cormorant+Garamond:ital,wght@0,400;0,600;1,400;1,600&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: #FBF6EC; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: #FBF6EC; }
        ::-webkit-scrollbar-thumb { background: #C4862A60; border-radius: 3px; }
      `}</style>
      <NavBar activeSection={activeSection} setActiveSection={setActiveSection} />
      <HeroSection />
      <StatsBar />
      <TimelineSection />
      <TokohSection />
      <PencapaianSection />
      <Footer />
    </div>
  );
}
