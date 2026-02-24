import { useState } from "react";
import { useNavigate } from "react-router-dom";
import LGUSidebar from "../components/LGUsidebar.jsx";

const CATEGORIES = [
  "Information Technology",
  "Public Health",
  "Education & Literacy",
  "Research & Data",
  "Public Administration",
  "Environment",
  "Livelihood & Economics",
  "Communications",
];

const URGENCY_LEVELS = [
  { id: "low",    label: "Low",    sub: "Within 6 months" },
  { id: "medium", label: "Medium", sub: "Within 3 months" },
  { id: "high",   label: "High",   sub: "Within 1 month"  },
];

const EXAMPLE_PROBLEMS = [
  {
    title: "Automated inventory for our Health Center's medicine supply",
    category: "Information Technology",
    description: "Our barangay health center currently tracks medicine stocks using a physical logbook. Medicines expire unnoticed and restocking is always delayed. We need a simple digital system that records incoming and outgoing medicines, alerts staff when a medicine is low, and generates a monthly report.",
    impact: "24 monthly patients directly affected by medicine shortages. Manual tracking causes 3–5 days of delay per restock cycle.",
    outputs: "Working inventory application, user manual, staff training session",
  },
  {
    title: "Digital blotter system to replace handwritten records",
    category: "Information Technology",
    description: "All incident reports filed at the barangay hall are handwritten and stored in folders. Retrieving old records takes hours. We need a searchable digital blotter that allows staff to log incidents, search by date or name, and generate monthly summaries.",
    impact: "Avg. 40 blotter entries per month. Manual retrieval averages 45 minutes per record request.",
    outputs: "Digital blotter system, data migration of past 12 months of records, printed user guide",
  },
];

