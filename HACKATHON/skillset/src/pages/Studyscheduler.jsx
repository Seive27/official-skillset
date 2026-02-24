import { useState } from "react";
import { useNavigate } from "react-router-dom";
import StudentSidebar from "../components/Studentsidebar.jsx";

const GAP_SUBJECTS = [
  { id: "ethics", label: "Ethics in IT & Society", units: 3, priority: "high", type: "Core" },
  { id: "leadership", label: "Leadership & Management", units: 3, priority: "high", type: "Core" },
  { id: "capstone1", label: "Capstone Project I", units: 3, priority: "medium", type: "Practicum" },
  { id: "capstone2", label: "Capstone Project II", units: 3, priority: "medium", type: "Practicum" },
  { id: "quant", label: "Quantitative Methods", units: 3, priority: "low", type: "Math" },
  { id: "filipino", label: "Filipino sa Konteksto ng Akademya", units: 3, priority: "low", type: "GE" },
];

const FATIGUE_LEVELS = [
  {
    id: "high",
    label: "High Fatigue",
    sublabel: "After a long or double shift",
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <path d="M9 2a7 7 0 100 14A7 7 0 009 2z" stroke="currentColor" strokeWidth="1.3" />
        <path d="M6 10s.8 1.5 3 1.5S12 10 12 10" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
        <circle cx="6.5" cy="7.5" r=".8" fill="currentColor" />
        <circle cx="11.5" cy="7.5" r=".8" fill="currentColor" />
      </svg>
    ),
    formats: ["Audio Summary", "Flashcard Review", "Podcast Episode"],
    desc: "Lightweight formats designed for the commute home or winding down.",
    color: "#C62828",
    bg: "#FFF0F0",
    border: "#FECDCA",
  },
  {
    id: "normal",
    label: "Normal Day",
    sublabel: "Regular shift, moderate energy",
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <path d="M9 2a7 7 0 100 14A7 7 0 009 2z" stroke="currentColor" strokeWidth="1.3" />
        <path d="M6.5 11h5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
        <circle cx="6.5" cy="7.5" r=".8" fill="currentColor" />
        <circle cx="11.5" cy="7.5" r=".8" fill="currentColor" />
      </svg>
    ),
    formats: ["Reading Module", "Short Video Lesson", "Practice Quiz"],
    desc: "Structured learning blocks of 30–45 minutes, focused but paced.",
    color: "#B45309",
    bg: "#FFF8F0",
    border: "#FDE8C8",
  },
  {
    id: "low",
    label: "Low Fatigue",
    sublabel: "Rest day or light shift",
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <path d="M9 2a7 7 0 100 14A7 7 0 009 2z" stroke="currentColor" strokeWidth="1.3" />
        <path d="M6 10.5s.8 2 3 2 3-2 3-2" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
        <circle cx="6.5" cy="7.5" r=".8" fill="currentColor" />
        <circle cx="11.5" cy="7.5" r=".8" fill="currentColor" />
      </svg>
    ),
    formats: ["Deep Work Module", "Case Study", "Barangay Mission Work"],
    desc: "Deep focus sessions of 60–90 minutes for complex or high-priority subjects.",
    color: "#2E7D32",
    bg: "#EEFAF0",
    border: "#C6E8CE",
  },
];

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

