import { useState } from "react";
import { useNavigate } from "react-router-dom";

const CATEGORIES = ["All", "Health & Wellness", "Education & Literacy", "Data & Research", "Environment", "Livelihood", "Communications"];

const PROJECTS = [
  {
    id: "p1",
    title: "Barangay Health Records Digitization",
    barangay: "Brgy. Holy Spirit",
    city: "Quezon City",
    category: "Health & Wellness",
    type: "IT / Systems",
    duration: "6–8 weeks",
    teamSize: "2–4 people",
    difficulty: "Intermediate",
    tags: ["Database", "Records Management", "Community Health"],
    summary:
      "Partner with the barangay health center to digitize over 500 physical patient records into a structured digital database. The project involves data auditing, system setup, and staff training.",
    researchAngles: [
      "Effectiveness of low-cost EMR systems in grassroots health centers",
      "Community acceptance of digital health record transition",
      "Data privacy challenges in local government health systems",
    ],
    capstoneOutput: "A functional health records database system with documentation and end-user manual.",
    contactPerson: "Barangay Health Worker Coordinator",
    status: "Open",
    slots: 2,
    featured: true,
  },
  {
    id: "p2",
    title: "Barangay Tech Literacy Program",
    barangay: "Brgy. San Roque",
    city: "Marikina City",
    category: "Education & Literacy",
    type: "Education / Training",
    duration: "4–6 weeks",
    teamSize: "2–5 people",
    difficulty: "Beginner",
    tags: ["Digital Literacy", "Senior Citizens", "Youth Education"],
    summary:
      "Design and facilitate free digital skills workshops for senior citizens and out-of-school youth. Topics include smartphone use, online safety, and accessing government e-services.",
    researchAngles: [
      "Digital divide among elderly populations in Metro Manila barangays",
      "Effectiveness of peer-led tech literacy programs",
      "Barriers to internet adoption in low-income urban communities",
    ],
    capstoneOutput: "A structured 4-session curriculum with facilitator guides, pre/post assessments, and an impact report.",
    contactPerson: "Barangay Education Committee Chair",
    status: "Open",
    slots: 3,
    featured: true,
  },
  {
    id: "p3",
    title: "Livelihood & Employment Household Survey",
    barangay: "Brgy. Bagong Silang",
    city: "Caloocan City",
    category: "Data & Research",
    type: "Research / Survey",
    duration: "3–4 weeks",
    teamSize: "2–6 people",
    difficulty: "Beginner",
    tags: ["Survey Design", "Statistics", "Livelihood", "GIS"],
    summary:
      "Conduct a structured household survey across 50–100 households to map employment status, income sources, and livelihood needs. Analyze and present findings to the barangay council.",
    researchAngles: [
      "Informal employment patterns in urban poor communities",
      "Impact of livelihood programs on household income stability",
      "Survey methodology for local government data collection",
    ],
    capstoneOutput: "A statistical report with charts, household typologies, and policy recommendations submitted to the barangay.",
    contactPerson: "Barangay Council Secretary",
    status: "Open",
    slots: 5,
    featured: false,
  },
  {
    id: "p4",
    title: "Community Waste Segregation Monitoring System",
    barangay: "Brgy. Poblacion",
    city: "Muntinlupa City",
    category: "Environment",
    type: "Environmental / Systems",
    duration: "5–7 weeks",
    teamSize: "3–5 people",
    difficulty: "Intermediate",
    tags: ["Waste Management", "Monitoring", "Sustainability", "Mobile App"],
    summary:
      "Build or configure a simple monitoring tool to track household compliance with waste segregation ordinances. Includes data collection, reporting dashboards, and a household compliance scorecard.",
    researchAngles: [
      "Technology-assisted compliance monitoring in solid waste management",
      "Behavior change and community incentives in waste segregation programs",
      "Local government capacity for environmental data systems",
    ],
    capstoneOutput: "A waste monitoring system (web or mobile) with compliance reports and a recommendation brief for the barangay.",
    contactPerson: "Barangay Environment & Natural Resources Officer",
    status: "Open",
    slots: 2,
    featured: false,
  },
  {
    id: "p5",
    title: "Micro-Enterprise Mapping & Support Study",
    barangay: "Brgy. Maligaya",
    city: "Pasig City",
    category: "Livelihood",
    type: "Business / Economics",
    duration: "4–5 weeks",
    teamSize: "2–4 people",
    difficulty: "Intermediate",
    tags: ["Micro-enterprise", "Business Mapping", "Economic Development"],
    summary:
      "Map and document all sari-sari stores, home-based businesses, and micro-enterprises in the barangay. Assess their needs, challenges, and access to capital or government support programs.",
    researchAngles: [
      "Financial access barriers for micro-enterprises in urban barangays",
      "Digitalization readiness of sari-sari stores in Metro Manila",
      "Role of barangay-level programs in MSME development",
    ],
    capstoneOutput: "A business directory, needs assessment report, and a proposed support program framework for the barangay.",
    contactPerson: "Barangay Livelihood Officer",
    status: "Open",
    slots: 3,
    featured: false,
  },
  {
    id: "p6",
    title: "Barangay Monthly Newsletter Production",
    barangay: "Brgy. Tejeros",
    city: "Makati City",
    category: "Communications",
    type: "Media / Communications",
    duration: "3–4 weeks",
    teamSize: "1–3 people",
    difficulty: "Beginner",
    tags: ["Filipino Language", "Community Media", "Journalism"],
    summary:
      "Produce two issues of the official barangay newsletter in Filipino. Work with barangay officers to gather local news, health advisories, and community announcements for publication.",
    researchAngles: [
      "Community newsletter effectiveness in local governance communication",
      "Filipino language use and literacy in barangay communications",
      "Participatory media in grassroots civic engagement",
    ],
    capstoneOutput: "Two complete newsletter issues, an editorial process documentation, and a readership feedback report.",
    contactPerson: "Barangay Information Officer",
    status: "Open",
    slots: 4,
    featured: false,
  },
  {
    id: "p7",
    title: "Out-of-School Youth Skills Needs Assessment",
    barangay: "Brgy. Commonwealth",
    city: "Quezon City",
    category: "Education & Literacy",
    type: "Research / Education",
    duration: "4–5 weeks",
    teamSize: "2–4 people",
    difficulty: "Beginner",
    tags: ["Youth Development", "Skills Gap", "TVET", "Survey"],
    summary:
      "Identify and assess the skills, interests, and training needs of out-of-school youth (OSY) in the barangay. The findings will be used to propose targeted TVET or livelihood training programs.",
    researchAngles: [
      "Skills mismatch and training needs of OSY in urban communities",
      "Barriers to TVET enrollment among out-of-school youth",
      "Youth-centered program design for grassroots implementation",
    ],
    capstoneOutput: "A needs assessment report with OSY profiles, training recommendations, and a proposed program plan.",
    contactPerson: "Barangay Youth Development Officer",
    status: "Open",
    slots: 3,
    featured: false,
  },
  {
    id: "p8",
    title: "Flood Risk Mapping for Barangay Evacuation Planning",
    barangay: "Brgy. Tumana",
    city: "Marikina City",
    category: "Environment",
    type: "GIS / Disaster Risk",
    duration: "5–6 weeks",
    teamSize: "2–4 people",
    difficulty: "Advanced",
    tags: ["GIS", "Flood Risk", "Disaster Preparedness", "Mapping"],
    summary:
      "Create a georeferenced flood risk map for the barangay using open GIS data and community input. The map will inform the barangay's evacuation routes and disaster preparedness plans.",
    researchAngles: [
      "Community-based flood risk assessment using open-source GIS tools",
      "Participatory mapping and local knowledge in disaster risk reduction",
      "Local government capacity for climate adaptation planning",
    ],
    capstoneOutput: "A printed and digital flood risk map, an evacuation route proposal, and a risk assessment brief for the BDRRMC.",
    contactPerson: "Barangay Disaster Risk Reduction & Management Council (BDRRMC)",
    status: "Open",
    slots: 2,
    featured: false,
  },
];

