import { useState } from "react";
import { useNavigate } from "react-router-dom";
import LGUSidebar from "../components/LGUsidebar.jsx";

const PROJECT = {
  title: "Health Center Medicine Inventory System",
  category: "Information Technology",
  barangay: "Barangay San Roque",
  city: "Marikina City",
  completedDate: "March 14, 2026",
  duration: "4 weeks",
  unitsAwarded: 9,
  tags: ["Database Management", "Systems Analysis & Design", "Technical Documentation"],
};

const STUDENT = {
  name: "Juan dela Cruz",
  degree: "BS Information Technology",
  jobTitle: "Technical / Repair Technician",
  yearsExp: 6,
  avatar: "JD",
  university: "Polytechnic University of the Philippines",
  assessor: "Dr. Maria Santos",
};

const CAPTAIN = {
  name: "Hon. Ricardo Santos",
  role: "Barangay Captain",
};

const DELIVERABLES = [
  { label: "Working inventory application",     done: true },
  { label: "User manual (printed & digital)",   done: true },
  { label: "Staff training session conducted",  done: true },
  { label: "Quick-reference guide distributed", done: true },
];

const GROUND_TRUTH_SUMMARY = [
  { question: "Student attended scheduled check-ins on time",   answer: true },
  { question: "Delivered system is actively used by staff",     answer: true },
  { question: "Student communicated problems proactively",      answer: true },
  { question: "Would accept this student for a future project", answer: true },
];

const MILESTONES_VERIFIED = [
  { title: "Requirements Gathering & System Design", date: "Feb 20, 2026", verified: true },
  { title: "Database Build & Core Features",         date: "Feb 28, 2026", verified: true },
  { title: "User Interface & Training Materials",    date: "Mar 7, 2026",  verified: true },
  { title: "Final Testing, Handover & Training",     date: "Mar 14, 2026", verified: true },
];