// Generate a mock weekly schedule based on fatigue inputs
function generateSchedule(dayFatigue) {
  const schedule = [];
  const subjectQueue = [...GAP_SUBJECTS].sort((a, b) =>
    a.priority === "high" ? -1 : b.priority === "high" ? 1 : 0
  );
  let subjectIdx = 0;

  DAYS.forEach(day => {
    const fatigue = dayFatigue[day] || "normal";
    const level = FATIGUE_LEVELS.find(f => f.id === fatigue);
    const isWorkDay = ["Mon", "Tue", "Wed", "Thu", "Fri"].includes(day);

    if (fatigue === "high") {
      schedule.push({
        day,
        fatigue,
        sessions: [{
          time: "Commute / Wind-down",
          format: level.formats[Math.floor(Math.random() * 2)],
          subject: subjectQueue[subjectIdx % subjectQueue.length].label,
          duration: "20 min",
        }],
      });
    } else if (fatigue === "normal") {
      schedule.push({
        day,
        fatigue,
        sessions: [{
          time: isWorkDay ? "After shift · 8:00 PM" : "Morning · 9:00 AM",
          format: level.formats[Math.floor(Math.random() * 3)],
          subject: subjectQueue[subjectIdx % subjectQueue.length].label,
          duration: "45 min",
        }],
      });
      subjectIdx++;
    } else {
      schedule.push({
        day,
        fatigue,
        sessions: [
          {
            time: "Morning · 9:00 AM",
            format: level.formats[0],
            subject: subjectQueue[subjectIdx % subjectQueue.length].label,
            duration: "90 min",
          },
          {
            time: "Afternoon · 2:00 PM",
            format: level.formats[2],
            subject: subjectQueue[(subjectIdx + 1) % subjectQueue.length].label,
            duration: "60 min",
          },
        ],
      });
      subjectIdx += 2;
    }
  });

  return schedule;
}

const FATIGUE_COLORS = {
  high: { dot: "#C62828", bg: "#FFF0F0", text: "#C62828", border: "#FECDCA" },
  normal: { dot: "#B45309", bg: "#FFF8F0", text: "#B45309", border: "#FDE8C8" },
  low: { dot: "#2E7D32", bg: "#EEFAF0", text: "#2E7D32", border: "#C6E8CE" },
};

const FORMAT_ICONS = {
  "Audio Summary": "🎧",
  "Flashcard Review": "🃏",
  "Podcast Episode": "🎙",
  "Reading Module": "📖",
  "Short Video Lesson": "▶️",
  "Practice Quiz": "✏️",
  "Deep Work Module": "🎯",
  "Case Study": "📋",
  "Barangay Mission Work": "🏘",
};

