import { useState } from "react";
import { useNavigate } from "react-router-dom";
import StudentSidebar from "../components/Studentsidebar.jsx";

// ── Mock competency data (BS Information Technology example) ──
const RECOGNIZED = [
  { subject: "Systems Analysis & Design", units: 3, source: "COE – 6 yrs as Technical Support", confidence: 97 },
  { subject: "Computer Networks", units: 3, source: "COE – Network Admin role", confidence: 94 },
  { subject: "Technical Documentation", units: 3, source: "Work Portfolio submitted", confidence: 91 },
  { subject: "Database Management", units: 3, source: "COE – Data entry & reporting duties", confidence: 88 },
  { subject: "IT Project Management", units: 3, source: "Training Certificate – PMP Basics", confidence: 85 },
  { subject: "Software Installation & Maintenance", units: 3, source: "COE – Technical Repair Technician", confidence: 92 },
  { subject: "Customer Support Systems", units: 3, source: "COE – BPO & call center background", confidence: 89 },
  { subject: "Basic Programming Concepts", units: 3, source: "Training Certificate – Python Basics", confidence: 76 },
];

const GAPS = [
  { subject: "Ethics in IT & Society", units: 3, type: "Core", priority: "high" },
  { subject: "Leadership & Management", units: 3, type: "Core", priority: "high" },
  { subject: "Capstone Project I", units: 3, type: "Practicum", priority: "medium" },
  { subject: "Capstone Project II", units: 3, type: "Practicum", priority: "medium" },
  { subject: "Quantitative Methods", units: 3, type: "Math", priority: "low" },
  { subject: "Filipino sa Konteksto ng Akademya", units: 3, type: "GE", priority: "low" },
];

const TOTAL_UNITS = 132;
const RECOGNIZED_UNITS = RECOGNIZED.reduce((s, r) => s + r.units, 0);
const GAP_UNITS = GAPS.reduce((s, g) => s + g.units, 0);
const RECOGNIZED_PCT = Math.round((RECOGNIZED_UNITS / TOTAL_UNITS) * 100);
const GAP_PCT = Math.round((GAP_UNITS / TOTAL_UNITS) * 100);

const PRIORITY_COLORS = {
  high: { bg: "#FFF0F0", text: "#C62828", border: "#FECDCA" },
  medium: { bg: "#FFF8F0", text: "#B45309", border: "#FDE8C8" },
  low: { bg: "#F0F4FF", text: "#1E40AF", border: "#C7D7FD" },
};

function RingChart({ pct, size = 120, stroke = 10 }) {
  const r = (size - stroke) / 2;
  const circ = 2 * Math.PI * r;
  const dash = (pct / 100) * circ;
  return (
    <svg width={size} height={size} style={{ transform: "rotate(-90deg)" }}>
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#EAE7E2" strokeWidth={stroke} />
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#1A1814" strokeWidth={stroke}
        strokeDasharray={`${dash} ${circ}`} strokeLinecap="round"
        style={{ transition: "stroke-dasharray 1s cubic-bezier(0.4,0,0.2,1)" }} />
    </svg>
  );
}

