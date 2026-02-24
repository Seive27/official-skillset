import { useState } from "react";
import { useNavigate } from "react-router-dom";
import LGUSidebar from "../components/LGUsidebar.jsx";

const PROJECT = {
  id: "pr2",
  title: "Health Center Medicine Inventory System",
  category: "Information Technology",
  description:
    "Our barangay health center currently tracks medicine stocks using a physical logbook. Medicines expire unnoticed and restocking is always delayed. We need a simple digital system that records incoming and outgoing medicines, alerts staff when a medicine is low, and generates a monthly report.",
  impact: "24 monthly patients directly affected. Medicine shortages cause 3–5 days of treatment delays per month.",
  outputs: "Working inventory app, user manual, one staff training session, printed quick-reference guide",
  urgency: "High",
  duration: "4 weeks",
  slots: 1,
  contact: "Hon. Ricardo Santos · Barangay Captain",
};

const AI_TAGS = [
  {
    id: "t1",
    competency: "Database Management",
    subject: "BSIT Core Subject",
    degree: "BS Information Technology",
    units: 3,
    confidence: 96,
    rationale:
      "The project requires designing and building a relational database to track medicine stock levels, expiry dates, and transaction history — directly mapping to CHED's Database Management competency descriptor.",
    keywords: ["inventory records", "medicine stocks", "monthly report", "tracking system"],
    status: "approved",
  },
  {
    id: "t2",
    competency: "Systems Analysis & Design",
    subject: "BSIT Core Subject",
    degree: "BS Information Technology",
    units: 3,
    confidence: 91,
    rationale:
      "Building a system from a real-world problem statement requires requirements gathering, process modeling, and system design — the core activities in Systems Analysis & Design.",
    keywords: ["digital system", "records tracking", "alert mechanism", "workflow design"],
    status: "approved",
  },
  {
    id: "t3",
    competency: "Human-Computer Interaction",
    subject: "BSIT Core Subject",
    degree: "BS Information Technology",
    units: 3,
    confidence: 78,
    rationale:
      "The system must be usable by non-technical barangay health workers. Designing a simple, accessible interface aligns with HCI principles including usability testing and user-centered design.",
    keywords: ["staff training", "easy to use", "health workers", "quick-reference guide"],
    status: "pending",
  },
  {
    id: "t4",
    competency: "IT Project Management",
    subject: "BSIT Elective",
    degree: "BS Information Technology",
    units: 3,
    confidence: 72,
    rationale:
      "The 4-week timeline with defined deliverables (app, manual, training session) constitutes a structured project. Managing scope, schedule, and stakeholder communication maps to IT Project Management.",
    keywords: ["4-week timeline", "deliverables", "user manual", "training session"],
    status: "pending",
  },
  {
    id: "t5",
    competency: "Technical Documentation",
    subject: "BSIT Core Subject",
    degree: "BS Information Technology",
    units: 3,
    confidence: 88,
    rationale:
      "Producing a user manual and printed quick-reference guide as project deliverables directly satisfies the Technical Documentation competency requirement.",
    keywords: ["user manual", "printed quick-reference guide", "documentation"],
    status: "approved",
  },
];

const SUGGESTED_DEGREES = [
  { degree: "BS Information Technology", match: 96, reason: "All 5 tags fall within BSIT competency taxonomy" },
  { degree: "BS Computer Science",        match: 74, reason: "3 of 5 tags overlap with BSCS program outcomes" },
  { degree: "BS Information Systems",     match: 81, reason: "Strong match on systems and database competencies" },
];

const CONFIDENCE_COLOR = (c) =>
  c >= 85 ? "#2E7D32" : c >= 70 ? "#B45309" : "#C62828";

const STATUS_STYLES = {
  approved: { bg: "#EEFAF0", text: "#2E7D32", border: "#C6E8CE", label: "Approved" },
  pending:  { bg: "#FFF8F0", text: "#B45309", border: "#FDE8C8", label: "Needs Review" },
  removed:  { bg: "#F5F5F5", text: "#9E9E9E", border: "#E0E0E0", label: "Removed" },
};