const DIFFICULTY_COLORS = {
  Beginner: { color: "#2E7D32", bg: "#EEFAF0", border: "#C6E8CE" },
  Intermediate: { color: "#B45309", bg: "#FFF8F0", border: "#FDE8C8" },
  Advanced: { color: "#C62828", bg: "#FFF0F0", border: "#FECDCA" },
};

export default function PublicBarangayProjects() {
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState("All");
  const [expanded, setExpanded] = useState(null);
  const [search, setSearch] = useState("");

  const filtered = PROJECTS.filter(p => {
    const matchCat = activeCategory === "All" || p.category === activeCategory;
    const matchSearch = !search || p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.city.toLowerCase().includes(search.toLowerCase()) ||
      p.tags.some(t => t.toLowerCase().includes(search.toLowerCase()));
    return matchCat && matchSearch;
  });

  const featured = PROJECTS.filter(p => p.featured);

  return (
    <div style={{ minHeight: "100vh", background: "#F7F6F3", fontFamily: "'Inter', 'Helvetica Neue', Helvetica, sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=DM+Serif+Display:ital@0;1&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        button, input { font-family: inherit; }
        input:focus { outline: none; }
        .btn-primary:hover { background: #2C2925 !important; }
        .btn-ghost:hover { color: #1A1814 !important; }
        .cat-chip:hover { border-color: #1A1814 !important; color: #1A1814 !important; }
        .project-card:hover { border-color: #C4BFB6 !important; box-shadow: 0 4px 16px rgba(26,24,20,0.07) !important; }
        .featured-card:hover { box-shadow: 0 6px 24px rgba(26,24,20,0.12) !important; }
        .tag-pill:hover { background: #E8E4DE !important; }
        ::-webkit-scrollbar { width: 3px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: #DDD8D0; border-radius: 99px; }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes slideIn { from { opacity: 0; transform: translateX(12px); } to { opacity: 1; transform: translateX(0); } }
      `}</style>

      {/* ── NAVBAR ── */}
      <nav style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "18px 64px", borderBottom: "1px solid #EAE7E2", background: "#F7F6F3", position: "sticky", top: 0, zIndex: 10 }}>
        <button onClick={() => navigate("/")} style={{ display: "flex", alignItems: "center", gap: "10px", background: "none", border: "none", cursor: "pointer", padding: 0 }}>
          <div style={{ width: "26px", height: "26px", background: "#1A1814", borderRadius: "4px", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
              <rect x="1" y="1" width="5" height="5" fill="#F7F6F3" />
              <rect x="7.5" y="1" width="4.5" height="4.5" fill="#F7F6F3" />
              <rect x="1" y="7.5" width="4.5" height="4.5" fill="#F7F6F3" />
              <rect x="7.5" y="7.5" width="4.5" height="4.5" fill="#F7F6F3" opacity="0.35" />
            </svg>
          </div>
          <span style={{ fontSize: "14px", fontWeight: "600", color: "#1A1814", letterSpacing: "0.04em" }}>SKILLSET</span>
        </button>
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <span style={{ fontSize: "12px", color: "#A09990" }}>Barangay Project Directory</span>
          <div style={{ width: "1px", height: "14px", background: "#DDD8D0" }} />
          <button onClick={() => navigate("/onboarding")} className="btn-primary"
            style={{ display: "inline-flex", alignItems: "center", gap: "7px", padding: "8px 16px", background: "#1A1814", color: "#F7F6F3", border: "none", borderRadius: "5px", fontSize: "12px", fontWeight: "500", cursor: "pointer", transition: "background 0.2s" }}>
            I'm a Working Student
            <svg width="11" height="11" viewBox="0 0 11 11" fill="none"><path d="M2 5.5h7M6 2.5l3 3-3 3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section style={{ padding: "72px 64px 56px", maxWidth: "1100px", margin: "0 auto" }}>
        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: "48px", flexWrap: "wrap" }}>
          <div style={{ animation: "fadeUp 0.4s ease both" }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: "6px", padding: "5px 12px", background: "#fff", border: "1px solid #EAE7E2", borderRadius: "99px", marginBottom: "24px" }}>
              <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#2E7D32" }} />
              <span style={{ fontSize: "11px", color: "#4A4540", letterSpacing: "0.04em", fontWeight: "500" }}>{PROJECTS.length} projects open · Across Metro Manila</span>
            </div>
            <h1 style={{ fontSize: "44px", fontFamily: "'DM Serif Display', Georgia, serif", fontWeight: "400", color: "#1A1814", letterSpacing: "-1px", lineHeight: "1.1", marginBottom: "16px" }}>
              Real problems.<br />
              <span style={{ fontStyle: "italic", color: "#6E685F" }}>Real communities.</span>
            </h1>
            <p style={{ fontSize: "15px", color: "#6E685F", lineHeight: "1.8", maxWidth: "480px" }}>
              Browse barangay-endorsed projects available for students, researchers, and capstone teams. Each project is a real community need — your work creates actual impact.
            </p>
          </div>

          {/* Stats */}
          <div style={{ display: "flex", gap: "16px", animation: "fadeUp 0.4s 0.1s ease both", flexWrap: "wrap" }}>
            {[
              { value: PROJECTS.length, label: "Active Projects" },
              { value: "8", label: "Barangays" },
              { value: "6", label: "Categories" },
            ].map(s => (
              <div key={s.label} style={{ background: "#fff", border: "1px solid #EAE7E2", borderRadius: "10px", padding: "20px 24px", textAlign: "center", minWidth: "100px" }}>
                <div style={{ fontSize: "28px", fontFamily: "'DM Serif Display', Georgia, serif", color: "#1A1814", lineHeight: "1", marginBottom: "4px" }}>{s.value}</div>
                <div style={{ fontSize: "11px", color: "#A09990" }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURED ── */}
      <section style={{ padding: "0 64px 48px", maxWidth: "1100px", margin: "0 auto" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "20px" }}>
          <span style={{ fontSize: "10px", color: "#A09990", textTransform: "uppercase", letterSpacing: "0.1em", fontWeight: "500" }}>Featured Projects</span>
          <div style={{ flex: 1, height: "1px", background: "#EAE7E2" }} />
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
          {featured.map((p, i) => {
            const dc = DIFFICULTY_COLORS[p.difficulty];
            return (
              <div key={p.id} className="featured-card"
                style={{ background: "#1A1814", borderRadius: "12px", padding: "28px", cursor: "pointer", transition: "box-shadow 0.2s", animation: `fadeUp 0.3s ${i * 0.08}s ease both`, boxShadow: "0 2px 12px rgba(26,24,20,0.1)" }}
                onClick={() => setExpanded(expanded === p.id ? null : p.id)}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "14px" }}>
                  <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
                    <span style={{ fontSize: "10px", color: "#3A3631", textTransform: "uppercase", letterSpacing: "0.1em", fontWeight: "500" }}>{p.category}</span>
                    <h3 style={{ fontSize: "16px", fontFamily: "'DM Serif Display', Georgia, serif", color: "#F7F6F3", fontWeight: "400", lineHeight: "1.3" }}>{p.title}</h3>
                  </div>
                  <div style={{ flexShrink: 0, background: "rgba(247,246,243,0.08)", borderRadius: "6px", padding: "8px 12px", textAlign: "center", marginLeft: "12px" }}>
                    <div style={{ fontSize: "9px", color: "#4A4540", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "2px" }}>slots</div>
                    <div style={{ fontSize: "20px", fontFamily: "'DM Serif Display', Georgia, serif", color: "#F7F6F3", lineHeight: "1" }}>{p.slots}</div>
                  </div>
                </div>
                <p style={{ fontSize: "12px", color: "#6E685F", lineHeight: "1.7", marginBottom: "16px" }}>{p.summary}</p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "5px", marginBottom: "16px" }}>
                  {p.tags.map(t => (
                    <span key={t} style={{ fontSize: "10px", color: "#4A4540", background: "rgba(247,246,243,0.07)", border: "1px solid #252219", padding: "3px 8px", borderRadius: "99px" }}>{t}</span>
                  ))}
                </div>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <div style={{ display: "flex", gap: "14px" }}>
                    <span style={{ fontSize: "11px", color: "#4A4540" }}>⏱ {p.duration}</span>
                    <span style={{ fontSize: "11px", color: "#4A4540" }}>👥 {p.teamSize}</span>
                  </div>
                  <span style={{ fontSize: "10px", fontWeight: "500", color: dc.color, background: dc.bg, border: `1px solid ${dc.border}`, padding: "3px 8px", borderRadius: "99px" }}>{p.difficulty}</span>
                </div>
                {expanded === p.id && (
                  <div style={{ marginTop: "20px", paddingTop: "18px", borderTop: "1px solid #252219", animation: "fadeUp 0.2s ease both" }}>
                    <div style={{ marginBottom: "14px" }}>
                      <div style={{ fontSize: "10px", color: "#3A3631", textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: "500", marginBottom: "7px" }}>Research Angles</div>
                      {p.researchAngles.map((a, i) => (
                        <div key={i} style={{ display: "flex", gap: "8px", marginBottom: "5px" }}>
                          <span style={{ color: "#2E2B27", marginTop: "3px" }}>→</span>
                          <span style={{ fontSize: "11px", color: "#6E685F", lineHeight: "1.6" }}>{a}</span>
                        </div>
                      ))}
                    </div>
                    <div style={{ padding: "12px 14px", background: "rgba(247,246,243,0.04)", border: "1px solid #252219", borderRadius: "6px", marginBottom: "14px" }}>
                      <div style={{ fontSize: "10px", color: "#3A3631", textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: "500", marginBottom: "5px" }}>Capstone Output</div>
                      <div style={{ fontSize: "11px", color: "#6E685F", lineHeight: "1.6" }}>{p.capstoneOutput}</div>
                    </div>
                    <div style={{ fontSize: "11px", color: "#3A3631" }}>Contact: <span style={{ color: "#6E685F" }}>{p.contactPerson}</span></div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* ── MAIN DIRECTORY ── */}
      <section style={{ padding: "0 64px 96px", maxWidth: "1100px", margin: "0 auto" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "24px" }}>
          <span style={{ fontSize: "10px", color: "#A09990", textTransform: "uppercase", letterSpacing: "0.1em", fontWeight: "500" }}>All Projects</span>
          <div style={{ flex: 1, height: "1px", background: "#EAE7E2" }} />
        </div>

        {/* Search + filter */}
        <div style={{ display: "flex", gap: "12px", marginBottom: "20px", flexWrap: "wrap" }}>
          <div style={{ position: "relative", flex: 1, minWidth: "200px" }}>
            <svg style={{ position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }} width="13" height="13" viewBox="0 0 13 13" fill="none"><circle cx="5.5" cy="5.5" r="4" stroke="#C4BFB6" strokeWidth="1.3" /><path d="M9 9l2.5 2.5" stroke="#C4BFB6" strokeWidth="1.3" strokeLinecap="round" /></svg>
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by title, city, or keyword…"
              style={{ width: "100%", padding: "10px 14px 10px 34px", background: "#fff", border: "1px solid #DDD8D0", borderRadius: "6px", fontSize: "13px", color: "#1A1814" }} />
          </div>
        </div>

        {/* Category chips */}
        <div style={{ display: "flex", gap: "7px", flexWrap: "wrap", marginBottom: "24px" }}>
          {CATEGORIES.map(cat => (
            <button key={cat} className="cat-chip" onClick={() => setActiveCategory(cat)}
              style={{ padding: "6px 14px", border: `1px solid ${activeCategory === cat ? "#1A1814" : "#DDD8D0"}`, borderRadius: "99px", background: activeCategory === cat ? "#1A1814" : "#fff", color: activeCategory === cat ? "#F7F6F3" : "#6E685F", fontSize: "12px", fontWeight: activeCategory === cat ? "500" : "400", transition: "all 0.15s", cursor: "pointer" }}>
              {cat}
            </button>
          ))}
        </div>

        {/* Results count */}
        <div style={{ fontSize: "12px", color: "#A09990", marginBottom: "16px" }}>
          {filtered.length} project{filtered.length !== 1 ? "s" : ""} {activeCategory !== "All" ? `in ${activeCategory}` : "available"}
          {search && ` matching "${search}"`}
        </div>

        {/* Project list */}
        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          {filtered.map((p, i) => {
            const dc = DIFFICULTY_COLORS[p.difficulty];
            const isOpen = expanded === p.id;
            return (
              <div key={p.id} className="project-card"
                style={{ background: "#fff", border: "1px solid #EAE7E2", borderRadius: "10px", overflow: "hidden", transition: "all 0.2s", animation: `slideIn 0.25s ${i * 0.04}s ease both` }}>

                {/* Row */}
                <div style={{ padding: "18px 20px", cursor: "pointer" }} onClick={() => setExpanded(isOpen ? null : p.id)}>
                  <div style={{ display: "flex", alignItems: "flex-start", gap: "16px" }}>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "6px", marginBottom: "6px" }}>
                        <span style={{ fontSize: "10px", color: "#A09990", background: "#F5F3F0", padding: "2px 7px", borderRadius: "99px" }}>{p.category}</span>
                        <span style={{ fontSize: "10px", fontWeight: "500", color: dc.color, background: dc.bg, border: `1px solid ${dc.border}`, padding: "2px 7px", borderRadius: "99px" }}>{p.difficulty}</span>
                        {p.featured && <span style={{ fontSize: "10px", color: "#1E40AF", background: "#EFF6FF", border: "1px solid #BFDBFE", padding: "2px 7px", borderRadius: "99px", fontWeight: "500" }}>⭐ Featured</span>}
                      </div>
                      <h3 style={{ fontSize: "14px", fontWeight: "600", color: "#1A1814", marginBottom: "4px", lineHeight: "1.3" }}>{p.title}</h3>
                      <div style={{ display: "flex", alignItems: "center", gap: "5px", marginBottom: "8px" }}>
                        <svg width="11" height="11" viewBox="0 0 11 11" fill="none"><circle cx="5.5" cy="4.5" r="2" stroke="#A09990" strokeWidth="1.1" /><path d="M5.5 10S2 7 2 4.5a3.5 3.5 0 017 0C9 7 5.5 10 5.5 10z" stroke="#A09990" strokeWidth="1.1" /></svg>
                        <span style={{ fontSize: "11px", color: "#A09990" }}>{p.barangay}, {p.city}</span>
                      </div>
                      <div style={{ display: "flex", flexWrap: "wrap", gap: "5px" }}>
                        {p.tags.map(t => (
                          <span key={t} className="tag-pill" style={{ fontSize: "10px", color: "#6E685F", background: "#F5F3F0", padding: "2px 8px", borderRadius: "99px", cursor: "pointer", transition: "background 0.15s" }}>{t}</span>
                        ))}
                      </div>
                    </div>
                    <div style={{ flexShrink: 0, display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "10px" }}>
                      <div style={{ display: "flex", gap: "12px" }}>
                        <span style={{ fontSize: "11px", color: "#A09990" }}>⏱ {p.duration}</span>
                        <span style={{ fontSize: "11px", color: "#A09990" }}>👥 {p.teamSize}</span>
                        <span style={{ fontSize: "11px", color: "#A09990" }}>🔖 {p.slots} slots</span>
                      </div>
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none" style={{ transform: isOpen ? "rotate(180deg)" : "rotate(0deg)", transition: "transform 0.2s", color: "#C4BFB6" }}><path d="M3 5l4 4 4-4" stroke="#C4BFB6" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    </div>
                  </div>
                </div>

                {/* Expanded */}
                {isOpen && (
                  <div style={{ padding: "0 20px 20px", background: "#FAFAF8", borderTop: "1px solid #F0EDE8", animation: "fadeUp 0.2s ease both" }}>
                    <p style={{ fontSize: "13px", color: "#4A4540", lineHeight: "1.75", paddingTop: "16px", marginBottom: "18px" }}>{p.summary}</p>

                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px", marginBottom: "18px" }}>
                      <div style={{ background: "#fff", border: "1px solid #EAE7E2", borderRadius: "8px", padding: "14px 16px" }}>
                        <div style={{ fontSize: "10px", color: "#A09990", textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: "500", marginBottom: "10px" }}>Possible Research Angles</div>
                        {p.researchAngles.map((a, i) => (
                          <div key={i} style={{ display: "flex", gap: "8px", marginBottom: "6px", alignItems: "flex-start" }}>
                            <span style={{ fontSize: "11px", color: "#C4BFB6", marginTop: "2px", flexShrink: 0 }}>→</span>
                            <span style={{ fontSize: "12px", color: "#4A4540", lineHeight: "1.6" }}>{a}</span>
                          </div>
                        ))}
                      </div>
                      <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                        <div style={{ background: "#fff", border: "1px solid #EAE7E2", borderRadius: "8px", padding: "14px 16px", flex: 1 }}>
                          <div style={{ fontSize: "10px", color: "#A09990", textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: "500", marginBottom: "8px" }}>Expected Capstone Output</div>
                          <div style={{ fontSize: "12px", color: "#4A4540", lineHeight: "1.6" }}>{p.capstoneOutput}</div>
                        </div>
                        <div style={{ background: "#fff", border: "1px solid #EAE7E2", borderRadius: "8px", padding: "14px 16px" }}>
                          <div style={{ fontSize: "10px", color: "#A09990", textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: "500", marginBottom: "6px" }}>Barangay Contact</div>
                          <div style={{ fontSize: "12px", color: "#1A1814", fontWeight: "500" }}>{p.contactPerson}</div>
                          <div style={{ fontSize: "11px", color: "#A09990", marginTop: "2px" }}>{p.barangay}, {p.city}</div>
                        </div>
                      </div>
                    </div>

                    <div style={{ display: "flex", gap: "10px" }}>
                      <button className="btn-primary"
                        style={{ display: "inline-flex", alignItems: "center", gap: "8px", padding: "10px 20px", background: "#1A1814", color: "#F7F6F3", border: "none", borderRadius: "6px", fontSize: "12px", fontWeight: "500", cursor: "pointer", transition: "background 0.2s", letterSpacing: "0.01em" }}>
                        Express Interest
                        <svg width="11" height="11" viewBox="0 0 11 11" fill="none"><path d="M2 5.5h7M6 2.5l3 3-3 3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" /></svg>
                      </button>
                      <button style={{ display: "inline-flex", alignItems: "center", gap: "7px", padding: "10px 18px", background: "#fff", color: "#4A4540", border: "1px solid #DDD8D0", borderRadius: "6px", fontSize: "12px", fontWeight: "500", cursor: "pointer" }}>
                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2 6l2.5 2.5L10 3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" /></svg>
                        Save Project
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {filtered.length === 0 && (
          <div style={{ textAlign: "center", padding: "64px 0", animation: "fadeUp 0.3s ease both" }}>
            <div style={{ fontSize: "32px", marginBottom: "12px" }}>🏘</div>
            <div style={{ fontSize: "14px", fontWeight: "500", color: "#1A1814", marginBottom: "6px" }}>No projects found</div>
            <div style={{ fontSize: "13px", color: "#A09990" }}>Try a different category or clear your search.</div>
          </div>
        )}
      </section>

      {/* ── FOOTER ── */}
      <footer style={{ borderTop: "1px solid #EAE7E2", padding: "28px 64px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <div style={{ width: "18px", height: "18px", background: "#1A1814", borderRadius: "3px", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="9" height="9" viewBox="0 0 9 9" fill="none">
              <rect x="0.5" y="0.5" width="3.5" height="3.5" fill="#F7F6F3" />
              <rect x="5" y="0.5" width="3.5" height="3.5" fill="#F7F6F3" />
              <rect x="0.5" y="5" width="3.5" height="3.5" fill="#F7F6F3" />
              <rect x="5" y="5" width="3.5" height="3.5" fill="#F7F6F3" opacity="0.35" />
            </svg>
          </div>
          <span style={{ fontSize: "12px", color: "#A09990" }}>SKILLSET · Barangay Project Directory</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <button onClick={() => navigate("/")} className="btn-ghost" style={{ background: "none", border: "none", color: "#A09990", fontSize: "12px", cursor: "pointer" }}>Back to Home</button>
          <button onClick={() => navigate("/onboarding")} className="btn-primary"
            style={{ display: "inline-flex", alignItems: "center", gap: "7px", padding: "8px 16px", background: "#1A1814", color: "#F7F6F3", border: "none", borderRadius: "5px", fontSize: "12px", fontWeight: "500", cursor: "pointer", transition: "background 0.2s" }}>
            Start ETEEAP Assessment
          </button>
        </div>
      </footer>
    </div>
  );
}