export default function MappingDashboard() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("recognized");
  const [expandedGap, setExpandedGap] = useState(null);

  return (
    <div style={{ minHeight: "100vh", background: "#F7F6F3", display: "flex", fontFamily: "'Inter', 'Helvetica Neue', Helvetica, sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=DM+Serif+Display:ital@0;1&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        button { font-family: inherit; cursor: pointer; }
        .btn-primary:hover { background: #2C2925 !important; }
        .btn-ghost:hover { color: #1A1814 !important; }
        .tab-btn:hover { color: #1A1814 !important; }
        .gap-row:hover { background: #FAFAF8 !important; }
        .rec-row:hover { background: #FAFAF8 !important; }
        ::-webkit-scrollbar { width: 3px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: #DDD8D0; border-radius: 99px; }
        @keyframes slideIn { from { opacity: 0; transform: translateX(16px); } to { opacity: 1; transform: translateX(0); } }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes barGrow { from { width: 0% } to { width: var(--w) } }
      `}</style>

      <Sidebar />

      <main style={{ flex: 1, minWidth: 0, overflowY: "auto", padding: "48px 56px 64px", marginLeft: "280px" }}>
        <div style={{ maxWidth: "780px" }}>

          {/* ── Breadcrumb ── */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "44px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <button className="btn-ghost" onClick={() => navigate("/upload")} style={{ background: "none", border: "none", color: "#A09990", fontSize: "12px", cursor: "pointer", display: "flex", alignItems: "center", gap: "5px", padding: 0 }}>
                <svg width="13" height="13" viewBox="0 0 13 13" fill="none"><path d="M8 2.5L4.5 6.5 8 10.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                Upload
              </button>
              <span style={{ color: "#DDD8D0", fontSize: "12px" }}>/</span>
              <span style={{ fontSize: "12px", color: "#4A4540", fontWeight: "500" }}>Competency Map</span>
            </div>
            <span style={{ fontSize: "11px", color: "#B0AAA0", letterSpacing: "0.05em" }}>Step 3 of 5</span>
          </div>

          {/* ── Page heading ── */}
          <div style={{ marginBottom: "40px", animation: "slideIn 0.3s ease both" }}>
            <p style={{ fontSize: "11px", color: "#A09990", textTransform: "uppercase", letterSpacing: "0.1em", fontWeight: "500", marginBottom: "10px" }}>AI Competency Mapping</p>
            <h1 style={{ fontSize: "30px", fontFamily: "'DM Serif Display', Georgia, serif", fontWeight: "400", color: "#1A1814", letterSpacing: "-0.5px", lineHeight: "1.2", marginBottom: "10px" }}>
              Your gap analysis is ready.
            </h1>
            <p style={{ fontSize: "14px", color: "#6E685F", lineHeight: "1.75" }}>
              Based on your uploaded evidence, SKILLSET has mapped your work experience against the <strong style={{ color: "#1A1814", fontWeight: "600" }}>BS Information Technology</strong> program standards set by CHED.
            </p>
          </div>

          {/* ── Summary cards ── */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "12px", marginBottom: "36px", animation: "fadeUp 0.35s 0.05s ease both" }}>

            {/* Recognized */}
            <div style={{ background: "#1A1814", borderRadius: "10px", padding: "24px", display: "flex", flexDirection: "column", gap: "16px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <div>
                  <div style={{ fontSize: "10px", color: "#3A3631", textTransform: "uppercase", letterSpacing: "0.1em", fontWeight: "500", marginBottom: "6px" }}>Recognized</div>
                  <div style={{ fontSize: "36px", fontFamily: "'DM Serif Display', Georgia, serif", color: "#F7F6F3", lineHeight: "1" }}>{RECOGNIZED_PCT}%</div>
                </div>
                <div style={{ position: "relative", width: "52px", height: "52px" }}>
                  <RingChart pct={RECOGNIZED_PCT} size={52} stroke={5} />
                  <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" style={{ transform: "rotate(90deg)" }}><path d="M2.5 7l3 3 6-6" stroke="#F7F6F3" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                  </div>
                </div>
              </div>
              <div>
                <div style={{ fontSize: "22px", fontWeight: "300", color: "#F7F6F3", marginBottom: "2px" }}>{RECOGNIZED_UNITS} <span style={{ fontSize: "12px", color: "#6E685F" }}>units</span></div>
                <div style={{ fontSize: "11px", color: "#3A3631" }}>from {RECOGNIZED.length} mapped competencies</div>
              </div>
            </div>

            {/* Gap */}
            <div style={{ background: "#fff", border: "1px solid #EAE7E2", borderRadius: "10px", padding: "24px", display: "flex", flexDirection: "column", gap: "16px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <div>
                  <div style={{ fontSize: "10px", color: "#A09990", textTransform: "uppercase", letterSpacing: "0.1em", fontWeight: "500", marginBottom: "6px" }}>Remaining Gap</div>
                  <div style={{ fontSize: "36px", fontFamily: "'DM Serif Display', Georgia, serif", color: "#1A1814", lineHeight: "1" }}>{GAP_PCT}%</div>
                </div>
                <div style={{ width: "36px", height: "36px", borderRadius: "8px", background: "#FFF0F0", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg width="15" height="15" viewBox="0 0 15 15" fill="none"><path d="M7.5 4v4M7.5 10v.5" stroke="#C62828" strokeWidth="1.5" strokeLinecap="round" /><circle cx="7.5" cy="7.5" r="6" stroke="#C62828" strokeWidth="1.2" /></svg>
                </div>
              </div>
              <div>
                <div style={{ fontSize: "22px", fontWeight: "300", color: "#1A1814", marginBottom: "2px" }}>{GAP_UNITS} <span style={{ fontSize: "12px", color: "#A09990" }}>units</span></div>
                <div style={{ fontSize: "11px", color: "#A09990" }}>across {GAPS.length} missing subjects</div>
              </div>
            </div>

            {/* Total */}
            <div style={{ background: "#fff", border: "1px solid #EAE7E2", borderRadius: "10px", padding: "24px", display: "flex", flexDirection: "column", gap: "16px" }}>
              <div>
                <div style={{ fontSize: "10px", color: "#A09990", textTransform: "uppercase", letterSpacing: "0.1em", fontWeight: "500", marginBottom: "6px" }}>Program Total</div>
                <div style={{ fontSize: "36px", fontFamily: "'DM Serif Display', Georgia, serif", color: "#1A1814", lineHeight: "1" }}>{TOTAL_UNITS}</div>
              </div>
              <div>
                <div style={{ fontSize: "12px", color: "#A09990", marginBottom: "10px" }}>units required · BS Information Technology</div>
                {/* Progress bar */}
                <div style={{ height: "6px", background: "#F0EDE8", borderRadius: "99px", overflow: "hidden" }}>
                  <div style={{ height: "100%", width: `${RECOGNIZED_PCT}%`, background: "#1A1814", borderRadius: "99px", transition: "width 1s cubic-bezier(0.4,0,0.2,1)" }} />
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", marginTop: "5px" }}>
                  <span style={{ fontSize: "10px", color: "#A09990" }}>{RECOGNIZED_UNITS} recognized</span>
                  <span style={{ fontSize: "10px", color: "#C4BFB6" }}>{TOTAL_UNITS - RECOGNIZED_UNITS} remaining</span>
                </div>
              </div>
            </div>
          </div>

          {/* ── AI note ── */}
          <div style={{ padding: "14px 16px", background: "#F0EDE8", border: "1px solid #E0DCD5", borderRadius: "6px", display: "flex", gap: "10px", marginBottom: "32px", animation: "fadeUp 0.35s 0.1s ease both" }}>
            <svg style={{ flexShrink: 0, marginTop: "1px" }} width="14" height="14" viewBox="0 0 14 14" fill="none"><circle cx="7" cy="7" r="6" stroke="#A09990" strokeWidth="1.2" /><path d="M7 6v4M7 4v.5" stroke="#A09990" strokeWidth="1.2" strokeLinecap="round" /></svg>
            <p style={{ fontSize: "12px", color: "#6E685F", lineHeight: "1.7", margin: 0 }}>
              This analysis is based on the documents you uploaded. A higher confidence score means the AI found stronger alignment between your evidence and the CHED subject standard. Scores below 75% will require supplementary documentation during your panel defense.
            </p>
          </div>

          {/* ── Tabs ── */}
          <div style={{ display: "flex", borderBottom: "1px solid #EAE7E2", marginBottom: "24px", gap: "0", animation: "fadeUp 0.35s 0.15s ease both" }}>
            {[
              { id: "recognized", label: `Recognized (${RECOGNIZED.length})` },
              { id: "gaps", label: `Gaps to Cover (${GAPS.length})` },
            ].map(tab => (
              <button key={tab.id} className="tab-btn" onClick={() => setActiveTab(tab.id)}
                style={{ padding: "10px 20px", background: "none", border: "none", borderBottom: `2px solid ${activeTab === tab.id ? "#1A1814" : "transparent"}`, color: activeTab === tab.id ? "#1A1814" : "#A09990", fontSize: "13px", fontWeight: activeTab === tab.id ? "500" : "400", cursor: "pointer", transition: "all 0.18s", marginBottom: "-1px", letterSpacing: "0.01em" }}>
                {tab.label}
              </button>
            ))}
          </div>

          {/* ── Recognized tab ── */}
          {activeTab === "recognized" && (
            <div style={{ animation: "slideIn 0.25s ease both" }}>
              <div style={{ background: "#fff", border: "1px solid #EAE7E2", borderRadius: "8px", overflow: "hidden", marginBottom: "28px" }}>
                <div style={{ padding: "12px 20px", borderBottom: "1px solid #F0EDE8", background: "#FAFAF8", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontSize: "10px", color: "#A09990", textTransform: "uppercase", letterSpacing: "0.1em", fontWeight: "500" }}>Competency · Evidence Source</span>
                  <span style={{ fontSize: "10px", color: "#A09990", textTransform: "uppercase", letterSpacing: "0.1em", fontWeight: "500" }}>Confidence</span>
                </div>
                {RECOGNIZED.map((r, i) => (
                  <div key={r.subject} className="rec-row" style={{ display: "flex", alignItems: "center", gap: "16px", padding: "14px 20px", borderBottom: i < RECOGNIZED.length - 1 ? "1px solid #F5F3F0" : "none", transition: "background 0.15s" }}>
                    <div style={{ width: "28px", height: "28px", borderRadius: "50%", background: "#EEFAF0", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                      <svg width="11" height="11" viewBox="0 0 11 11" fill="none"><path d="M2 5.5l2 2 5-5" stroke="#2E7D32" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: "13px", fontWeight: "500", color: "#1A1814", marginBottom: "2px" }}>{r.subject}</div>
                      <div style={{ fontSize: "11px", color: "#A09990", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{r.source}</div>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: "10px", flexShrink: 0 }}>
                      {/* Mini bar */}
                      <div style={{ width: "60px", height: "3px", background: "#F0EDE8", borderRadius: "99px", overflow: "hidden" }}>
                        <div style={{ height: "100%", width: `${r.confidence}%`, background: r.confidence >= 90 ? "#2E7D32" : r.confidence >= 80 ? "#1A1814" : "#B45309", borderRadius: "99px" }} />
                      </div>
                      <span style={{ fontSize: "12px", fontWeight: "500", color: r.confidence >= 90 ? "#2E7D32" : r.confidence >= 80 ? "#1A1814" : "#B45309", minWidth: "32px", textAlign: "right" }}>{r.confidence}%</span>
                      <span style={{ fontSize: "11px", color: "#C4BFB6", minWidth: "40px", textAlign: "right" }}>{r.units} units</span>
                    </div>
                  </div>
                ))}
              </div>

              <div style={{ padding: "14px 18px", background: "#EEFAF0", border: "1px solid #C6E8CE", borderRadius: "6px", display: "flex", gap: "10px" }}>
                <svg style={{ flexShrink: 0, marginTop: "1px" }} width="14" height="14" viewBox="0 0 14 14" fill="none"><circle cx="7" cy="7" r="6" stroke="#2E7D32" strokeWidth="1.2" /><path d="M4.5 7l2 2 3-4" stroke="#2E7D32" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                <p style={{ fontSize: "12px", color: "#2E7D32", lineHeight: "1.7", margin: 0 }}>
                  <strong style={{ fontWeight: "600" }}>{RECOGNIZED_UNITS} units</strong> from your work experience are ready to be credited. Bring all uploaded documents to your HEI panel interview as supporting evidence.
                </p>
              </div>
            </div>
          )}

          {/* ── Gaps tab ── */}
          {activeTab === "gaps" && (
            <div style={{ animation: "slideIn 0.25s ease both" }}>
              <div style={{ background: "#fff", border: "1px solid #EAE7E2", borderRadius: "8px", overflow: "hidden", marginBottom: "28px" }}>
                <div style={{ padding: "12px 20px", borderBottom: "1px solid #F0EDE8", background: "#FAFAF8" }}>
                  <span style={{ fontSize: "10px", color: "#A09990", textTransform: "uppercase", letterSpacing: "0.1em", fontWeight: "500" }}>Subject · Type · Priority</span>
                </div>
                {GAPS.map((g, i) => {
                  const pc = PRIORITY_COLORS[g.priority];
                  const isOpen = expandedGap === g.subject;
                  return (
                    <div key={g.subject}>
                      <div className="gap-row" onClick={() => setExpandedGap(isOpen ? null : g.subject)}
                        style={{ display: "flex", alignItems: "center", gap: "14px", padding: "14px 20px", borderBottom: i < GAPS.length - 1 && !isOpen ? "1px solid #F5F3F0" : "none", transition: "background 0.15s", cursor: "pointer" }}>
                        <div style={{ width: "28px", height: "28px", borderRadius: "50%", background: "#FFF0F0", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                          <svg width="10" height="10" viewBox="0 0 10 10" fill="none"><path d="M5 2.5v3M5 7v.5" stroke="#C62828" strokeWidth="1.4" strokeLinecap="round" /></svg>
                        </div>
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={{ fontSize: "13px", fontWeight: "500", color: "#1A1814", marginBottom: "3px" }}>{g.subject}</div>
                          <div style={{ display: "flex", gap: "6px", alignItems: "center" }}>
                            <span style={{ fontSize: "10px", color: "#A09990", background: "#F5F3F0", padding: "2px 7px", borderRadius: "99px" }}>{g.type}</span>
                            <span style={{ fontSize: "10px", fontWeight: "500", color: pc.text, background: pc.bg, border: `1px solid ${pc.border}`, padding: "2px 7px", borderRadius: "99px" }}>
                              {g.priority === "high" ? "High Priority" : g.priority === "medium" ? "Medium" : "Low Priority"}
                            </span>
                          </div>
                        </div>
                        <div style={{ display: "flex", alignItems: "center", gap: "12px", flexShrink: 0 }}>
                          <span style={{ fontSize: "11px", color: "#C4BFB6" }}>{g.units} units</span>
                          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" style={{ transform: isOpen ? "rotate(180deg)" : "rotate(0deg)", transition: "transform 0.2s" }}><path d="M2 4l4 4 4-4" stroke="#C4BFB6" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
                        </div>
                      </div>
                      {isOpen && (
                        <div style={{ padding: "14px 20px 18px 62px", background: "#FAFAF8", borderBottom: i < GAPS.length - 1 ? "1px solid #F5F3F0" : "none", animation: "fadeUp 0.2s ease both" }}>
                          <p style={{ fontSize: "12px", color: "#6E685F", lineHeight: "1.7", marginBottom: "12px" }}>
                            {g.subject === "Ethics in IT & Society"
                              ? "No evidence of formal ethics training found. This is a core general education requirement under CHED's BSIT PSG. Can be completed via a Barangay Mission project."
                              : g.subject === "Leadership & Management"
                              ? "No supervisory or managerial experience was detected in your uploaded documents. Can be partially addressed through community leadership evidence."
                              : g.subject === "Capstone Project I" || g.subject === "Capstone Project II"
                              ? "Capstone units require a documented project with measurable outcomes. A Barangay Mission is the recommended path to fulfill this requirement."
                              : g.subject === "Quantitative Methods"
                              ? "No evidence of formal statistical or mathematical analysis found in your work documents. A supplementary exam or module may be required."
                              : "This general education requirement has no direct equivalent in your work experience. Your assigned study plan will cover this through a structured learning module."}
                          </p>
                          <button onClick={(e) => { e.stopPropagation(); navigate("/scheduler"); }}
                            style={{ display: "inline-flex", alignItems: "center", gap: "6px", padding: "8px 14px", background: "#1A1814", color: "#F7F6F3", border: "none", borderRadius: "5px", fontSize: "11px", fontWeight: "500", cursor: "pointer", letterSpacing: "0.01em" }}>
                            View in Study Plan
                            <svg width="10" height="10" viewBox="0 0 10 10" fill="none"><path d="M2 5h6M5.5 2.5L8 5l-2.5 2.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" /></svg>
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              <div style={{ padding: "14px 18px", background: "#FFF8F0", border: "1px solid #FFDDB3", borderRadius: "6px", display: "flex", gap: "10px", marginBottom: "0" }}>
                <svg style={{ flexShrink: 0, marginTop: "1px" }} width="14" height="14" viewBox="0 0 14 14" fill="none"><circle cx="7" cy="7" r="6" stroke="#B45309" strokeWidth="1.2" /><path d="M7 4.5v3.5M7 9.5v.5" stroke="#B45309" strokeWidth="1.2" strokeLinecap="round" /></svg>
                <p style={{ fontSize: "12px", color: "#92400E", lineHeight: "1.7", margin: 0 }}>
                  <strong style={{ fontWeight: "600" }}>High Priority gaps</strong> must be resolved before your panel interview. SKILLSET will assign targeted Barangay Missions and study modules to cover these subjects.
                </p>
              </div>
            </div>
          )}

          {/* ── Footer CTA ── */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: "40px", paddingTop: "32px", borderTop: "1px solid #EAE7E2" }}>
            <div>
              <div style={{ fontSize: "13px", fontWeight: "500", color: "#1A1814", marginBottom: "2px" }}>Next: Build your study plan</div>
              <div style={{ fontSize: "12px", color: "#A09990" }}>SKILLSET will schedule around your {" "}
                <span style={{ color: "#1A1814", fontWeight: "500" }}>work shifts</span> and fatigue levels.</div>
            </div>
            <button className="btn-primary" onClick={() => navigate("/scheduler")}
              style={{ display: "inline-flex", alignItems: "center", gap: "10px", padding: "13px 24px", background: "#1A1814", color: "#F7F6F3", border: "none", borderRadius: "6px", fontSize: "13px", fontWeight: "500", transition: "background 0.2s", letterSpacing: "0.01em" }}>
              Generate Study Plan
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
    { id: "mapping", label: "AI Competency Mapping", active: true },
    { id: "scheduler", label: "Study Scheduler", done: false },
    { id: "barangay", label: "Barangay Mission", done: false },
  ];

  return (
    <StudentSidebar activePath="/mapping" />
  );
}