function ConfidenceRing({ score, size = 40 }) {
  const stroke = 3.5;
  const r = (size - stroke) / 2;
  const circ = 2 * Math.PI * r;
  const dash = (score / 100) * circ;
  const color = CONFIDENCE_COLOR(score);
  return (
    <div style={{ position: "relative", width: size, height: size, flexShrink: 0 }}>
      <svg width={size} height={size} style={{ transform: "rotate(-90deg)" }}>
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="#EAE7E2" strokeWidth={stroke} />
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={color} strokeWidth={stroke}
          strokeDasharray={`${dash} ${circ}`} strokeLinecap="round" />
      </svg>
      <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <span style={{ fontSize: "10px", fontWeight: "600", color }}>{score}</span>
      </div>
    </div>
  );
}

export default function CompetencyTagging() {
  const navigate = useNavigate();
  const [tags, setTags]         = useState(AI_TAGS);
  const [expanded, setExpanded] = useState(null);
  const [customTag, setCustomTag] = useState("");
  const [addingTag, setAddingTag] = useState(false);
  const [published, setPublished] = useState(false);

  const updateStatus = (tid, status) => {
    setTags(ts => ts.map(t => t.id === tid ? { ...t, status } : t));
  };

  const addCustomTag = () => {
    if (!customTag.trim()) return;
    setTags(ts => [...ts, {
      id: `custom-${Date.now()}`,
      competency: customTag.trim(),
      subject: "Custom",
      degree: "Any",
      units: 3,
      confidence: null,
      rationale: "Manually added by barangay administrator.",
      keywords: [],
      status: "approved",
    }]);
    setCustomTag("");
    setAddingTag(false);
  };

  const approvedTags = tags.filter(t => t.status === "approved");
  const pendingTags  = tags.filter(t => t.status === "pending");
  const allResolved  = tags.every(t => t.status !== "pending");

  return (
    <div style={{ minHeight: "100vh", background: "#F7F6F3", display: "flex", fontFamily: "'Inter','Helvetica Neue',Helvetica,sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=DM+Serif+Display:ital@0;1&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        button, input, textarea { font-family: inherit; cursor: pointer; }
        input:focus, textarea:focus { outline: none; }
        .btn-primary:hover  { background: #2C2925 !important; }
        .tag-card:hover     { border-color: #C4BFB6 !important; }
        .status-btn:hover   { opacity: 0.8 !important; }
        .degree-card:hover  { border-color: #C4BFB6 !important; }
        ::-webkit-scrollbar { width: 3px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: #DDD8D0; border-radius: 99px; }
        @keyframes fadeUp     { from { opacity:0; transform:translateY(8px);  } to { opacity:1; transform:translateY(0);    } }
        @keyframes slideIn    { from { opacity:0; transform:translateX(12px); } to { opacity:1; transform:translateX(0);    } }
        @keyframes expandDown { from { opacity:0; transform:translateY(-4px); } to { opacity:1; transform:translateY(0);    } }
        @keyframes pulse      { 0%,100%{opacity:1} 50%{opacity:0.45} }
      `}</style>

      <LGUSidebar activePath="/lgu/tagging" />

      <main style={{ flex: 1, minWidth: 0, overflowY: "auto", padding: "44px 52px 80px", marginLeft: "256px" }}>
        <div style={{ maxWidth: "820px" }}>

          {/* Breadcrumb */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "36px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <button onClick={() => navigate("/lgu")}
                style={{ display: "flex", alignItems: "center", gap: "5px", background: "none", border: "none", color: "#A09990", fontSize: "12px", cursor: "pointer", padding: 0 }}>
                <svg width="13" height="13" viewBox="0 0 13 13" fill="none"><path d="M8 2.5L4.5 6.5 8 10.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                Dashboard
              </button>
              <span style={{ color: "#DDD8D0", fontSize: "12px" }}>/</span>
              <span style={{ fontSize: "12px", color: "#4A4540", fontWeight: "500" }}>Competency Tagging</span>
            </div>
            <span style={{ fontSize: "11px", color: "#B0AAA0", letterSpacing: "0.05em" }}>Screen 3 of 5</span>
          </div>

          {/* Page heading */}
          <div style={{ marginBottom: "28px", animation: "fadeUp 0.3s ease both" }}>
            <p style={{ fontSize: "11px", color: "#A09990", textTransform: "uppercase", letterSpacing: "0.1em", fontWeight: "500", marginBottom: "8px" }}>AI Competency Tagging</p>
            <h1 style={{ fontSize: "28px", fontFamily: "'DM Serif Display',Georgia,serif", fontWeight: "400", color: "#1A1814", letterSpacing: "-0.5px", lineHeight: "1.2", marginBottom: "8px" }}>
              Review AI-suggested tags.
            </h1>
            <p style={{ fontSize: "13px", color: "#6E685F", lineHeight: "1.75", maxWidth: "540px" }}>
              AI has read your project description and matched it to academic competencies from the CHED curriculum. Review each tag, approve or remove it, and add any the AI may have missed.
            </p>
          </div>

          {/* Project context card */}
          <div style={{ background: "#1A1814", borderRadius: "10px", padding: "20px 24px", marginBottom: "24px", animation: "fadeUp 0.3s 0.05s ease both" }}>
            <div style={{ fontSize: "9px", color: "#3A3631", textTransform: "uppercase", letterSpacing: "0.1em", fontWeight: "500", marginBottom: "10px" }}>Posted Need</div>
            <div style={{ fontSize: "16px", fontFamily: "'DM Serif Display',Georgia,serif", color: "#F7F6F3", marginBottom: "6px" }}>{PROJECT.title}</div>
            <div style={{ fontSize: "12px", color: "#6E685F", lineHeight: "1.7", marginBottom: "12px" }}>{PROJECT.description}</div>
            <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
              {[
                { label: "Category", value: PROJECT.category },
                { label: "Urgency",  value: PROJECT.urgency },
                { label: "Duration", value: PROJECT.duration },
                { label: "Slots",    value: PROJECT.slots },
              ].map(item => (
                <div key={item.label}>
                  <div style={{ fontSize: "9px", color: "#2E2B27", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "2px" }}>{item.label}</div>
                  <div style={{ fontSize: "12px", color: "#F7F6F3", fontWeight: "500" }}>{item.value}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Stats strip */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "10px", marginBottom: "24px", animation: "fadeUp 0.3s 0.08s ease both" }}>
            {[
              { label: "AI Tags Generated", value: tags.length,         sub: "from project description" },
              { label: "Approved",           value: approvedTags.length, sub: "ready to match students", cardBg: "#EEFAF0", cardBorder: "#C6E8CE", valueColor: "#2E7D32" },
              { label: "Needs Review",       value: pendingTags.length,  sub: "awaiting your decision",  cardBg: pendingTags.length > 0 ? "#FFF8F0" : "#fff", cardBorder: pendingTags.length > 0 ? "#FDE8C8" : "#EAE7E2", valueColor: pendingTags.length > 0 ? "#B45309" : "#1A1814" },
            ].map((s, i) => (
              <div key={i} style={{ background: s.cardBg || "#fff", border: `1px solid ${s.cardBorder || "#EAE7E2"}`, borderRadius: "10px", padding: "18px 20px" }}>
                <div style={{ fontSize: "10px", color: "#A09990", textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: "500", marginBottom: "10px" }}>{s.label}</div>
                <div style={{ fontSize: "28px", fontFamily: "'DM Serif Display',Georgia,serif", color: s.valueColor || "#1A1814", lineHeight: "1", marginBottom: "4px" }}>{s.value}</div>
                <div style={{ fontSize: "11px", color: "#A09990" }}>{s.sub}</div>
              </div>
            ))}
          </div>

          {/* Pending review banner */}
          {pendingTags.length > 0 && (
            <div style={{ padding: "13px 16px", background: "#FFF8F0", border: "1px solid #FDE8C8", borderRadius: "6px", display: "flex", gap: "10px", alignItems: "center", marginBottom: "20px", animation: "fadeUp 0.3s 0.1s ease both" }}>
              <svg style={{ flexShrink: 0 }} width="14" height="14" viewBox="0 0 14 14" fill="none"><circle cx="7" cy="7" r="6" stroke="#B45309" strokeWidth="1.2"/><path d="M7 4.5v3.5M7 9.5v.5" stroke="#B45309" strokeWidth="1.2" strokeLinecap="round"/></svg>
              <p style={{ fontSize: "12px", color: "#92400E", lineHeight: "1.7", margin: 0 }}>
                <strong style={{ fontWeight: "600" }}>{pendingTags.length} tag{pendingTags.length > 1 ? "s" : ""}</strong> need your review. AI confidence is below 85% — approve or remove before publishing.
              </p>
            </div>
          )}

          {/* ── TAG CARDS ── */}
          <div style={{ marginBottom: "16px" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "12px" }}>
              <span style={{ fontSize: "11px", color: "#A09990", textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: "500" }}>Competency Tags</span>
              <button onClick={() => setAddingTag(true)}
                style={{ display: "inline-flex", alignItems: "center", gap: "5px", padding: "5px 12px", background: "#fff", border: "1px solid #DDD8D0", borderRadius: "99px", fontSize: "11px", color: "#4A4540", fontWeight: "500" }}
                onMouseEnter={e => e.currentTarget.style.borderColor = "#1A1814"}
                onMouseLeave={e => e.currentTarget.style.borderColor = "#DDD8D0"}>
                <svg width="10" height="10" viewBox="0 0 10 10" fill="none"><path d="M5 1v8M1 5h8" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/></svg>
                Add tag manually
              </button>
            </div>

            {/* Manual tag input */}
            {addingTag && (
              <div style={{ padding: "14px 16px", background: "#fff", border: "1px solid #EAE7E2", borderRadius: "8px", marginBottom: "8px", display: "flex", gap: "8px", animation: "expandDown 0.18s ease both" }}>
                <input value={customTag} onChange={e => setCustomTag(e.target.value)}
                  onKeyDown={e => e.key === "Enter" && addCustomTag()}
                  placeholder="Type a competency name, e.g. Resource Management…"
                  style={{ flex: 1, padding: "8px 12px", background: "#FAFAF8", border: "1px solid #DDD8D0", borderRadius: "6px", fontSize: "12px", color: "#1A1814" }} />
                <button onClick={addCustomTag}
                  style={{ padding: "8px 16px", background: "#1A1814", color: "#F7F6F3", border: "none", borderRadius: "6px", fontSize: "12px", fontWeight: "500" }}>
                  Add
                </button>
                <button onClick={() => { setAddingTag(false); setCustomTag(""); }}
                  style={{ padding: "8px 12px", background: "#fff", border: "1px solid #DDD8D0", color: "#A09990", borderRadius: "6px", fontSize: "12px" }}>
                  Cancel
                </button>
              </div>
            )}

            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              {tags.map((tag, i) => {
                const ss      = STATUS_STYLES[tag.status];
                const isOpen  = expanded === tag.id;
                const isCustom = tag.id.startsWith("custom");

                return (
                  <div key={tag.id} className="tag-card"
                    style={{ background: tag.status === "removed" ? "#FAFAF8" : "#fff", border: `1px solid ${tag.status === "removed" ? "#F0EDE8" : "#EAE7E2"}`, borderRadius: "8px", overflow: "hidden", transition: "border-color 0.15s", opacity: tag.status === "removed" ? 0.55 : 1, animation: `slideIn 0.25s ${i * 0.04}s ease both` }}>

                    {/* Row */}
                    <div style={{ padding: "14px 18px", display: "flex", alignItems: "center", gap: "12px", cursor: "pointer" }}
                      onClick={() => setExpanded(isOpen ? null : tag.id)}>

                      {/* Confidence ring or custom badge */}
                      {isCustom ? (
                        <div style={{ width: "40px", height: "40px", flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", background: "#F5F3F0", borderRadius: "50%" }}>
                          <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M7 2v10M2 7h10" stroke="#A09990" strokeWidth="1.4" strokeLinecap="round"/></svg>
                        </div>
                      ) : (
                        <ConfidenceRing score={tag.confidence} />
                      )}

                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ display: "flex", alignItems: "center", gap: "6px", marginBottom: "3px", flexWrap: "wrap" }}>
                          <span style={{ fontSize: "13px", fontWeight: "500", color: "#1A1814" }}>{tag.competency}</span>
                          {isCustom && <span style={{ fontSize: "9px", fontWeight: "500", color: "#A09990", background: "#F5F3F0", border: "1px solid #EAE7E2", padding: "1px 6px", borderRadius: "99px" }}>Manual</span>}
                          {!isCustom && tag.confidence < 80 && (
                            <span style={{ fontSize: "9px", fontWeight: "500", color: "#B45309", background: "#FFF8F0", border: "1px solid #FDE8C8", padding: "1px 6px", borderRadius: "99px" }}>⚠ Low confidence</span>
                          )}
                        </div>
                        <div style={{ fontSize: "11px", color: "#A09990" }}>{tag.subject} · {tag.degree} · {tag.units} units</div>
                      </div>

                      {/* Status + chevron */}
                      <div style={{ display: "flex", alignItems: "center", gap: "8px", flexShrink: 0 }}>
                        <span style={{ fontSize: "10px", fontWeight: "500", color: ss.text, background: ss.bg, border: `1px solid ${ss.border}`, padding: "3px 9px", borderRadius: "99px" }}>{ss.label}</span>
                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" style={{ transform: isOpen ? "rotate(180deg)" : "rotate(0)", transition: "transform 0.2s", color: "#C4BFB6" }}><path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/></svg>
                      </div>
                    </div>

                    {/* Expanded */}
                    {isOpen && (
                      <div style={{ borderTop: "1px solid #F0EDE8", animation: "expandDown 0.18s ease both" }}>

                        {/* AI rationale */}
                        <div style={{ padding: "14px 18px", background: "#FAFAF8", borderBottom: "1px solid #F0EDE8" }}>
                          <div style={{ display: "flex", gap: "8px" }}>
                            <svg style={{ flexShrink: 0, marginTop: "2px" }} width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M6 1l.9 2.8H9.8L7.4 5.6l.9 2.8L6 6.8 3.7 8.4l.9-2.8L2.2 3.8H5.1z" stroke="#A09990" strokeWidth="1" strokeLinejoin="round"/></svg>
                            <div style={{ flex: 1 }}>
                              <div style={{ fontSize: "10px", color: "#A09990", textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: "500", marginBottom: "5px" }}>AI Rationale</div>
                              <p style={{ fontSize: "12px", color: "#4A4540", lineHeight: "1.75" }}>{tag.rationale}</p>
                            </div>
                          </div>

                          {/* Matched keywords */}
                          {tag.keywords.length > 0 && (
                            <div style={{ marginTop: "12px", marginLeft: "20px" }}>
                              <div style={{ fontSize: "10px", color: "#A09990", textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: "500", marginBottom: "6px" }}>Matched from your description</div>
                              <div style={{ display: "flex", flexWrap: "wrap", gap: "5px" }}>
                                {tag.keywords.map(kw => (
                                  <span key={kw} style={{ fontSize: "11px", color: "#2E7D32", background: "#EEFAF0", border: "1px solid #C6E8CE", padding: "2px 9px", borderRadius: "99px", fontStyle: "italic" }}>"{kw}"</span>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>

                        {/* Decision buttons */}
                        <div style={{ padding: "12px 18px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                          <span style={{ fontSize: "11px", color: "#A09990" }}>Your decision on this tag:</span>
                          <div style={{ display: "flex", gap: "6px" }}>
                            {[
                              { s: "approved", label: "Approve" },
                              { s: "pending",  label: "Keep Reviewing" },
                              { s: "removed",  label: "Remove" },
                            ].map(opt => {
                              const oss = STATUS_STYLES[opt.s] || { bg: "#F5F5F5", text: "#9E9E9E", border: "#E0E0E0" };
                              const isActive = tag.status === opt.s;
                              return (
                                <button key={opt.s} className="status-btn"
                                  onClick={() => updateStatus(tag.id, opt.s)}
                                  style={{ padding: "7px 13px", border: `1px solid ${isActive ? oss.border : "#DDD8D0"}`, borderRadius: "6px", background: isActive ? oss.bg : "#fff", color: isActive ? oss.text : "#A09990", fontSize: "11px", fontWeight: isActive ? "500" : "400", transition: "all 0.15s" }}>
                                  {opt.label}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* ── SUGGESTED DEGREE MATCHES ── */}
          <div style={{ background: "#fff", border: "1px solid #EAE7E2", borderRadius: "10px", overflow: "hidden", marginBottom: "24px", animation: "fadeUp 0.3s 0.18s ease both" }}>
            <div style={{ padding: "14px 18px", background: "#FAFAF8", borderBottom: "1px solid #F0EDE8" }}>
              <span style={{ fontSize: "10px", color: "#A09990", textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: "500" }}>
                Suggested Degree Programs to Match
              </span>
            </div>
            {SUGGESTED_DEGREES.map((d, i) => (
              <div key={d.degree} className="degree-card"
                style={{ display: "flex", alignItems: "center", gap: "14px", padding: "13px 18px", borderBottom: i < SUGGESTED_DEGREES.length - 1 ? "1px solid #F5F3F0" : "none", transition: "border-color 0.15s" }}>
                {/* Match bar */}
                <div style={{ flexShrink: 0, width: "44px", textAlign: "center" }}>
                  <div style={{ fontSize: "14px", fontFamily: "'DM Serif Display',Georgia,serif", color: CONFIDENCE_COLOR(d.match), lineHeight: "1" }}>{d.match}%</div>
                  <div style={{ fontSize: "9px", color: "#C4BFB6", marginTop: "2px" }}>match</div>
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: "13px", fontWeight: "500", color: "#1A1814", marginBottom: "2px" }}>{d.degree}</div>
                  <div style={{ fontSize: "11px", color: "#A09990" }}>{d.reason}</div>
                </div>
                {i === 0 && (
                  <span style={{ fontSize: "9px", fontWeight: "600", color: "#2E7D32", background: "#EEFAF0", border: "1px solid #C6E8CE", padding: "2px 8px", borderRadius: "99px", flexShrink: 0 }}>Best Match</span>
                )}
              </div>
            ))}
          </div>

          {/* All resolved success callout */}
          {allResolved && (
            <div style={{ padding: "14px 18px", background: "#EEFAF0", border: "1px solid #C6E8CE", borderRadius: "8px", display: "flex", gap: "10px", alignItems: "center", marginBottom: "24px", animation: "fadeUp 0.25s ease both" }}>
              <svg style={{ flexShrink: 0 }} width="14" height="14" viewBox="0 0 14 14" fill="none"><circle cx="7" cy="7" r="6" stroke="#2E7D32" strokeWidth="1.2"/><path d="M4.5 7l2 2 3-4" stroke="#2E7D32" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
              <p style={{ fontSize: "12px", color: "#2E7D32", margin: 0, lineHeight: "1.7" }}>
                All tags reviewed. <strong style={{ fontWeight: "600" }}>{approvedTags.length} competencies approved</strong> — this project is ready to be published to the student directory.
              </p>
            </div>
          )}

          {/* Footer CTA */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", paddingTop: "28px", borderTop: "1px solid #EAE7E2" }}>
            <div>
              <div style={{ fontSize: "13px", fontWeight: "500", color: "#1A1814", marginBottom: "3px" }}>Next: Student Collaboration</div>
              <div style={{ fontSize: "12px", color: "#A09990" }}>Publish this project and review matched student applicants.</div>
            </div>
            <div style={{ display: "flex", gap: "8px" }}>
              <button onClick={() => navigate("/lgu/post")}
                style={{ padding: "11px 18px", background: "#fff", border: "1px solid #DDD8D0", color: "#6E685F", borderRadius: "6px", fontSize: "13px", fontWeight: "500", cursor: "pointer" }}>
                ← Back to Post
              </button>
              <button className="btn-primary" onClick={() => navigate("/lgu/collaboration")}
                disabled={!allResolved}
                style={{ display: "inline-flex", alignItems: "center", gap: "8px", padding: "11px 22px", background: allResolved ? "#1A1814" : "#EAE7E2", color: allResolved ? "#F7F6F3" : "#A09990", border: "none", borderRadius: "6px", fontSize: "13px", fontWeight: "500", transition: "background 0.2s", cursor: allResolved ? "pointer" : "not-allowed" }}>
                Publish & Match Students
                <svg width="13" height="13" viewBox="0 0 13 13" fill="none"><path d="M3 6.5h7M7 3.5l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </button>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}