const SHARED_STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=DM+Serif+Display:ital@0;1&display=swap');
  * { box-sizing: border-box; margin: 0; padding: 0; }
  button, input, textarea { font-family: inherit; cursor: pointer; }
  input:focus, textarea:focus { outline: none; }
  .btn-primary:hover { background: #2C2925 !important; }
  ::-webkit-scrollbar { width: 3px; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb { background: #DDD8D0; border-radius: 99px; }
  @keyframes fadeUp     { from { opacity:0; transform:translateY(8px);  } to { opacity:1; transform:translateY(0); } }
  @keyframes slideIn    { from { opacity:0; transform:translateX(10px); } to { opacity:1; transform:translateX(0); } }
  @keyframes scaleIn    { from { opacity:0; transform:scale(0.94);      } to { opacity:1; transform:scale(1);     } }
`;

// ─────────────────────────────────────────────
// DONE STATE
// ─────────────────────────────────────────────
function DoneState({ captainName, captainRole, navigate }) {
  return (
    <div style={{ minHeight: "100vh", background: "#F7F6F3", display: "flex", fontFamily: "'Inter','Helvetica Neue',Helvetica,sans-serif" }}>
      <style>{SHARED_STYLES}</style>
      <LGUSidebar activePath="/lgu/certificates" />
      <main style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", padding: "48px", marginLeft: "256px" }}>
        <div style={{ maxWidth: "540px", width: "100%", textAlign: "center", animation: "scaleIn 0.4s cubic-bezier(0.4,0,0.2,1) both" }}>

          <div style={{ width: "80px", height: "80px", borderRadius: "50%", background: "#1A1814", border: "3px solid #EAE7E2", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 24px" }}>
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
              <path d="M16 4l2.5 7.5H26l-6.5 4.7 2.5 7.5L16 19l-6 4.7 2.5-7.5L6 11.5h7.5z" stroke="#F7F6F3" strokeWidth="1.5" strokeLinejoin="round"/>
            </svg>
          </div>

          <div style={{ display: "inline-flex", alignItems: "center", gap: "6px", padding: "4px 14px", background: "#EEFAF0", border: "1px solid #C6E8CE", borderRadius: "99px", marginBottom: "18px" }}>
            <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#2E7D32" }} />
            <span style={{ fontSize: "11px", fontWeight: "500", color: "#2E7D32" }}>Certificate Issued & Transmitted</span>
          </div>

          <h1 style={{ fontSize: "30px", fontFamily: "'DM Serif Display',Georgia,serif", color: "#1A1814", letterSpacing: "-0.5px", lineHeight: "1.2", marginBottom: "10px" }}>
            Certificate signed<br />by {captainName}.
          </h1>
          <p style={{ fontSize: "13px", color: "#6E685F", lineHeight: "1.75", marginBottom: "32px" }}>
            The completion certificate for <strong style={{ color: "#1A1814", fontWeight: "500" }}>{STUDENT.name}</strong> has been transmitted to the SKILLSET Assessor Portal. Dr. Maria Santos has been notified and {PROJECT.unitsAwarded} units are pending final accreditation.
          </p>

          {/* What happens next */}
          <div style={{ background: "#fff", border: "1px solid #EAE7E2", borderRadius: "10px", padding: "20px 22px", marginBottom: "24px", textAlign: "left", animation: "fadeUp 0.3s 0.1s ease both" }}>
            <div style={{ fontSize: "10px", color: "#A09990", textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: "500", marginBottom: "14px" }}>What Happens Next</div>
            {[
              "Assessor reviews the certificate and your ground truth data.",
              `${STUDENT.name}'s ${PROJECT.unitsAwarded} units are formally credited toward ${STUDENT.degree}.`,
              "Student is notified and enrolled in remaining required subjects.",
              "This project is marked Complete on your barangay dashboard.",
            ].map((text, i, arr) => (
              <div key={i} style={{ display: "flex", gap: "12px", paddingBottom: i < arr.length - 1 ? "12px" : 0, marginBottom: i < arr.length - 1 ? "12px" : 0, borderBottom: i < arr.length - 1 ? "1px solid #F5F3F0" : "none" }}>
                <div style={{ width: "22px", height: "22px", borderRadius: "50%", background: "#1A1814", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: "1px" }}>
                  <span style={{ fontSize: "10px", fontWeight: "600", color: "#F7F6F3" }}>{i + 1}</span>
                </div>
                <p style={{ fontSize: "12px", color: "#4A4540", lineHeight: "1.7" }}>{text}</p>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div style={{ background: "#1A1814", borderRadius: "10px", padding: "16px 20px", marginBottom: "28px", textAlign: "left", animation: "fadeUp 0.3s 0.15s ease both" }}>
            {[
              { label: "Student",       value: STUDENT.name },
              { label: "Project",       value: PROJECT.title.length > 42 ? PROJECT.title.slice(0, 42) + "…" : PROJECT.title },
              { label: "Units Awarded", value: `${PROJECT.unitsAwarded} units` },
              { label: "Signed by",     value: `${captainName} · ${captainRole}` },
              { label: "Barangay",      value: `${PROJECT.barangay}, ${PROJECT.city}` },
              { label: "Date Issued",   value: PROJECT.completedDate },
            ].map((row, i, arr) => (
              <div key={row.label} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: i < arr.length - 1 ? "1px solid #252219" : "none" }}>
                <span style={{ fontSize: "11px", color: "#3A3631" }}>{row.label}</span>
                <span style={{ fontSize: "11px", color: "#F7F6F3", fontWeight: "500" }}>{row.value}</span>
              </div>
            ))}
          </div>

          <div style={{ display: "flex", gap: "10px", justifyContent: "center" }}>
            <button onClick={() => navigate("/lgu")}
              style={{ padding: "11px 20px", background: "#fff", border: "1px solid #DDD8D0", color: "#6E685F", borderRadius: "6px", fontSize: "13px", fontWeight: "500" }}>
              Back to Dashboard
            </button>
            <button style={{ display: "inline-flex", alignItems: "center", gap: "6px", padding: "11px 20px", background: "#1A1814", color: "#F7F6F3", border: "none", borderRadius: "6px", fontSize: "13px", fontWeight: "500" }}>
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2 8V9.5a.5.5 0 00.5.5h7a.5.5 0 00.5-.5V8M6 1v6M3.5 4.5L6 7l2.5-2.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
              Download Certificate PDF
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}

// ─────────────────────────────────────────────
// SIGN STEP
// ─────────────────────────────────────────────
function SignStep({ captainName, captainRole, onBack, onSign }) {
  const [signatureName, setSignatureName] = useState("");
  const matches = signatureName === captainName;

  return (
    <div style={{ minHeight: "100vh", background: "#F7F6F3", display: "flex", fontFamily: "'Inter','Helvetica Neue',Helvetica,sans-serif" }}>
      <style>{SHARED_STYLES}</style>
      <LGUSidebar activePath="/lgu/certificates" />
      <main style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", padding: "48px" , marginLeft: "256px" }}>
        <div style={{ maxWidth: "560px", width: "100%", animation: "scaleIn 0.3s ease both" }}>

          <div style={{ textAlign: "center", marginBottom: "32px" }}>
            <p style={{ fontSize: "11px", color: "#A09990", textTransform: "uppercase", letterSpacing: "0.1em", fontWeight: "500", marginBottom: "8px" }}>Official Signature</p>
            <h1 style={{ fontSize: "26px", fontFamily: "'DM Serif Display',Georgia,serif", color: "#1A1814", letterSpacing: "-0.4px", lineHeight: "1.2", marginBottom: "8px" }}>
              Sign the completion certificate.
            </h1>
            <p style={{ fontSize: "13px", color: "#6E685F", lineHeight: "1.7" }}>
              Your signature under RA 12124 certifies that this project genuinely benefited the community. Signing transmits the certificate to the SKILLSET Assessor Portal.
            </p>
          </div>

          {/* Certificate preview */}
          <div style={{ background: "#fff", border: "2px solid #1A1814", borderRadius: "12px", overflow: "hidden", marginBottom: "24px", animation: "fadeUp 0.3s 0.06s ease both" }}>
            <div style={{ background: "#1A1814", padding: "16px 24px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div>
                <div style={{ fontSize: "9px", color: "#3A3631", textTransform: "uppercase", letterSpacing: "0.12em", fontWeight: "500", marginBottom: "3px" }}>Republic of the Philippines</div>
                <div style={{ fontSize: "13px", fontWeight: "600", color: "#F7F6F3", letterSpacing: "0.04em" }}>SKILLSET · ETEEAP Certificate</div>
                <div style={{ fontSize: "10px", color: "#4A4540", marginTop: "2px" }}>Pursuant to Republic Act No. 12124</div>
              </div>
              <div style={{ width: "40px", height: "40px", borderRadius: "50%", background: "rgba(247,246,243,0.08)", border: "1.5px solid #252219", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M9 2l1.5 4.5H15l-3.8 2.8 1.5 4.5L9 11l-3.7 2.8 1.5-4.5L3 6.5h4.5z" stroke="#F7F6F3" strokeWidth="1.2" strokeLinejoin="round"/></svg>
              </div>
            </div>

            <div style={{ padding: "22px 24px" }}>
              <p style={{ fontSize: "11px", color: "#A09990", textAlign: "center", marginBottom: "14px", fontStyle: "italic" }}>This is to certify that</p>
              <h2 style={{ fontSize: "22px", fontFamily: "'DM Serif Display',Georgia,serif", color: "#1A1814", textAlign: "center", marginBottom: "3px", letterSpacing: "-0.3px" }}>{STUDENT.name}</h2>
              <p style={{ fontSize: "11px", color: "#6E685F", textAlign: "center", marginBottom: "14px" }}>{STUDENT.degree} · {STUDENT.university}</p>

              <p style={{ fontSize: "12px", color: "#4A4540", lineHeight: "1.8", textAlign: "center", marginBottom: "14px" }}>
                has successfully completed the community project<br/>
                <strong style={{ fontWeight: "600", color: "#1A1814" }}>"{PROJECT.title}"</strong><br/>
                under the supervision of {PROJECT.barangay}, {PROJECT.city}
              </p>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "8px", marginBottom: "14px" }}>
                {[
                  { label: "Units Awarded", value: PROJECT.unitsAwarded },
                  { label: "Duration",      value: PROJECT.duration },
                  { label: "Completed",     value: PROJECT.completedDate },
                ].map(item => (
                  <div key={item.label} style={{ textAlign: "center", padding: "9px", background: "#F7F6F3", borderRadius: "5px" }}>
                    <div style={{ fontSize: "15px", fontFamily: "'DM Serif Display',Georgia,serif", color: "#1A1814", marginBottom: "2px" }}>{item.value}</div>
                    <div style={{ fontSize: "9px", color: "#A09990", textTransform: "uppercase", letterSpacing: "0.08em" }}>{item.label}</div>
                  </div>
                ))}
              </div>

              <div style={{ display: "flex", flexWrap: "wrap", gap: "5px", justifyContent: "center", marginBottom: "18px" }}>
                {PROJECT.tags.map(tag => (
                  <span key={tag} style={{ fontSize: "10px", color: "#1A1814", background: "#F5F3F0", border: "1px solid #EAE7E2", padding: "2px 9px", borderRadius: "99px" }}>{tag}</span>
                ))}
              </div>

              <div style={{ borderTop: "1px solid #EAE7E2", paddingTop: "14px", display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
                <div>
                  <div style={{ fontSize: "11px", color: "#A09990", marginBottom: "3px" }}>Endorsed by</div>
                  <div style={{ fontSize: "14px", fontFamily: "'DM Serif Display',Georgia,serif", color: "#1A1814" }}>{captainName}</div>
                  <div style={{ fontSize: "10px", color: "#A09990" }}>{captainRole} · {PROJECT.barangay}</div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontSize: "11px", color: "#A09990", marginBottom: "3px" }}>Transmitted to</div>
                  <div style={{ fontSize: "12px", fontWeight: "500", color: "#1A1814" }}>{STUDENT.assessor}</div>
                  <div style={{ fontSize: "10px", color: "#A09990" }}>ETEEAP Assessor · PUP</div>
                </div>
              </div>
            </div>
          </div>

          {/* Type-to-sign */}
          <div style={{ background: "#fff", border: "1px solid #EAE7E2", borderRadius: "10px", padding: "18px 20px", marginBottom: "20px", animation: "fadeUp 0.3s 0.1s ease both" }}>
            <label style={{ display: "block", fontSize: "11px", color: "#A09990", textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: "500", marginBottom: "5px" }}>
              Type your full name to sign <span style={{ color: "#C62828" }}>*</span>
            </label>
            <p style={{ fontSize: "11px", color: "#C4BFB6", marginBottom: "10px" }}>
              Must match exactly: <strong style={{ color: "#6E685F" }}>{captainName}</strong>
            </p>
            <input value={signatureName} onChange={e => setSignatureName(e.target.value)}
              placeholder={`Type "${captainName}" to confirm…`}
              style={{ width: "100%", padding: "11px 14px", background: "#FAFAF8", border: `1px solid ${matches ? "#C6E8CE" : "#DDD8D0"}`, borderRadius: "6px", fontSize: "14px", color: "#1A1814", fontFamily: "'DM Serif Display',Georgia,serif", letterSpacing: "0.02em", transition: "border-color 0.2s" }} />
            {signatureName.length > 3 && !matches && (
              <p style={{ fontSize: "11px", color: "#C62828", marginTop: "5px" }}>Name does not match. Check spelling and honorific.</p>
            )}
            {matches && (
              <p style={{ fontSize: "11px", color: "#2E7D32", marginTop: "5px" }}>✓ Signature accepted.</p>
            )}
          </div>

          <div style={{ display: "flex", gap: "8px", justifyContent: "space-between" }}>
            <button onClick={onBack}
              style={{ padding: "11px 18px", background: "#fff", border: "1px solid #DDD8D0", color: "#6E685F", borderRadius: "6px", fontSize: "13px", fontWeight: "500" }}>
              ← Back to Review
            </button>
            <button className="btn-primary" onClick={() => matches && onSign()}
              style={{ display: "inline-flex", alignItems: "center", gap: "8px", padding: "11px 24px", background: matches ? "#1A1814" : "#EAE7E2", color: matches ? "#F7F6F3" : "#A09990", border: "none", borderRadius: "6px", fontSize: "13px", fontWeight: "500", transition: "background 0.2s", cursor: matches ? "pointer" : "not-allowed" }}>
              Issue & Transmit Certificate
              <svg width="13" height="13" viewBox="0 0 13 13" fill="none"><path d="M3 6.5h7M7 3.5l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}

// ─────────────────────────────────────────────
// MAIN: REVIEW STATE
// ─────────────────────────────────────────────
export default function CompletionCertificate() {
  const navigate = useNavigate();

  const [captainName, setCaptainName] = useState(CAPTAIN.name);
  const [captainRole, setCaptainRole] = useState(CAPTAIN.role);
  const [remarks, setRemarks]         = useState("");
  const [step, setStep]               = useState("review"); // review | sign | done

  const allDeliverablesDone    = DELIVERABLES.every(d => d.done);
  const allMilestonesVerified  = MILESTONES_VERIFIED.every(m => m.verified);
  const canSign = allDeliverablesDone && allMilestonesVerified;

  if (step === "done") return <DoneState captainName={captainName} captainRole={captainRole} navigate={navigate} />;
  if (step === "sign") return <SignStep captainName={captainName} captainRole={captainRole} onBack={() => setStep("review")} onSign={() => setStep("done")} />;

  return (
    <div style={{ minHeight: "100vh", background: "#F7F6F3", display: "flex", fontFamily: "'Inter','Helvetica Neue',Helvetica,sans-serif" }}>
      <style>{SHARED_STYLES}</style>

      <LGUSidebar activePath="/lgu/certificates" />

      <main style={{ flex: 1, minWidth: 0, overflowY: "auto", padding: "44px 52px 80px" , marginLeft: "256px" }}>
        <div style={{ maxWidth: "820px" }}>

          {/* Breadcrumb */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "36px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <button onClick={() => navigate("/lgu")}
                style={{ display: "flex", alignItems: "center", gap: "5px", background: "none", border: "none", color: "#A09990", fontSize: "12px", cursor: "pointer", padding: 0 }}>
                <svg width="13" height="13" viewBox="0 0 13 13" fill="none"><path d="M8 2.5L4.5 6.5 8 10.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                Dashboard
              </button>
              <span style={{ color: "#DDD8D0" }}>/</span>
              <span style={{ fontSize: "12px", color: "#4A4540", fontWeight: "500" }}>Completion & Certificate</span>
            </div>
            <span style={{ fontSize: "11px", color: "#B0AAA0", letterSpacing: "0.05em" }}>Screen 5 of 5</span>
          </div>

          {/* Page heading */}
          <div style={{ marginBottom: "28px", animation: "fadeUp 0.3s ease both" }}>
            <p style={{ fontSize: "11px", color: "#A09990", textTransform: "uppercase", letterSpacing: "0.1em", fontWeight: "500", marginBottom: "8px" }}>Completion & Certificate Signing</p>
            <h1 style={{ fontSize: "28px", fontFamily: "'DM Serif Display',Georgia,serif", fontWeight: "400", color: "#1A1814", letterSpacing: "-0.5px", lineHeight: "1.2", marginBottom: "8px" }}>
              Ready to sign off?
            </h1>
            <p style={{ fontSize: "13px", color: "#6E685F", lineHeight: "1.75", maxWidth: "520px" }}>
              Review the project summary below. If everything checks out, sign the certificate — it will be transmitted to the SKILLSET Assessor Portal and trigger the final accreditation step.
            </p>
          </div>

          {/* Student header */}
          <div style={{ background: "#1A1814", borderRadius: "10px", padding: "22px 26px", marginBottom: "20px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "20px", animation: "fadeUp 0.3s 0.05s ease both" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
              <div style={{ width: "46px", height: "46px", borderRadius: "50%", background: "#2E2B27", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <span style={{ fontSize: "15px", fontWeight: "600", color: "#F7F6F3" }}>{STUDENT.avatar}</span>
              </div>
              <div>
                <div style={{ fontSize: "16px", fontFamily: "'DM Serif Display',Georgia,serif", color: "#F7F6F3", marginBottom: "3px" }}>{STUDENT.name}</div>
                <div style={{ fontSize: "11px", color: "#6E685F" }}>{STUDENT.degree} · {STUDENT.jobTitle} · {STUDENT.yearsExp} yrs exp</div>
              </div>
            </div>
            <div style={{ display: "flex", gap: "24px" }}>
              {[
                { label: "Units",     value: PROJECT.unitsAwarded },
                { label: "Duration",  value: PROJECT.duration },
                { label: "Completed", value: "Mar 14" },
              ].map(s => (
                <div key={s.label} style={{ textAlign: "center" }}>
                  <div style={{ fontSize: "20px", fontFamily: "'DM Serif Display',Georgia,serif", color: "#F7F6F3", lineHeight: "1" }}>{s.value}</div>
                  <div style={{ fontSize: "10px", color: "#3A3631", marginTop: "3px" }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* 4 stat cards */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "10px", marginBottom: "20px", animation: "fadeUp 0.3s 0.08s ease both" }}>
            {[
              { label: "Deliverables",      value: `${DELIVERABLES.filter(d => d.done).length}/${DELIVERABLES.length}`,                   sub: "submitted",          cardBg: "#EEFAF0", cardBorder: "#C6E8CE", valueColor: "#2E7D32" },
              { label: "Milestones",        value: `${MILESTONES_VERIFIED.filter(m => m.verified).length}/${MILESTONES_VERIFIED.length}`,  sub: "LGU verified",       cardBg: "#EEFAF0", cardBorder: "#C6E8CE", valueColor: "#2E7D32" },
              { label: "Ground Truth",      value: `${GROUND_TRUTH_SUMMARY.filter(g => g.answer === true).length}/4`,                     sub: "answered yes",       cardBg: "#EEFAF0", cardBorder: "#C6E8CE", valueColor: "#2E7D32" },
              { label: "Assessor Notified", value: "On Sign",                                                                             sub: "via SKILLSET portal", cardBg: "#fff",    cardBorder: "#EAE7E2"                       },
            ].map((s, i) => (
              <div key={i} style={{ background: s.cardBg, border: `1px solid ${s.cardBorder}`, borderRadius: "10px", padding: "18px 20px" }}>
                <div style={{ fontSize: "10px", color: "#A09990", textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: "500", marginBottom: "10px" }}>{s.label}</div>
                <div style={{ fontSize: "22px", fontFamily: "'DM Serif Display',Georgia,serif", color: s.valueColor || "#1A1814", lineHeight: "1", marginBottom: "4px" }}>{s.value}</div>
                <div style={{ fontSize: "11px", color: "#A09990" }}>{s.sub}</div>
              </div>
            ))}
          </div>

          {/* Two-col: deliverables + ground truth */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px", marginBottom: "14px", animation: "fadeUp 0.3s 0.1s ease both" }}>

            <div style={{ background: "#fff", border: "1px solid #EAE7E2", borderRadius: "10px", overflow: "hidden" }}>
              <div style={{ padding: "12px 18px", background: "#FAFAF8", borderBottom: "1px solid #F0EDE8" }}>
                <span style={{ fontSize: "10px", color: "#A09990", textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: "500" }}>Deliverables Submitted</span>
              </div>
              {DELIVERABLES.map((d, i) => (
                <div key={i} style={{ display: "flex", gap: "10px", alignItems: "center", padding: "11px 18px", borderBottom: i < DELIVERABLES.length - 1 ? "1px solid #F5F3F0" : "none" }}>
                  <div style={{ width: "18px", height: "18px", borderRadius: "50%", background: d.done ? "#EEFAF0" : "#FFF0F0", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <svg width="9" height="9" viewBox="0 0 9 9" fill="none"><path d="M1.5 4.5l2 2 3.5-3.5" stroke={d.done ? "#2E7D32" : "#C62828"} strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </div>
                  <span style={{ fontSize: "12px", color: "#4A4540" }}>{d.label}</span>
                </div>
              ))}
            </div>

            <div style={{ background: "#fff", border: "1px solid #EAE7E2", borderRadius: "10px", overflow: "hidden" }}>
              <div style={{ padding: "12px 18px", background: "#FAFAF8", borderBottom: "1px solid #F0EDE8" }}>
                <span style={{ fontSize: "10px", color: "#A09990", textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: "500" }}>Ground Truth Summary</span>
              </div>
              {GROUND_TRUTH_SUMMARY.map((g, i) => (
                <div key={i} style={{ display: "flex", gap: "10px", alignItems: "flex-start", padding: "11px 18px", borderBottom: i < GROUND_TRUTH_SUMMARY.length - 1 ? "1px solid #F5F3F0" : "none" }}>
                  <span style={{ fontSize: "10px", fontWeight: "600", color: g.answer ? "#2E7D32" : "#C62828", background: g.answer ? "#EEFAF0" : "#FFF0F0", border: `1px solid ${g.answer ? "#C6E8CE" : "#FECDCA"}`, padding: "1px 7px", borderRadius: "99px", flexShrink: 0, marginTop: "1px" }}>
                    {g.answer ? "Yes" : "No"}
                  </span>
                  <span style={{ fontSize: "11px", color: "#6E685F", lineHeight: "1.55" }}>{g.question}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Milestones */}
          <div style={{ background: "#fff", border: "1px solid #EAE7E2", borderRadius: "10px", overflow: "hidden", marginBottom: "16px", animation: "fadeUp 0.3s 0.12s ease both" }}>
            <div style={{ padding: "12px 18px", background: "#FAFAF8", borderBottom: "1px solid #F0EDE8" }}>
              <span style={{ fontSize: "10px", color: "#A09990", textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: "500" }}>Milestones · LGU Verified</span>
            </div>
            {MILESTONES_VERIFIED.map((m, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px", padding: "12px 18px", borderBottom: i < MILESTONES_VERIFIED.length - 1 ? "1px solid #F5F3F0" : "none", animation: `slideIn 0.25s ${i * 0.04}s ease both` }}>
                <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                  <div style={{ width: "18px", height: "18px", borderRadius: "50%", background: "#EEFAF0", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <svg width="9" height="9" viewBox="0 0 9 9" fill="none"><path d="M1.5 4.5l2 2 3.5-3.5" stroke="#2E7D32" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </div>
                  <span style={{ fontSize: "12px", fontWeight: "500", color: "#1A1814" }}>{m.title}</span>
                </div>
                <span style={{ fontSize: "11px", color: "#A09990", flexShrink: 0 }}>{m.date}</span>
              </div>
            ))}
          </div>

          {/* Signatory */}
          <div style={{ background: "#fff", border: "1px solid #EAE7E2", borderRadius: "10px", overflow: "hidden", marginBottom: "16px", animation: "fadeUp 0.3s 0.14s ease both" }}>
            <div style={{ padding: "12px 18px", background: "#FAFAF8", borderBottom: "1px solid #F0EDE8" }}>
              <span style={{ fontSize: "10px", color: "#A09990", textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: "500" }}>Certificate Signatory</span>
            </div>
            <div style={{ padding: "18px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px", marginBottom: "0" }}>
              <div>
                <label style={{ display: "block", fontSize: "11px", color: "#A09990", textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: "500", marginBottom: "7px" }}>Name</label>
                <input value={captainName} onChange={e => setCaptainName(e.target.value)}
                  style={{ width: "100%", padding: "9px 13px", background: "#FAFAF8", border: "1px solid #DDD8D0", borderRadius: "6px", fontSize: "13px", color: "#1A1814" }} />
              </div>
              <div>
                <label style={{ display: "block", fontSize: "11px", color: "#A09990", textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: "500", marginBottom: "7px" }}>Role</label>
                <input value={captainRole} onChange={e => setCaptainRole(e.target.value)}
                  style={{ width: "100%", padding: "9px 13px", background: "#FAFAF8", border: "1px solid #DDD8D0", borderRadius: "6px", fontSize: "13px", color: "#1A1814" }} />
              </div>
            </div>
            <div style={{ padding: "0 18px 18px" }}>
              <label style={{ display: "block", fontSize: "11px", color: "#A09990", textTransform: "uppercase", letterSpacing: "0.08em", fontWeight: "500", marginBottom: "7px" }}>Official Remarks (optional)</label>
              <textarea value={remarks} onChange={e => setRemarks(e.target.value)} rows={3}
                placeholder="Add any official barangay remarks to include in the certificate…"
                style={{ width: "100%", padding: "9px 13px", background: "#FAFAF8", border: "1px solid #DDD8D0", borderRadius: "6px", fontSize: "13px", color: "#1A1814", resize: "none", lineHeight: "1.65" }} />
            </div>
          </div>

          {/* Transmission notice */}
          <div style={{ padding: "13px 16px", background: "#FAFAF8", border: "1px solid #EAE7E2", borderRadius: "6px", display: "flex", gap: "10px", alignItems: "flex-start", marginBottom: "28px", animation: "fadeUp 0.3s 0.16s ease both" }}>
            <svg style={{ flexShrink: 0, marginTop: "2px" }} width="13" height="13" viewBox="0 0 13 13" fill="none"><path d="M6.5 1l.9 2.8H11L8.3 6.1l1 3.2-2.8-2-2.8 2 1-3.2L2 4.2h3.5z" stroke="#A09990" strokeWidth="1.1" strokeLinejoin="round"/></svg>
            <p style={{ fontSize: "12px", color: "#6E685F", lineHeight: "1.7", margin: 0 }}>
              Upon signing, this certificate will be <strong style={{ color: "#1A1814", fontWeight: "500" }}>automatically transmitted</strong> to the SKILLSET Assessor Portal. <strong style={{ color: "#1A1814", fontWeight: "500" }}>Dr. Maria Santos</strong> will be notified and the student's accreditation moves to its final step.
            </p>
          </div>

          {/* Footer */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", paddingTop: "28px", borderTop: "1px solid #EAE7E2" }}>
            <button onClick={() => navigate("/lgu/collaboration")}
              style={{ display: "inline-flex", alignItems: "center", gap: "5px", background: "none", border: "none", color: "#A09990", fontSize: "13px", cursor: "pointer", padding: 0, fontWeight: "500" }}>
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M7 2L3.5 6 7 10" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/></svg>
              Back to Collaboration
            </button>
            <button className="btn-primary" onClick={() => setStep("sign")} disabled={!canSign}
              style={{ display: "inline-flex", alignItems: "center", gap: "8px", padding: "12px 24px", background: canSign ? "#1A1814" : "#EAE7E2", color: canSign ? "#F7F6F3" : "#A09990", border: "none", borderRadius: "6px", fontSize: "13px", fontWeight: "500", transition: "background 0.2s", cursor: canSign ? "pointer" : "not-allowed" }}>
              Proceed to Sign Certificate
              <svg width="13" height="13" viewBox="0 0 13 13" fill="none"><path d="M3 6.5h7M7 3.5l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </button>
          </div>

        </div>
      </main>
    </div>
  );
}