export default function PostANeed() {
  const navigate = useNavigate();

  const [title,       setTitle]       = useState("");
  const [category,    setCategory]    = useState("");
  const [description, setDescription] = useState("");
  const [impact,      setImpact]      = useState("");
  const [outputs,     setOutputs]     = useState("");
  const [urgency,     setUrgency]     = useState("medium");
  const [slots,       setSlots]       = useState(1);
  const [duration,    setDuration]    = useState("");
  const [contactName, setContactName] = useState("Hon. Ricardo Santos");
  const [contactRole, setContactRole] = useState("Barangay Captain");

  const [exampleOpen, setExampleOpen] = useState(null);
  const [submitted,   setSubmitted]   = useState(false);
  const [errors,      setErrors]      = useState({});

  const filled = [title, category, description, impact, outputs, duration].filter(Boolean).length;
  const total  = 6;
  const pct    = Math.round((filled / total) * 100);

  const applyExample = (ex) => {
    setTitle(ex.title);
    setCategory(ex.category);
    setDescription(ex.description);
    setImpact(ex.impact);
    setOutputs(ex.outputs);
    setExampleOpen(null);
  };

  const validate = () => {
    const e = {};
    if (!title.trim())       e.title       = "Required";
    if (!category)           e.category    = "Required";
    if (!description.trim()) e.description = "Required";
    if (!impact.trim())      e.impact      = "Required";
    if (!outputs.trim())     e.outputs     = "Required";
    if (!duration.trim())    e.duration    = "Required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = () => { if (validate()) setSubmitted(true); };

  const resetForm = () => {
    setTitle(""); setCategory(""); setDescription("");
    setImpact(""); setOutputs(""); setDuration("");
    setSubmitted(false); setErrors({});
  };

  // ── SUCCESS STATE ──
  if (submitted) {
    return (
      <div style={{ minHeight: "100vh", background: "#F7F6F3", display: "flex", fontFamily: "'Inter', 'Helvetica Neue', Helvetica, sans-serif" }}>
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=DM+Serif+Display:ital@0;1&display=swap');
          * { box-sizing: border-box; margin: 0; padding: 0; }
          button { font-family: inherit; cursor: pointer; }
          @keyframes scaleIn { from { opacity: 0; transform: scale(0.93); } to { opacity: 1; transform: scale(1); } }
          @keyframes fadeUp  { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
        `}</style>
        <LGUSidebar activePath="/lgu/post" />
        <main style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", padding: "48px", marginLeft: "256px" }}>
          <div style={{ maxWidth: "480px", width: "100%", textAlign: "center", animation: "scaleIn 0.35s cubic-bezier(0.4,0,0.2,1) both" }}>
            <div style={{ width: "64px", height: "64px", borderRadius: "50%", background: "#EEFAF0", border: "2px solid #C6E8CE", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px" }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M4 12l5 5L20 7" stroke="#2E7D32" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </div>
            <h1 style={{ fontSize: "26px", fontFamily: "'DM Serif Display', Georgia, serif", color: "#1A1814", marginBottom: "10px", letterSpacing: "-0.3px" }}>
              Need posted successfully.
            </h1>
            <p style={{ fontSize: "13px", color: "#6E685F", lineHeight: "1.75", marginBottom: "32px" }}>
              <strong style={{ color: "#1A1814", fontWeight: "500" }}>"{title}"</strong> has been submitted to the SKILLSET directory. AI will now tag it with relevant academic competencies and surface it to matching students.
            </p>

            <div style={{ background: "#fff", border: "1px solid #EAE7E2", borderRadius: "10px", padding: "18px 20px", marginBottom: "28px", textAlign: "left", animation: "fadeUp 0.3s 0.1s ease both" }}>
              {[
                { label: "Next Step",     value: "AI Competency Tagging" },
                { label: "Category",      value: category },
                { label: "Urgency",       value: URGENCY_LEVELS.find(u => u.id === urgency)?.label },
                { label: "Student Slots", value: slots },
                { label: "Duration",      value: duration },
                { label: "Contact",       value: `${contactName} · ${contactRole}` },
              ].map((row, i, arr) => (
                <div key={row.label} style={{ display: "flex", justifyContent: "space-between", padding: "9px 0", borderBottom: i < arr.length - 1 ? "1px solid #F5F3F0" : "none" }}>
                  <span style={{ fontSize: "12px", color: "#A09990" }}>{row.label}</span>
                  <span style={{ fontSize: "12px", color: "#1A1814", fontWeight: "500" }}>{row.value}</span>
                </div>
              ))}
            </div>

            <div style={{ display: "flex", gap: "8px", justifyContent: "center" }}>
              <button onClick={resetForm}
                style={{ padding: "10px 18px", background: "#fff", border: "1px solid #DDD8D0", color: "#6E685F", borderRadius: "6px", fontSize: "13px", fontWeight: "500" }}>
                Post Another
              </button>
              <button onClick={() => navigate("/lgu/tagging")}
                style={{ display: "inline-flex", alignItems: "center", gap: "7px", padding: "10px 20px", background: "#1A1814", color: "#F7F6F3", border: "none", borderRadius: "6px", fontSize: "13px", fontWeight: "500" }}>
                Go to Competency Tagging
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2.5 6h7M6.5 3l3 3-3 3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </button>
            </div>
          </div>
        </main>
      </div>
    );
  }

  // ── FORM ──
  return (
    <div style={{ minHeight: "100vh", background: "#F7F6F3", display: "flex", fontFamily: "'Inter', 'Helvetica Neue', Helvetica, sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=DM+Serif+Display:ital@0;1&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        button, input, select, textarea { font-family: inherit; }
        input:focus, select:focus, textarea:focus { outline: none; border-color: #1A1814 !important; }
        .btn-primary:hover   { background: #2C2925 !important; }
        .example-card:hover  { border-color: #C4BFB6 !important; }
        .urgency-btn:hover   { border-color: #1A1814 !important; }
        ::-webkit-scrollbar  { width: 3px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: #DDD8D0; border-radius: 99px; }
        @keyframes fadeUp     { from { opacity: 0; transform: translateY(8px);  } to { opacity: 1; transform: translateY(0);  } }
        @keyframes expandDown { from { opacity: 0; transform: translateY(-4px); } to { opacity: 1; transform: translateY(0);  } }
      `}</style>

      <LGUSidebar activePath="/lgu/post" />

      <main style={{ flex: 1, minWidth: 0, overflowY: "auto", padding: "44px 52px 80px" , marginLeft: "256px" }}>
        <div style={{ maxWidth: "700px" }}>

          {/* Breadcrumb */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "36px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <button onClick={() => navigate("/lgu")}
                style={{ display: "flex", alignItems: "center", gap: "5px", background: "none", border: "none", color: "#A09990", fontSize: "12px", cursor: "pointer", padding: 0 }}>
                <svg width="13" height="13" viewBox="0 0 13 13" fill="none"><path d="M8 2.5L4.5 6.5 8 10.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                Dashboard
              </button>
              <span style={{ color: "#DDD8D0", fontSize: "12px" }}>/</span>
              <span style={{ fontSize: "12px", color: "#4A4540", fontWeight: "500" }}>Post a Community Need</span>
            </div>
            <span style={{ fontSize: "11px", color: "#B0AAA0", letterSpacing: "0.05em" }}>Screen 2 of 5</span>
          </div>

          {/* Page heading */}
          <div style={{ marginBottom: "28px", animation: "fadeUp 0.3s ease both" }}>
            <p style={{ fontSize: "11px", color: "#A09990", textTransform: "uppercase", letterSpacing: "0.1em", fontWeight: "500", marginBottom: "8px" }}>Post a Community Need</p>
            <h1 style={{ fontSize: "28px", fontFamily: "'DM Serif Display', Georgia, serif", fontWeight: "400", color: "#1A1814", letterSpacing: "-0.5px", lineHeight: "1.2", marginBottom: "8px" }}>
              What does your barangay need?
            </h1>
            <p style={{ fontSize: "13px", color: "#6E685F", lineHeight: "1.75", maxWidth: "520px" }}>
              Describe a real problem your community faces. The more detail you give, the better SKILLSET can match the right student to your need.
            </p>
          </div>

          {/* Progress bar */}
          <div style={{ marginBottom: "28px", animation: "fadeUp 0.3s 0.04s ease both" }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px" }}>
              <span style={{ fontSize: "11px", color: "#A09990" }}>Form completion</span>
              <span style={{ fontSize: "11px", fontWeight: "500", color: pct === 100 ? "#2E7D32" : "#1A1814" }}>{pct}%</span>
            </div>
            <div style={{ height: "3px", background: "#EAE7E2", borderRadius: "99px", overflow: "hidden" }}>
              <div style={{ height: "100%", width: `${pct}%`, background: pct === 100 ? "#2E7D32" : "#1A1814", borderRadius: "99px", transition: "width 0.4s ease" }} />
            </div>
          </div>

          {/* Example prompts */}
          <div style={{ marginBottom: "28px", animation: "fadeUp 0.3s 0.06s ease both" }}>
            <div style={{ fontSize: "10px", color: "#A09990", textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: "500", marginBottom: "10px" }}>
              Need inspiration? Use an example
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "7px" }}>
              {EXAMPLE_PROBLEMS.map((ex, i) => (
                <div key={i}>
                  <div className="example-card" onClick={() => setExampleOpen(exampleOpen === i ? null : i)}
                    style={{ padding: "12px 16px", background: "#fff", border: "1px solid #EAE7E2", borderRadius: exampleOpen === i ? "7px 7px 0 0" : "7px", cursor: "pointer", transition: "border-color 0.15s", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px" }}>
                    <div>
                      <div style={{ fontSize: "12px", fontWeight: "500", color: "#1A1814", marginBottom: "2px" }}>{ex.title}</div>
                      <div style={{ fontSize: "10px", color: "#A09990" }}>{ex.category}</div>
                    </div>
                    <div style={{ display: "flex", gap: "8px", alignItems: "center", flexShrink: 0 }}>
                      <button onClick={e => { e.stopPropagation(); applyExample(ex); }}
                        style={{ padding: "5px 11px", background: "#1A1814", color: "#F7F6F3", border: "none", borderRadius: "5px", fontSize: "11px", fontWeight: "500", cursor: "pointer" }}>
                        Use this
                      </button>
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" style={{ transform: exampleOpen === i ? "rotate(180deg)" : "rotate(0)", transition: "transform 0.18s", color: "#C4BFB6" }}><path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/></svg>
                    </div>
                  </div>
                  {exampleOpen === i && (
                    <div style={{ padding: "12px 16px", background: "#FAFAF8", border: "1px solid #EAE7E2", borderTop: "none", borderRadius: "0 0 7px 7px", animation: "expandDown 0.18s ease both" }}>
                      <p style={{ fontSize: "12px", color: "#4A4540", lineHeight: "1.75", marginBottom: "8px" }}>{ex.description}</p>
                      <p style={{ fontSize: "11px", color: "#A09990", lineHeight: "1.65" }}><strong style={{ color: "#6E685F" }}>Impact: </strong>{ex.impact}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Form sections */}
          <div style={{ display: "flex", flexDirection: "column", gap: "20px", animation: "fadeUp 0.3s 0.08s ease both" }}>

            {/* 1 · The Problem */}
            <div style={{ background: "#fff", border: "1px solid #EAE7E2", borderRadius: "10px", overflow: "hidden" }}>
              <div style={{ padding: "14px 20px", background: "#FAFAF8", borderBottom: "1px solid #F0EDE8" }}>
                <span style={{ fontSize: "11px", fontWeight: "500", color: "#1A1814" }}>1 · The Problem</span>
              </div>
              <div style={{ padding: "20px", display: "flex", flexDirection: "column", gap: "16px" }}>

                <div>
                  <label style={{ display: "block", fontSize: "11px", color: "#A09990", textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: "500", marginBottom: "7px" }}>
                    Project Title <span style={{ color: "#C62828" }}>*</span>
                  </label>
                  <input value={title} onChange={e => setTitle(e.target.value)}
                    placeholder="e.g. Automated inventory system for our Health Center's medicine supply"
                    style={{ width: "100%", padding: "10px 13px", background: "#fff", border: `1px solid ${errors.title ? "#C62828" : "#DDD8D0"}`, borderRadius: "6px", fontSize: "13px", color: "#1A1814" }} />
                  {errors.title && <p style={{ fontSize: "11px", color: "#C62828", marginTop: "4px" }}>{errors.title}</p>}
                </div>

                <div>
                  <label style={{ display: "block", fontSize: "11px", color: "#A09990", textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: "500", marginBottom: "7px" }}>
                    Category <span style={{ color: "#C62828" }}>*</span>
                  </label>
                  <select value={category} onChange={e => setCategory(e.target.value)}
                    style={{ width: "100%", padding: "10px 13px", background: "#fff", border: `1px solid ${errors.category ? "#C62828" : "#DDD8D0"}`, borderRadius: "6px", fontSize: "13px", color: category ? "#1A1814" : "#A09990", appearance: "none", backgroundImage: `url("data:image/svg+xml,%3Csvg width='10' height='6' viewBox='0 0 10 6' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M1 1l4 4 4-4' stroke='%23A09990' stroke-width='1.2' fill='none' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E")`, backgroundRepeat: "no-repeat", backgroundPosition: "right 12px center" }}>
                    <option value="">Select a category…</option>
                    {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                  {errors.category && <p style={{ fontSize: "11px", color: "#C62828", marginTop: "4px" }}>{errors.category}</p>}
                </div>

                <div>
                  <label style={{ display: "block", fontSize: "11px", color: "#A09990", textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: "500", marginBottom: "7px" }}>
                    Problem Description <span style={{ color: "#C62828" }}>*</span>
                  </label>
                  <textarea value={description} onChange={e => setDescription(e.target.value)} rows={5}
                    placeholder="Describe the problem in detail. What is happening now? What is not working? Who is affected?"
                    style={{ width: "100%", padding: "10px 13px", background: "#fff", border: `1px solid ${errors.description ? "#C62828" : "#DDD8D0"}`, borderRadius: "6px", fontSize: "13px", color: "#1A1814", resize: "vertical", lineHeight: "1.7" }} />
                  {errors.description && <p style={{ fontSize: "11px", color: "#C62828", marginTop: "4px" }}>{errors.description}</p>}
                </div>

                <div>
                  <label style={{ display: "block", fontSize: "11px", color: "#A09990", textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: "500", marginBottom: "5px" }}>
                    Community Impact <span style={{ color: "#C62828" }}>*</span>
                  </label>
                  <p style={{ fontSize: "11px", color: "#C4BFB6", marginBottom: "7px" }}>How many residents are affected? What happens if this problem isn't solved?</p>
                  <textarea value={impact} onChange={e => setImpact(e.target.value)} rows={3}
                    placeholder="e.g. 24 monthly patients directly affected. Medicine shortages cause 3–5 days of treatment delays per month."
                    style={{ width: "100%", padding: "10px 13px", background: "#fff", border: `1px solid ${errors.impact ? "#C62828" : "#DDD8D0"}`, borderRadius: "6px", fontSize: "13px", color: "#1A1814", resize: "vertical", lineHeight: "1.7" }} />
                  {errors.impact && <p style={{ fontSize: "11px", color: "#C62828", marginTop: "4px" }}>{errors.impact}</p>}
                </div>
              </div>
            </div>

            {/* 2 · Expected Output */}
            <div style={{ background: "#fff", border: "1px solid #EAE7E2", borderRadius: "10px", overflow: "hidden" }}>
              <div style={{ padding: "14px 20px", background: "#FAFAF8", borderBottom: "1px solid #F0EDE8" }}>
                <span style={{ fontSize: "11px", fontWeight: "500", color: "#1A1814" }}>2 · Expected Output</span>
              </div>
              <div style={{ padding: "20px" }}>
                <label style={{ display: "block", fontSize: "11px", color: "#A09990", textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: "500", marginBottom: "5px" }}>
                  What should the student deliver? <span style={{ color: "#C62828" }}>*</span>
                </label>
                <p style={{ fontSize: "11px", color: "#C4BFB6", marginBottom: "7px" }}>List the concrete deliverables you expect at the end of the project.</p>
                <textarea value={outputs} onChange={e => setOutputs(e.target.value)} rows={3}
                  placeholder="e.g. Working inventory app, user manual, one training session for 3 staff members, printed quick-reference guide"
                  style={{ width: "100%", padding: "10px 13px", background: "#fff", border: `1px solid ${errors.outputs ? "#C62828" : "#DDD8D0"}`, borderRadius: "6px", fontSize: "13px", color: "#1A1814", resize: "vertical", lineHeight: "1.7" }} />
                {errors.outputs && <p style={{ fontSize: "11px", color: "#C62828", marginTop: "4px" }}>{errors.outputs}</p>}
              </div>
            </div>

            {/* 3 · Logistics */}
            <div style={{ background: "#fff", border: "1px solid #EAE7E2", borderRadius: "10px", overflow: "hidden" }}>
              <div style={{ padding: "14px 20px", background: "#FAFAF8", borderBottom: "1px solid #F0EDE8" }}>
                <span style={{ fontSize: "11px", fontWeight: "500", color: "#1A1814" }}>3 · Logistics</span>
              </div>
              <div style={{ padding: "20px", display: "flex", flexDirection: "column", gap: "16px" }}>

                <div>
                  <label style={{ display: "block", fontSize: "11px", color: "#A09990", textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: "500", marginBottom: "10px" }}>Urgency</label>
                  <div style={{ display: "flex", gap: "8px" }}>
                    {URGENCY_LEVELS.map(u => (
                      <button key={u.id} className="urgency-btn" onClick={() => setUrgency(u.id)}
                        style={{ flex: 1, padding: "12px 10px", border: `1px solid ${urgency === u.id ? "#1A1814" : "#DDD8D0"}`, borderRadius: "7px", background: urgency === u.id ? "#1A1814" : "#fff", cursor: "pointer", transition: "all 0.15s", textAlign: "center" }}>
                        <div style={{ fontSize: "13px", fontWeight: "500", color: urgency === u.id ? "#F7F6F3" : "#1A1814", marginBottom: "3px" }}>{u.label}</div>
                        <div style={{ fontSize: "10px", color: urgency === u.id ? "#6E685F" : "#C4BFB6" }}>{u.sub}</div>
                      </button>
                    ))}
                  </div>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" }}>
                  <div>
                    <label style={{ display: "block", fontSize: "11px", color: "#A09990", textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: "500", marginBottom: "7px" }}>
                      Estimated Duration <span style={{ color: "#C62828" }}>*</span>
                    </label>
                    <input value={duration} onChange={e => setDuration(e.target.value)}
                      placeholder="e.g. 4 weeks, 2 months"
                      style={{ width: "100%", padding: "10px 13px", background: "#fff", border: `1px solid ${errors.duration ? "#C62828" : "#DDD8D0"}`, borderRadius: "6px", fontSize: "13px", color: "#1A1814" }} />
                    {errors.duration && <p style={{ fontSize: "11px", color: "#C62828", marginTop: "4px" }}>{errors.duration}</p>}
                  </div>
                  <div>
                    <label style={{ display: "block", fontSize: "11px", color: "#A09990", textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: "500", marginBottom: "7px" }}>Student Slots</label>
                    <div style={{ display: "flex", alignItems: "center", gap: "0", border: "1px solid #DDD8D0", borderRadius: "6px", overflow: "hidden", width: "fit-content" }}>
                      <button onClick={() => setSlots(s => Math.max(1, s - 1))}
                        style={{ width: "36px", height: "40px", background: "#FAFAF8", border: "none", fontSize: "16px", color: "#6E685F", cursor: "pointer", borderRight: "1px solid #EAE7E2" }}>−</button>
                      <div style={{ padding: "0 20px", fontSize: "14px", fontWeight: "500", color: "#1A1814", lineHeight: "40px" }}>{slots}</div>
                      <button onClick={() => setSlots(s => Math.min(5, s + 1))}
                        style={{ width: "36px", height: "40px", background: "#FAFAF8", border: "none", fontSize: "16px", color: "#6E685F", cursor: "pointer", borderLeft: "1px solid #EAE7E2" }}>+</button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* 4 · Contact */}
            <div style={{ background: "#fff", border: "1px solid #EAE7E2", borderRadius: "10px", overflow: "hidden" }}>
              <div style={{ padding: "14px 20px", background: "#FAFAF8", borderBottom: "1px solid #F0EDE8" }}>
                <span style={{ fontSize: "11px", fontWeight: "500", color: "#1A1814" }}>4 · Barangay Contact</span>
              </div>
              <div style={{ padding: "20px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" }}>
                <div>
                  <label style={{ display: "block", fontSize: "11px", color: "#A09990", textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: "500", marginBottom: "7px" }}>Contact Person</label>
                  <input value={contactName} onChange={e => setContactName(e.target.value)}
                    style={{ width: "100%", padding: "10px 13px", background: "#fff", border: "1px solid #DDD8D0", borderRadius: "6px", fontSize: "13px", color: "#1A1814" }} />
                </div>
                <div>
                  <label style={{ display: "block", fontSize: "11px", color: "#A09990", textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: "500", marginBottom: "7px" }}>Role</label>
                  <input value={contactRole} onChange={e => setContactRole(e.target.value)}
                    style={{ width: "100%", padding: "10px 13px", background: "#fff", border: "1px solid #DDD8D0", borderRadius: "6px", fontSize: "13px", color: "#1A1814" }} />
                </div>
              </div>
            </div>

          </div>

          {/* AI notice */}
          <div style={{ padding: "13px 16px", background: "#FAFAF8", border: "1px solid #EAE7E2", borderRadius: "6px", display: "flex", gap: "10px", marginTop: "20px", animation: "fadeUp 0.3s 0.12s ease both" }}>
            <svg style={{ flexShrink: 0, marginTop: "1px" }} width="13" height="13" viewBox="0 0 13 13" fill="none"><path d="M6.5 1l1 3.2H11L8.3 6.1l1 3.2-2.8-2-2.8 2 1-3.2L2 4.2h3.5z" stroke="#A09990" strokeWidth="1.1" strokeLinejoin="round"/></svg>
            <p style={{ fontSize: "12px", color: "#6E685F", lineHeight: "1.7", margin: 0 }}>
              After submission, <strong style={{ fontWeight: "500", color: "#1A1814" }}>AI will automatically tag your need</strong> with relevant academic competencies and match it to students whose gap analysis aligns with your project. You'll review the tags before it goes live.
            </p>
          </div>

          {/* Footer CTA */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", paddingTop: "32px", borderTop: "1px solid #EAE7E2", marginTop: "28px" }}>
            <button onClick={() => navigate("/lgu")}
              style={{ display: "inline-flex", alignItems: "center", gap: "5px", background: "none", border: "none", color: "#A09990", fontSize: "13px", cursor: "pointer", padding: 0, fontWeight: "500" }}>
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M7 2L3.5 6 7 10" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/></svg>
              Back to Dashboard
            </button>
            <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
              <span style={{ fontSize: "11px", color: "#C4BFB6" }}>{filled}/{total} fields complete</span>
              <button className="btn-primary" onClick={handleSubmit}
                style={{ display: "inline-flex", alignItems: "center", gap: "8px", padding: "11px 22px", background: "#1A1814", color: "#F7F6F3", border: "none", borderRadius: "6px", fontSize: "13px", fontWeight: "500", transition: "background 0.2s", cursor: "pointer" }}>
                Submit & Tag with AI
                <svg width="13" height="13" viewBox="0 0 13 13" fill="none"><path d="M3 6.5h7M7 3.5l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </button>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}