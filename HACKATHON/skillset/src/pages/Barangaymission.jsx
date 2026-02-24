import { useState } from "react";
import { useNavigate } from "react-router-dom";
import StudentSidebar from "../components/Studentsidebar.jsx";

const GAP_SUBJECTS = [
  { id: "ethics", label: "Ethics in IT & Society", units: 3, priority: "high" },
  { id: "leadership", label: "Leadership & Management", units: 3, priority: "high" },
  { id: "capstone1", label: "Capstone Project I", units: 3, priority: "medium" },
  { id: "capstone2", label: "Capstone Project II", units: 3, priority: "medium" },
  { id: "quant", label: "Quantitative Methods", units: 3, priority: "low" },
  { id: "filipino", label: "Filipino sa Konteksto ng Akademya", units: 3, priority: "low" },
];

const MISSIONS = [
  {
    id: "m1",
    title: "Barangay Tech Literacy Program",
    location: "Brgy. San Roque, Marikina City",
    category: "Education & Ethics",
    duration: "4 weeks",
    hours: 32,
    difficulty: "Moderate",
    covers: ["ethics", "leadership"],
    coverLabels: ["Ethics in IT & Society", "Leadership & Management"],
    units: 6,
    description:
      "Organize and lead a series of free digital literacy workshops for senior citizens and out-of-school youth in the barangay. You will handle curriculum design, facilitation, and post-session evaluations.",
    outcomes: [
      "Design a 4-session tech literacy module",
      "Facilitate workshops for 20+ community members",
      "Submit a written reflection on ethical challenges in tech access",
      "Lead a small volunteer team of 3–5 people",
    ],
    slots: 3,
    badge: "Community Leader",
  },
  {
    id: "m2",
    title: "Barangay Health Records Digitization",
    location: "Brgy. Holy Spirit, Quezon City",
    category: "IT Practicum",
    duration: "6 weeks",
    hours: 48,
    difficulty: "Advanced",
    covers: ["capstone1", "capstone2"],
    coverLabels: ["Capstone Project I", "Capstone Project II"],
    units: 6,
    description:
      "Work with the barangay health center to digitize and organize physical health records using a simple database system. You will document the process, present findings, and hand over a functional digital archive.",
    outcomes: [
      "Audit and organize 500+ paper health records",
      "Build or configure a records management system",
      "Document the full project lifecycle",
      "Present outcomes to barangay officials",
    ],
    slots: 2,
    badge: "IT Capstone Completer",
  },
  {
    id: "m3",
    title: "Livelihood Data Survey & Report",
    location: "Brgy. Bagong Silang, Caloocan City",
    category: "Research & Analysis",
    duration: "3 weeks",
    hours: 24,
    difficulty: "Beginner",
    covers: ["quant"],
    coverLabels: ["Quantitative Methods"],
    units: 3,
    description:
      "Conduct a household livelihood survey in partnership with the barangay council. Collect, encode, and analyze data on employment, income, and household needs using basic statistical tools.",
    outcomes: [
      "Design a survey instrument with 15+ quantitative indicators",
      "Collect data from 50+ households",
      "Produce a statistical summary report with charts",
      "Present findings at a barangay assembly",
    ],
    slots: 5,
    badge: "Data Analyst",
  },
  {
    id: "m4",
    title: "Barangay Newsletter & Communications",
    location: "Brgy. Poblacion, Makati City",
    category: "Language & Communications",
    duration: "3 weeks",
    hours: 20,
    difficulty: "Beginner",
    covers: ["filipino"],
    coverLabels: ["Filipino sa Konteksto ng Akademya"],
    units: 3,
    description:
      "Write and produce a monthly community newsletter in Filipino for the barangay. Content includes local announcements, health advisories, and community stories. Submit two issues with editorial notes.",
    outcomes: [
      "Write 3,000+ words of formal Filipino content",
      "Produce 2 complete newsletter issues",
      "Interview 3+ community members for feature stories",
      "Submit editorial reflection on audience and context",
    ],
    slots: 4,
    badge: "Community Communicator",
  },
];

