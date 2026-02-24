import { useState } from "react";
import { useNavigate } from "react-router-dom";
import LGUSidebar from "../components/LGUsidebar.jsx";

const PROJECTS = [
  {
    id: "pr1",
    title: "Health Center Medicine Inventory System",
    category: "Information Technology",
    status: "active",
    statusLabel: "Student Working",
    postedDate: "Jan 15, 2026",
    deadline: "Mar 15, 2026",
    student: "Juan dela Cruz",
    studentDegree: "BS Information Technology",
    progress: 68,
    tags: ["Database", "System Design", "IT Management"],
    urgent: false,
  },
  {
    id: "pr2",
    title: "Digital Barangay Blotter System",
    category: "Information Technology",
    status: "matching",
    statusLabel: "Awaiting Student",
    postedDate: "Feb 1, 2026",
    deadline: "Apr 30, 2026",
    student: null,
    studentDegree: null,
    progress: 0,
    tags: ["Records Management", "Database", "Privacy Law"],
    urgent: true,
  },
  {
    id: "pr3",
    title: "Tech Literacy Training for Senior Citizens",
    category: "Education & Leadership",
    status: "completed",
    statusLabel: "Completed",
    postedDate: "Nov 10, 2025",
    deadline: "Jan 20, 2026",
    student: "Ana Bautista",
    studentDegree: "BS Education",
    progress: 100,
    tags: ["Teaching", "Community Engagement", "Ethics"],
    urgent: false,
  },
  {
    id: "pr4",
    title: "Livelihood Mapping & Data Survey",
    category: "Research & Data",
    status: "completed",
    statusLabel: "Completed",
    postedDate: "Oct 5, 2025",
    deadline: "Dec 10, 2025",
    student: "Maria Reyes",
    studentDegree: "BS Business Administration",
    progress: 100,
    tags: ["Survey Design", "Data Analysis", "Report Writing"],
    urgent: false,
  },
  {
    id: "pr5",
    title: "Barangay Budget Transparency Dashboard",
    category: "Public Administration",
    status: "draft",
    statusLabel: "Draft",
    postedDate: "Feb 20, 2026",
    deadline: null,
    student: null,
    studentDegree: null,
    progress: 0,
    tags: [],
    urgent: false,
  },
];

const STATUS_STYLES = {
  active:    { bg: "#EFF6FF", text: "#1E40AF", border: "#BFDBFE", dot: "#1E40AF" },
  matching:  { bg: "#FFF8F0", text: "#B45309", border: "#FDE8C8", dot: "#B45309" },
  completed: { bg: "#EEFAF0", text: "#2E7D32", border: "#C6E8CE", dot: "#2E7D32" },
  draft:     { bg: "#F5F5F5", text: "#6E685F", border: "#E0E0E0", dot: "#C4BFB6" },
};

function ProgressBar({ value }) {
  const color = value === 100 ? "#2E7D32" : value >= 50 ? "#1E40AF" : "#B45309";
  return (
    <div style={{ height: "4px", background: "#EAE7E2", borderRadius: "99px", overflow: "hidden" }}>
      <div style={{ height: "100%", width: `${value}%`, background: color, borderRadius: "99px", transition: "width 0.6s ease" }} />
    </div>
  );
}

