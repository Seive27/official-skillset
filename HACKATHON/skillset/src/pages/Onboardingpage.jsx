import { useState } from "react";
import { useNavigate } from "react-router-dom";
import StudentSidebar from "../components/Studentsidebar.jsx";

const DEGREE_PROGRAMS = [
  "BS Business Administration",
  "BS Information Technology",
  "BS Nursing",
  "BS Education",
  "BS Engineering Technology",
  "BS Hospitality Management",
  "BS Criminology",
  "BS Social Work",
];

const JOB_TITLES = [
  "Delivery Rider / Kurier",
  "Store Cashier / Retail Staff",
  "Call Center Agent / BPO",
  "Construction Worker",
  "Barangay Health Worker",
  "Security Guard",
  "Factory / Plant Worker",
  "Driver / Transport",
  "Domestic Worker",
  "Technical / Repair Technician",
  "Salesperson / Agent",
  "Other",
];

const EMPLOYER_TYPES = [
  "Private Company",
  "Government / LGU",
  "Self-Employed",
  "NGO / Non-Profit",
  "Family Business",
  "OFW / Overseas",
];

const WORK_DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

const SHIFT_TYPES = [
  { id: "morning", label: "Morning", time: "6:00 AM – 2:00 PM" },
  { id: "afternoon", label: "Afternoon", time: "2:00 PM – 10:00 PM" },
  { id: "night", label: "Night", time: "10:00 PM – 6:00 AM" },
  { id: "custom", label: "Custom", time: "Set your own hours" },
];

const STEPS = [
  { num: "01", label: "Personal Information", desc: "Basic identity details" },
  { num: "02", label: "Work History", desc: "Employment background" },
  { num: "03", label: "Academic Goal", desc: "Target degree program" },
  { num: "04", label: "Work Schedule", desc: "Shifts & availability" },
];