const PRIORITY_COLORS = {
  high: { bg: "#FFF0F0", text: "#C62828", border: "#FECDCA" },
  medium: { bg: "#FFF8F0", text: "#B45309", border: "#FDE8C8" },
  low: { bg: "#F0F4FF", text: "#1E40AF", border: "#C7D7FD" },
};

const DIFFICULTY_COLORS = {
  Beginner: { color: "#2E7D32", bg: "#EEFAF0", border: "#C6E8CE" },
  Moderate: { color: "#B45309", bg: "#FFF8F0", border: "#FDE8C8" },
  Advanced: { color: "#C62828", bg: "#FFF0F0", border: "#FECDCA" },
};

export default function BarangayMission() {
  const navigate = useNavigate();
  const [enrolled, setEnrolled] = useState([]);
  const [expanded, setExpanded] = useState(null);
  const [filterGap, setFilterGap] = useState("all");

  const toggleEnroll = (id) => {
    setEnrolled(prev =>
      prev.includes(id) ? prev.filter(e => e !== id) : [...prev, id]
    );
  };

  const coveredSubjects = new Set(
    enrolled.flatMap(id => MISSIONS.find(m => m.id === id)?.covers || [])
  );

  const totalUnitsEnrolled = enrolled.reduce((sum, id) => {
    return sum + (MISSIONS.find(m => m.id === id)?.units || 0);
  }, 0);

  const filteredMissions = filterGap === "all"
    ? MISSIONS
    : MISSIONS.filter(m => m.covers.includes(filterGap));

  const allGapsCovered = GAP_SUBJECTS.every(g => coveredSubjects.has(g.id));

  return (
    <div style={{ minHeight: "100vh", background: "#F7F6F3", display: "flex", fontFamily: "'Inter', 'Helvetica Neue', Helvetica, sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=DM+Serif+Display:ital@0;1&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        button { font-family: inherit; cursor: pointer; }
        .btn-primary:hover { background: #2C2925 !important; }
        .btn-ghost:hover { color: #1A1814 !important; }
        .mission-card:hover { border-color: #C4BFB6 !important; box-shadow: 0 2px 12px rgba(26,24,20,0.06) !important; }
        .filter-chip:hover { border-color: #1A1814 !important; color: #1A1814 !important; }
        .enroll-btn:hover { opacity: 0.88 !important; }
        ::-webkit-scrollbar { width: 3px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: #DDD8D0; border-radius: 99px; }
        @keyframes slideIn { from { opacity: 0; transform: translateX(16px); } to { opacity: 1; transform: translateX(0); } }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes pulse { 0%,100% { opacity: 1; } 50% { opacity: 0.6; } }
      `}</style>

      <Sidebar />

      <main style={{ flex: 1, minWidth: 0, overflowY: "auto", padding: "48px 56px 80px", marginLeft: "280px" }}>
        <div style={{ maxWidth: "800px" }}>

          {/* Breadcrumb */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "44px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <button className="btn-ghost" onClick={() => navigate("/scheduler")}
                style={{ background: "none", border: "none", color: "#A09990", fontSize: "12px", cursor: "pointer", display: "flex", alignItems: "center", gap: "5px", padding: 0 }}>
                <svg width="13" height="13" viewBox="0 0 13 13" fill="none"><path d="M8 2.5L4.5 6.5 8 10.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                Study Scheduler
              </button>
              <span style={{ color: "#DDD8D0", fontSize: "12px" }}>/</span>
              <span style={{ fontSize: "12px", color: "#4A4540", fontWeight: "500" }}>Barangay Mission</span>
            </div>
            <span style={{ fontSize: "11px", color: "#B0AAA0", letterSpacing: "0.05em" }}>Step 5 of 5</span>
          </div>

          {/* Page heading */}
          <div style={{ marginBottom: "36px", animation: "slideIn 0.3s ease both" }}>
            <p style={{ fontSize: "11px", color: "#A09990", textTransform: "uppercase", letterSpacing: "0.1em", fontWeight: "500", marginBottom: "10px" }}>Barangay Mission</p>
            <h1 style={{ fontSize: "30px", fontFamily: "'DM Serif Display', Georgia, serif", fontWeight: "400", color: "#1A1814", letterSpacing: "-0.5px", lineHeight: "1.2", marginBottom: "12px" }}>
              Serve your community.<br />
              <span style={{ fontStyle: "italic", color: "#6E685F" }}>Complete your degree.</span>
            </h1>
            <p style={{ fontSize: "14px", color: "#6E685F", lineHeight: "1.75", maxWidth: "520px" }}>
              Each mission below is matched to one or more of your gap subjects. Complete a mission and the documented work counts as academic evidence for your CHED panel interview.
            </p>
          </div>

          {/* Gap coverage tracker */}
          <div style={{ background: "#1A1814", borderRadius: "10px", padding: "24px 28px", marginBottom: "28px", animation: "fadeUp 0.35s 0.05s ease both" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "18px" }}>
              <div style={{ fontSize: "10px", color: "#3A3631", textTransform: "uppercase", letterSpacing: "0.1em", fontWeight: "500" }}>Gap Coverage Progress</div>
              <div style={{ fontSize: "12px", color: "#6E685F" }}>
                <span style={{ color: "#F7F6F3", fontWeight: "600" }}>{coveredSubjects.size}</span> / {GAP_SUBJECTS.length} subjects covered
              </div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              {GAP_SUBJECTS.map(subj => {
                const isCovered = coveredSubjects.has(subj.id);
                const pc = PRIORITY_COLORS[subj.priority];
                return (
                  <div key={subj.id} style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                    <div style={{ width: "18px", height: "18px", borderRadius: "50%", background: isCovered ? "#F7F6F3" : "transparent", border: `1.5px solid ${isCovered ? "#F7F6F3" : "#2E2B27"}`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, transition: "all 0.3s" }}>
                      {isCovered && <svg width="9" height="9" viewBox="0 0 9 9" fill="none"><path d="M2 4.5l1.5 1.5 3.5-3.5" stroke="#1A1814" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>}
                    </div>
                    <span style={{ flex: 1, fontSize: "12px", color: isCovered ? "#F7F6F3" : "#4A4540", fontWeight: isCovered ? "500" : "400", transition: "color 0.3s" }}>{subj.label}</span>
                    <span style={{ fontSize: "10px", fontWeight: "500", color: isCovered ? "#2E7D32" : pc.text, background: isCovered ? "#EEFAF0" : pc.bg, border: `1px solid ${isCovered ? "#C6E8CE" : pc.border}`, padding: "2px 8px", borderRadius: "99px", transition: "all 0.3s" }}>
                      {isCovered ? "✓ Covered" : subj.priority === "high" ? "High Priority" : subj.priority === "medium" ? "Medium" : "Low Priority"}
                    </span>
                  </div>
                );
              })}
            </div>
            {/* Progress bar */}
            <div style={{ marginTop: "20px", height: "4px", background: "#2A2621", borderRadius: "99px", overflow: "hidden" }}>
              <div style={{ height: "100%", width: `${(coveredSubjects.size / GAP_SUBJECTS.length) * 100}%`, background: "#F7F6F3", borderRadius: "99px", transition: "width 0.5s cubic-bezier(0.4,0,0.2,1)" }} />
            </div>
          </div>

          {/* Enrolled summary */}
          {enrolled.length > 0 && (
            <div style={{ padding: "14px 18px", background: "#EEFAF0", border: "1px solid #C6E8CE", borderRadius: "6px", display: "flex", gap: "10px", marginBottom: "28px", animation: "fadeUp 0.25s ease both" }}>
              <svg style={{ flexShrink: 0, marginTop: "1px" }} width="14" height="14" viewBox="0 0 14 14" fill="none"><circle cx="7" cy="7" r="6" stroke="#2E7D32" strokeWidth="1.2" /><path d="M4.5 7l2 2 3-4" stroke="#2E7D32" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
              <p style={{ fontSize: "12px", color: "#2E7D32", lineHeight: "1.7", margin: 0 }}>
                You are enrolled in <strong style={{ fontWeight: "600" }}>{enrolled.length} mission{enrolled.length > 1 ? "s" : ""}</strong> covering <strong style={{ fontWeight: "600" }}>{totalUnitsEnrolled} units</strong>. Complete and document each mission to submit as academic evidence.
              </p>
            </div>
          )}

          {/* Filter chips */}
          <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "20px" }}>
            <button className="filter-chip" onClick={() => setFilterGap("all")}
              style={{ padding: "6px 14px", border: `1px solid ${filterGap === "all" ? "#1A1814" : "#DDD8D0"}`, borderRadius: "99px", background: filterGap === "all" ? "#1A1814" : "#fff", color: filterGap === "all" ? "#F7F6F3" : "#6E685F", fontSize: "11px", fontWeight: filterGap === "all" ? "500" : "400", transition: "all 0.15s" }}>
              All Missions
            </button>
            {GAP_SUBJECTS.map(subj => (
              <button key={subj.id} className="filter-chip" onClick={() => setFilterGap(subj.id)}
                style={{ padding: "6px 14px", border: `1px solid ${filterGap === subj.id ? "#1A1814" : "#DDD8D0"}`, borderRadius: "99px", background: filterGap === subj.id ? "#1A1814" : "#fff", color: filterGap === subj.id ? "#F7F6F3" : "#6E685F", fontSize: "11px", fontWeight: filterGap === subj.id ? "500" : "400", transition: "all 0.15s", whiteSpace: "nowrap" }}>
                {subj.label.split(" ").slice(0, 3).join(" ")}
              </button>
            ))}
          </div>

          {/* Mission cards */}
          <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginBottom: "40px" }}>
            {filteredMissions.map((mission, idx) => {
              const isEnrolled = enrolled.includes(mission.id);
              const isExpanded = expanded === mission.id;
              const dc = DIFFICULTY_COLORS[mission.difficulty];

              return (
                <div key={mission.id} className="mission-card"
                  style={{ background: "#fff", border: `1px solid ${isEnrolled ? "#C6E8CE" : "#EAE7E2"}`, borderRadius: "10px", overflow: "hidden", transition: "all 0.2s", boxShadow: isEnrolled ? "0 0 0 2px rgba(46,125,50,0.08)" : "none", animation: `fadeUp 0.3s ${idx * 0.05}s ease both` }}>

                  {/* Card header */}
                  <div style={{ padding: "20px 20px 0" }}>
                    <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "16px", marginBottom: "12px" }}>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "6px", flexWrap: "wrap" }}>
                          <span style={{ fontSize: "10px", color: "#A09990", background: "#F5F3F0", padding: "2px 8px", borderRadius: "99px" }}>{mission.category}</span>
                          <span style={{ fontSize: "10px", fontWeight: "500", color: dc.color, background: dc.bg, border: `1px solid ${dc.border}`, padding: "2px 8px", borderRadius: "99px" }}>{mission.difficulty}</span>
                          {isEnrolled && (
                            <span style={{ fontSize: "10px", fontWeight: "500", color: "#2E7D32", background: "#EEFAF0", border: "1px solid #C6E8CE", padding: "2px 8px", borderRadius: "99px" }}>✓ Enrolled</span>
                          )}
                        </div>
                        <h3 style={{ fontSize: "15px", fontWeight: "600", color: "#1A1814", lineHeight: "1.3", marginBottom: "4px" }}>{mission.title}</h3>
                        <div style={{ display: "flex", alignItems: "center", gap: "5px" }}>
                          <svg width="11" height="11" viewBox="0 0 11 11" fill="none"><circle cx="5.5" cy="4.5" r="2" stroke="#A09990" strokeWidth="1.1" /><path d="M5.5 10S2 7 2 4.5a3.5 3.5 0 017 0C9 7 5.5 10 5.5 10z" stroke="#A09990" strokeWidth="1.1" /></svg>
                          <span style={{ fontSize: "11px", color: "#A09990" }}>{mission.location}</span>
                        </div>
                      </div>

                      {/* Units badge */}
                      <div style={{ flexShrink: 0, background: "#1A1814", borderRadius: "8px", padding: "10px 14px", textAlign: "center" }}>
                        <div style={{ fontSize: "20px", fontFamily: "'DM Serif Display', Georgia, serif", color: "#F7F6F3", lineHeight: "1" }}>{mission.units}</div>
                        <div style={{ fontSize: "9px", color: "#4A4540", textTransform: "uppercase", letterSpacing: "0.08em", marginTop: "2px" }}>units</div>
                      </div>
                    </div>

                    {/* Covers pills */}
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "5px", marginBottom: "14px" }}>
                      <span style={{ fontSize: "10px", color: "#A09990", marginRight: "2px" }}>Covers:</span>
                      {mission.coverLabels.map(label => (
                        <span key={label} style={{ fontSize: "10px", color: "#6E685F", background: "#F0EDE8", border: "1px solid #E0DCD5", padding: "2px 8px", borderRadius: "99px" }}>{label}</span>
                      ))}
                    </div>

                    {/* Meta row */}
                    <div style={{ display: "flex", gap: "20px", paddingBottom: "16px", borderBottom: "1px solid #F5F3F0" }}>
                      {[
                        { icon: "⏱", label: mission.duration },
                        { icon: "🕐", label: `${mission.hours} hours` },
                        { icon: "👥", label: `${mission.slots} slots left` },
                      ].map(item => (
                        <div key={item.label} style={{ display: "flex", alignItems: "center", gap: "5px" }}>
                          <span style={{ fontSize: "11px" }}>{item.icon}</span>
                          <span style={{ fontSize: "11px", color: "#A09990" }}>{item.label}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Expandable details */}
                  {isExpanded && (
                    <div style={{ padding: "16px 20px", background: "#FAFAF8", borderBottom: "1px solid #F0EDE8", animation: "fadeUp 0.2s ease both" }}>
                      <p style={{ fontSize: "13px", color: "#4A4540", lineHeight: "1.75", marginBottom: "14px" }}>{mission.description}</p>
                      <div style={{ fontSize: "11px", color: "#A09990", textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: "500", marginBottom: "8px" }}>Required Outputs</div>
                      <div style={{ display: "flex", flexDirection: "column", gap: "6px", marginBottom: "14px" }}>
                        {mission.outcomes.map((o, i) => (
                          <div key={i} style={{ display: "flex", gap: "8px", alignItems: "flex-start" }}>
                            <div style={{ width: "5px", height: "5px", borderRadius: "50%", background: "#C4BFB6", marginTop: "6px", flexShrink: 0 }} />
                            <span style={{ fontSize: "12px", color: "#4A4540", lineHeight: "1.6" }}>{o}</span>
                          </div>
                        ))}
                      </div>
                      <div style={{ display: "inline-flex", alignItems: "center", gap: "6px", padding: "6px 12px", background: "#1A1814", borderRadius: "99px" }}>
                        <svg width="11" height="11" viewBox="0 0 11 11" fill="none"><path d="M5.5 1l1.1 3.4H10L7.2 6.6l1.1 3.4-2.8-2-2.8 2 1.1-3.4L1 4.4h3.4z" stroke="#F7F6F3" strokeWidth="1" fill="none" /></svg>
                        <span style={{ fontSize: "10px", color: "#F7F6F3", fontWeight: "500" }}>Badge: {mission.badge}</span>
                      </div>
                    </div>
                  )}

                  {/* Card footer */}
                  <div style={{ padding: "12px 20px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <button onClick={() => setExpanded(isExpanded ? null : mission.id)}
                      style={{ display: "inline-flex", alignItems: "center", gap: "5px", background: "none", border: "none", color: "#A09990", fontSize: "12px", cursor: "pointer", padding: 0 }}>
                      {isExpanded ? "Hide details" : "View details"}
                      <svg width="11" height="11" viewBox="0 0 11 11" fill="none" style={{ transform: isExpanded ? "rotate(180deg)" : "rotate(0deg)", transition: "transform 0.2s" }}><path d="M2 4l3.5 3.5L9 4" stroke="#A09990" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    </button>
                    <button className="enroll-btn" onClick={() => toggleEnroll(mission.id)}
                      style={{ display: "inline-flex", alignItems: "center", gap: "7px", padding: "8px 18px", background: isEnrolled ? "#EEFAF0" : "#1A1814", color: isEnrolled ? "#2E7D32" : "#F7F6F3", border: `1px solid ${isEnrolled ? "#C6E8CE" : "#1A1814"}`, borderRadius: "6px", fontSize: "12px", fontWeight: "500", transition: "all 0.18s", letterSpacing: "0.01em" }}>
                      {isEnrolled ? (
                        <>
                          <svg width="11" height="11" viewBox="0 0 11 11" fill="none"><path d="M2 5.5l2 2 5-5" stroke="#2E7D32" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
                          Enrolled
                        </>
                      ) : (
                        <>
                          <svg width="11" height="11" viewBox="0 0 11 11" fill="none"><path d="M5.5 2v7M2 5.5h7" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" /></svg>
                          Enroll in Mission
                        </>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Footer CTA */}
          <div style={{ background: allGapsCovered ? "#1A1814" : "#fff", border: `1px solid ${allGapsCovered ? "#1A1814" : "#EAE7E2"}`, borderRadius: "10px", padding: "28px 32px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "24px", transition: "all 0.4s" }}>
            <div>
              {allGapsCovered ? (
                <>
                  <div style={{ display: "inline-flex", alignItems: "center", gap: "6px", padding: "4px 10px", background: "rgba(247,246,243,0.1)", borderRadius: "99px", marginBottom: "10px" }}>
                    <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#4CAF50", animation: "pulse 2s infinite" }} />
                    <span style={{ fontSize: "10px", color: "#A09990", letterSpacing: "0.06em", textTransform: "uppercase", fontWeight: "500" }}>All gaps covered</span>
                  </div>
                  <div style={{ fontSize: "16px", fontFamily: "'DM Serif Display', Georgia, serif", color: "#F7F6F3", marginBottom: "4px" }}>You're ready for your panel interview.</div>
                  <div style={{ fontSize: "12px", color: "#6E685F" }}>Submit your enrolled missions and compiled portfolio to your HEI.</div>
                </>
              ) : (
                <>
                  <div style={{ fontSize: "13px", fontWeight: "500", color: "#1A1814", marginBottom: "4px" }}>
                    {enrolled.length === 0
                      ? "Enroll in missions to cover your gap subjects"
                      : `${GAP_SUBJECTS.length - coveredSubjects.size} gap subject${GAP_SUBJECTS.length - coveredSubjects.size > 1 ? "s" : ""} still uncovered`}
                  </div>
                  <div style={{ fontSize: "12px", color: "#A09990" }}>
                    {enrolled.length === 0
                      ? "Each mission maps directly to one or more of your required subjects."
                      : "Enroll in more missions or check your study plan for remaining subjects."}
                  </div>
                </>
              )}
            </div>
            <button
              className="btn-primary"
              onClick={() => navigate("/defense")}
              disabled={!allGapsCovered}
              style={{ display: "inline-flex", alignItems: "center", gap: "10px", padding: "13px 24px", background: allGapsCovered ? "#F7F6F3" : "#EAE7E2", color: allGapsCovered ? "#1A1814" : "#A09990", border: "none", borderRadius: "6px", fontSize: "13px", fontWeight: "500", transition: "all 0.2s", letterSpacing: "0.01em", cursor: allGapsCovered ? "pointer" : "not-allowed", flexShrink: 0 }}>
              Proceed to Panel Defense
              <svg width="13" height="13" viewBox="0 0 13 13" fill="none"><path d="M3 6.5h7M7 3.5l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </button>
          </div>

        </div>
      </main>
    </div>
  );
}

function Sidebar() {
  const NAV = [
    { id: "onboarding", label: "Smart Onboarding", done: true },
    { id: "upload", label: "Work Evidence Upload", done: true },
    { id: "mapping", label: "AI Competency Mapping", done: true },
    { id: "scheduler", label: "Study Scheduler", done: true },
    { id: "barangay", label: "Barangay Mission", active: true },
  ];

  return (
    <StudentSidebar activePath="/barangay" />
  );
}