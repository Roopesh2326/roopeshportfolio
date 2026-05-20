import { useState, useEffect, useRef } from "react";

const NAV_LINKS = ["About", "Skills", "Projects", "Services", "Contact"];

const SKILLS = [
  { name: "MongoDB", icon: "🍃", level: 90 },
  { name: "Express.js", icon: "⚡", level: 88 },
  { name: "React.js", icon: "⚛️", level: 92 },
  { name: "Node.js", icon: "🟢", level: 88 },
  { name: "JavaScript", icon: "𝐉𝐒", level: 93 },
  { name: "Java", icon: "☕", level: 80 },
  { name: "Python", icon: "🐍", level: 78 },
  { name: "REST APIs", icon: "🔗", level: 90 },
  { name: "JWT Auth", icon: "🔐", level: 85 },
  { name: "Inventory Systems", icon: "📦", level: 87 },
  { name: "Dashboard UI", icon: "📊", level: 89 },
];

const PROJECTS = [
  {
    id: 1,
    title: "Clinova",
    subtitle: "Digital Clinic & Pharmacy Management System",
    description:
      "A full-stack clinic and pharmacy operations platform enabling appointment scheduling, patient records, prescription tracking, inventory management, and billing — built for real-world healthcare workflows.",
    features: [
      "Patient record management & history",
      "Appointment scheduling with queue system",
      "Prescription & medication tracking",
      "Pharmacy inventory with low-stock alerts",
      "Role-based access (Doctor, Admin, Pharmacist)",
      "Dashboard analytics & reports",
    ],
    stack: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT", "Tailwind"],
    color: "#00d4aa",
    accent: "#00ffc8",
    emoji: "🏥",
    gradient: "from-emerald-500/20 to-teal-500/10",
  },
  {
    id: 2,
    title: "TradeFlow Platform",
    subtitle: "Stock Market & Investment Interface",
    description:
      "A sophisticated investment platform with real-time portfolio tracking, market data visualization, watchlists, and trade simulation — inspired by modern brokerage UX with a focus on clarity and speed.",
    features: [
      "Real-time portfolio P&L tracking",
      "Interactive candlestick charts",
      "Watchlist & market screener",
      "Paper trading simulation engine",
      "Order history & analytics",
      "Responsive mobile-first design",
    ],
    stack: ["React.js", "Node.js", "Express.js", "MongoDB", "Chart.js", "REST APIs"],
    color: "#6c63ff",
    accent: "#a78bfa",
    emoji: "📈",
    gradient: "from-violet-500/20 to-purple-500/10",
  },
  {
    id: 3,
    title: "NestFinder",
    subtitle: "Property Discovery & Rental Platform",
    description:
      "A modern property listing and rental platform with host/guest roles, listing management, geo-based search, booking flows, and rich property pages — a full-stack real estate marketplace.",
    features: [
      "Host & guest dual-role authentication",
      "Property listing with image uploads",
      "Location-based property search",
      "Booking & availability calendar",
      "Review and rating system",
      "Responsive map-integrated UI",
    ],
    stack: ["React.js", "Node.js", "Express.js", "MongoDB", "Cloudinary", "JWT"],
    color: "#f97316",
    accent: "#fb923c",
    emoji: "🏡",
    gradient: "from-orange-500/20 to-amber-500/10",
  },
  {
    id: 4,
    title: "SigmaAI Assistant",
    subtitle: "Conversational AI Web Application",
    description:
      "A full-stack AI chat application with multi-session conversation management, streaming responses, markdown rendering, and a clean minimal interface — powered by modern LLM APIs.",
    features: [
      "Multi-session chat management",
      "Streaming AI response rendering",
      "Markdown & code block support",
      "Conversation history persistence",
      "User authentication & profiles",
      "Dark/light mode toggle",
    ],
    stack: ["React.js", "Node.js", "Express.js", "MongoDB", "OpenAI API", "JWT"],
    color: "#0ea5e9",
    accent: "#38bdf8",
    emoji: "🤖",
    gradient: "from-sky-500/20 to-cyan-500/10",
  },
  {
    id: 5,
    title: "ConnectSpace",
    subtitle: "Real-Time Video Collaboration Platform",
    description:
      "A browser-based video conferencing and collaboration platform with rooms, real-time chat, screen sharing, and participant management — built with WebRTC and Socket.io for seamless peer connections.",
    features: [
      "WebRTC peer-to-peer video calls",
      "Room creation & join via link",
      "Real-time chat alongside video",
      "Screen sharing support",
      "Participant management controls",
      "Responsive across devices",
    ],
    stack: ["React.js", "Node.js", "Socket.io", "WebRTC", "Express.js", "MongoDB"],
    color: "#ec4899",
    accent: "#f472b6",
    emoji: "🎥",
    gradient: "from-pink-500/20 to-rose-500/10",
  },
  {
    id: 6,
    title: "StockPilot",
    subtitle: "Inventory & Queue Management System",
    description:
      "A smart inventory and operations platform for SMBs — covering stock management, supplier tracking, queue/token systems, and real-time dashboards to streamline business workflows end-to-end.",
    features: [
      "Real-time inventory tracking",
      "Token/queue management system",
      "Supplier & purchase order management",
      "Low-stock alerts & auto-reorder",
      "Analytics dashboard with charts",
      "Multi-user role permissions",
    ],
    stack: ["React.js", "Node.js", "Express.js", "MongoDB", "Socket.io", "JWT"],
    color: "#eab308",
    accent: "#fbbf24",
    emoji: "📦",
    gradient: "from-yellow-500/20 to-amber-500/10",
  },
];

