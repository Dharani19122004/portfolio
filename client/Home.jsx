import { useState, useEffect, useRef } from "react";

const NAV_LINKS = ["About", "Skills", "Projects", "Achievements", "Contact"];

const SKILLS = {
  Programming: ["C", "C++", "Java", "Python"],
  Web: ["HTML", "CSS", "JavaScript", "React", "Node.js"],
  Database: ["MongoDB"],
  Tools: ["VS Code", "Git"],
};

const SKILL_COLORS = {
  Programming: { bg: "#1a1a2e", accent: "#e94560" },
  Web: { bg: "#16213e", accent: "#0f3460" },
  Database: { bg: "#0f3460", accent: "#533483" },
  Tools: { bg: "#533483", accent: "#e94560" },
};

export default function Portfolio() {
  const [activeSection, setActiveSection] = useState("About");
  const [menuOpen, setMenuOpen] = useState(false);
  const [typed, setTyped] = useState("");
  const [visible, setVisible] = useState({});
  const sectionRefs = useRef({});

  const roles = [
    "Full Stack Developer",
    "MERN Stack Developer",
    "MCA Student",
    "Problem Solver",
  ];
  const roleRef = useRef(0);
  const charRef = useRef(0);
  const deletingRef = useRef(false);

  useEffect(() => {
    let timeout;
    const tick = () => {
      const current = roles[roleRef.current];
      if (!deletingRef.current) {
        setTyped(current.slice(0, charRef.current + 1));
        charRef.current++;
        if (charRef.current === current.length) {
          deletingRef.current = true;
          timeout = setTimeout(tick, 1800);
          return;
        }
      } else {
        setTyped(current.slice(0, charRef.current - 1));
        charRef.current--;
        if (charRef.current === 0) {
          deletingRef.current = false;
          roleRef.current = (roleRef.current + 1) % roles.length;
        }
      }
      timeout = setTimeout(tick, deletingRef.current ? 60 : 90);
    };
    timeout = setTimeout(tick, 400);
    return () => clearTimeout(timeout);
  }, []);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setVisible((v) => ({ ...v, [e.target.id]: true }));
            setActiveSection(
              e.target.id.charAt(0).toUpperCase() + e.target.id.slice(1),
            );
          }
        });
      },
      { threshold: 0.3 },
    );
    Object.values(sectionRefs.current).forEach((el) => el && obs.observe(el));
    return () => obs.disconnect();
  }, []);

  const scrollTo = (id) => {
    document
      .getElementById(id.toLowerCase())
      ?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  const fadeIn = (id, delay = 0) => ({
    opacity: visible[id] ? 1 : 0,
    transform: visible[id] ? "translateY(0)" : "translateY(32px)",
    transition: `opacity 0.6s ease ${delay}s, transform 0.6s ease ${delay}s`,
  });

  const setRef = (id) => (el) => {
    sectionRefs.current[id] = el;
  };

  return (
    <div
      style={{
        fontFamily: "'Syne', 'Space Grotesk', sans-serif",
        background: "#0a0a0f",
        color: "#e8e4dc",
        minHeight: "100vh",
        overflowX: "hidden",
      }}
    >
      <link
        href="https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Mono:ital,wght@0,300;0,400;1,300&display=swap"
        rel="stylesheet"
      />

      {/* NAV */}
      <nav
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          background: "rgba(10,10,15,0.85)",
          backdropFilter: "blur(12px)",
          borderBottom: "1px solid rgba(233,69,96,0.15)",
          padding: "0 2rem",
          height: "60px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <span
          style={{
            fontWeight: 800,
            fontSize: "1.2rem",
            letterSpacing: "0.05em",
            color: "#e94560",
          }}
        >
          D<span style={{ color: "#e8e4dc" }}>harani</span>
        </span>
        <div
          style={{ display: "flex", gap: "2rem" }}
          className="d-none d-md-flex"
        >
          {NAV_LINKS.map((n) => (
            <button
              key={n}
              onClick={() => scrollTo(n)}
              style={{
                background: "none",
                border: "none",
                color: activeSection === n ? "#e94560" : "#9e9e9e",
                fontFamily: "inherit",
                fontWeight: 600,
                fontSize: "0.85rem",
                letterSpacing: "0.08em",
                cursor: "pointer",
                textTransform: "uppercase",
                transition: "color 0.2s",
                padding: "0",
              }}
            >
              {n}
            </button>
          ))}
        </div>
        <button
          className="d-md-none"
          onClick={() => setMenuOpen(!menuOpen)}
          style={{
            background: "none",
            border: "none",
            color: "#e8e4dc",
            fontSize: "1.5rem",
            cursor: "pointer",
            padding: 0,
          }}
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </nav>

      {menuOpen && (
        <div
          style={{
            position: "fixed",
            top: "60px",
            left: 0,
            right: 0,
            zIndex: 99,
            background: "#0d0d16",
            padding: "1.5rem",
            display: "flex",
            flexDirection: "column",
            gap: "1.2rem",
            borderBottom: "1px solid rgba(233,69,96,0.2)",
          }}
        >
          {NAV_LINKS.map((n) => (
            <button
              key={n}
              onClick={() => scrollTo(n)}
              style={{
                background: "none",
                border: "none",
                color: activeSection === n ? "#e94560" : "#9e9e9e",
                fontFamily: "inherit",
                fontWeight: 600,
                fontSize: "1rem",
                letterSpacing: "0.08em",
                cursor: "pointer",
                textTransform: "uppercase",
                textAlign: "left",
              }}
            >
              {n}
            </button>
          ))}
        </div>
      )}

      {/* HERO */}
      <section
        id="about"
        ref={setRef("about")}
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          padding: "80px 2rem 4rem",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: "10%",
            right: "-5%",
            width: "500px",
            height: "500px",
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(233,69,96,0.08) 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: "5%",
            left: "-10%",
            width: "400px",
            height: "400px",
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(83,52,131,0.1) 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />

        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-7" style={{ ...fadeIn("about", 0.1) }}>
              <p
                style={{
                  fontFamily: "'DM Mono', monospace",
                  fontSize: "0.8rem",
                  letterSpacing: "0.2em",
                  color: "#e94560",
                  textTransform: "uppercase",
                  marginBottom: "1rem",
                }}
              >
                &lt; Hello, World /&gt;
              </p>
              <h1
                style={{
                  fontWeight: 800,
                  fontSize: "clamp(2.8rem, 7vw, 5rem)",
                  lineHeight: 1.05,
                  marginBottom: "0.5rem",
                }}
              >
                I'm <span style={{ color: "#e94560" }}>Dharani</span>
              </h1>
              <div style={{ height: "2.8rem", marginBottom: "1.5rem" }}>
                <span
                  style={{
                    fontFamily: "'DM Mono', monospace",
                    fontSize: "clamp(1rem, 2.5vw, 1.4rem)",
                    color: "#9e9e9e",
                  }}
                >
                  {typed}
                  <span
                    style={{
                      color: "#e94560",
                      animation: "blink 1s step-end infinite",
                    }}
                  >
                    |
                  </span>
                </span>
              </div>
              <p
                style={{
                  fontSize: "1.05rem",
                  color: "#9e9e9e",
                  lineHeight: 1.8,
                  maxWidth: "540px",
                  marginBottom: "2.5rem",
                }}
              >
                Motivated Computer Science graduate pursuing MCA at Pondicherry
                Technology University. Passionate about crafting seamless web
                experiences and turning ideas into full-stack realities.
              </p>
              <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
                <button
                  onClick={() => scrollTo("Projects")}
                  style={{
                    background: "#e94560",
                    border: "none",
                    color: "#fff",
                    fontFamily: "inherit",
                    fontWeight: 700,
                    fontSize: "0.85rem",
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    padding: "0.8rem 2rem",
                    borderRadius: "4px",
                    cursor: "pointer",
                    transition: "transform 0.15s, box-shadow 0.15s",
                    boxShadow: "0 0 20px rgba(233,69,96,0.3)",
                  }}
                  onMouseEnter={(e) =>
                    (e.target.style.transform = "translateY(-2px)")
                  }
                  onMouseLeave={(e) =>
                    (e.target.style.transform = "translateY(0)")
                  }
                >
                  View Projects
                </button>
                <button
                  onClick={() => scrollTo("Contact")}
                  style={{
                    background: "transparent",
                    border: "1.5px solid rgba(233,69,96,0.4)",
                    color: "#e8e4dc",
                    fontFamily: "inherit",
                    fontWeight: 700,
                    fontSize: "0.85rem",
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    padding: "0.8rem 2rem",
                    borderRadius: "4px",
                    cursor: "pointer",
                    transition: "border-color 0.2s",
                  }}
                  onMouseEnter={(e) => (e.target.style.borderColor = "#e94560")}
                  onMouseLeave={(e) =>
                    (e.target.style.borderColor = "rgba(233,69,96,0.4)")
                  }
                >
                  Get In Touch
                </button>
              </div>
              <div
                style={{ display: "flex", gap: "1.5rem", marginTop: "2.5rem" }}
              >
                {[
                  {
                    label: "GitHub",
                    url: "https://github.com/Dharani19122004",
                    icon: "⬡",
                  },
                  {
                    label: "LinkedIn",
                    url: "https://www.linkedin.com/in/dharani-s-7b71672b2/",
                    icon: "⬡",
                  },
                ].map(({ label, url }) => (
                  <a
                    key={label}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      fontFamily: "'DM Mono', monospace",
                      fontSize: "0.75rem",
                      color: "#9e9e9e",
                      textDecoration: "none",
                      borderBottom: "1px solid rgba(233,69,96,0.3)",
                      paddingBottom: "2px",
                      transition: "color 0.2s",
                    }}
                    onMouseEnter={(e) => (e.target.style.color = "#e94560")}
                    onMouseLeave={(e) => (e.target.style.color = "#9e9e9e")}
                  >
                    {label} ↗
                  </a>
                ))}
              </div>
            </div>

            <div
              className="col-lg-5 d-none d-lg-flex justify-content-center"
              style={{ ...fadeIn("about", 0.4) }}
            >
              <div
                style={{
                  position: "relative",
                  width: "280px",
                  height: "280px",
                }}
              >
                <div
                  style={{
                    width: "100%",
                    height: "100%",
                    borderRadius: "50%",
                    background:
                      "linear-gradient(135deg, #e94560 0%, #533483 100%)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "6rem",
                    fontWeight: 800,
                    color: "rgba(255,255,255,0.9)",
                  }}
                >
                  D
                </div>
                <div
                  style={{
                    position: "absolute",
                    inset: "-12px",
                    borderRadius: "50%",
                    border: "1.5px dashed rgba(233,69,96,0.3)",
                    animation: "spin 20s linear infinite",
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    inset: "-24px",
                    borderRadius: "50%",
                    border: "1px dashed rgba(83,52,131,0.2)",
                    animation: "spin 30s linear infinite reverse",
                  }}
                />
              </div>
            </div>
          </div>
        </div>

        <style>{`
          @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }
          @keyframes spin { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
        `}</style>
      </section>

      {/* SKILLS */}
      <section
        id="skills"
        ref={setRef("skills")}
        style={{
          padding: "6rem 2rem",
          background: "#0d0d16",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: "1px",
            background:
              "linear-gradient(90deg, transparent, #e94560, transparent)",
          }}
        />
        <div className="container">
          <div style={{ ...fadeIn("skills", 0) }}>
            <p
              style={{
                fontFamily: "'DM Mono', monospace",
                fontSize: "0.75rem",
                letterSpacing: "0.2em",
                color: "#e94560",
                textTransform: "uppercase",
                marginBottom: "0.5rem",
              }}
            >
              02. Skills
            </p>
            <h2
              style={{
                fontWeight: 800,
                fontSize: "clamp(2rem, 5vw, 3rem)",
                marginBottom: "3rem",
              }}
            >
              What I <span style={{ color: "#e94560" }}>Work With</span>
            </h2>
          </div>
          <div className="row g-4">
            {Object.entries(SKILLS).map(([cat, skills], i) => (
              <div
                key={cat}
                className="col-md-6"
                style={{ ...fadeIn("skills", i * 0.1) }}
              >
                <div
                  style={{
                    background: "#13131e",
                    border: "1px solid rgba(233,69,96,0.1)",
                    borderRadius: "8px",
                    padding: "1.8rem",
                    height: "100%",
                    transition: "border-color 0.3s, transform 0.3s",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = "rgba(233,69,96,0.4)";
                    e.currentTarget.style.transform = "translateY(-4px)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = "rgba(233,69,96,0.1)";
                    e.currentTarget.style.transform = "translateY(0)";
                  }}
                >
                  <h3
                    style={{
                      fontWeight: 700,
                      fontSize: "0.85rem",
                      letterSpacing: "0.12em",
                      textTransform: "uppercase",
                      color: "#e94560",
                      marginBottom: "1.2rem",
                      fontFamily: "'DM Mono', monospace",
                    }}
                  >
                    {cat}
                  </h3>
                  <div
                    style={{ display: "flex", flexWrap: "wrap", gap: "0.6rem" }}
                  >
                    {skills.map((s) => (
                      <span
                        key={s}
                        style={{
                          background: "rgba(233,69,96,0.08)",
                          border: "1px solid rgba(233,69,96,0.2)",
                          color: "#e8e4dc",
                          fontSize: "0.85rem",
                          fontWeight: 600,
                          padding: "0.35rem 0.8rem",
                          borderRadius: "4px",
                          letterSpacing: "0.03em",
                        }}
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Education */}
          <div style={{ marginTop: "4rem", ...fadeIn("skills", 0.4) }}>
            <p
              style={{
                fontFamily: "'DM Mono', monospace",
                fontSize: "0.75rem",
                letterSpacing: "0.2em",
                color: "#e94560",
                textTransform: "uppercase",
                marginBottom: "0.5rem",
              }}
            >
              Education
            </p>
            <h2
              style={{
                fontWeight: 800,
                fontSize: "clamp(1.6rem, 4vw, 2.4rem)",
                marginBottom: "2rem",
              }}
            >
              Academic <span style={{ color: "#e94560" }}>Journey</span>
            </h2>
            <div style={{ position: "relative", paddingLeft: "2rem" }}>
              <div
                style={{
                  position: "absolute",
                  left: "0",
                  top: "8px",
                  bottom: "8px",
                  width: "2px",
                  background: "linear-gradient(180deg, #e94560, #533483)",
                }}
              />
              {[
                {
                  degree: "Master of Computer Applications (MCA)",
                  school: "Pondicherry Technology University",
                  period: "2024 – Pursuing",
                  cgpa: null,
                },
                {
                  degree: "B.Sc. Computer Science",
                  school: "Bharathidasan Govt College for Women",
                  period: "2021 – 2024",
                  cgpa: "8.2 CGPA",
                },
              ].map((edu, i) => (
                <div
                  key={i}
                  style={{
                    position: "relative",
                    marginBottom: "2rem",
                    paddingLeft: "1.5rem",
                  }}
                >
                  <div
                    style={{
                      position: "absolute",
                      left: "-2.25rem",
                      top: "6px",
                      width: "10px",
                      height: "10px",
                      borderRadius: "50%",
                      background: "#e94560",
                      boxShadow: "0 0 12px rgba(233,69,96,0.5)",
                    }}
                  />
                  <p
                    style={{
                      fontFamily: "'DM Mono', monospace",
                      fontSize: "0.75rem",
                      color: "#9e9e9e",
                      marginBottom: "0.25rem",
                    }}
                  >
                    {edu.period}
                  </p>
                  <h4
                    style={{
                      fontWeight: 700,
                      fontSize: "1.1rem",
                      marginBottom: "0.2rem",
                    }}
                  >
                    {edu.degree}
                  </h4>
                  <p
                    style={{
                      color: "#9e9e9e",
                      fontSize: "0.9rem",
                      marginBottom: edu.cgpa ? "0.3rem" : 0,
                    }}
                  >
                    {edu.school}
                  </p>
                  {edu.cgpa && (
                    <span
                      style={{
                        background: "rgba(233,69,96,0.1)",
                        border: "1px solid rgba(233,69,96,0.25)",
                        color: "#e94560",
                        fontSize: "0.78rem",
                        fontWeight: 700,
                        padding: "0.2rem 0.6rem",
                        borderRadius: "4px",
                      }}
                    >
                      {edu.cgpa}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: "1px",
            background:
              "linear-gradient(90deg, transparent, #533483, transparent)",
          }}
        />
      </section>

      {/* PROJECTS */}
      <section
        id="projects"
        ref={setRef("projects")}
        style={{ padding: "6rem 2rem", background: "#0a0a0f" }}
      >
        <div className="container">
          <div style={{ ...fadeIn("projects", 0) }}>
            <p
              style={{
                fontFamily: "'DM Mono', monospace",
                fontSize: "0.75rem",
                letterSpacing: "0.2em",
                color: "#e94560",
                textTransform: "uppercase",
                marginBottom: "0.5rem",
              }}
            >
              03. Projects
            </p>
            <h2
              style={{
                fontWeight: 800,
                fontSize: "clamp(2rem, 5vw, 3rem)",
                marginBottom: "3rem",
              }}
            >
              Things I've <span style={{ color: "#e94560" }}>Built</span>
            </h2>
          </div>
          {[
            {
              title: "Blood Donation Website",
              tech: ["MongoDB", "Express", "React", "Node.js"],
              desc: "A full-stack MERN application for blood donation management with donor authentication, admin dashboard, donor management, and chatbot support.",
              features: [
                "🔐 Donor Login & Auth",
                "📊 Admin Dashboard",
                "🤖 Chatbot Integration",
                "🩸 Donor Management",
              ],
            },
            {
              title: "E-commerce Website",
              tech: ["MongoDB", "Express", "React", "Node.js"],
              desc: "An online shopping website with product listing, cart, order management, user login, and admin product control.",
              features: [
                "🛒 Shopping Cart",
                "📦 Product Management",
                "👤 User Login",
                "💳 Order System",
              ],
            },
            {
              title: "Book Management System",
              tech: ["React", "Node.js", "Express", "MongoDB"],
              desc: "A book management application to add, update, delete, search, and organize books with user-friendly CRUD operations.",
              features: [
                "📚 Add Books",
                "✏️ Edit Books",
                "🔍 Search Books",
                "🗑️ Delete Books",
              ],
            },
            {
              title: "Instagram Clone",
              tech: ["React", "Node.js", "Express", "MongoDB"],
              desc: "A social media clone with user profiles, post upload, likes, comments, and feed-style post display.",
              features: [
                "📸 Post Upload",
                "❤️ Like System",
                "💬 Comments",
                "👥 User Profile",
              ],
            },
          ].map((project, index) => (
            <div
              key={project.title}
              style={{
                ...fadeIn("projects", 0.15 + index * 0.1),
                background: "#13131e",
                border: "1px solid rgba(233,69,96,0.15)",
                borderRadius: "12px",
                padding: "2.5rem",
                position: "relative",
                overflow: "hidden",
                marginBottom: "2rem",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  right: 0,
                  height: "3px",
                  background: "linear-gradient(90deg, #e94560, #533483)",
                }}
              />

              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                  flexWrap: "wrap",
                  gap: "1rem",
                  marginBottom: "1.5rem",
                }}
              >
                <div>
                  <span
                    style={{
                      fontFamily: "'DM Mono', monospace",
                      fontSize: "0.7rem",
                      color: "#e94560",
                      letterSpacing: "0.15em",
                      textTransform: "uppercase",
                    }}
                  >
                    {index === 0 ? "Featured Project" : "Project"}
                  </span>

                  <h3
                    style={{
                      fontWeight: 800,
                      fontSize: "1.6rem",
                      marginTop: "0.4rem",
                      marginBottom: 0,
                    }}
                  >
                    {project.title}
                  </h3>
                </div>

                <div
                  style={{ display: "flex", gap: "0.8rem", flexWrap: "wrap" }}
                >
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      style={{
                        fontFamily: "'DM Mono', monospace",
                        fontSize: "0.72rem",
                        color: "#9e9e9e",
                        background: "#0a0a0f",
                        border: "1px solid rgba(255,255,255,0.08)",
                        padding: "0.25rem 0.6rem",
                        borderRadius: "4px",
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <p
                style={{
                  color: "#9e9e9e",
                  lineHeight: 1.8,
                  maxWidth: "680px",
                  fontSize: "0.95rem",
                }}
              >
                {project.desc}
              </p>

              <div
                style={{
                  marginTop: "2rem",
                  display: "flex",
                  gap: "1rem",
                  flexWrap: "wrap",
                }}
              >
                {project.features.map((label) => (
                  <span
                    key={label}
                    style={{
                      fontSize: "0.82rem",
                      color: "#e8e4dc",
                      background: "rgba(233,69,96,0.06)",
                      border: "1px solid rgba(233,69,96,0.15)",
                      padding: "0.3rem 0.75rem",
                      borderRadius: "20px",
                    }}
                  >
                    {label}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ACHIEVEMENTS */}
      <section
        id="achievements"
        ref={setRef("achievements")}
        style={{
          padding: "6rem 2rem",
          background: "#0d0d16",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: "1px",
            background:
              "linear-gradient(90deg, transparent, #e94560, transparent)",
          }}
        />
        <div className="container">
          <div style={{ ...fadeIn("achievements", 0) }}>
            <p
              style={{
                fontFamily: "'DM Mono', monospace",
                fontSize: "0.75rem",
                letterSpacing: "0.2em",
                color: "#e94560",
                textTransform: "uppercase",
                marginBottom: "0.5rem",
              }}
            >
              04. Achievements
            </p>
            <h2
              style={{
                fontWeight: 800,
                fontSize: "clamp(2rem, 5vw, 3rem)",
                marginBottom: "3rem",
              }}
            >
              Wins & <span style={{ color: "#e94560" }}>Milestones</span>
            </h2>
          </div>
          <div className="row g-4">
            {[
              {
                title: "Frontend Masters",
                sub: "JavaScript Course Completion",
                icon: "🏅",
                desc: "Completed a comprehensive JavaScript course covering advanced concepts and modern web development patterns.",
              },
              {
                title: "Digital Marketing",
                sub: "Workshop Participation",
                icon: "📣",
                desc: "Participated in a digital marketing workshop, gaining hands-on exposure to online strategy, SEO, and content marketing.",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="col-md-6"
                style={{ ...fadeIn("achievements", i * 0.15) }}
              >
                <div
                  style={{
                    background: "#13131e",
                    border: "1px solid rgba(233,69,96,0.1)",
                    borderRadius: "8px",
                    padding: "2rem",
                    height: "100%",
                    display: "flex",
                    gap: "1.2rem",
                  }}
                >
                  <div style={{ fontSize: "2rem", flexShrink: 0 }}>
                    {item.icon}
                  </div>
                  <div>
                    <h4
                      style={{
                        fontWeight: 700,
                        fontSize: "1.05rem",
                        marginBottom: "0.2rem",
                      }}
                    >
                      {item.title}
                    </h4>
                    <p
                      style={{
                        fontFamily: "'DM Mono', monospace",
                        fontSize: "0.72rem",
                        color: "#e94560",
                        marginBottom: "0.75rem",
                        letterSpacing: "0.08em",
                      }}
                    >
                      {item.sub}
                    </p>
                    <p
                      style={{
                        color: "#9e9e9e",
                        fontSize: "0.88rem",
                        lineHeight: 1.7,
                        margin: 0,
                      }}
                    >
                      {item.desc}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Soft Skills */}
          <div style={{ marginTop: "4rem", ...fadeIn("achievements", 0.3) }}>
            <h3
              style={{
                fontWeight: 700,
                fontSize: "1.1rem",
                color: "#e94560",
                fontFamily: "'DM Mono', monospace",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                marginBottom: "1.5rem",
              }}
            >
              Soft Skills
            </h3>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.8rem" }}>
              {[
                "Teamwork",
                "Time Management",
                "Communication",
                "Creativity",
              ].map((s) => (
                <span
                  key={s}
                  style={{
                    fontSize: "0.9rem",
                    fontWeight: 600,
                    color: "#e8e4dc",
                    background: "rgba(83,52,131,0.15)",
                    border: "1px solid rgba(83,52,131,0.3)",
                    padding: "0.5rem 1.2rem",
                    borderRadius: "4px",
                  }}
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section
        id="contact"
        ref={setRef("contact")}
        style={{ padding: "6rem 2rem", background: "#0a0a0f" }}
      >
        <div className="container">
          <div
            style={{
              maxWidth: "600px",
              margin: "0 auto",
              textAlign: "center",
              ...fadeIn("contact", 0),
            }}
          >
            <p
              style={{
                fontFamily: "'DM Mono', monospace",
                fontSize: "0.75rem",
                letterSpacing: "0.2em",
                color: "#e94560",
                textTransform: "uppercase",
                marginBottom: "0.5rem",
              }}
            >
              05. Contact
            </p>
            <h2
              style={{
                fontWeight: 800,
                fontSize: "clamp(2rem, 5vw, 3rem)",
                marginBottom: "1rem",
              }}
            >
              Let's <span style={{ color: "#e94560" }}>Connect</span>
            </h2>
            <p
              style={{
                color: "#9e9e9e",
                lineHeight: 1.8,
                fontSize: "0.95rem",
                marginBottom: "3rem",
              }}
            >
              I'm currently open to internships, full-time roles, and
              collaborations. If you have an opportunity or just want to chat —
              my inbox is always open.
            </p>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "1rem",
                alignItems: "center",
              }}
            >
              {[
                {
                  icon: "✉",
                  label: "sdharani19122004@gmail.com",
                  href: "mailto:sdharani19122004@gmail.com",
                },

                { icon: "📍", label: "Pondicherry, India", href: null },
              ].map(({ icon, label, href }) => (
                <div
                  key={label}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.75rem",
                  }}
                >
                  <span style={{ fontSize: "1rem" }}>{icon}</span>
                  {href ? (
                    <a
                      href={href}
                      style={{
                        fontFamily: "'DM Mono', monospace",
                        fontSize: "0.85rem",
                        color: "#e8e4dc",
                        textDecoration: "none",
                        borderBottom: "1px solid rgba(233,69,96,0.3)",
                        transition: "color 0.2s",
                      }}
                      onMouseEnter={(e) => (e.target.style.color = "#e94560")}
                      onMouseLeave={(e) => (e.target.style.color = "#e8e4dc")}
                    >
                      {label}
                    </a>
                  ) : (
                    <span
                      style={{
                        fontFamily: "'DM Mono', monospace",
                        fontSize: "0.85rem",
                        color: "#9e9e9e",
                      }}
                    >
                      {label}
                    </span>
                  )}
                </div>
              ))}
            </div>

            <div
              style={{
                display: "flex",
                gap: "1rem",
                justifyContent: "center",
                marginTop: "2.5rem",
              }}
            >
              <a
                href="https://github.com/Dharani19122004"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "inline-block",
                  background: "transparent",
                  border: "1.5px solid rgba(233,69,96,0.35)",
                  color: "#e8e4dc",
                  fontFamily: "inherit",
                  fontWeight: 700,
                  fontSize: "0.8rem",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  padding: "0.75rem 1.5rem",
                  borderRadius: "4px",
                  textDecoration: "none",
                  transition: "border-color 0.2s, color 0.2s",
                }}
                onMouseEnter={(e) => {
                  e.target.style.borderColor = "#e94560";
                  e.target.style.color = "#e94560";
                }}
                onMouseLeave={(e) => {
                  e.target.style.borderColor = "rgba(233,69,96,0.35)";
                  e.target.style.color = "#e8e4dc";
                }}
              >
                GitHub ↗
              </a>
              <a
                href="https://www.linkedin.com/in/dharani-s-7b71672b2/"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "inline-block",
                  background: "#e94560",
                  border: "1.5px solid #e94560",
                  color: "#fff",
                  fontFamily: "inherit",
                  fontWeight: 700,
                  fontSize: "0.8rem",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  padding: "0.75rem 1.5rem",
                  borderRadius: "4px",
                  textDecoration: "none",
                  transition: "opacity 0.2s",
                }}
                onMouseEnter={(e) => (e.target.style.opacity = "0.85")}
                onMouseLeave={(e) => (e.target.style.opacity = "1")}
              >
                LinkedIn ↗
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer
        style={{
          textAlign: "center",
          padding: "2rem",
          borderTop: "1px solid rgba(255,255,255,0.05)",
        }}
      >
        <p
          style={{
            fontFamily: "'DM Mono', monospace",
            fontSize: "0.72rem",
            color: "#9e9e9e",
            margin: 0,
          }}
        >
          Designed & Built by <span style={{ color: "#e94560" }}>Dharani</span>{" "}
          · {new Date().getFullYear()}
        </p>
      </footer>
    </div>
  );
}
