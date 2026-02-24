import { useState } from "react";
import { useNavigate } from "react-router-dom";
import LGUSidebar from "../components/LGUsidebar.jsx";

const PROJECT = {
  title: "Health Center Medicine Inventory System",
  category: "Information Technology",
  deadline: "Mar 15, 2026",
  slots: 1,
  tags: ["Database Management", "Systems Analysis & Design", "Technical Documentation"],
  unitsOffered: 9,
};

const APPLICANTS = [
  {
    id: "s1",
    name: "Juan dela Cruz",
    degree: "BS Information Technology",
    jobTitle: "Technical / Repair Technician",
    yearsExp: 6,
    aiScore: 94,
    matchScore: 96,
    matchReason: "All 3 project tags match approved competencies in this student's gap analysis.",
    status: "active",        // active | pending | rejected
    appliedDate: "Feb 3, 2026",
    avatar: "JD",
  },
  {
    id: "s2",
    name: "Carlo Mendoza",
    degree: "BS Information Systems",
    jobTitle: "Data Encoder",
    yearsExp: 5,
    aiScore: 81,
    matchScore: 81,
    matchReason: "2 of 3 project tags match. Systems Analysis & Design is not in gap list.",
    status: "pending",
    appliedDate: "Feb 5, 2026",
    avatar: "CM",
  },
  {
    id: "s3",
    name: "Patricia Lim",
    degree: "BS Computer Science",
    jobTitle: "IT Support Specialist",
    yearsExp: 7,
    aiScore: 88,
    matchScore: 74,
    matchReason: "1 of 3 tags match. Strong profile but degree taxonomy differs.",
    status: "pending",
    appliedDate: "Feb 6, 2026",
    avatar: "PL",
  },
];

const MILESTONES = [
  {
    id: "m1",
    title: "Requirements Gathering & System Design",
    dueDate: "Feb 20, 2026",
    status: "done",
    studentNote: "Interviewed 3 health center staff. Created system flowchart and data schema. Shared draft with barangay contact for review.",
    lguVerified: true,
    lguNote: "Verified. Flowchart was reviewed and approved by Kagawad Rosa Dela Vega.",
  },
  {
    id: "m2",
    title: "Database Build & Core Features",
    dueDate: "Feb 28, 2026",
    status: "done",
    studentNote: "Database built using SQLite. CRUD operations for medicine entries complete. Low-stock alert logic implemented.",
    lguVerified: true,
    lguNote: "Tested by health center staff. Staff confirmed low-stock alert works correctly.",
  },
  {
    id: "m3",
    title: "User Interface & Training Materials",
    dueDate: "Mar 7, 2026",
    status: "in-progress",
    studentNote: "UI mockups submitted. User manual draft at 60% — waiting for barangay feedback on terminology.",
    lguVerified: false,
    lguNote: "",
  },
  {
    id: "m4",
    title: "Final Testing, Handover & Training Session",
    dueDate: "Mar 15, 2026",
    status: "upcoming",
    studentNote: "",
    lguVerified: false,
    lguNote: "",
  },
];

const GROUND_TRUTH_QUESTIONS = [
  { id: "gt1", question: "Did the student attend scheduled check-ins on time?",            answer: null },
  { id: "gt2", question: "Is the delivered system actually being used by barangay staff?", answer: null },
  { id: "gt3", question: "Did the student communicate problems or delays proactively?",    answer: null },
  { id: "gt4", question: "Would you accept this student for a future project?",            answer: null },
];

const MILESTONE_STYLES = {
  done:        { dot: "#2E7D32", dotBg: "#EEFAF0", label: "Done",        labelColor: "#2E7D32", labelBg: "#EEFAF0", labelBorder: "#C6E8CE" },
  "in-progress":{ dot: "#1E40AF", dotBg: "#EFF6FF", label: "In Progress", labelColor: "#1E40AF", labelBg: "#EFF6FF", labelBorder: "#BFDBFE" },
  upcoming:    { dot: "#C4BFB6", dotBg: "#F5F3F0", label: "Upcoming",    labelColor: "#A09990", labelBg: "#F5F3F0", labelBorder: "#EAE7E2" },
};