const SERVICES = [
  {
    icon: "📊",
    title: "Custom Dashboard Development",
    desc: "Data-rich, interactive dashboards for business intelligence and real-time monitoring.",
  },
  {
    icon: "🏥",
    title: "Clinic & Pharmacy Systems",
    desc: "End-to-end digital solutions for healthcare — patient records, prescriptions, and inventory.",
  },
  {
    icon: "⚙️",
    title: "Business Workflow Automation",
    desc: "Streamline operations with automated workflows, queues, and smart system integrations.",
  },
  {
    icon: "🚀",
    title: "MERN Stack Web Apps",
    desc: "Scalable, production-ready full-stack applications built on MongoDB, Express, React, and Node.",
  },
];

function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, inView];
}

function AnimatedSection({ children, className = "", delay = 0 }) {
  const [ref, inView] = useInView();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(40px)",
        transition: `opacity 0.7s ease ${delay}s, transform 0.7s ease ${delay}s`,
      }}
    >
      {children}
    </div>
  );
}
//navbar function
function Navbar({ active }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);
  const scrollTo = (id) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };
  return (
    <nav
      style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        background: scrolled ? "rgba(5,8,15,0.92)" : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(255,255,255,0.06)" : "none",
        transition: "all 0.4s ease",
        padding: "0 2rem",
      }}
    >
      <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", height: 68 }}>
        <span style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: "1.35rem", letterSpacing: "-0.02em", color: "#fff" }}>
          RD<span style={{ color: "#00d4aa" }}>.</span>
        </span>
        {/* Desktop */}
        <div style={{ display: "flex", gap: "2.5rem" }} className="desk-nav">
          {NAV_LINKS.map((l) => (
            <button key={l} onClick={() => scrollTo(l)}
              style={{ background: "none", border: "none", color: active === l ? "#00d4aa" : "rgba(255,255,255,0.65)", fontFamily: "'DM Sans', sans-serif", fontSize: "0.9rem", fontWeight: 500, cursor: "pointer", letterSpacing: "0.02em", transition: "color 0.2s" }}
              onMouseEnter={e => e.target.style.color = "#00d4aa"}
              onMouseLeave={e => e.target.style.color = active === l ? "#00d4aa" : "rgba(255,255,255,0.65)"}
            >{l}</button>
          ))}
        </div>
        <button onClick={() => scrollTo("Contact")}
          style={{ background: "linear-gradient(135deg,#00d4aa,#00a88a)", border: "none", color: "#000", fontFamily: "'DM Sans', sans-serif", fontWeight: 700, fontSize: "0.85rem", padding: "0.5rem 1.25rem", borderRadius: 8, cursor: "pointer", letterSpacing: "0.02em" }}
          className="desk-nav"
        >Hire Me</button>
        {/* Mobile hamburger */}
        <button onClick={() => setMenuOpen(!menuOpen)} className="mob-nav"
          style={{ background: "none", border: "none", color: "#fff", fontSize: "1.5rem", cursor: "pointer" }}>
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>
      {menuOpen && (
        <div style={{ background: "rgba(5,8,15,0.97)", padding: "1rem 2rem 1.5rem", display: "flex", flexDirection: "column", gap: "1rem" }} className="mob-nav">
          {NAV_LINKS.map(l => (
            <button key={l} onClick={() => scrollTo(l)}
              style={{ background: "none", border: "none", color: "rgba(255,255,255,0.8)", fontFamily: "'DM Sans', sans-serif", fontSize: "1rem", fontWeight: 500, cursor: "pointer", textAlign: "left" }}>
              {l}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
}

function Hero() {
  const [typed, setTyped] = useState("");
  const titles = ["Full Stack Developer", "MERN Stack Engineer", "Software Engineer", "Systems Builder"];
  const titleIdx = useRef(0);
  const charIdx = useRef(0);
  const deleting = useRef(false);
  useEffect(() => {
    const interval = setInterval(() => {
      const cur = titles[titleIdx.current];
      if (!deleting.current) {
        setTyped(cur.slice(0, charIdx.current + 1));
        charIdx.current++;
        if (charIdx.current === cur.length) { deleting.current = true; }
      } else {
        setTyped(cur.slice(0, charIdx.current - 1));
        charIdx.current--;
        if (charIdx.current === 0) { deleting.current = false; titleIdx.current = (titleIdx.current + 1) % titles.length; }
      }
    }, 80);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="hero" style={{ minHeight: "100vh", display: "flex", alignItems: "center", position: "relative", overflow: "hidden", padding: "0 2rem" }}>
      {/* Ambient bg */}
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(0,212,170,0.12) 0%, transparent 70%), radial-gradient(ellipse 50% 40% at 80% 80%, rgba(108,99,255,0.1) 0%, transparent 60%)" }} />
      {/* Grid */}
      <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)", backgroundSize: "60px 60px", maskImage: "radial-gradient(ellipse at center, black 30%, transparent 80%)" }} />

      <div style={{ maxWidth: 1200, margin: "0 auto", width: "100%", paddingTop: 100 }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: "4rem", alignItems: "center" }}>
          <div>
            <AnimatedSection>
              <div style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", background: "rgba(0,212,170,0.1)", border: "1px solid rgba(0,212,170,0.25)", borderRadius: 100, padding: "0.35rem 1rem", marginBottom: "1.5rem" }}>
                <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#00d4aa", display: "inline-block", boxShadow: "0 0 8px #00d4aa", animation: "pulse 2s infinite" }} />
                <span style={{ color: "#00d4aa", fontFamily: "'DM Sans', sans-serif", fontSize: "0.8rem", fontWeight: 600, letterSpacing: "0.08em" }}>AVAILABLE FOR WORK</span>
              </div>
            </AnimatedSection>
            <AnimatedSection delay={0.1}>
              <h1 style={{ fontFamily: "'Syne', sans-serif", fontSize: "clamp(3rem,7vw,5.5rem)", fontWeight: 800, lineHeight: 1.05, letterSpacing: "-0.03em", color: "#fff", margin: "0 0 0.5rem" }}>
                Roopesh<br />
                <span style={{ background: "linear-gradient(135deg, #00d4aa, #6c63ff)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>Deep</span>
              </h1>
            </AnimatedSection>
            <AnimatedSection delay={0.2}>
              <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "clamp(1.1rem,2.5vw,1.5rem)", fontWeight: 500, color: "rgba(255,255,255,0.55)", marginBottom: "1.25rem", minHeight: "2rem" }}>
                <span style={{ color: "#00d4aa" }}>{typed}</span>
                <span style={{ animation: "blink 1s infinite", color: "#00d4aa" }}>|</span>
              </div>
            </AnimatedSection>
            <AnimatedSection delay={0.3}>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "clamp(1rem,1.8vw,1.15rem)", color: "rgba(255,255,255,0.5)", maxWidth: 520, lineHeight: 1.7, marginBottom: "2.5rem" }}>
                Building modern digital systems for clinics, pharmacies, and businesses. Turning complex workflows into clean, scalable web applications.
              </p>
            </AnimatedSection>
            <AnimatedSection delay={0.4}>
              <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
                <button onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
                  style={{ background: "linear-gradient(135deg,#00d4aa,#00a88a)", border: "none", color: "#000", fontFamily: "'DM Sans', sans-serif", fontWeight: 700, fontSize: "0.95rem", padding: "0.85rem 2rem", borderRadius: 10, cursor: "pointer", transition: "transform 0.2s, box-shadow 0.2s", boxShadow: "0 8px 30px rgba(0,212,170,0.3)" }}
                  onMouseEnter={e => { e.target.style.transform = "translateY(-2px)"; e.target.style.boxShadow = "0 12px 40px rgba(0,212,170,0.45)"; }}
                  onMouseLeave={e => { e.target.style.transform = "none"; e.target.style.boxShadow = "0 8px 30px rgba(0,212,170,0.3)"; }}>
                  View Projects →
                </button>
                <button onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
                  style={{ background: "transparent", border: "1px solid rgba(255,255,255,0.2)", color: "rgba(255,255,255,0.8)", fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: "0.95rem", padding: "0.85rem 2rem", borderRadius: 10, cursor: "pointer", transition: "all 0.2s", backdropFilter: "blur(10px)" }}
                  onMouseEnter={e => { e.target.style.borderColor = "rgba(255,255,255,0.5)"; e.target.style.color = "#fff"; }}
                  onMouseLeave={e => { e.target.style.borderColor = "rgba(255,255,255,0.2)"; e.target.style.color = "rgba(255,255,255,0.8)"; }}>
                  Get In Touch
                </button>
              </div>
            </AnimatedSection>
            <AnimatedSection delay={0.5}>
              <div style={{ display: "flex", gap: "2.5rem", marginTop: "3rem" }}>
                {[["6+", "Projects Built"], ["2+", "Years Learning"], ["100%", "Passion"]].map(([num, label]) => (
                  <div key={label}>
                    <div style={{ fontFamily: "'Syne', sans-serif", fontSize: "2rem", fontWeight: 800, color: "#00d4aa", lineHeight: 1 }}>{num}</div>
                    <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.8rem", color: "rgba(255,255,255,0.4)", marginTop: 4 }}>{label}</div>
                  </div>
                ))}
              </div>
            </AnimatedSection>
          </div>
          {/* Avatar card */}
        <AnimatedSection delay={0.3}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "1.5rem" }} className="hero-avatar">
            <div style={{ position: "relative", animation: "float 4s ease-in-out infinite" }}>
              <img
              src="/portfolio photo.png"
              alt="Roopesh Deep"
              style={{
                width: 280,
                height: 340,
                borderRadius: "20px",
                objectFit: "contain",
                display: "block",
              }}
            />
                  <div style={{ 
        position: "absolute", 
        inset: -2, 
        borderRadius: "20px",
        background: "linear-gradient(135deg,#00d4aa,#6c63ff)", 
        zIndex: -1, 
        opacity: 0.3, 
        filter: "blur(15px)" 
      }} />

    </div>
    <div style={{ display: "flex", flexDirection: "column", gap: "0.6rem", width: "100%" }}>
      {[["MERN Stack", "#00d4aa"], ["Full Stack", "#6c63ff"], ["Healthcare IT", "#f97316"]].map(([tag, color]) => (
        <div key={tag} style={{ background: `${color}15`, border: `1px solid ${color}30`, borderRadius: 8, padding: "0.4rem 1rem", textAlign: "center", fontFamily: "'DM Sans', sans-serif", fontSize: "0.8rem", fontWeight: 600, color, letterSpacing: "0.05em" }}>{tag}</div>
      ))}
    </div>
  </div>