export default function StudyScheduler() {
  const navigate = useNavigate();
  const [step, setStep] = useState("setup"); // "setup" | "schedule"
  const [dayFatigue, setDayFatigue] = useState({
    Mon: "normal", Tue: "normal", Wed: "high",
    Thu: "normal", Fri: "high", Sat: "low", Sun: "low",
  });
  const [schedule, setSchedule] = useState(null);

  const handleGenerate = () => {
    setSchedule(generateSchedule(dayFatigue));
    setStep("schedule");
  };

  return (
    <div style={{ minHeight: "100vh", background: "#F7F6F3", display: "flex", fontFamily: "'Inter', 'Helvetica Neue', Helvetica, sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=DM+Serif+Display:ital@0;1&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        button { font-family: inherit; cursor: pointer; }
        .btn-primary:hover { background: #2C2925 !important; }
        .btn-ghost:hover { color: #1A1814 !important; }
        .fatigue-card:hover { border-color: #C4BFB6 !important; }
        .day-row:hover { background: #FAFAF8 !important; }
        .session-card:hover { border-color: #C4BFB6 !important; }
        ::-webkit-scrollbar { width: 3px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: #DDD8D0; border-radius: 99px; }
        @keyframes slideIn { from { opacity: 0; transform: translateX(16px); } to { opacity: 1; transform: translateX(0); } }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
      `}</style>

      <Sidebar />

      <main style={{ flex: 1, minWidth: 0, overflowY: "auto", padding: "48px 56px 64px", marginLeft: "280px" }}>
        <div style={{ maxWidth: "780px" }}>

          {/* Breadcrumb */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "44px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <button className="btn-ghost" onClick={() => step === "schedule" ? setStep("setup") : navigate("/mapping")}
                style={{ background: "none", border: "none", color: "#A09990", fontSize: "12px", cursor: "pointer", display: "flex", alignItems: "center", gap: "5px", padding: 0 }}>
                <svg width="13" height="13" viewBox="0 0 13 13" fill="none"><path d="M8 2.5L4.5 6.5 8 10.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                {step === "schedule" ? "Setup" : "Competency Map"}
              </button>
              <span style={{ color: "#DDD8D0", fontSize: "12px" }}>/</span>
              <span style={{ fontSize: "12px", color: "#4A4540", fontWeight: "500" }}>
                {step === "setup" ? "Fatigue Setup" : "Weekly Schedule"}
              </span>
            </div>
            <span style={{ fontSize: "11px", color: "#B0AAA0", letterSpacing: "0.05em" }}>Step 4 of 5</span>
          </div>

          {/* ── SETUP STEP ── */}
          {step === "setup" && (
            <div style={{ animation: "slideIn 0.3s ease both" }}>
              <div style={{ marginBottom: "40px" }}>
                <p style={{ fontSize: "11px", color: "#A09990", textTransform: "uppercase", letterSpacing: "0.1em", fontWeight: "500", marginBottom: "10px" }}>Study Scheduler</p>
                <h1 style={{ fontSize: "30px", fontFamily: "'DM Serif Display', Georgia, serif", fontWeight: "400", color: "#1A1814", letterSpacing: "-0.5px", lineHeight: "1.2", marginBottom: "12px" }}>
                  How tired are you each day?
                </h1>
                <p style={{ fontSize: "14px", color: "#6E685F", lineHeight: "1.75", maxWidth: "480px" }}>
                  SKILLSET adapts your study plan to your energy levels. Set your typical fatigue for each day of the week so we can assign the right format — heavy or light.
                </p>
              </div>

              {/* Fatigue legend */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "10px", marginBottom: "32px" }}>
                {FATIGUE_LEVELS.map(f => (
                  <div key={f.id} className="fatigue-card" style={{ padding: "16px", background: "#fff", border: `1px solid #EAE7E2`, borderRadius: "8px", transition: "border-color 0.18s" }}>
                    <div style={{ color: f.color, marginBottom: "8px" }}>{f.icon}</div>
                    <div style={{ fontSize: "12px", fontWeight: "600", color: "#1A1814", marginBottom: "2px" }}>{f.label}</div>
                    <div style={{ fontSize: "11px", color: "#A09990", marginBottom: "8px" }}>{f.sublabel}</div>
                    <div style={{ display: "flex", flexDirection: "column", gap: "3px" }}>
                      {f.formats.map(fmt => (
                        <div key={fmt} style={{ display: "flex", alignItems: "center", gap: "5px" }}>
                          <span style={{ fontSize: "10px" }}>{FORMAT_ICONS[fmt]}</span>
                          <span style={{ fontSize: "10px", color: "#6E685F" }}>{fmt}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* Day-by-day fatigue picker */}
              <div style={{ background: "#fff", border: "1px solid #EAE7E2", borderRadius: "8px", overflow: "hidden", marginBottom: "32px" }}>
                <div style={{ padding: "12px 20px", borderBottom: "1px solid #F0EDE8", background: "#FAFAF8" }}>
                  <span style={{ fontSize: "10px", color: "#A09990", textTransform: "uppercase", letterSpacing: "0.1em", fontWeight: "500" }}>Typical fatigue level · per day</span>
                </div>
                {DAYS.map((day, i) => {
                  const current = dayFatigue[day] || "normal";
                  const fc = FATIGUE_COLORS[current];
                  return (
                    <div key={day} className="day-row" style={{ display: "flex", alignItems: "center", gap: "16px", padding: "14px 20px", borderBottom: i < DAYS.length - 1 ? "1px solid #F5F3F0" : "none", transition: "background 0.15s" }}>
                      <div style={{ width: "40px", fontSize: "13px", fontWeight: "500", color: "#1A1814" }}>{day}</div>
                      <div style={{ flex: 1, display: "flex", gap: "8px" }}>
                        {FATIGUE_LEVELS.map(f => {
                          const active = current === f.id;
                          return (
                            <button key={f.id} onClick={() => setDayFatigue(d => ({ ...d, [day]: f.id }))}
                              style={{ padding: "6px 14px", border: `1px solid ${active ? f.color : "#EAE7E2"}`, borderRadius: "99px", background: active ? f.bg : "#fff", color: active ? f.color : "#A09990", fontSize: "11px", fontWeight: active ? "500" : "400", cursor: "pointer", transition: "all 0.15s" }}>
                              {f.label}
                            </button>
                          );
                        })}
                      </div>
                      <div style={{ display: "flex", alignItems: "center", gap: "5px", flexShrink: 0 }}>
                        <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: fc.dot }} />
                        <span style={{ fontSize: "11px", color: fc.text, fontWeight: "500", minWidth: "80px" }}>
                          {FATIGUE_LEVELS.find(f => f.id === current)?.formats[0]}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Info callout */}
              <div style={{ padding: "14px 16px", background: "#F0EDE8", border: "1px solid #E0DCD5", borderRadius: "6px", display: "flex", gap: "10px", marginBottom: "36px" }}>
                <svg style={{ flexShrink: 0, marginTop: "1px" }} width="14" height="14" viewBox="0 0 14 14" fill="none"><circle cx="7" cy="7" r="6" stroke="#A09990" strokeWidth="1.2" /><path d="M7 6v4M7 4v.5" stroke="#A09990" strokeWidth="1.2" strokeLinecap="round" /></svg>
                <p style={{ fontSize: "12px", color: "#6E685F", lineHeight: "1.7", margin: 0 }}>
                  These are your <strong style={{ color: "#1A1814", fontWeight: "600" }}>defaults</strong> — you can always adjust a specific day's format in the schedule view. SKILLSET recalculates your plan every week based on your shift updates.
                </p>
              </div>

              {/* Footer */}
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", paddingTop: "32px", borderTop: "1px solid #EAE7E2" }}>
                <button className="btn-ghost" onClick={() => navigate("/mapping")}
                  style={{ display: "inline-flex", alignItems: "center", gap: "6px", background: "none", border: "none", color: "#A09990", fontSize: "13px", fontWeight: "500", cursor: "pointer", transition: "color 0.2s", padding: 0 }}>
                  <svg width="13" height="13" viewBox="0 0 13 13" fill="none"><path d="M8 2.5L4.5 6.5 8 10.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                  Back
                </button>
                <button className="btn-primary" onClick={handleGenerate}
                  style={{ display: "inline-flex", alignItems: "center", gap: "10px", padding: "13px 24px", background: "#1A1814", color: "#F7F6F3", border: "none", borderRadius: "6px", fontSize: "13px", fontWeight: "500", transition: "background 0.2s", letterSpacing: "0.01em" }}>
                  Generate My Study Plan
                  <svg width="13" height="13" viewBox="0 0 13 13" fill="none"><path d="M3 6.5h7M7 3.5l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </button>
              </div>
            </div>
          )}

          {/* ── SCHEDULE VIEW ── */}
          {step === "schedule" && schedule && (
            <div style={{ animation: "slideIn 0.3s ease both" }}>
              <div style={{ marginBottom: "36px" }}>
                <p style={{ fontSize: "11px", color: "#A09990", textTransform: "uppercase", letterSpacing: "0.1em", fontWeight: "500", marginBottom: "10px" }}>Your Weekly Plan</p>
                <h1 style={{ fontSize: "30px", fontFamily: "'DM Serif Display', Georgia, serif", fontWeight: "400", color: "#1A1814", letterSpacing: "-0.5px", lineHeight: "1.2", marginBottom: "12px" }}>
                  This week's study schedule.
                </h1>
                <p style={{ fontSize: "14px", color: "#6E685F", lineHeight: "1.75", maxWidth: "480px" }}>
                  Adapted to your shift pattern and energy levels. High-fatigue days get lighter formats; rest days get deeper work sessions.
                </p>
              </div>

              {/* Summary strip */}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "10px", marginBottom: "28px" }}>
                {[
                  { label: "Total study time", value: `${schedule.reduce((s, d) => s + d.sessions.reduce((ss, se) => ss + parseInt(se.duration), 0), 0)} min`, sub: "across 7 days" },
                  { label: "Sessions", value: schedule.reduce((s, d) => s + d.sessions.length, 0), sub: "planned this week" },
                  { label: "Subjects covered", value: new Set(schedule.flatMap(d => d.sessions.map(s => s.subject))).size, sub: `of ${GAP_SUBJECTS.length} gap subjects` },
                ].map(stat => (
                  <div key={stat.label} style={{ background: "#fff", border: "1px solid #EAE7E2", borderRadius: "8px", padding: "16px 20px" }}>
                    <div style={{ fontSize: "10px", color: "#A09990", textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: "500", marginBottom: "6px" }}>{stat.label}</div>
                    <div style={{ fontSize: "24px", fontFamily: "'DM Serif Display', Georgia, serif", color: "#1A1814", lineHeight: "1", marginBottom: "3px" }}>{stat.value}</div>
                    <div style={{ fontSize: "11px", color: "#C4BFB6" }}>{stat.sub}</div>
                  </div>
                ))}
              </div>

              {/* Day-by-day schedule */}
              <div style={{ display: "flex", flexDirection: "column", gap: "6px", marginBottom: "32px" }}>
                {schedule.map((dayPlan) => {
                  const fc = FATIGUE_COLORS[dayPlan.fatigue];
                  const fl = FATIGUE_LEVELS.find(f => f.id === dayPlan.fatigue);
                  return (
                    <div key={dayPlan.day} style={{ background: "#fff", border: "1px solid #EAE7E2", borderRadius: "8px", overflow: "hidden" }}>
                      {/* Day header */}
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 16px", borderBottom: "1px solid #F5F3F0", background: "#FAFAF8" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                          <span style={{ fontSize: "13px", fontWeight: "600", color: "#1A1814", minWidth: "32px" }}>{dayPlan.day}</span>
                          <span style={{ fontSize: "10px", fontWeight: "500", color: fc.text, background: fc.bg, border: `1px solid ${fc.border}`, padding: "2px 8px", borderRadius: "99px" }}>
                            {fl.label}
                          </span>
                        </div>
                        <span style={{ fontSize: "11px", color: "#C4BFB6" }}>
                          {dayPlan.sessions.reduce((s, se) => s + parseInt(se.duration), 0)} min total
                        </span>
                      </div>
                      {/* Sessions */}
                      <div style={{ padding: "10px 16px", display: "flex", flexDirection: "column", gap: "8px" }}>
                        {dayPlan.sessions.map((session, si) => (
                          <div key={si} className="session-card" style={{ display: "flex", alignItems: "center", gap: "12px", padding: "10px 12px", border: "1px solid #F0EDE8", borderRadius: "6px", transition: "border-color 0.15s" }}>
                            <div style={{ fontSize: "18px", flexShrink: 0 }}>{FORMAT_ICONS[session.format] || "📚"}</div>
                            <div style={{ flex: 1, minWidth: 0 }}>
                              <div style={{ fontSize: "12px", fontWeight: "500", color: "#1A1814", marginBottom: "2px", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{session.subject}</div>
                              <div style={{ fontSize: "11px", color: "#A09990" }}>{session.format} · {session.time}</div>
                            </div>
                            <div style={{ flexShrink: 0, display: "flex", alignItems: "center", gap: "6px" }}>
                              <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><circle cx="6" cy="6" r="4.5" stroke="#C4BFB6" strokeWidth="1.1" /><path d="M6 4v2.5l1.5 1" stroke="#C4BFB6" strokeWidth="1.1" strokeLinecap="round" /></svg>
                              <span style={{ fontSize: "11px", color: "#A09990" }}>{session.duration}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Gap coverage tracker */}
              <div style={{ background: "#fff", border: "1px solid #EAE7E2", borderRadius: "8px", overflow: "hidden", marginBottom: "32px" }}>
                <div style={{ padding: "12px 20px", borderBottom: "1px solid #F0EDE8", background: "#FAFAF8" }}>
                  <span style={{ fontSize: "10px", color: "#A09990", textTransform: "uppercase", letterSpacing: "0.1em", fontWeight: "500" }}>Gap Subject Coverage This Week</span>
                </div>
                <div style={{ padding: "4px 0" }}>
                  {GAP_SUBJECTS.map((subj, i) => {
                    const sessions = schedule.flatMap(d => d.sessions).filter(s => s.subject === subj.label).length;
                    const covered = sessions > 0;
                    return (
                      <div key={subj.id} style={{ display: "flex", alignItems: "center", gap: "14px", padding: "11px 20px", borderBottom: i < GAP_SUBJECTS.length - 1 ? "1px solid #F5F3F0" : "none" }}>
                        <div style={{ width: "20px", height: "20px", borderRadius: "50%", background: covered ? "#EEFAF0" : "#F5F3F0", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                          {covered
                            ? <svg width="9" height="9" viewBox="0 0 9 9" fill="none"><path d="M2 4.5l1.5 1.5 3.5-3.5" stroke="#2E7D32" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" /></svg>
                            : <svg width="8" height="8" viewBox="0 0 8 8" fill="none"><path d="M2 4h4" stroke="#C4BFB6" strokeWidth="1.2" strokeLinecap="round" /></svg>
                          }
                        </div>
                        <span style={{ flex: 1, fontSize: "12px", color: covered ? "#1A1814" : "#A09990", fontWeight: covered ? "500" : "400" }}>{subj.label}</span>
                        <span style={{ fontSize: "11px", color: covered ? "#2E7D32" : "#C4BFB6", fontWeight: covered ? "500" : "400" }}>
                          {covered ? `${sessions} session${sessions > 1 ? "s" : ""}` : "Not scheduled"}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Footer CTA */}
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", paddingTop: "32px", borderTop: "1px solid #EAE7E2" }}>
                <div>
                  <div style={{ fontSize: "13px", fontWeight: "500", color: "#1A1814", marginBottom: "2px" }}>Next: Barangay Mission</div>
                  <div style={{ fontSize: "12px", color: "#A09990" }}>Match your gap subjects to real community projects.</div>
                </div>
                <div style={{ display: "flex", gap: "10px" }}>
                  <button className="btn-ghost" onClick={() => setStep("setup")}
                    style={{ display: "inline-flex", alignItems: "center", gap: "6px", padding: "11px 18px", background: "#fff", border: "1px solid #DDD8D0", color: "#6E685F", borderRadius: "6px", fontSize: "13px", fontWeight: "500", cursor: "pointer", transition: "color 0.2s" }}>
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2 6a4 4 0 106.5-3.1M2 3v3h3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    Adjust Fatigue
                  </button>
                  <button className="btn-primary" onClick={() => navigate("/barangay")}
                    style={{ display: "inline-flex", alignItems: "center", gap: "10px", padding: "11px 22px", background: "#1A1814", color: "#F7F6F3", border: "none", borderRadius: "6px", fontSize: "13px", fontWeight: "500", transition: "background 0.2s", letterSpacing: "0.01em" }}>
                    Go to Barangay Mission
                    <svg width="13" height="13" viewBox="0 0 13 13" fill="none"><path d="M3 6.5h7M7 3.5l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                  </button>
                </div>
              </div>
            </div>
          )}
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
    { id: "scheduler", label: "Study Scheduler", active: true },
    { id: "barangay", label: "Barangay Mission", done: false },
  ];

  return (
    <StudentSidebar activePath="/scheduler" />
  );
}