export default function OnboardingPage() {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [result, setResult] = useState(null);
  const [errors, setErrors] = useState({});
  const [form, setForm] = useState({
    firstName: "", lastName: "", age: "",
    yearsExp: "", jobTitle: "", employerType: "",
    degree: "",
    workDays: [],
    shiftType: "",
    shiftStart: "",
    shiftEnd: "",
    commuteTime: "",
  });

  const upd = (k, v) => {
    setForm(f => ({ ...f, [k]: v }));
    setErrors(e => ({ ...e, [k]: "" }));
  };

  const toggleDay = (day) => {
    setForm(f => ({
      ...f,
      workDays: f.workDays.includes(day)
        ? f.workDays.filter(d => d !== day)
        : [...f.workDays, day],
    }));
    setErrors(e => ({ ...e, workDays: "" }));
  };

  const validate = () => {
    const e = {};
    if (step === 0) {
      if (!form.firstName.trim()) e.firstName = "First name is required";
      if (!form.lastName.trim()) e.lastName = "Last name is required";
      if (!form.age || +form.age < 18 || +form.age > 80) e.age = "Please enter a valid age between 18 and 80";
    }
    if (step === 1) {
      if (!form.yearsExp || +form.yearsExp < 0) e.yearsExp = "Please enter your years of experience";
      if (!form.jobTitle) e.jobTitle = "Please select your job title";
      if (!form.employerType) e.employerType = "Please select your employer type";
    }
    if (step === 2) {
      if (!form.degree) e.degree = "Please select a degree program";
    }
    if (step === 3) {
      if (!form.workDays.length) e.workDays = "Please select at least one work day";
      if (!form.shiftType) e.shiftType = "Please select your shift type";
      if (form.shiftType === "custom") {
        if (!form.shiftStart) e.shiftStart = "Please enter your shift start time";
        if (!form.shiftEnd) e.shiftEnd = "Please enter your shift end time";
      }
    }
    return e;
  };

  const next = () => {
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    if (step === 3) {
      setResult({ eligible: +form.age >= 23 && +form.yearsExp >= 5 });
      setStep(4);
    } else {
      setStep(s => s + 1);
    }
  };

  const back = () => setStep(s => s - 1);

  const reset = () => {
    setStep(0);
    setResult(null);
    setErrors({});
    setForm({
      firstName: "", lastName: "", age: "",
      yearsExp: "", jobTitle: "", employerType: "",
      degree: "",
      workDays: [], shiftType: "", shiftStart: "", shiftEnd: "", commuteTime: "",
    });
  };

  const shiftLabel = () => {
    if (!form.shiftType) return "—";
    if (form.shiftType === "custom") return `${form.shiftStart || "?"} – ${form.shiftEnd || "?"}`;
    return SHIFT_TYPES.find(s => s.id === form.shiftType)?.time || "—";
  };

  return (
    <div style={{ minHeight: "100vh", background: "#F7F6F3", display: "flex", fontFamily: "'Inter', 'Helvetica Neue', Helvetica, sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=DM+Serif+Display:ital@0;1&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        input, select, button { font-family: inherit; }
        input:focus, select:focus { outline: none; }
        input::placeholder { color: #C4BFB6 !important; }
        select option { background: #fff; color: #1A1814; }
        .field-input:focus { border-color: #1A1814 !important; box-shadow: 0 0 0 3px rgba(26,24,20,0.06); }
        .chip:hover { border-color: #1A1814 !important; color: #1A1814 !important; }
        .degree-row:hover { background: #F5F3F0 !important; }
        .shift-card:hover { border-color: #C4BFB6 !important; }
        .day-btn:hover { border-color: #A09990 !important; color: #1A1814 !important; }
        .btn-primary:hover { background: #2C2925 !important; }
        .btn-ghost:hover { color: #1A1814 !important; }
        .step-done:hover { background: rgba(247,246,243,0.08) !important; }
        ::-webkit-scrollbar { width: 3px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: #DDD8D0; border-radius: 99px; }
        @keyframes slideIn { from { opacity: 0; transform: translateX(16px); } to { opacity: 1; transform: translateX(0); } }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
      `}</style>

      <StudentSidebar activePath="/onboarding" />

      {/* ── MAIN ── */}
      <main style={{ flex: 1, padding: "52px 64px 48px", display: "flex", flexDirection: "column", maxWidth: "700px", marginLeft: "280px" }}>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "52px" }}>
          <div style={{ display: "flex", gap: "6px", alignItems: "center" }}>
            {step < 4 && [0, 1, 2, 3].map(i => (
              <div key={i} style={{ height: "2px", width: i === step ? "28px" : "8px", background: i <= step ? "#1A1814" : "#DDD8D0", borderRadius: "99px", transition: "all 0.35s cubic-bezier(0.4,0,0.2,1)" }} />
            ))}
          </div>
          <span style={{ fontSize: "11px", color: "#B0AAA0", letterSpacing: "0.05em" }}>
            {step < 4 ? `Step ${step + 1} of 4` : "Complete"}
          </span>
        </div>

        {/* ── STEP 0 ── */}
        {step === 0 && (
          <div style={{ animation: "slideIn 0.3s ease both" }}>
            <StepHeading eyebrow="Personal Information" title="Tell us about yourself." sub="We'll use this to verify your eligibility under RA 12124 before proceeding to competency assessment." />
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "18px", marginBottom: "18px" }}>
              <FormField label="First Name" error={errors.firstName}>
                <TextInput value={form.firstName} onChange={v => upd("firstName", v)} placeholder="Juan" error={errors.firstName} />
              </FormField>
              <FormField label="Last Name" error={errors.lastName}>
                <TextInput value={form.lastName} onChange={v => upd("lastName", v)} placeholder="dela Cruz" error={errors.lastName} />
              </FormField>
            </div>
            <FormField label="Age" error={errors.age} hint="Applicants must be 23 years or older to qualify under RA 12124">
              <TextInput type="number" value={form.age} onChange={v => upd("age", v)} placeholder="e.g. 28" error={errors.age} maxWidth="180px" />
            </FormField>
            <div style={{ marginTop: "8px", padding: "14px 16px", background: "#F0EDE8", border: "1px solid #E0DCD5", borderRadius: "6px", display: "flex", gap: "10px" }}>
              <svg style={{ flexShrink: 0, marginTop: "1px" }} width="14" height="14" viewBox="0 0 14 14" fill="none"><circle cx="7" cy="7" r="6" stroke="#A09990" strokeWidth="1.2" /><path d="M7 6v4M7 4v.5" stroke="#A09990" strokeWidth="1.2" strokeLinecap="round" /></svg>
              <p style={{ fontSize: "12px", color: "#6E685F", lineHeight: "1.7", margin: 0 }}>
                To qualify under <strong style={{ color: "#1A1814", fontWeight: "600" }}>RA 12124</strong>, applicants must be at least <strong style={{ color: "#1A1814", fontWeight: "600" }}>23 years old</strong> with a minimum of <strong style={{ color: "#1A1814", fontWeight: "600" }}>5 years</strong> of relevant work experience.
              </p>
            </div>
          </div>
        )}

        {/* ── STEP 1 ── */}
        {step === 1 && (
          <div style={{ animation: "slideIn 0.3s ease both" }}>
            <StepHeading eyebrow="Work History" title="Your professional background." sub="Your work experience is the foundation of your ETEEAP application. Please provide accurate information." />
            <FormField label="Years of Work Experience" error={errors.yearsExp} hint="Total years of employment, including part-time and informal work">
              <TextInput type="number" value={form.yearsExp} onChange={v => upd("yearsExp", v)} placeholder="e.g. 6" error={errors.yearsExp} maxWidth="180px" />
            </FormField>
            <FormField label="Current or Most Recent Job Title" error={errors.jobTitle}>
              <SelectInput value={form.jobTitle} onChange={v => upd("jobTitle", v)} options={JOB_TITLES} placeholder="Select your role" error={errors.jobTitle} maxWidth="340px" />
            </FormField>
            <FormField label="Employer Type" error={errors.employerType} hint="Select the category that best describes your employer">
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                {EMPLOYER_TYPES.map(et => (
                  <button key={et} className="chip" onClick={() => upd("employerType", et)} style={{ padding: "8px 16px", border: `1px solid ${form.employerType === et ? "#1A1814" : "#DDD8D0"}`, borderRadius: "99px", background: form.employerType === et ? "#1A1814" : "#fff", color: form.employerType === et ? "#F7F6F3" : "#6E685F", fontSize: "13px", cursor: "pointer", transition: "all 0.18s" }}>
                    {et}
                  </button>
                ))}
              </div>
              {errors.employerType && <ErrorMsg msg={errors.employerType} />}
            </FormField>
          </div>
        )}

        {/* ── STEP 2 ── */}
        {step === 2 && (
          <div style={{ animation: "slideIn 0.3s ease both" }}>
            <StepHeading eyebrow="Academic Goal" title="Target degree program." sub="Select the program you wish to pursue. SKILLSET will calculate how much credit your experience has already earned." />
            <FormField label="Degree Program" error={errors.degree} hint="Choose the program offered by your CHED-accredited institution">
              <div style={{ display: "flex", flexDirection: "column", gap: "4px", maxHeight: "340px", overflowY: "auto", paddingRight: "4px" }}>
                {DEGREE_PROGRAMS.map(d => (
                  <button key={d} className="degree-row" onClick={() => upd("degree", d)} style={{ padding: "13px 16px", background: form.degree === d ? "#1A1814" : "#fff", border: `1px solid ${form.degree === d ? "#1A1814" : "#EAE7E2"}`, borderRadius: "6px", color: form.degree === d ? "#F7F6F3" : "#4A4540", fontSize: "13px", cursor: "pointer", transition: "all 0.18s", textAlign: "left", display: "flex", justifyContent: "space-between", alignItems: "center", letterSpacing: "0.01em" }}>
                    <span>{d}</span>
                    {form.degree === d && (
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><circle cx="8" cy="8" r="7" stroke="rgba(247,246,243,0.4)" strokeWidth="1.2" /><path d="M5 8l2 2 4-4" stroke="#F7F6F3" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    )}
                  </button>
                ))}
              </div>
              {errors.degree && <ErrorMsg msg={errors.degree} />}
            </FormField>
          </div>
        )}

        {/* ── STEP 3 ── */}
        {step === 3 && (
          <div style={{ animation: "slideIn 0.3s ease both" }}>
            <StepHeading eyebrow="Work Schedule" title="When do you work?" sub="SKILLSET uses your shift schedule to build a study plan that respects your energy levels and available time." />

            <FormField label="Work Days" error={errors.workDays} hint="Select all days you are typically required to work">
              <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
                {WORK_DAYS.map(day => {
                  const active = form.workDays.includes(day);
                  return (
                    <button key={day} className="day-btn" onClick={() => toggleDay(day)} style={{ width: "48px", height: "40px", border: `1px solid ${active ? "#1A1814" : "#DDD8D0"}`, borderRadius: "6px", background: active ? "#1A1814" : "#fff", color: active ? "#F7F6F3" : "#6E685F", fontSize: "12px", fontWeight: "500", cursor: "pointer", transition: "all 0.18s" }}>
                      {day}
                    </button>
                  );
                })}
              </div>
              {errors.workDays && <ErrorMsg msg={errors.workDays} />}
            </FormField>

            <FormField label="Shift Type" error={errors.shiftType}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px" }}>
                {SHIFT_TYPES.map(s => {
                  const active = form.shiftType === s.id;
                  return (
                    <button key={s.id} className="shift-card" onClick={() => upd("shiftType", s.id)} style={{ padding: "14px 16px", border: `1px solid ${active ? "#1A1814" : "#EAE7E2"}`, borderRadius: "6px", background: active ? "#1A1814" : "#fff", cursor: "pointer", transition: "all 0.18s", textAlign: "left" }}>
                      <div style={{ fontSize: "13px", fontWeight: "500", color: active ? "#F7F6F3" : "#1A1814", marginBottom: "3px" }}>{s.label}</div>
                      <div style={{ fontSize: "11px", color: active ? "rgba(247,246,243,0.5)" : "#A09990" }}>{s.time}</div>
                    </button>
                  );
                })}
              </div>
              {errors.shiftType && <ErrorMsg msg={errors.shiftType} />}
            </FormField>

            {form.shiftType === "custom" && (
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", animation: "fadeIn 0.2s ease both" }}>
                <FormField label="Shift Start" error={errors.shiftStart}>
                  <TextInput type="time" value={form.shiftStart} onChange={v => upd("shiftStart", v)} error={errors.shiftStart} />
                </FormField>
                <FormField label="Shift End" error={errors.shiftEnd}>
                  <TextInput type="time" value={form.shiftEnd} onChange={v => upd("shiftEnd", v)} error={errors.shiftEnd} />
                </FormField>
              </div>
            )}

            <FormField label="Average Commute Time (optional)" hint="Used to suggest audio content or micro-lessons during travel">
              <SelectInput value={form.commuteTime} onChange={v => upd("commuteTime", v)} maxWidth="280px"
                options={["Less than 15 minutes", "15–30 minutes", "30–60 minutes", "1–2 hours", "More than 2 hours"]}
                placeholder="Select commute time" />
            </FormField>

            <div style={{ padding: "14px 16px", background: "#F0EDE8", border: "1px solid #E0DCD5", borderRadius: "6px", display: "flex", gap: "10px" }}>
              <svg style={{ flexShrink: 0, marginTop: "1px" }} width="14" height="14" viewBox="0 0 14 14" fill="none"><circle cx="7" cy="7" r="6" stroke="#A09990" strokeWidth="1.2" /><path d="M7 6v4M7 4v.5" stroke="#A09990" strokeWidth="1.2" strokeLinecap="round" /></svg>
              <p style={{ fontSize: "12px", color: "#6E685F", lineHeight: "1.7", margin: 0 }}>
                Your schedule is used <strong style={{ color: "#1A1814", fontWeight: "600" }}>only</strong> to personalize your study plan. On high-fatigue days, SKILLSET will offer lighter formats like audio summaries. On low-fatigue days, deeper work modules are assigned.
              </p>
            </div>
          </div>
        )}

        {/* ── RESULT ── */}
        {step === 4 && result && (
          <div style={{ animation: "fadeIn 0.4s ease both" }}>
            {result.eligible ? (
              <>
                <div style={{ display: "inline-flex", alignItems: "center", gap: "6px", padding: "5px 12px", background: "#EEFAF0", border: "1px solid #C6E8CE", borderRadius: "99px", marginBottom: "24px" }}>
                  <svg width="9" height="9" viewBox="0 0 9 9"><circle cx="4.5" cy="4.5" r="4.5" fill="#2E7D32" /><path d="M2.5 4.5l1.5 1.5 2.5-3" stroke="#fff" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                  <span style={{ fontSize: "11px", fontWeight: "500", color: "#2E7D32", letterSpacing: "0.04em" }}>Eligibility Confirmed</span>
                </div>

                <StepHeading eyebrow="Assessment Complete" title={`Welcome, ${form.firstName}.`} sub="Your profile satisfies all requirements under Republic Act 12124. Proceed to upload your work evidence and begin competency mapping." />

                <div style={{ background: "#fff", border: "1px solid #EAE7E2", borderRadius: "8px", overflow: "hidden", marginBottom: "32px" }}>
                  <div style={{ padding: "14px 20px", borderBottom: "1px solid #F0EDE8", background: "#FAFAF8" }}>
                    <span style={{ fontSize: "10px", color: "#A09990", textTransform: "uppercase", letterSpacing: "0.1em", fontWeight: "500" }}>Profile Summary</span>
                  </div>
                  {[
                    { label: "Full Name", value: `${form.firstName} ${form.lastName}` },
                    { label: "Age", value: `${form.age} years old` },
                    { label: "Work Experience", value: `${form.yearsExp} years · ${form.jobTitle}` },
                    { label: "Employer Type", value: form.employerType },
                    { label: "Target Degree", value: form.degree },
                    { label: "Work Days", value: form.workDays.join(", ") || "—" },
                    { label: "Shift", value: shiftLabel() },
                    { label: "Commute", value: form.commuteTime || "Not specified" },
                  ].map((row, i, arr) => (
                    <div key={row.label} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 20px", borderBottom: i < arr.length - 1 ? "1px solid #F5F3F0" : "none", gap: "20px" }}>
                      <span style={{ fontSize: "12px", color: "#A09990", flexShrink: 0 }}>{row.label}</span>
                      <span style={{ fontSize: "13px", color: "#1A1814", fontWeight: "500", textAlign: "right" }}>{row.value}</span>
                    </div>
                  ))}
                </div>

                {/* ── Navigate to WorkExperienceUploadPage ── */}
                <button
                  className="btn-primary"
                  onClick={() => navigate("/upload")}
                  style={{ display: "inline-flex", alignItems: "center", gap: "10px", padding: "13px 24px", background: "#1A1814", color: "#F7F6F3", border: "none", borderRadius: "6px", fontSize: "13px", fontWeight: "500", cursor: "pointer", transition: "background 0.2s", letterSpacing: "0.01em" }}
                >
                  Upload Work Evidence
                  <svg width="13" height="13" viewBox="0 0 13 13" fill="none"><path d="M3 6.5h7M7 3.5l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </button>
              </>
            ) : (
              <>
                <div style={{ display: "inline-flex", alignItems: "center", gap: "6px", padding: "5px 12px", background: "#FFF8F0", border: "1px solid #FFDDB3", borderRadius: "99px", marginBottom: "24px" }}>
                  <svg width="9" height="9" viewBox="0 0 9 9"><circle cx="4.5" cy="4.5" r="4.5" fill="#E65100" /><path d="M4.5 2.5v3M4.5 7v.5" stroke="#fff" strokeWidth="1.2" strokeLinecap="round" /></svg>
                  <span style={{ fontSize: "11px", fontWeight: "500", color: "#E65100", letterSpacing: "0.04em" }}>Requirements Not Met</span>
                </div>

                <StepHeading eyebrow="Assessment Result" title="Additional requirements needed." sub="Your current profile does not yet meet the minimum criteria under RA 12124. Please review the checklist below." />

                <div style={{ background: "#fff", border: "1px solid #EAE7E2", borderRadius: "8px", overflow: "hidden", marginBottom: "32px" }}>
                  <div style={{ padding: "14px 20px", borderBottom: "1px solid #F0EDE8", background: "#FAFAF8" }}>
                    <span style={{ fontSize: "10px", color: "#A09990", textTransform: "uppercase", letterSpacing: "0.1em", fontWeight: "500" }}>Eligibility Checklist</span>
                  </div>
                  {[
                    { label: "Minimum age of 23", met: +form.age >= 23, detail: `Your age: ${form.age || "—"}` },
                    { label: "At least 5 years work experience", met: +form.yearsExp >= 5, detail: `Your experience: ${form.yearsExp || "—"} years` },
                  ].map((row, i, arr) => (
                    <div key={row.label} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px 20px", borderBottom: i < arr.length - 1 ? "1px solid #F5F3F0" : "none" }}>
                      <div>
                        <div style={{ fontSize: "13px", color: "#1A1814", fontWeight: "500", marginBottom: "2px" }}>{row.label}</div>
                        <div style={{ fontSize: "12px", color: "#A09990" }}>{row.detail}</div>
                      </div>
                      <div style={{ width: "26px", height: "26px", borderRadius: "50%", background: row.met ? "#EEFAF0" : "#FFF0F0", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                        {row.met
                          ? <svg width="10" height="10" viewBox="0 0 10 10" fill="none"><path d="M2 5l2 2 4-4" stroke="#2E7D32" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                          : <svg width="10" height="10" viewBox="0 0 10 10" fill="none"><path d="M3 3l4 4M7 3l-4 4" stroke="#C62828" strokeWidth="1.5" strokeLinecap="round" /></svg>
                        }
                      </div>
                    </div>
                  ))}
                </div>

                <button className="btn-primary" onClick={reset} style={{ display: "inline-flex", alignItems: "center", gap: "8px", padding: "12px 22px", background: "#1A1814", color: "#F7F6F3", border: "none", borderRadius: "6px", fontSize: "13px", fontWeight: "500", cursor: "pointer", transition: "background 0.2s", letterSpacing: "0.01em" }}>
                  <svg width="13" height="13" viewBox="0 0 13 13" fill="none"><path d="M2 6.5a4.5 4.5 0 107-3.67M2 3.5V6.5H5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
                  Start Over
                </button>
              </>
            )}
          </div>
        )}

        {/* ── FOOTER NAV ── */}
        {step < 4 && (
          <div style={{ display: "flex", alignItems: "center", gap: "12px", marginTop: "auto", paddingTop: "40px", borderTop: "1px solid #EAE7E2" }}>
            {step > 0 && (
              <button className="btn-ghost" onClick={back} style={{ display: "inline-flex", alignItems: "center", gap: "6px", padding: "11px 0", background: "none", border: "none", color: "#A09990", fontSize: "13px", fontWeight: "500", cursor: "pointer", transition: "color 0.2s", letterSpacing: "0.01em" }}>
                <svg width="13" height="13" viewBox="0 0 13 13" fill="none"><path d="M8 2.5L4.5 6.5 8 10.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                Back
              </button>
            )}
            <button className="btn-primary" onClick={next} style={{ display: "inline-flex", alignItems: "center", gap: "8px", padding: "11px 22px", background: "#1A1814", color: "#F7F6F3", border: "none", borderRadius: "6px", fontSize: "13px", fontWeight: "500", cursor: "pointer", transition: "background 0.2s", letterSpacing: "0.01em" }}>
              {step === 3 ? "Check Eligibility" : "Continue"}
              <svg width="13" height="13" viewBox="0 0 13 13" fill="none"><path d="M3 6.5h7M7 3.5l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </button>
          </div>
        )}
      </main>
    </div>
  );
}

function StepHeading({ eyebrow, title, sub }) {
  return (
    <div style={{ marginBottom: "36px" }}>
      <p style={{ fontSize: "11px", color: "#A09990", textTransform: "uppercase", letterSpacing: "0.1em", fontWeight: "500", marginBottom: "10px" }}>{eyebrow}</p>
      <h1 style={{ fontSize: "30px", fontFamily: "'DM Serif Display', Georgia, serif", fontWeight: "400", color: "#1A1814", letterSpacing: "-0.5px", lineHeight: "1.2", marginBottom: "12px" }}>{title}</h1>
      <p style={{ fontSize: "14px", color: "#6E685F", lineHeight: "1.75", maxWidth: "460px" }}>{sub}</p>
    </div>
  );
}

function FormField({ label, error, hint, children }) {
  return (
    <div style={{ marginBottom: "22px" }}>
      <label style={{ display: "block", fontSize: "12px", fontWeight: "500", color: "#4A4540", marginBottom: "8px", letterSpacing: "0.02em" }}>{label}</label>
      {children}
      {hint && !error && <p style={{ fontSize: "11px", color: "#B0AAA0", marginTop: "6px", lineHeight: "1.5" }}>{hint}</p>}
      {error && <ErrorMsg msg={error} />}
    </div>
  );
}

function TextInput({ value, onChange, placeholder, error, type = "text", maxWidth }) {
  return (
    <input type={type} value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} className="field-input"
      style={{ width: maxWidth || "100%", maxWidth: maxWidth, padding: "11px 14px", background: "#fff", border: `1px solid ${error ? "#C0392B" : "#DDD8D0"}`, borderRadius: "6px", fontSize: "14px", color: "#1A1814", transition: "border-color 0.2s, box-shadow 0.2s", display: "block" }}
    />
  );
}

function SelectInput({ value, onChange, options, placeholder, error, maxWidth }) {
  return (
    <div style={{ position: "relative", width: maxWidth || "100%", maxWidth: maxWidth }}>
      <select value={value} onChange={e => onChange(e.target.value)} className="field-input"
        style={{ width: "100%", padding: "11px 36px 11px 14px", background: "#fff", border: `1px solid ${error ? "#C0392B" : "#DDD8D0"}`, borderRadius: "6px", fontSize: "14px", color: value ? "#1A1814" : "#C4BFB6", appearance: "none", cursor: "pointer", transition: "border-color 0.2s, box-shadow 0.2s" }}>
        <option value="">{placeholder}</option>
        {options.map(o => <option key={o} value={o}>{o}</option>)}
      </select>
      <svg style={{ position: "absolute", right: "12px", top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }} width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2 4l4 4 4-4" stroke="#A09990" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
    </div>
  );
}

function ErrorMsg({ msg }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "5px", marginTop: "6px" }}>
      <svg width="11" height="11" viewBox="0 0 11 11" fill="none"><circle cx="5.5" cy="5.5" r="4.5" stroke="#C0392B" strokeWidth="1.1" /><path d="M5.5 3.5v2.5M5.5 7.5v.2" stroke="#C0392B" strokeWidth="1.1" strokeLinecap="round" /></svg>
      <span style={{ fontSize: "11px", color: "#C0392B", letterSpacing: "0.01em" }}>{msg}</span>
    </div>
  );
}