</AnimatedSection>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" style={{ padding: "8rem 2rem", position: "relative" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <AnimatedSection>
          <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "1rem" }}>
            <div style={{ height: 1, width: 40, background: "#00d4aa" }} />
            <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.8rem", fontWeight: 700, color: "#00d4aa", letterSpacing: "0.15em" }}>ABOUT ME</span>
          </div>
          <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: "clamp(2rem,4vw,3rem)", fontWeight: 800, color: "#fff", letterSpacing: "-0.02em", marginBottom: "3rem" }}>
            Who I Am
          </h2>
        </AnimatedSection>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4rem", alignItems: "start" }}>
          <AnimatedSection delay={0.1}>
            <div>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "1.05rem", color: "rgba(255,255,255,0.65)", lineHeight: 1.85, marginBottom: "1.5rem" }}>
                I'm <strong style={{ color: "#fff" }}>Roopesh Deep</strong>, a BCA graduate currently pursuing my MCA, driven by a deep interest in building software that solves real, tangible problems — not just impressive demos.
              </p>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "1.05rem", color: "rgba(255,255,255,0.65)", lineHeight: 1.85, marginBottom: "1.5rem" }}>
                My focus is on <strong style={{ color: "#00d4aa" }}>scalable, production-ready systems</strong> — particularly in healthcare and business automation. I believe the best software is invisible: it just makes workflows faster, simpler, and more reliable.
              </p>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "1.05rem", color: "rgba(255,255,255,0.65)", lineHeight: 1.85 }}>
                I'm passionate about <strong style={{ color: "#fff" }}>startups, SaaS products, and workflow automation</strong> — and I'm always building something new to sharpen my craft.
              </p>
            </div>
          </AnimatedSection>
          <AnimatedSection delay={0.2}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
              {[
                { icon: "🎓", label: "Education", value: "BCA Graduate" },
                { icon: "📚", label: "Currently", value: "Pursuing MCA" },
                { icon: "🏙️", label: "Based In", value: "India" },
                { icon: "🚀", label: "Focus", value: "SaaS & Startups" },
                { icon: "💡", label: "Strength", value: "System Design" },
                { icon: "⚙️", label: "Passion", value: "Workflow Automation" },
              ].map(({ icon, label, value }) => (
                <div key={label} style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 12, padding: "1.25rem", transition: "all 0.2s" }}
                  onMouseEnter={e => { e.currentTarget.style.background = "rgba(0,212,170,0.06)"; e.currentTarget.style.borderColor = "rgba(0,212,170,0.2)"; }}
                  onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,255,255,0.03)"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.07)"; }}>
                  <div style={{ fontSize: "1.5rem", marginBottom: "0.5rem" }}>{icon}</div>
                  <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.75rem", color: "rgba(255,255,255,0.35)", letterSpacing: "0.08em", marginBottom: 4 }}>{label.toUpperCase()}</div>
                  <div style={{ fontFamily: "'Syne', sans-serif", fontSize: "0.9rem", fontWeight: 700, color: "#fff" }}>{value}</div>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" style={{ padding: "8rem 2rem", background: "rgba(255,255,255,0.015)", position: "relative" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <AnimatedSection>
          <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "1rem" }}>
            <div style={{ height: 1, width: 40, background: "#00d4aa" }} />
            <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.8rem", fontWeight: 700, color: "#00d4aa", letterSpacing: "0.15em" }}>SKILLS</span>
          </div>
          <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: "clamp(2rem,4vw,3rem)", fontWeight: 800, color: "#fff", letterSpacing: "-0.02em", marginBottom: "0.75rem" }}>Tech Stack</h2>
          <p style={{ fontFamily: "'DM Sans', sans-serif", color: "rgba(255,255,255,0.45)", marginBottom: "3rem", fontSize: "1rem" }}>Technologies I work with day-to-day</p>
        </AnimatedSection>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "1rem" }}>
          {SKILLS.map(({ name, icon, level }, i) => (
            <AnimatedSection key={name} delay={i * 0.05}>
              <SkillCard name={name} icon={icon} level={level} />
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}

function SkillCard({ name, icon, level }) {
  const [hovered, setHovered] = useState(false);
  const [ref, inView] = useInView();
  return (
    <div ref={ref}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{ background: hovered ? "rgba(0,212,170,0.06)" : "rgba(255,255,255,0.03)", border: `1px solid ${hovered ? "rgba(0,212,170,0.25)" : "rgba(255,255,255,0.07)"}`, borderRadius: 14, padding: "1.5rem", transition: "all 0.3s", cursor: "default" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
          <span style={{ fontSize: "1.4rem" }}>{icon}</span>
          <span style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 600, color: "#fff", fontSize: "0.95rem" }}>{name}</span>
        </div>
        <span style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, color: "#00d4aa", fontSize: "0.9rem" }}>{level}%</span>
      </div>
      <div style={{ background: "rgba(255,255,255,0.07)", borderRadius: 100, height: 4, overflow: "hidden" }}>
        <div style={{ height: "100%", borderRadius: 100, background: "linear-gradient(90deg,#00d4aa,#00a88a)", width: inView ? `${level}%` : "0%", transition: "width 1.2s ease 0.3s" }} />
      </div>
    </div>
  );
}