function ConfidenceRing({ score, size = 38 }) {
  const stroke = 3.2, r = (size - stroke) / 2, circ = 2 * Math.PI * r;
  const color = score >= 90 ? "#2E7D32" : score >= 80 ? "#1E40AF" : "#B45309";
  return (
    <div style={{ position: "relative", width: size, height: size, flexShrink: 0 }}>
      <svg width={size} height={size} style={{ transform: "rotate(-90deg)" }}>
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="#EAE7E2" strokeWidth={stroke}/>
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={color} strokeWidth={stroke}
          strokeDasharray={`${(score/100)*circ} ${circ}`} strokeLinecap="round"/>
      </svg>
      <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <span style={{ fontSize: "9px", fontWeight: "600", color }}>{score}</span>
      </div>
    </div>
  );
}

export default function StudentCollaboration() {
  const navigate = useNavigate();

  const [applicants, setApplicants]           = useState(APPLICANTS);
  const [milestones, setMilestones]           = useState(MILESTONES);
  const [groundTruth, setGroundTruth]         = useState(GROUND_TRUTH_QUESTIONS);
  const [expandedMilestone, setExpandedMilestone] = useState("m3");
  const [lguNoteInputs, setLguNoteInputs]     = useState({});
  const [activeTab, setActiveTab]             = useState("progress"); // "applicants" | "progress" | "groundtruth"
  const [overallRating, setOverallRating]     = useState(0);
  const [overallNote, setOverallNote]         = useState("");

  const activeStudent = applicants.find(a => a.status === "active");
  const pendingApplicants = applicants.filter(a => a.status === "pending");
  const doneCount = milestones.filter(m => m.status === "done").length;
  const progressPct = Math.round((doneCount / milestones.length) * 100);
  const gtAnswered = groundTruth.filter(q => q.answer !== null).length;
  const gtAllDone  = gtAnswered === groundTruth.length;

  const acceptApplicant = (id) => {
    setApplicants(prev => prev.map(a =>
      a.id === id ? { ...a, status: "active" } :
      a.status === "active" ? { ...a, status: "rejected" } : a
    ));
  };

  const rejectApplicant = (id) => {
    setApplicants(prev => prev.map(a => a.id === id ? { ...a, status: "rejected" } : a));
  };

  const verifyMilestone = (mid) => {
    const note = lguNoteInputs[mid] || "";
    setMilestones(prev => prev.map(m => m.id === mid ? { ...m, lguVerified: true, lguNote: note } : m));
  };

  const answerGT = (qid, answer) => {
    setGroundTruth(prev => prev.map(q => q.id === qid ? { ...q, answer } : q));
  };

  const TABS = [
    { id: "applicants",  label: "Student Applicants", badge: pendingApplicants.length || null },
    { id: "progress",    label: "Project Progress" },
    { id: "groundtruth", label: "Ground Truth", badge: !gtAllDone ? `${gtAnswered}/${groundTruth.length}` : null },
  ];

  return (
    <div style={{ minHeight: "100vh", background: "#F7F6F3", display: "flex", fontFamily: "'Inter','Helvetica Neue',Helvetica,sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=DM+Serif+Display:ital@0;1&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        button, input, textarea { font-family: inherit; cursor: pointer; }
        input:focus, textarea:focus { outline: none; }
        .btn-primary:hover { background: #2C2925 !important; }
        .tab-btn:hover     { background: #F0EDE8 !important; }
        .gt-btn:hover      { opacity: 0.8 !important; }
        .star-btn:hover    { transform: scale(1.15) !important; }
        ::-webkit-scrollbar { width: 3px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: #DDD8D0; border-radius: 99px; }
        @keyframes fadeUp     { from { opacity:0; transform:translateY(8px);  } to { opacity:1; transform:translateY(0);   } }
        @keyframes slideIn    { from { opacity:0; transform:translateX(10px); } to { opacity:1; transform:translateX(0);   } }
        @keyframes expandDown { from { opacity:0; transform:translateY(-4px); } to { opacity:1; transform:translateY(0);   } }
        @keyframes pulse      { 0%,100%{opacity:1} 50%{opacity:0.4} }
      `}</style>

      <LGUSidebar activePath="/lgu/collaboration" />

      <main style={{ flex: 1, minWidth: 0, overflowY: "auto", padding: "44px 52px 80px", marginLeft: "256px" }}>
        <div style={{ maxWidth: "860px" }}>

          {/* Breadcrumb */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "36px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <button onClick={() => navigate("/lgu")}
                style={{ display: "flex", alignItems: "center", gap: "5px", background: "none", border: "none", color: "#A09990", fontSize: "12px", cursor: "pointer", padding: 0 }}>
                <svg width="13" height="13" viewBox="0 0 13 13" fill="none"><path d="M8 2.5L4.5 6.5 8 10.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                Dashboard
              </button>
              <span style={{ color: "#DDD8D0" }}>/</span>
              <span style={{ fontSize: "12px", color: "#4A4540", fontWeight: "500" }}>Student Collaboration</span>
            </div>
            <span style={{ fontSize: "11px", color: "#B0AAA0", letterSpacing: "0.05em" }}>Screen 4 of 5</span>
          </div>

          {/* Page heading */}
          <div style={{ marginBottom: "24px", animation: "fadeUp 0.3s ease both" }}>
            <p style={{ fontSize: "11px", color: "#A09990", textTransform: "uppercase", letterSpacing: "0.1em", fontWeight: "500", marginBottom: "8px" }}>Student Collaboration & Monitoring</p>
            <h1 style={{ fontSize: "28px", fontFamily: "'DM Serif Display',Georgia,serif", fontWeight: "400", color: "#1A1814", letterSpacing: "-0.5px", lineHeight: "1.2", marginBottom: "6px" }}>
              {PROJECT.title}
            </h1>
            <p style={{ fontSize: "13px", color: "#A09990" }}>
              {PROJECT.category} · Due {PROJECT.deadline} · {PROJECT.unitsOffered} units at stake
            </p>
          </div>

          {/* Summary cards */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "10px", marginBottom: "24px", animation: "fadeUp 0.3s 0.05s ease both" }}>
            {[
              { label: "Active Student",   value: activeStudent ? "1"  : "None", sub: activeStudent?.name || "No match yet", cardBg: activeStudent ? "#EFF6FF" : "#fff", cardBorder: activeStudent ? "#BFDBFE" : "#EAE7E2", valueColor: activeStudent ? "#1E40AF" : "#A09990" },
              { label: "Applicants",       value: applicants.length, sub: `${pendingApplicants.length} pending review` },
              { label: "Progress",         value: `${progressPct}%`, sub: `${doneCount} of ${milestones.length} milestones`, cardBg: progressPct === 100 ? "#EEFAF0" : "#fff", cardBorder: progressPct === 100 ? "#C6E8CE" : "#EAE7E2", valueColor: progressPct === 100 ? "#2E7D32" : "#1A1814" },
              { label: "Ground Truth",     value: `${gtAnswered}/${groundTruth.length}`, sub: "questions answered", cardBg: gtAllDone ? "#EEFAF0" : "#fff", cardBorder: gtAllDone ? "#C6E8CE" : "#EAE7E2", valueColor: gtAllDone ? "#2E7D32" : "#1A1814" },
            ].map((s, i) => (
              <div key={i} style={{ background: s.cardBg || "#fff", border: `1px solid ${s.cardBorder || "#EAE7E2"}`, borderRadius: "10px", padding: "18px 20px" }}>
                <div style={{ fontSize: "10px", color: "#A09990", textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: "500", marginBottom: "10px" }}>{s.label}</div>
                <div style={{ fontSize: "26px", fontFamily: "'DM Serif Display',Georgia,serif", color: s.valueColor || "#1A1814", lineHeight: "1", marginBottom: "4px" }}>{s.value}</div>
                <div style={{ fontSize: "11px", color: "#A09990" }}>{s.sub}</div>
              </div>
            ))}
          </div>

          {/* Tags strip */}
          <div style={{ display: "flex", gap: "6px", flexWrap: "wrap", marginBottom: "28px", animation: "fadeUp 0.3s 0.08s ease both" }}>
            <span style={{ fontSize: "10px", color: "#A09990", alignSelf: "center", marginRight: "2px" }}>Required tags:</span>
            {PROJECT.tags.map(tag => (
              <span key={tag} style={{ fontSize: "11px", color: "#1A1814", background: "#F5F3F0", border: "1px solid #EAE7E2", padding: "3px 10px", borderRadius: "99px" }}>{tag}</span>
            ))}
          </div>

          {/* ── TABS ── */}
          <div style={{ display: "flex", gap: "2px", marginBottom: "20px", background: "#F0EDE8", borderRadius: "8px", padding: "4px", animation: "fadeUp 0.3s 0.1s ease both" }}>
            {TABS.map(tab => (
              <button key={tab.id} className="tab-btn" onClick={() => setActiveTab(tab.id)}
                style={{ flex: 1, padding: "9px 14px", borderRadius: "6px", background: activeTab === tab.id ? "#fff" : "transparent", border: "none", fontSize: "12px", fontWeight: activeTab === tab.id ? "500" : "400", color: activeTab === tab.id ? "#1A1814" : "#6E685F", transition: "background 0.15s", display: "flex", alignItems: "center", justifyContent: "center", gap: "6px", boxShadow: activeTab === tab.id ? "0 1px 3px rgba(0,0,0,0.08)" : "none" }}>
                {tab.label}
                {tab.badge && (
                  <span style={{ fontSize: "9px", fontWeight: "600", color: activeTab === tab.id ? "#B45309" : "#A09990", background: activeTab === tab.id ? "#FFF8F0" : "#EAE7E2", border: activeTab === tab.id ? "1px solid #FDE8C8" : "none", padding: "1px 6px", borderRadius: "99px" }}>{tab.badge}</span>
                )}
              </button>
            ))}
          </div>

          {/* ══ TAB: APPLICANTS ══ */}
          {activeTab === "applicants" && (
            <div style={{ animation: "fadeUp 0.2s ease both" }}>
              {applicants.map((a, i) => {
                const isActive   = a.status === "active";
                const isPending  = a.status === "pending";
                const isRejected = a.status === "rejected";
                return (
                  <div key={a.id}
                    style={{ background: "#fff", border: `1.5px solid ${isActive ? "#BFDBFE" : isRejected ? "#F0EDE8" : "#EAE7E2"}`, borderRadius: "10px", padding: "18px 20px", marginBottom: "10px", opacity: isRejected ? 0.55 : 1, animation: `slideIn 0.25s ${i*0.05}s ease both` }}>
                    <div style={{ display: "flex", alignItems: "flex-start", gap: "14px" }}>

                      {/* Avatar + ring */}
                      <div style={{ position: "relative", flexShrink: 0 }}>
                        <div style={{ width: "44px", height: "44px", borderRadius: "50%", background: isActive ? "#EFF6FF" : "#F5F3F0", display: "flex", alignItems: "center", justifyContent: "center" }}>
                          <span style={{ fontSize: "13px", fontWeight: "600", color: isActive ? "#1E40AF" : "#6E685F" }}>{a.avatar}</span>
                        </div>
                        {isActive && (
                          <div style={{ position: "absolute", bottom: 0, right: 0, width: "12px", height: "12px", borderRadius: "50%", background: "#2E7D32", border: "2px solid #fff", animation: "pulse 2s infinite" }} />
                        )}
                      </div>

                      <div style={{ flex: 1 }}>
                        <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "4px", flexWrap: "wrap" }}>
                          <span style={{ fontSize: "14px", fontWeight: "600", color: "#1A1814" }}>{a.name}</span>
                          {isActive && <span style={{ fontSize: "9px", fontWeight: "600", color: "#1E40AF", background: "#EFF6FF", border: "1px solid #BFDBFE", padding: "2px 8px", borderRadius: "99px" }}>ACTIVE</span>}
                          {isRejected && <span style={{ fontSize: "9px", fontWeight: "500", color: "#A09990", background: "#F5F3F0", border: "1px solid #EAE7E2", padding: "2px 8px", borderRadius: "99px" }}>PASSED</span>}
                        </div>
                        <div style={{ fontSize: "12px", color: "#6E685F", marginBottom: "8px" }}>{a.jobTitle} · {a.degree} · {a.yearsExp} yrs exp</div>

                        {/* Match reason */}
                        <div style={{ padding: "8px 12px", background: "#FAFAF8", border: "1px solid #EAE7E2", borderRadius: "5px", display: "flex", gap: "7px", marginBottom: "12px" }}>
                          <svg style={{ flexShrink: 0, marginTop: "2px" }} width="11" height="11" viewBox="0 0 11 11" fill="none"><path d="M5.5 1l.8 2.6H9L6.7 5.3l.8 2.7-2-1.5-2 1.5.8-2.7L2 3.6h2.7z" stroke="#A09990" strokeWidth="1" strokeLinejoin="round"/></svg>
                          <span style={{ fontSize: "11px", color: "#6E685F", lineHeight: "1.6" }}>{a.matchReason}</span>
                        </div>

                        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px" }}>
                          <div style={{ display: "flex", gap: "16px" }}>
                            <div>
                              <div style={{ fontSize: "9px", color: "#A09990", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "2px" }}>AI Score</div>
                              <div style={{ display: "flex", alignItems: "center", gap: "5px" }}>
                                <ConfidenceRing score={a.aiScore} />
                                <span style={{ fontSize: "11px", color: "#6E685F" }}>overall</span>
                              </div>
                            </div>
                            <div>
                              <div style={{ fontSize: "9px", color: "#A09990", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "2px" }}>Project Match</div>
                              <div style={{ display: "flex", alignItems: "center", gap: "5px" }}>
                                <ConfidenceRing score={a.matchScore} />
                                <span style={{ fontSize: "11px", color: "#6E685F" }}>to this project</span>
                              </div>
                            </div>
                            <div>
                              <div style={{ fontSize: "9px", color: "#A09990", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "6px" }}>Applied</div>
                              <div style={{ fontSize: "11px", color: "#6E685F" }}>{a.appliedDate}</div>
                            </div>
                          </div>

                          {isPending && (
                            <div style={{ display: "flex", gap: "6px", flexShrink: 0 }}>
                              <button onClick={() => rejectApplicant(a.id)}
                                style={{ padding: "8px 14px", background: "#fff", border: "1px solid #DDD8D0", color: "#A09990", borderRadius: "6px", fontSize: "12px", fontWeight: "500" }}
                                onMouseEnter={e => e.currentTarget.style.borderColor = "#C62828"}
                                onMouseLeave={e => e.currentTarget.style.borderColor = "#DDD8D0"}>
                                Pass
                              </button>
                              <button onClick={() => acceptApplicant(a.id)}
                                style={{ padding: "8px 14px", background: "#1A1814", color: "#F7F6F3", border: "none", borderRadius: "6px", fontSize: "12px", fontWeight: "500" }}
                                onMouseEnter={e => e.currentTarget.style.background = "#2C2925"}
                                onMouseLeave={e => e.currentTarget.style.background = "#1A1814"}>
                                Accept
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* ══ TAB: PROJECT PROGRESS ══ */}
          {activeTab === "progress" && (
            <div style={{ animation: "fadeUp 0.2s ease both" }}>

              {/* Active student strip */}
              {activeStudent && (
                <div style={{ padding: "14px 18px", background: "#EFF6FF", border: "1px solid #BFDBFE", borderRadius: "8px", display: "flex", alignItems: "center", gap: "12px", marginBottom: "20px" }}>
                  <div style={{ width: "36px", height: "36px", borderRadius: "50%", background: "#BFDBFE", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <span style={{ fontSize: "12px", fontWeight: "600", color: "#1E40AF" }}>{activeStudent.avatar}</span>
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: "13px", fontWeight: "500", color: "#1E40AF", marginBottom: "1px" }}>{activeStudent.name}</div>
                    <div style={{ fontSize: "11px", color: "#3B82F6" }}>{activeStudent.degree} · {activeStudent.yearsExp} yrs exp · Accepted {activeStudent.appliedDate}</div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ fontSize: "22px", fontFamily: "'DM Serif Display',Georgia,serif", color: "#1E40AF", lineHeight: "1" }}>{progressPct}%</div>
                    <div style={{ fontSize: "10px", color: "#3B82F6" }}>complete</div>
                  </div>
                </div>
              )}

              {/* Milestone timeline */}
              <div style={{ position: "relative" }}>
                {/* vertical line */}
                <div style={{ position: "absolute", left: "19px", top: "20px", bottom: "20px", width: "1px", background: "#EAE7E2", zIndex: 0 }} />

                {milestones.map((m, i) => {
                  const ms = MILESTONE_STYLES[m.status];
                  const isOpen = expandedMilestone === m.id;
                  const canVerify = m.status !== "upcoming" && !m.lguVerified && m.studentNote;

                  return (
                    <div key={m.id} style={{ position: "relative", paddingLeft: "44px", marginBottom: "10px", animation: `slideIn 0.25s ${i * 0.05}s ease both` }}>
                      {/* dot */}
                      <div style={{ position: "absolute", left: "11px", top: "18px", width: "18px", height: "18px", borderRadius: "50%", background: ms.dotBg, border: `2px solid ${ms.dot}`, zIndex: 1, display: "flex", alignItems: "center", justifyContent: "center" }}>
                        {m.status === "done" && <svg width="8" height="8" viewBox="0 0 8 8" fill="none"><path d="M1.5 4l1.5 1.5 3.5-3.5" stroke={ms.dot} strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/></svg>}
                        {m.status === "in-progress" && <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: ms.dot, animation: "pulse 1.5s infinite" }} />}
                      </div>

                      <div style={{ background: "#fff", border: `1px solid ${isOpen ? "#C4BFB6" : "#EAE7E2"}`, borderRadius: "8px", overflow: "hidden", transition: "border-color 0.15s" }}>
                        {/* Header */}
                        <div style={{ padding: "14px 16px", display: "flex", alignItems: "center", gap: "10px", cursor: "pointer" }}
                          onClick={() => setExpandedMilestone(isOpen ? null : m.id)}>
                          <div style={{ flex: 1 }}>
                            <div style={{ display: "flex", alignItems: "center", gap: "7px", marginBottom: "3px", flexWrap: "wrap" }}>
                              <span style={{ fontSize: "13px", fontWeight: "500", color: "#1A1814" }}>{m.title}</span>
                              <span style={{ fontSize: "10px", fontWeight: "500", color: ms.labelColor, background: ms.labelBg, border: `1px solid ${ms.labelBorder}`, padding: "2px 7px", borderRadius: "99px" }}>{ms.label}</span>
                              {m.lguVerified && (
                                <span style={{ fontSize: "10px", fontWeight: "500", color: "#2E7D32", background: "#EEFAF0", border: "1px solid #C6E8CE", padding: "2px 7px", borderRadius: "99px", display: "inline-flex", alignItems: "center", gap: "3px" }}>
                                  <svg width="8" height="8" viewBox="0 0 8 8" fill="none"><path d="M1.5 4l1.5 1.5 3.5-3.5" stroke="#2E7D32" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                                  LGU Verified
                                </span>
                              )}
                            </div>
                            <div style={{ fontSize: "11px", color: "#A09990" }}>Due {m.dueDate}</div>
                          </div>
                          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" style={{ transform: isOpen ? "rotate(180deg)" : "rotate(0)", transition: "transform 0.2s", color: "#C4BFB6", flexShrink: 0 }}><path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/></svg>
                        </div>

                        {/* Expanded */}
                        {isOpen && (
                          <div style={{ borderTop: "1px solid #F0EDE8", animation: "expandDown 0.18s ease both" }}>

                            {/* Student note */}
                            {m.studentNote ? (
                              <div style={{ padding: "14px 16px", borderBottom: "1px solid #F5F3F0" }}>
                                <div style={{ fontSize: "10px", color: "#A09990", textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: "500", marginBottom: "7px", display: "flex", alignItems: "center", gap: "6px" }}>
                                  <div style={{ width: "16px", height: "16px", borderRadius: "50%", background: "#F5F3F0", display: "flex", alignItems: "center", justifyContent: "center" }}>
                                    <span style={{ fontSize: "8px", fontWeight: "600", color: "#6E685F" }}>JD</span>
                                  </div>
                                  Student Update
                                </div>
                                <p style={{ fontSize: "12px", color: "#4A4540", lineHeight: "1.75" }}>{m.studentNote}</p>
                              </div>
                            ) : (
                              <div style={{ padding: "14px 16px", borderBottom: "1px solid #F5F3F0" }}>
                                <p style={{ fontSize: "12px", color: "#C4BFB6", fontStyle: "italic" }}>Student has not submitted an update for this milestone yet.</p>
                              </div>
                            )}

                            {/* LGU verification */}
                            <div style={{ padding: "14px 16px", background: "#FAFAF8" }}>
                              <div style={{ fontSize: "10px", color: "#A09990", textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: "500", marginBottom: "8px" }}>LGU Ground Truth</div>

                              {m.lguVerified ? (
                                <div style={{ display: "flex", gap: "7px" }}>
                                  <svg style={{ flexShrink: 0, marginTop: "2px" }} width="12" height="12" viewBox="0 0 12 12" fill="none"><circle cx="6" cy="6" r="5.5" stroke="#2E7D32" strokeWidth="1.1"/><path d="M3.5 6l1.5 1.5 3.5-3.5" stroke="#2E7D32" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                                  <p style={{ fontSize: "12px", color: "#2E7D32", lineHeight: "1.7" }}>{m.lguNote || "Verified by barangay."}</p>
                                </div>
                              ) : canVerify ? (
                                <div>
                                  <textarea
                                    value={lguNoteInputs[m.id] || ""}
                                    onChange={e => setLguNoteInputs(n => ({ ...n, [m.id]: e.target.value }))}
                                    placeholder="Add your verification note — did this actually work for your community?"
                                    rows={2}
                                    style={{ width: "100%", padding: "9px 12px", background: "#fff", border: "1px solid #DDD8D0", borderRadius: "6px", fontSize: "12px", color: "#1A1814", resize: "none", lineHeight: "1.6", marginBottom: "8px" }}
                                  />
                                  <button onClick={() => verifyMilestone(m.id)}
                                    style={{ padding: "8px 16px", background: "#1A1814", color: "#F7F6F3", border: "none", borderRadius: "6px", fontSize: "12px", fontWeight: "500" }}
                                    onMouseEnter={e => e.currentTarget.style.background = "#2C2925"}
                                    onMouseLeave={e => e.currentTarget.style.background = "#1A1814"}>
                                    Mark as Verified
                                  </button>
                                </div>
                              ) : (
                                <p style={{ fontSize: "12px", color: "#C4BFB6", fontStyle: "italic" }}>
                                  {m.status === "upcoming" ? "Verification will be available once the student submits an update." : "Awaiting student update before verification."}
                                </p>
                              )}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* ══ TAB: GROUND TRUTH ══ */}
          {activeTab === "groundtruth" && (
            <div style={{ animation: "fadeUp 0.2s ease both" }}>
              <div style={{ padding: "14px 18px", background: "#FAFAF8", border: "1px solid #EAE7E2", borderRadius: "8px", marginBottom: "20px" }}>
                <div style={{ fontSize: "12px", color: "#6E685F", lineHeight: "1.75" }}>
                  Ground Truth is <strong style={{ color: "#1A1814", fontWeight: "500" }}>your perspective as the LGU</strong> on whether the student's work actually helped your community. These answers will be submitted to the assessor along with the completion certificate and override any self-reported data from the student.
                </div>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginBottom: "24px" }}>
                {groundTruth.map((q, i) => (
                  <div key={q.id} style={{ background: "#fff", border: `1px solid ${q.answer !== null ? "#C6E8CE" : "#EAE7E2"}`, borderRadius: "8px", padding: "18px 20px", animation: `slideIn 0.25s ${i*0.05}s ease both` }}>
                    <p style={{ fontSize: "13px", fontWeight: "500", color: "#1A1814", lineHeight: "1.6", marginBottom: "14px" }}>{i + 1}. {q.question}</p>
                    <div style={{ display: "flex", gap: "8px" }}>
                      {[
                        { val: true,  label: "Yes", color: "#2E7D32", bg: "#EEFAF0", border: "#C6E8CE" },
                        { val: false, label: "No",  color: "#C62828", bg: "#FFF0F0", border: "#FECDCA" },
                      ].map(opt => {
                        const isActive = q.answer === opt.val;
                        return (
                          <button key={String(opt.val)} className="gt-btn"
                            onClick={() => answerGT(q.id, opt.val)}
                            style={{ padding: "9px 24px", border: `1.5px solid ${isActive ? opt.border : "#DDD8D0"}`, borderRadius: "6px", background: isActive ? opt.bg : "#fff", color: isActive ? opt.color : "#A09990", fontSize: "13px", fontWeight: isActive ? "600" : "400", transition: "all 0.15s" }}>
                            {opt.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>

              {/* Overall rating */}
              <div style={{ background: "#fff", border: "1px solid #EAE7E2", borderRadius: "10px", overflow: "hidden", marginBottom: "16px" }}>
                <div style={{ padding: "14px 18px", background: "#FAFAF8", borderBottom: "1px solid #F0EDE8" }}>
                  <span style={{ fontSize: "11px", fontWeight: "500", color: "#1A1814" }}>Overall Performance Rating</span>
                </div>
                <div style={{ padding: "20px 18px" }}>
                  <div style={{ display: "flex", gap: "6px", marginBottom: "14px" }}>
                    {[1,2,3,4,5].map(star => (
                      <button key={star} className="star-btn"
                        onClick={() => setOverallRating(star)}
                        style={{ fontSize: "28px", background: "none", border: "none", padding: "2px", transition: "transform 0.15s", transform: "scale(1)", color: star <= overallRating ? "#B45309" : "#DDD8D0" }}>
                        ★
                      </button>
                    ))}
                    {overallRating > 0 && (
                      <span style={{ fontSize: "12px", color: "#A09990", alignSelf: "center", marginLeft: "6px" }}>
                        {["", "Poor", "Fair", "Good", "Very Good", "Excellent"][overallRating]}
                      </span>
                    )}
                  </div>
                  <textarea
                    value={overallNote}
                    onChange={e => setOverallNote(e.target.value)}
                    placeholder="Optional: share any additional feedback about the student's work and community impact…"
                    rows={3}
                    style={{ width: "100%", padding: "10px 13px", background: "#FAFAF8", border: "1px solid #EAE7E2", borderRadius: "6px", fontSize: "12px", color: "#1A1814", resize: "none", lineHeight: "1.65" }}
                  />
                </div>
              </div>

              {gtAllDone && (
                <div style={{ padding: "13px 16px", background: "#EEFAF0", border: "1px solid #C6E8CE", borderRadius: "6px", display: "flex", gap: "8px", alignItems: "center" }}>
                  <svg style={{ flexShrink: 0 }} width="14" height="14" viewBox="0 0 14 14" fill="none"><circle cx="7" cy="7" r="6" stroke="#2E7D32" strokeWidth="1.2"/><path d="M4.5 7l2 2 3-4" stroke="#2E7D32" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  <p style={{ fontSize: "12px", color: "#2E7D32", margin: 0, fontWeight: "500" }}>
                    All ground truth questions answered. You're ready to sign the completion certificate.
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Footer CTA */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", paddingTop: "32px", borderTop: "1px solid #EAE7E2", marginTop: "32px" }}>
            <div>
              <div style={{ fontSize: "13px", fontWeight: "500", color: "#1A1814", marginBottom: "3px" }}>Next: Completion & Certificate</div>
              <div style={{ fontSize: "12px", color: "#A09990" }}>Sign the official certificate once the project is done and ground truth is complete.</div>
            </div>
            <div style={{ display: "flex", gap: "8px" }}>
              <button onClick={() => navigate("/lgu/tagging")}
                style={{ padding: "11px 18px", background: "#fff", border: "1px solid #DDD8D0", color: "#6E685F", borderRadius: "6px", fontSize: "13px", fontWeight: "500", cursor: "pointer" }}>
                ← Back
              </button>
              <button className="btn-primary" onClick={() => navigate("/lgu/certificates")}
                disabled={progressPct < 100 && !gtAllDone}
                style={{ display: "inline-flex", alignItems: "center", gap: "8px", padding: "11px 22px", background: "#1A1814", color: "#F7F6F3", border: "none", borderRadius: "6px", fontSize: "13px", fontWeight: "500", transition: "background 0.2s", cursor: "pointer" }}>
                Go to Certificates
                <svg width="13" height="13" viewBox="0 0 13 13" fill="none"><path d="M3 6.5h7M7 3.5l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </button>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}