import { useNavigate } from "react-router-dom";

const STATS = [
  { value: "2.3M", label: "Working students in the Philippines" },
  { value: "30%", label: "Drop out annually due to work conflicts" },
  { value: "5 yrs", label: "Work experience = degree credit under RA 12124" },
];

const STEPS = [
  {
    num: "01",
    title: "Verify Eligibility",
    desc: "Complete a 4-step onboarding to confirm you qualify under Republic Act 12124.",
  },
  {
    num: "02",
    title: "Upload Work Evidence",
    desc: "Submit your COEs, payslips, IDs, and certificates as proof of experience.",
  },
  {
    num: "03",
    title: "AI Competency Mapping",
    desc: "SKILLSET maps your experience to CHED Program Standards and shows your credit gap.",
  },
  {
    num: "04",
    title: "Adaptive Study Plan",
    desc: "Get a fatigue-aware schedule that works around your shifts and commute.",
  },
  {
    num: "05",
    title: "Barangay Mission",
    desc: "Complete real community projects that cover your remaining academic units.",
  },
];

export default function IntroductionPage() {
  const navigate = useNavigate();

  return (
    <div style={{ minHeight: "100vh", background: "#F7F6F3", fontFamily: "'Inter', 'Helvetica Neue', Helvetica, sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=DM+Serif+Display:ital@0;1&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        button { font-family: inherit; cursor: pointer; }
        .btn-primary:hover { background: #2C2925 !important; }
        .btn-outline:hover { background: #F0EDE8 !important; }
        .step-row:hover .step-num { color: #1A1814 !important; }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: translateY(0); } }
      `}</style>

      {/* ── NAVBAR ── */}
      <nav style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "20px 64px", borderBottom: "1px solid #EAE7E2", background: "#F7F6F3", position: "sticky", top: 0, zIndex: 10 }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div style={{ width: "26px", height: "26px", background: "#1A1814", borderRadius: "4px", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
              <rect x="1" y="1" width="5" height="5" fill="#F7F6F3" />
              <rect x="7.5" y="1" width="4.5" height="4.5" fill="#F7F6F3" />
              <rect x="1" y="7.5" width="4.5" height="4.5" fill="#F7F6F3" />
              <rect x="7.5" y="7.5" width="4.5" height="4.5" fill="#F7F6F3" opacity="0.35" />
            </svg>
          </div>
          <span style={{ fontSize: "14px", fontWeight: "600", color: "#1A1814", letterSpacing: "0.04em" }}>SKILLSET</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <span style={{ fontSize: "11px", color: "#A09990", letterSpacing: "0.06em", textTransform: "uppercase" }}>Powered by RA 12124</span>
          <div style={{ width: "1px", height: "14px", background: "#DDD8D0" }} />
          <span style={{ fontSize: "11px", color: "#A09990" }}>ETEEAP Act · 2025</span>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section style={{ display: "flex", maxWidth: "1100px", margin: "0 auto", padding: "96px 64px 80px", gap: "80px", alignItems: "center" }}>

        {/* Left — Text */}
        <div style={{ flex: 1, animation: "fadeUp 0.5s ease both" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: "6px", padding: "5px 12px", background: "#fff", border: "1px solid #EAE7E2", borderRadius: "99px", marginBottom: "28px" }}>
            <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#2E7D32" }} />
            <span style={{ fontSize: "11px", color: "#4A4540", letterSpacing: "0.04em", fontWeight: "500" }}>Republic Act 12124 · Now in Effect</span>
          </div>

          <h1 style={{ fontSize: "48px", fontFamily: "'DM Serif Display', Georgia, serif", fontWeight: "400", color: "#1A1814", letterSpacing: "-1px", lineHeight: "1.1", marginBottom: "20px" }}>
            Your work experience<br />
            <span style={{ fontStyle: "italic", color: "#6E685F" }}>is</span> your degree.
          </h1>

          <p style={{ fontSize: "16px", color: "#6E685F", lineHeight: "1.8", maxWidth: "440px", marginBottom: "36px" }}>
            SKILLSET helps working Filipinos convert years of professional experience into recognized college credits — legally, efficiently, and on your schedule.
          </p>

          <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
            <button
              className="btn-primary"
              onClick={() => navigate("/onboarding")}
              style={{ display: "inline-flex", alignItems: "center", gap: "10px", padding: "14px 28px", background: "#1A1814", color: "#F7F6F3", border: "none", borderRadius: "6px", fontSize: "14px", fontWeight: "500", transition: "background 0.2s", letterSpacing: "0.01em" }}
            >
              Get Started
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M3 7h8M8 3.5l3.5 3.5L8 10.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </button>
            <button
              className="btn-outline"
              onClick={() => navigate("/projects")}
              style={{ display: "inline-flex", alignItems: "center", gap: "8px", padding: "13px 22px", background: "transparent", color: "#4A4540", border: "1px solid #DDD8D0", borderRadius: "6px", fontSize: "14px", fontWeight: "500", transition: "background 0.2s", letterSpacing: "0.01em" }}
            >
              🏘 Barangay Missions
            </button>
            <button
              className="btn-outline"
              onClick={() => document.getElementById("how-it-works").scrollIntoView({ behavior: "smooth" })}
              style={{ display: "inline-flex", alignItems: "center", gap: "8px", padding: "13px 22px", background: "transparent", color: "#4A4540", border: "1px solid #DDD8D0", borderRadius: "6px", fontSize: "14px", fontWeight: "500", transition: "background 0.2s", letterSpacing: "0.01em" }}
            >
              How it works
            </button>
          </div>
        </div>

        {/* Right — Stats card */}
        <div style={{ flexShrink: 0, width: "300px", animation: "fadeUp 0.5s 0.1s ease both" }}>
          <div style={{ background: "#1A1814", borderRadius: "12px", padding: "32px 28px", display: "flex", flexDirection: "column", gap: "0" }}>
            <div style={{ fontSize: "10px", color: "#3A3631", textTransform: "uppercase", letterSpacing: "0.1em", fontWeight: "500", marginBottom: "24px" }}>The Problem in Numbers</div>
            {STATS.map((s, i) => (
              <div key={i} style={{ paddingBottom: i < STATS.length - 1 ? "20px" : "0", marginBottom: i < STATS.length - 1 ? "20px" : "0", borderBottom: i < STATS.length - 1 ? "1px solid #2A2621" : "none" }}>
                <div style={{ fontSize: "32px", fontFamily: "'DM Serif Display', Georgia, serif", color: "#F7F6F3", fontWeight: "400", lineHeight: "1", marginBottom: "5px" }}>{s.value}</div>
                <div style={{ fontSize: "12px", color: "#6E685F", lineHeight: "1.5" }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── DIVIDER ── */}
      <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "0 64px" }}>
        <div style={{ height: "1px", background: "#EAE7E2" }} />
      </div>

      {/* ── HOW IT WORKS ── */}
      <section id="how-it-works" style={{ maxWidth: "1100px", margin: "0 auto", padding: "80px 64px" }}>
        <div style={{ marginBottom: "48px" }}>
          <p style={{ fontSize: "11px", color: "#A09990", textTransform: "uppercase", letterSpacing: "0.1em", fontWeight: "500", marginBottom: "10px" }}>The Process</p>
          <h2 style={{ fontSize: "34px", fontFamily: "'DM Serif Display', Georgia, serif", fontWeight: "400", color: "#1A1814", letterSpacing: "-0.5px", lineHeight: "1.2" }}>How SKILLSET works.</h2>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
          {STEPS.map((s, i) => (
            <div key={i} className="step-row" style={{ display: "flex", alignItems: "flex-start", gap: "28px", padding: "22px 20px", borderRadius: "8px", transition: "background 0.15s", cursor: "default", borderBottom: i < STEPS.length - 1 ? "1px solid #EAE7E2" : "none" }}>
              <span className="step-num" style={{ fontSize: "12px", fontWeight: "500", color: "#C4BFB6", letterSpacing: "0.04em", minWidth: "28px", paddingTop: "2px", transition: "color 0.2s", fontFamily: "monospace" }}>{s.num}</span>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: "15px", fontWeight: "500", color: "#1A1814", marginBottom: "4px", letterSpacing: "-0.1px" }}>{s.title}</div>
                <div style={{ fontSize: "13px", color: "#A09990", lineHeight: "1.6" }}>{s.desc}</div>
              </div>
              <div style={{ width: "28px", height: "28px", borderRadius: "50%", border: "1px solid #EAE7E2", background: "#fff", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: "2px" }}>
                <svg width="11" height="11" viewBox="0 0 11 11" fill="none"><path d="M2.5 5.5h6M6 3l2.5 2.5L6 8" stroke="#C4BFB6" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── DIVIDER ── */}
      <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "0 64px" }}>
        <div style={{ height: "1px", background: "#EAE7E2" }} />
      </div>

      {/* ── RA 12124 CALLOUT ── */}
      <section style={{ maxWidth: "1100px", margin: "0 auto", padding: "80px 64px" }}>
        <div style={{ background: "#1A1814", borderRadius: "12px", padding: "48px 56px", display: "flex", gap: "56px", alignItems: "center" }}>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: "10px", color: "#3A3631", textTransform: "uppercase", letterSpacing: "0.1em", fontWeight: "500", marginBottom: "12px" }}>Legal Foundation</div>
            <h3 style={{ fontSize: "26px", fontFamily: "'DM Serif Display', Georgia, serif", fontWeight: "400", color: "#F7F6F3", lineHeight: "1.3", marginBottom: "14px", letterSpacing: "-0.3px" }}>
              Republic Act 12124 — The ETEEAP Act
            </h3>
            <p style={{ fontSize: "13px", color: "#6E685F", lineHeight: "1.8", maxWidth: "420px" }}>
              Signed into law on March 3, 2025, RA 12124 officially allows Filipinos aged 23 and above with at least 5 years of work experience to convert that experience into accredited college credits through CHED-recognized institutions.
            </p>
          </div>
          <div style={{ flexShrink: 0, display: "flex", flexDirection: "column", gap: "12px", minWidth: "200px" }}>
            {[
              { label: "Minimum Age", value: "23 years" },
              { label: "Work Experience", value: "5+ years" },
              { label: "Administering Body", value: "CHED" },
              { label: "Effectivity", value: "March 2025" },
            ].map(item => (
              <div key={item.label} style={{ display: "flex", justifyContent: "space-between", gap: "16px", paddingBottom: "10px", borderBottom: "1px solid #252219" }}>
                <span style={{ fontSize: "11px", color: "#3A3631" }}>{item.label}</span>
                <span style={{ fontSize: "11px", color: "#A09990", fontWeight: "500", textAlign: "right" }}>{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA FOOTER ── */}
      <section style={{ maxWidth: "1100px", margin: "0 auto", padding: "0 64px 96px" }}>
        <div style={{ background: "#fff", border: "1px solid #EAE7E2", borderRadius: "12px", padding: "48px 56px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "40px" }}>
          <div>
            <h3 style={{ fontSize: "24px", fontFamily: "'DM Serif Display', Georgia, serif", fontWeight: "400", color: "#1A1814", marginBottom: "8px", letterSpacing: "-0.3px" }}>
              Ready to reclaim your degree?
            </h3>
            <p style={{ fontSize: "13px", color: "#A09990", lineHeight: "1.6" }}>
              Complete the 4-step eligibility check in under 5 minutes.
            </p>
          </div>
          <button
            className="btn-primary"
            onClick={() => navigate("/onboarding")}
            style={{ display: "inline-flex", alignItems: "center", gap: "10px", padding: "14px 28px", background: "#1A1814", color: "#F7F6F3", border: "none", borderRadius: "6px", fontSize: "14px", fontWeight: "500", transition: "background 0.2s", letterSpacing: "0.01em", flexShrink: 0 }}
          >
            Get Started
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M3 7h8M8 3.5l3.5 3.5L8 10.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
        </div>
      </section>

      {/* ── PAGE FOOTER ── */}
      <footer style={{ borderTop: "1px solid #EAE7E2", padding: "24px 64px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <div style={{ width: "18px", height: "18px", background: "#1A1814", borderRadius: "3px", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="9" height="9" viewBox="0 0 9 9" fill="none">
              <rect x="0.5" y="0.5" width="3.5" height="3.5" fill="#F7F6F3" />
              <rect x="5" y="0.5" width="3.5" height="3.5" fill="#F7F6F3" />
              <rect x="0.5" y="5" width="3.5" height="3.5" fill="#F7F6F3" />
              <rect x="5" y="5" width="3.5" height="3.5" fill="#F7F6F3" opacity="0.35" />
            </svg>
          </div>
          <span style={{ fontSize: "12px", color: "#A09990" }}>SKILLSET · ETEEAP Assessment System</span>
        </div>
        <span style={{ fontSize: "11px", color: "#C4BFB6" }}>Built for Filipino working students · RA 12124 · 2025</span>
      </footer>
    </div>
  );
}