function Projects() {
  const [active, setActive] = useState(null);
  return (
    <section id="projects" style={{ padding: "8rem 2rem" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <AnimatedSection>
          <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "1rem" }}>
            <div style={{ height: 1, width: 40, background: "#00d4aa" }} />
            <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.8rem", fontWeight: 700, color: "#00d4aa", letterSpacing: "0.15em" }}>PROJECTS</span>
          </div>
          <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: "clamp(2rem,4vw,3rem)", fontWeight: 800, color: "#fff", letterSpacing: "-0.02em", marginBottom: "0.75rem" }}>Featured Work</h2>
          <p style={{ fontFamily: "'DM Sans', sans-serif", color: "rgba(255,255,255,0.45)", marginBottom: "3rem", fontSize: "1rem" }}>Real-world systems built end-to-end</p>
        </AnimatedSection>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(360px, 1fr))", gap: "1.5rem" }}>
          {PROJECTS.map((p, i) => (
            <AnimatedSection key={p.id} delay={i * 0.07}>
              <ProjectCard project={p} expanded={active === p.id} onToggle={() => setActive(active === p.id ? null : p.id)} />
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project, expanded, onToggle }) {
  const { title, subtitle, description, features, stack, color, emoji, gradient } = project;
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{ background: hovered ? `rgba(${hexToRgb(color)},0.06)` : "rgba(255,255,255,0.025)", border: `1px solid ${hovered ? `${color}40` : "rgba(255,255,255,0.07)"}`, borderRadius: 18, overflow: "hidden", transition: "all 0.35s", cursor: "default", display: "flex", flexDirection: "column" }}>
      {/* Card Header */}
      <div style={{ padding: "1.75rem 1.75rem 1.25rem", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: 0, right: 0, width: 120, height: 120, background: `radial-gradient(circle, ${color}20, transparent 70%)`, borderRadius: "0 18px 0 100%" }} />
        <div style={{ fontSize: "2.5rem", marginBottom: "1rem" }}>{emoji}</div>
        <h3 style={{ fontFamily: "'Syne', sans-serif", fontSize: "1.25rem", fontWeight: 800, color: "#fff", letterSpacing: "-0.01em", marginBottom: "0.25rem" }}>{title}</h3>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.8rem", color, fontWeight: 600, letterSpacing: "0.03em", marginBottom: "0.75rem" }}>{subtitle}</p>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.9rem", color: "rgba(255,255,255,0.5)", lineHeight: 1.65 }}>{description}</p>
      </div>
      {/* Features toggle */}
      <div style={{ padding: "0 1.75rem" }}>
        <button onClick={onToggle}
          style={{ background: "none", border: "none", color, fontFamily: "'DM Sans', sans-serif", fontSize: "0.8rem", fontWeight: 700, cursor: "pointer", padding: "0.5rem 0", letterSpacing: "0.05em", display: "flex", alignItems: "center", gap: "0.4rem" }}>
          {expanded ? "▲ Hide Features" : "▼ Show Features"}
        </button>
        {expanded && (
          <ul style={{ margin: "0.75rem 0 1rem", padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: "0.4rem" }}>
            {features.map(f => (
              <li key={f} style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.85rem", color: "rgba(255,255,255,0.6)", display: "flex", alignItems: "flex-start", gap: "0.5rem" }}>
                <span style={{ color, marginTop: 3 }}>✓</span>{f}
              </li>
            ))}
          </ul>
        )}
      </div>
      {/* Stack */}
      <div style={{ padding: "1rem 1.75rem", display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
        {stack.map(s => (
          <span key={s} style={{ background: `${color}12`, border: `1px solid ${color}25`, color, fontFamily: "'DM Sans', sans-serif", fontSize: "0.72rem", fontWeight: 600, padding: "0.25rem 0.65rem", borderRadius: 6, letterSpacing: "0.04em" }}>{s}</span>
        ))}
      </div>
      {/* Actions */}
      <div style={{ padding: "1rem 1.75rem 1.75rem", display: "flex", gap: "0.75rem", marginTop: "auto" }}>
        <button style={{ flex: 1, background: `linear-gradient(135deg, ${color}, ${color}cc)`, border: "none", color: "#000", fontFamily: "'DM Sans', sans-serif", fontWeight: 700, fontSize: "0.82rem", padding: "0.65rem", borderRadius: 9, cursor: "pointer", transition: "opacity 0.2s" }}
          onMouseEnter={e => e.target.style.opacity = 0.85}
          onMouseLeave={e => e.target.style.opacity = 1}>
          Live Demo →
        </button>
        <button style={{ flex: 1, background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.12)", color: "rgba(255,255,255,0.7)", fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: "0.82rem", padding: "0.65rem", borderRadius: 9, cursor: "pointer" }}>
          GitHub ↗
        </button>
      </div>
    </div>
  );
}

function hexToRgb(hex) {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `${r},${g},${b}`;
}

function Services() {
  return (
    <section id="services" style={{ padding: "8rem 2rem", background: "rgba(255,255,255,0.015)" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <AnimatedSection>
          <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "1rem" }}>
            <div style={{ height: 1, width: 40, background: "#00d4aa" }} />
            <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.8rem", fontWeight: 700, color: "#00d4aa", letterSpacing: "0.15em" }}>SERVICES</span>
          </div>
          <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: "clamp(2rem,4vw,3rem)", fontWeight: 800, color: "#fff", letterSpacing: "-0.02em", marginBottom: "0.75rem" }}>What I Build</h2>
          <p style={{ fontFamily: "'DM Sans', sans-serif", color: "rgba(255,255,255,0.45)", marginBottom: "3rem", fontSize: "1rem" }}>End-to-end solutions across key domains</p>
        </AnimatedSection>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: "1.25rem" }}>
          {SERVICES.map(({ icon, title, desc }, i) => (
            <AnimatedSection key={title} delay={i * 0.08}>
              <ServiceCard icon={icon} title={title} desc={desc} />
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceCard({ icon, title, desc }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
      style={{ background: hovered ? "rgba(0,212,170,0.06)" : "rgba(255,255,255,0.025)", border: `1px solid ${hovered ? "rgba(0,212,170,0.25)" : "rgba(255,255,255,0.07)"}`, borderRadius: 16, padding: "2rem", transition: "all 0.3s", transform: hovered ? "translateY(-4px)" : "none", cursor: "default" }}>
      <div style={{ fontSize: "2.2rem", marginBottom: "1.25rem" }}>{icon}</div>
      <h3 style={{ fontFamily: "'Syne', sans-serif", fontSize: "1rem", fontWeight: 700, color: "#fff", marginBottom: "0.75rem", lineHeight: 1.3 }}>{title}</h3>
      <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.88rem", color: "rgba(255,255,255,0.5)", lineHeight: 1.65 }}>{desc}</p>
    </div>
  );
}

function Contact() {
  return (
    <section id="contact" style={{ padding: "8rem 2rem" }}>
      <div style={{ maxWidth: 700, margin: "0 auto", textAlign: "center" }}>
        <AnimatedSection>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "1rem", marginBottom: "1rem" }}>
            <div style={{ height: 1, width: 40, background: "#00d4aa" }} />
            <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.8rem", fontWeight: 700, color: "#00d4aa", letterSpacing: "0.15em" }}>CONTACT</span>
            <div style={{ height: 1, width: 40, background: "#00d4aa" }} />
          </div>
          <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: "clamp(2rem,5vw,3.5rem)", fontWeight: 800, color: "#fff", letterSpacing: "-0.03em", marginBottom: "1.25rem", lineHeight: 1.1 }}>
            Let's Build<br /><span style={{ background: "linear-gradient(135deg,#00d4aa,#6c63ff)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>Something Great</span>
          </h2>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "1.05rem", color: "rgba(255,255,255,0.5)", lineHeight: 1.7, marginBottom: "3rem" }}>
            Have a project in mind or want to discuss opportunities? I'd love to hear from you — let's connect.
          </p>
        </AnimatedSection>
        <AnimatedSection delay={0.15}>
          <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
            <a href="mailto:roopeshdeep@email.com"
              style={{ display: "flex", alignItems: "center", gap: "0.6rem", background: "linear-gradient(135deg,#00d4aa,#00a88a)", color: "#000", fontFamily: "'DM Sans', sans-serif", fontWeight: 700, fontSize: "0.95rem", padding: "0.9rem 1.75rem", borderRadius: 11, textDecoration: "none", transition: "transform 0.2s, box-shadow 0.2s", boxShadow: "0 8px 30px rgba(0,212,170,0.3)" }}
              onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 14px 40px rgba(0,212,170,0.45)"; }}
              onMouseLeave={e => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "0 8px 30px rgba(0,212,170,0.3)"; }}>
              ✉️ Email Me
            </a>
            <a href="https://wa.me/91XXXXXXXXXX" target="_blank" rel="noopener noreferrer"
              style={{ display: "flex", alignItems: "center", gap: "0.6rem", background: "rgba(37,211,102,0.12)", border: "1px solid rgba(37,211,102,0.3)", color: "#25d366", fontFamily: "'DM Sans', sans-serif", fontWeight: 700, fontSize: "0.95rem", padding: "0.9rem 1.75rem", borderRadius: 11, textDecoration: "none", transition: "all 0.2s" }}
              onMouseEnter={e => { e.currentTarget.style.background = "rgba(37,211,102,0.2)"; }}
              onMouseLeave={e => { e.currentTarget.style.background = "rgba(37,211,102,0.12)"; }}>
              💬 WhatsApp
            </a>
            <a href="https://linkedin.com/in/roopeshdeep" target="_blank" rel="noopener noreferrer"
              style={{ display: "flex", alignItems: "center", gap: "0.6rem", background: "rgba(10,102,194,0.12)", border: "1px solid rgba(10,102,194,0.35)", color: "#0a66c2", fontFamily: "'DM Sans', sans-serif", fontWeight: 700, fontSize: "0.95rem", padding: "0.9rem 1.75rem", borderRadius: 11, textDecoration: "none", transition: "all 0.2s" }}
              onMouseEnter={e => { e.currentTarget.style.background = "rgba(10,102,194,0.22)"; }}
              onMouseLeave={e => { e.currentTarget.style.background = "rgba(10,102,194,0.12)"; }}>
              🔗 LinkedIn
            </a>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer style={{ padding: "2.5rem 2rem", borderTop: "1px solid rgba(255,255,255,0.06)", textAlign: "center" }}>
      <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.88rem", color: "rgba(255,255,255,0.3)" }}>
        Built with <span style={{ color: "#ef4444" }}>♥</span> by{" "}
        <span style={{ color: "#fff", fontWeight: 600 }}>Roopesh Deep</span> @{" "}
        <a href="https://yourcompany.com" target="_blank" rel="noopener noreferrer" style={{ color: "#00d4aa", textDecoration: "none", fontWeight: 600, transition: "color 0.2s" }} onMouseEnter={e => e.target.style.color = "#00ffc8"} onMouseLeave={e => e.target.style.color = "#00d4aa"}>
          Velrix
        </a>
      </p>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@400;500;600;700&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        body { background: #05080f; color: #fff; }
        @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-14px)} }
        @keyframes pulse { 0%,100%{opacity:1;box-shadow:0 0 6px #00d4aa} 50%{opacity:0.5;box-shadow:0 0 14px #00d4aa} }
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }
        .desk-nav { display: flex !important; }
        .mob-nav { display: none !important; }
        @media (max-width: 900px) {
          .desk-nav { display: none !important; }
          .mob-nav { display: flex !important; }
          .hero-avatar { display: none !important; }
        }
        @media (max-width: 640px) {
          section { padding-left: 1rem !important; padding-right: 1rem !important; }
        }
      `}</style>
      <div style={{ background: "#05080f", minHeight: "100vh" }}>
        <Navbar />
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Services />
        <Contact />
        <Footer />
      </div>
    </>
  );
}