export default function LGUDashboard() {
  const navigate = useNavigate();
  const [filter, setFilter] = useState("all");
  const [search, setSearch]   = useState("");

  const filtered = PROJECTS
    .filter(p => filter === "all" || p.status === filter)
    .filter(p => !search || p.title.toLowerCase().includes(search.toLowerCase()));

  const activeCount    = PROJECTS.filter(p => p.status === "active").length;
  const matchingCount  = PROJECTS.filter(p => p.status === "matching").length;
  const completedCount = PROJECTS.filter(p => p.status === "completed").length;
  const draftCount     = PROJECTS.filter(p => p.status === "draft").length;

  return (
    <div style={{ minHeight: "100vh", background: "#F7F6F3", display: "flex", fontFamily: "'Inter', 'Helvetica Neue', Helvetica, sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=DM+Serif+Display:ital@0;1&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        button, input { font-family: inherit; cursor: pointer; }
        input:focus { outline: none; }
        .btn-primary:hover  { background: #2C2925 !important; }
        .row-hover:hover    { background: #FAFAF8 !important; cursor: pointer; }
        .filter-chip:hover  { border-color: #1A1814 !important; color: #1A1814 !important; }
        .quick-card:hover   { opacity: 0.88 !important; }
        ::-webkit-scrollbar { width: 3px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: #DDD8D0; border-radius: 99px; }
        @keyframes fadeUp  { from { opacity: 0; transform: translateY(8px);  } to { opacity: 1; transform: translateY(0);  } }
        @keyframes slideIn { from { opacity: 0; transform: translateX(10px); } to { opacity: 1; transform: translateX(0);  } }
        @keyframes pulse   { 0%,100% { opacity: 1; } 50% { opacity: 0.4; } }
      `}</style>

      <LGUSidebar activePath="/lgu" />

      <main style={{ flex: 1, minWidth: 0, overflowY: "auto", padding: "44px 52px 72px", marginLeft: "256px" }}>
        <div style={{ maxWidth: "900px" }}>

          {/* Page header */}
          <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: "36px", animation: "fadeUp 0.3s ease both" }}>
            <div>
              <p style={{ fontSize: "11px", color: "#A09990", textTransform: "uppercase", letterSpacing: "0.1em", fontWeight: "500", marginBottom: "8px" }}>LGU Dashboard</p>
              <h1 style={{ fontSize: "28px", fontFamily: "'DM Serif Display', Georgia, serif", fontWeight: "400", color: "#1A1814", letterSpacing: "-0.5px", lineHeight: "1.2", marginBottom: "6px" }}>
                Good morning, Hon. Ricardo Santos.
              </h1>
              <p style={{ fontSize: "13px", color: "#A09990" }}>
                {PROJECTS.length} community projects · Barangay San Roque, Marikina City
              </p>
            </div>
            <button className="btn-primary" onClick={() => navigate("/lgu/post")}
              style={{ display: "inline-flex", alignItems: "center", gap: "7px", padding: "11px 20px", background: "#1A1814", color: "#F7F6F3", border: "none", borderRadius: "6px", fontSize: "13px", fontWeight: "500", transition: "background 0.2s", flexShrink: 0 }}>
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><circle cx="6" cy="6" r="5" stroke="currentColor" strokeWidth="1.2"/><path d="M6 3.5v5M3.5 6h5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/></svg>
              Post a Need
            </button>
          </div>

          {/* Stat cards */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "12px", marginBottom: "24px" }}>
            {[
              { label: "Total Projects", value: PROJECTS.length, sub: "all time" },
              { label: "Active",          value: activeCount,    sub: "student working",  cardBg: "#EFF6FF", cardBorder: "#BFDBFE", valueColor: "#1E40AF" },
              { label: "Awaiting Match",  value: matchingCount,  sub: "needs a student",  cardBg: "#FFF8F0", cardBorder: "#FDE8C8", valueColor: "#B45309", pulse: true },
              { label: "Completed",       value: completedCount, sub: "with certificate", cardBg: "#EEFAF0", cardBorder: "#C6E8CE", valueColor: "#2E7D32" },
            ].map((s, i) => (
              <div key={i} style={{ background: s.cardBg || "#fff", border: `1px solid ${s.cardBorder || "#EAE7E2"}`, borderRadius: "10px", padding: "20px", animation: `fadeUp 0.3s ${0.05 + i * 0.05}s ease both` }}>
                <div style={{ fontSize: "10px", color: "#A09990", textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: "500", marginBottom: "14px" }}>{s.label}</div>
                <div style={{ fontSize: "32px", fontFamily: "'DM Serif Display', Georgia, serif", color: s.valueColor || "#1A1814", lineHeight: "1", marginBottom: "5px", animation: s.pulse && s.value > 0 ? "pulse 2s infinite" : "none" }}>{s.value}</div>
                <div style={{ fontSize: "11px", color: "#A09990" }}>{s.sub}</div>
              </div>
            ))}
          </div>

          {/* Urgent banner */}
          {PROJECTS.some(p => p.urgent) && (
            <div style={{ padding: "13px 16px", background: "#FFF8F0", border: "1px solid #FDE8C8", borderRadius: "6px", display: "flex", gap: "10px", alignItems: "center", marginBottom: "20px", animation: "fadeUp 0.3s 0.2s ease both" }}>
              <svg style={{ flexShrink: 0 }} width="14" height="14" viewBox="0 0 14 14" fill="none"><circle cx="7" cy="7" r="6" stroke="#B45309" strokeWidth="1.2"/><path d="M7 4.5v3.5M7 9.5v.5" stroke="#B45309" strokeWidth="1.2" strokeLinecap="round"/></svg>
              <p style={{ fontSize: "12px", color: "#92400E", lineHeight: "1.7", margin: 0 }}>
                <strong style={{ fontWeight: "600" }}>{PROJECTS.filter(p => p.urgent).length} project</strong> marked urgent has no student match yet. Consider broadening the competency tags to attract more applicants.
              </p>
              <button onClick={() => navigate("/lgu/tagging")}
                style={{ marginLeft: "auto", flexShrink: 0, padding: "6px 12px", background: "#B45309", color: "#fff", border: "none", borderRadius: "5px", fontSize: "11px", fontWeight: "500", cursor: "pointer" }}>
                Review Tags
              </button>
            </div>
          )}

          {/* Project table */}
          <div style={{ background: "#fff", border: "1px solid #EAE7E2", borderRadius: "10px", overflow: "hidden", animation: "fadeUp 0.3s 0.15s ease both" }}>

            {/* Toolbar */}
            <div style={{ padding: "14px 20px", borderBottom: "1px solid #F0EDE8", background: "#FAFAF8", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px", flexWrap: "wrap" }}>
              <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
                {[
                  { val: "all",       label: "All",            count: PROJECTS.length },
                  { val: "active",    label: "Active",         count: activeCount },
                  { val: "matching",  label: "Awaiting Match", count: matchingCount },
                  { val: "completed", label: "Completed",      count: completedCount },
                  { val: "draft",     label: "Drafts",         count: draftCount },
                ].map(f => (
                  <button key={f.val} className="filter-chip" onClick={() => setFilter(f.val)}
                    style={{ padding: "5px 12px", border: `1px solid ${filter === f.val ? "#1A1814" : "#DDD8D0"}`, borderRadius: "99px", background: filter === f.val ? "#1A1814" : "#fff", color: filter === f.val ? "#F7F6F3" : "#6E685F", fontSize: "11px", fontWeight: filter === f.val ? "500" : "400", transition: "all 0.15s" }}>
                    {f.label} <span style={{ opacity: 0.55, marginLeft: "3px" }}>{f.count}</span>
                  </button>
                ))}
              </div>
              <div style={{ position: "relative" }}>
                <svg style={{ position: "absolute", left: "10px", top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }} width="12" height="12" viewBox="0 0 12 12" fill="none"><circle cx="5" cy="5" r="3.5" stroke="#C4BFB6" strokeWidth="1.2"/><path d="M8 8l2.5 2.5" stroke="#C4BFB6" strokeWidth="1.2" strokeLinecap="round"/></svg>
                <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search project…"
                  style={{ padding: "7px 12px 7px 28px", background: "#fff", border: "1px solid #DDD8D0", borderRadius: "6px", fontSize: "12px", color: "#1A1814", width: "200px" }} />
              </div>
            </div>

            {/* Column headers */}
            <div style={{ display: "grid", gridTemplateColumns: "2.4fr 1.4fr 96px 150px 110px 120px", padding: "9px 20px", borderBottom: "1px solid #F0EDE8", gap: "8px" }}>
              {["Project", "Category", "Progress", "Student", "Deadline", "Status"].map(h => (
                <span key={h} style={{ fontSize: "10px", color: "#A09990", textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: "500" }}>{h}</span>
              ))}
            </div>

            {/* Rows */}
            {filtered.length === 0 && (
              <div style={{ padding: "52px", textAlign: "center" }}>
                <div style={{ fontSize: "13px", color: "#A09990" }}>No projects match this filter.</div>
              </div>
            )}
            {filtered.map((p, i) => {
              const ss = STATUS_STYLES[p.status];
              const progressColor = p.progress === 100 ? "#2E7D32" : p.progress >= 50 ? "#1E40AF" : "#B45309";
              const destination =
                p.status === "draft"     ? "/lgu/post" :
                p.status === "matching"  ? "/lgu/tagging" :
                p.status === "active"    ? "/lgu/collaboration" :
                "/lgu/certificates";
              return (
                <div key={p.id} className="row-hover" onClick={() => navigate(destination)}
                  style={{ display: "grid", gridTemplateColumns: "2.4fr 1.4fr 96px 150px 110px 120px", padding: "14px 20px", borderBottom: i < filtered.length - 1 ? "1px solid #F5F3F0" : "none", alignItems: "center", gap: "8px", transition: "background 0.12s", animation: `slideIn 0.25s ${i * 0.04}s ease both` }}>

                  <div>
                    <div style={{ display: "flex", alignItems: "center", gap: "6px", marginBottom: "4px", flexWrap: "wrap" }}>
                      {p.urgent && (
                        <span style={{ fontSize: "9px", fontWeight: "600", color: "#B45309", background: "#FFF8F0", border: "1px solid #FDE8C8", padding: "1px 6px", borderRadius: "99px", animation: "pulse 1.5s infinite" }}>URGENT</span>
                      )}
                      <span style={{ fontSize: "13px", fontWeight: "500", color: "#1A1814" }}>{p.title}</span>
                    </div>
                    <div style={{ display: "flex", gap: "4px", flexWrap: "wrap" }}>
                      {p.tags.slice(0, 2).map(tag => (
                        <span key={tag} style={{ fontSize: "10px", color: "#6E685F", background: "#F5F3F0", border: "1px solid #EAE7E2", padding: "1px 7px", borderRadius: "99px" }}>{tag}</span>
                      ))}
                      {p.tags.length > 2  && <span style={{ fontSize: "10px", color: "#C4BFB6" }}>+{p.tags.length - 2}</span>}
                      {p.tags.length === 0 && <span style={{ fontSize: "10px", color: "#C4BFB6", fontStyle: "italic" }}>No tags yet</span>}
                    </div>
                  </div>

                  <span style={{ fontSize: "11px", color: "#6E685F" }}>{p.category || "—"}</span>

                  <div>
                    <div style={{ fontSize: "11px", fontWeight: "500", color: progressColor, marginBottom: "4px" }}>{p.progress}%</div>
                    <ProgressBar value={p.progress} />
                  </div>

                  <div>
                    {p.student ? (
                      <>
                        <div style={{ fontSize: "12px", fontWeight: "500", color: "#1A1814" }}>{p.student}</div>
                        <div style={{ fontSize: "10px", color: "#A09990" }}>{p.studentDegree?.replace("BS ", "")}</div>
                      </>
                    ) : (
                      <span style={{ fontSize: "11px", color: "#C4BFB6", fontStyle: "italic" }}>
                        {p.status === "draft" ? "Not posted" : "No match yet"}
                      </span>
                    )}
                  </div>

                  <span style={{ fontSize: "11px", color: p.deadline ? "#6E685F" : "#C4BFB6" }}>
                    {p.deadline || "—"}
                  </span>

                  <span style={{ fontSize: "10px", fontWeight: "500", color: ss.text, background: ss.bg, border: `1px solid ${ss.border}`, padding: "3px 9px", borderRadius: "99px", display: "inline-flex", alignItems: "center", gap: "5px", whiteSpace: "nowrap" }}>
                    <div style={{ width: "5px", height: "5px", borderRadius: "50%", background: ss.dot, flexShrink: 0, animation: p.status === "active" ? "pulse 1.8s infinite" : "none" }} />
                    {p.statusLabel}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Quick-action cards */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", marginTop: "16px" }}>
            {[
              {
                title: "Post a new community need",
                desc: "Describe a real problem your barangay faces. AI will match it with the right students and academic competencies.",
                cta: "Post Now",
                path: "/lgu/post",
                dark: true,
              },
              {
                title: "Sign pending certificates",
                desc: `${completedCount} completed project${completedCount !== 1 ? "s" : ""} ready for your official signature. Signing notifies the assessor's dashboard.`,
                cta: "Review Certificates",
                path: "/lgu/certificates",
                dark: false,
              },
            ].map((card, i) => (
              <div key={i} className="quick-card" onClick={() => navigate(card.path)}
                style={{ padding: "20px 22px", background: card.dark ? "#1A1814" : "#fff", border: `1px solid ${card.dark ? "transparent" : "#EAE7E2"}`, borderRadius: "10px", cursor: "pointer", transition: "opacity 0.18s", animation: `fadeUp 0.3s ${0.25 + i * 0.05}s ease both` }}>
                <div style={{ fontSize: "14px", fontFamily: "'DM Serif Display', Georgia, serif", color: card.dark ? "#F7F6F3" : "#1A1814", marginBottom: "6px" }}>{card.title}</div>
                <div style={{ fontSize: "12px", color: card.dark ? "#6E685F" : "#A09990", lineHeight: "1.65", marginBottom: "14px" }}>{card.desc}</div>
                <div style={{ display: "inline-flex", alignItems: "center", gap: "5px", fontSize: "12px", fontWeight: "500", color: card.dark ? "#F7F6F3" : "#1A1814" }}>
                  {card.cta}
                  <svg width="11" height="11" viewBox="0 0 11 11" fill="none"><path d="M2.5 5.5h6M6 2.5l3 3-3 3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </div>
              </div>
            ))}
          </div>

          <div style={{ marginTop: "14px", textAlign: "right" }}>
            <span style={{ fontSize: "11px", color: "#C4BFB6" }}>Click any project row to continue its workflow →</span>
          </div>

        </div>
      </main>
    </div>
  );
}