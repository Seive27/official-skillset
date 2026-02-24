import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import StudentSidebar from "../components/Studentsidebar.jsx";

const DOCUMENT_TYPES = [
  {
    id: "coe",
    label: "Certificate of Employment",
    desc: "Issued by your employer confirming your work tenure",
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <rect x="3" y="2" width="12" height="14" rx="1.5" stroke="currentColor" strokeWidth="1.3" />
        <path d="M6 6h6M6 9h6M6 12h4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: "payslip",
    label: "Payslip / Payroll Record",
    desc: "Monthly pay documents showing tenure and role",
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <rect x="2" y="4" width="14" height="10" rx="1.5" stroke="currentColor" strokeWidth="1.3" />
        <path d="M6 9h6M9 7v4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: "id",
    label: "Company ID / Work ID",
    desc: "Official identification issued by your employer",
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <rect x="2" y="4" width="14" height="10" rx="1.5" stroke="currentColor" strokeWidth="1.3" />
        <circle cx="6.5" cy="9" r="2" stroke="currentColor" strokeWidth="1.2" />
        <path d="M10 7.5h4M10 10.5h3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: "portfolio",
    label: "Work Portfolio",
    desc: "Projects, outputs, or deliverables from your role",
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <rect x="2" y="5" width="14" height="10" rx="1.5" stroke="currentColor" strokeWidth="1.3" />
        <path d="M6 5V4a1 1 0 011-1h4a1 1 0 011 1v1" stroke="currentColor" strokeWidth="1.3" />
        <path d="M2 9h14" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: "training",
    label: "Training Certificate",
    desc: "Certificates from seminars, workshops, or on-the-job training",
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <path d="M9 3L2 7l7 4 7-4-7-4z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
        <path d="M2 11l7 4 7-4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    id: "license",
    label: "Professional License / PRC",
    desc: "Board exam results or licenses from regulatory bodies",
    icon: (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <circle cx="9" cy="8" r="4" stroke="currentColor" strokeWidth="1.3" />
        <path d="M6 13l3 3 3-3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
];

function formatBytes(bytes) {
  if (bytes < 1024) return bytes + " B";
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
  return (bytes / (1024 * 1024)).toFixed(1) + " MB";
}

function FileIcon({ type }) {
  const ext = type?.split("/")[1]?.toUpperCase() || "FILE";
  const color = ext === "PDF" ? "#C0392B" : ext === "PNG" || ext === "JPEG" || ext === "JPG" ? "#1A5276" : "#4A4540";
  return (
    <div style={{ width: "36px", height: "44px", borderRadius: "4px", background: "#F7F6F3", border: "1px solid #EAE7E2", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", flexShrink: 0, position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: 0, right: 0, width: "10px", height: "10px", background: "#EAE7E2", borderBottomLeftRadius: "4px" }} />
      <span style={{ fontSize: "8px", fontWeight: "700", color, letterSpacing: "0.05em", marginTop: "6px" }}>{ext.slice(0, 4)}</span>
    </div>
  );
}

export default function WorkExperienceUploadPage() {
  const navigate = useNavigate();
  const [uploads, setUploads] = useState([]);
  const [dragging, setDragging] = useState(false);
  const [selectedType, setSelectedType] = useState("");
  const [typeError, setTypeError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const fileInputRef = useRef();

  const addFiles = (files) => {
    if (!selectedType) { setTypeError("Please select a document type before uploading"); return; }
    setTypeError("");
    const valid = Array.from(files).filter(f =>
      ["application/pdf", "image/jpeg", "image/png", "image/jpg"].includes(f.type) && f.size <= 10 * 1024 * 1024
    );
    const newUploads = valid.map(f => ({
      id: Math.random().toString(36).slice(2),
      file: f,
      name: f.name,
      size: f.size,
      type: f.type,
      docType: selectedType,
      docLabel: DOCUMENT_TYPES.find(d => d.id === selectedType)?.label || selectedType,
      progress: 0,
      status: "uploading",
    }));
    setUploads(prev => [...prev, ...newUploads]);
    // Simulate upload progress
    newUploads.forEach(u => {
      let p = 0;
      const interval = setInterval(() => {
        p += Math.random() * 25 + 10;
        if (p >= 100) {
          p = 100;
          clearInterval(interval);
          setUploads(prev => prev.map(x => x.id === u.id ? { ...x, progress: 100, status: "done" } : x));
        } else {
          setUploads(prev => prev.map(x => x.id === u.id ? { ...x, progress: Math.round(p) } : x));
        }
      }, 180);
    });
  };

  const removeUpload = (id) => setUploads(prev => prev.filter(u => u.id !== id));

  const handleDrop = (e) => {
    e.preventDefault();
    setDragging(false);
    addFiles(e.dataTransfer.files);
  };

  const canSubmit = uploads.length > 0 && uploads.every(u => u.status === "done");

  // Group uploads by doc type
  const grouped = DOCUMENT_TYPES.map(dt => ({
    ...dt,
    files: uploads.filter(u => u.docType === dt.id),
  })).filter(g => g.files.length > 0);

  if (submitted) {
    return (
      <div style={{ minHeight: "100vh", background: "#F7F6F3", display: "flex", fontFamily: "'Inter', 'Helvetica Neue', Helvetica, sans-serif", overflow: "hidden" }}>
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=DM+Serif+Display:ital@0;1&display=swap');
          * { box-sizing: border-box; margin: 0; padding: 0; }
          @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
          @keyframes scaleIn { from { opacity: 0; transform: scale(0.85); } to { opacity: 1; transform: scale(1); } }
        `}</style>
        <Sidebar active="upload" />
        <main style={{ flex: 1, padding: "52px 64px", display: "flex", flexDirection: "column", justifyContent: "center", minWidth: 0, overflowY: "auto", marginLeft: "280px" }}>
          <div style={{ width: "100%", maxWidth: "560px" }}>
          <div style={{ animation: "fadeIn 0.5s ease both" }}>
            <div style={{ width: "52px", height: "52px", borderRadius: "50%", background: "#EEFAF0", border: "1px solid #C6E8CE", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "24px", animation: "scaleIn 0.4s 0.1s ease both" }}>
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none"><path d="M4 11l5 5L18 6" stroke="#2E7D32" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </div>
            <p style={{ fontSize: "11px", color: "#A09990", textTransform: "uppercase", letterSpacing: "0.1em", fontWeight: "500", marginBottom: "10px" }}>Evidence Submitted</p>
            <h1 style={{ fontSize: "30px", fontFamily: "'DM Serif Display', Georgia, serif", fontWeight: "400", color: "#1A1814", letterSpacing: "-0.5px", lineHeight: "1.2", marginBottom: "12px" }}>
              {uploads.length} document{uploads.length !== 1 ? "s" : ""} received.
            </h1>
            <p style={{ fontSize: "14px", color: "#6E685F", lineHeight: "1.75", maxWidth: "440px", marginBottom: "36px" }}>
              SKILLSET's AI is now analyzing your work evidence against the CHED Program Standards. Your competency map will be ready shortly.
            </p>
            <div style={{ background: "#fff", border: "1px solid #EAE7E2", borderRadius: "8px", padding: "16px 20px", marginBottom: "32px", display: "flex", gap: "16px" }}>
              <div style={{ width: "32px", height: "32px", borderRadius: "6px", background: "#F0EDE8", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><circle cx="7" cy="7" r="5.5" stroke="#A09990" strokeWidth="1.2" /><path d="M7 4.5v3.5l2 1.5" stroke="#A09990" strokeWidth="1.2" strokeLinecap="round" /></svg>
              </div>
              <div>
                <div style={{ fontSize: "12px", fontWeight: "500", color: "#1A1814", marginBottom: "2px" }}>Estimated processing time</div>
                <div style={{ fontSize: "12px", color: "#A09990" }}>2–3 minutes. You will be notified when your gap analysis is ready.</div>
              </div>
            </div>
            <button onClick={() => navigate("/mapping")} style={{ display: "inline-flex", alignItems: "center", gap: "10px", padding: "13px 24px", background: "#1A1814", color: "#F7F6F3", border: "none", borderRadius: "6px", fontSize: "13px", fontWeight: "500", cursor: "pointer", fontFamily: "inherit", letterSpacing: "0.01em" }}>
              View Competency Map
              <svg width="13" height="13" viewBox="0 0 13 13" fill="none"><path d="M3 6.5h7M7 3.5l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </button>
          </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div style={{ minHeight: "100vh", background: "#F7F6F3", display: "flex", fontFamily: "'Inter', 'Helvetica Neue', Helvetica, sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=DM+Serif+Display:ital@0;1&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        input, select, button { font-family: inherit; }
        .doc-type-card:hover { border-color: #C4BFB6 !important; background: #FAFAF8 !important; }
        .remove-btn:hover { background: #FFF0F0 !important; color: #C62828 !important; }
        .btn-primary:hover { background: #2C2925 !important; }
        .btn-ghost:hover { color: #1A1814 !important; }
        ::-webkit-scrollbar { width: 3px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: #DDD8D0; border-radius: 99px; }
        @keyframes slideIn { from { opacity: 0; transform: translateX(16px); } to { opacity: 1; transform: translateX(0); } }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes progressFill { from { width: 0%; } to { width: var(--w); } }
      `}</style>

      <Sidebar active="upload" />

      <main style={{ flex: 1, padding: "52px 64px 48px", display: "flex", flexDirection: "column", minWidth: 0, overflowY: "auto" , marginLeft: "280px" }}>
        <div style={{ width: "100%", maxWidth: "640px" }}>

        {/* Top meta */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "52px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <button className="btn-ghost" onClick={() => navigate("/onboarding")} style={{ display: "inline-flex", alignItems: "center", gap: "5px", background: "none", border: "none", color: "#A09990", fontSize: "12px", cursor: "pointer", padding: 0, fontFamily: "inherit" }} className="btn-ghost">
              <svg width="13" height="13" viewBox="0 0 13 13" fill="none"><path d="M8 2.5L4.5 6.5 8 10.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
              Onboarding
            </button>
            <span style={{ color: "#DDD8D0", fontSize: "12px" }}>/</span>
            <span style={{ fontSize: "12px", color: "#4A4540", fontWeight: "500" }}>Work Evidence Upload</span>
          </div>
          <span style={{ fontSize: "11px", color: "#B0AAA0", letterSpacing: "0.05em" }}>Step 2 of 5</span>
        </div>

        {/* Heading */}
        <div style={{ marginBottom: "40px", animation: "slideIn 0.3s ease both" }}>
          <p style={{ fontSize: "11px", color: "#A09990", textTransform: "uppercase", letterSpacing: "0.1em", fontWeight: "500", marginBottom: "10px" }}>Work Experience Scan</p>
          <h1 style={{ fontSize: "30px", fontFamily: "'DM Serif Display', Georgia, serif", fontWeight: "400", color: "#1A1814", letterSpacing: "-0.5px", lineHeight: "1.2", marginBottom: "12px" }}>Upload your work evidence.</h1>
          <p style={{ fontSize: "14px", color: "#6E685F", lineHeight: "1.75", maxWidth: "480px" }}>
            Upload documents that prove your professional background. SKILLSET's AI will extract your competencies and map them to CHED Program Standards.
          </p>
        </div>

        {/* ── STEP A: Select document type ── */}
        <section style={{ marginBottom: "32px", animation: "slideIn 0.35s 0.05s ease both" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "14px" }}>
            <div style={{ width: "20px", height: "20px", borderRadius: "50%", background: "#1A1814", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <span style={{ fontSize: "9px", color: "#F7F6F3", fontWeight: "600" }}>1</span>
            </div>
            <span style={{ fontSize: "12px", fontWeight: "500", color: "#4A4540", letterSpacing: "0.02em" }}>Select document type</span>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "8px" }}>
            {DOCUMENT_TYPES.map(dt => {
              const active = selectedType === dt.id;
              const count = uploads.filter(u => u.docType === dt.id).length;
              return (
                <button key={dt.id} className="doc-type-card" onClick={() => { setSelectedType(dt.id); setTypeError(""); }}
                  style={{ padding: "14px", border: `1px solid ${active ? "#1A1814" : "#EAE7E2"}`, borderRadius: "8px", background: active ? "#1A1814" : "#fff", textAlign: "left", cursor: "pointer", transition: "all 0.18s", position: "relative" }}>
                  {count > 0 && (
                    <div style={{ position: "absolute", top: "10px", right: "10px", width: "16px", height: "16px", borderRadius: "50%", background: active ? "rgba(247,246,243,0.2)" : "#1A1814", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <span style={{ fontSize: "9px", color: active ? "#F7F6F3" : "#F7F6F3", fontWeight: "600" }}>{count}</span>
                    </div>
                  )}
                  <div style={{ color: active ? "#F7F6F3" : "#6E685F", marginBottom: "8px" }}>{dt.icon}</div>
                  <div style={{ fontSize: "12px", fontWeight: "500", color: active ? "#F7F6F3" : "#1A1814", marginBottom: "3px", lineHeight: "1.3" }}>{dt.label}</div>
                  <div style={{ fontSize: "11px", color: active ? "rgba(247,246,243,0.5)" : "#A09990", lineHeight: "1.4" }}>{dt.desc}</div>
                </button>
              );
            })}
          </div>
          {typeError && (
            <div style={{ display: "flex", alignItems: "center", gap: "5px", marginTop: "8px" }}>
              <svg width="11" height="11" viewBox="0 0 11 11" fill="none"><circle cx="5.5" cy="5.5" r="4.5" stroke="#C0392B" strokeWidth="1.1" /><path d="M5.5 3.5v2.5M5.5 7.5v.2" stroke="#C0392B" strokeWidth="1.1" strokeLinecap="round" /></svg>
              <span style={{ fontSize: "11px", color: "#C0392B" }}>{typeError}</span>
            </div>
          )}
        </section>

        {/* ── STEP B: Drop zone ── */}
        <section style={{ marginBottom: "32px", animation: "slideIn 0.35s 0.1s ease both" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "14px" }}>
            <div style={{ width: "20px", height: "20px", borderRadius: "50%", background: selectedType ? "#1A1814" : "#DDD8D0", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, transition: "background 0.2s" }}>
              <span style={{ fontSize: "9px", color: "#F7F6F3", fontWeight: "600" }}>2</span>
            </div>
            <span style={{ fontSize: "12px", fontWeight: "500", color: selectedType ? "#4A4540" : "#C4BFB6", letterSpacing: "0.02em", transition: "color 0.2s" }}>Upload files</span>
          </div>

          <div
            onDragOver={e => { e.preventDefault(); setDragging(true); }}
            onDragLeave={() => setDragging(false)}
            onDrop={handleDrop}
            onClick={() => selectedType && fileInputRef.current?.click()}
            style={{ border: `1.5px dashed ${dragging ? "#1A1814" : selectedType ? "#C4BFB6" : "#EAE7E2"}`, borderRadius: "10px", padding: "48px 32px", textAlign: "center", cursor: selectedType ? "pointer" : "not-allowed", background: dragging ? "#F0EDE8" : "#fff", transition: "all 0.2s", opacity: selectedType ? 1 : 0.5 }}>
            <div style={{ width: "44px", height: "44px", borderRadius: "10px", background: "#F7F6F3", border: "1px solid #EAE7E2", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px" }}>
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <path d="M9 12V5M9 5L6 8M9 5l3 3" stroke="#A09990" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M3 13v1a1 1 0 001 1h10a1 1 0 001-1v-1" stroke="#A09990" strokeWidth="1.4" strokeLinecap="round" />
              </svg>
            </div>
            <p style={{ fontSize: "13px", fontWeight: "500", color: "#1A1814", marginBottom: "5px" }}>
              {dragging ? "Release to upload" : "Drop files here or click to browse"}
            </p>
            <p style={{ fontSize: "12px", color: "#A09990", marginBottom: "0" }}>
              {selectedType
                ? `Uploading as: ${DOCUMENT_TYPES.find(d => d.id === selectedType)?.label}`
                : "Select a document type above first"}
            </p>
            <p style={{ fontSize: "11px", color: "#C4BFB6", marginTop: "6px" }}>PDF, JPG, PNG · Max 10 MB per file</p>
          </div>
          <input ref={fileInputRef} type="file" multiple accept=".pdf,.jpg,.jpeg,.png" style={{ display: "none" }} onChange={e => addFiles(e.target.files)} />
        </section>

        {/* ── Uploaded files list ── */}
        {uploads.length > 0 && (
          <section style={{ marginBottom: "32px", animation: "fadeUp 0.3s ease both" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "14px" }}>
              <div style={{ width: "20px", height: "20px", borderRadius: "50%", background: "#1A1814", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <span style={{ fontSize: "9px", color: "#F7F6F3", fontWeight: "600" }}>3</span>
              </div>
              <span style={{ fontSize: "12px", fontWeight: "500", color: "#4A4540", letterSpacing: "0.02em" }}>
                Uploaded documents
                <span style={{ marginLeft: "8px", padding: "2px 8px", background: "#1A1814", color: "#F7F6F3", borderRadius: "99px", fontSize: "10px", fontWeight: "600" }}>{uploads.length}</span>
              </span>
            </div>

            {grouped.map(group => (
              <div key={group.id} style={{ marginBottom: "16px" }}>
                <div style={{ fontSize: "10px", color: "#A09990", textTransform: "uppercase", letterSpacing: "0.1em", fontWeight: "500", marginBottom: "6px", display: "flex", alignItems: "center", gap: "6px" }}>
                  <span style={{ color: "#C4BFB6" }}>{group.icon}</span>
                  {group.label}
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                  {group.files.map(u => (
                    <div key={u.id} style={{ display: "flex", alignItems: "center", gap: "12px", padding: "12px 14px", background: "#fff", border: "1px solid #EAE7E2", borderRadius: "8px", animation: "fadeUp 0.25s ease both" }}>
                      <FileIcon type={u.type} />
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontSize: "13px", color: "#1A1814", fontWeight: "500", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", marginBottom: "4px" }}>{u.name}</div>
                        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                          {u.status === "uploading" ? (
                            <>
                              <div style={{ flex: 1, height: "2px", background: "#F0EDE8", borderRadius: "99px", overflow: "hidden" }}>
                                <div style={{ height: "100%", width: `${u.progress}%`, background: "#1A1814", borderRadius: "99px", transition: "width 0.2s ease" }} />
                              </div>
                              <span style={{ fontSize: "10px", color: "#A09990", flexShrink: 0 }}>{u.progress}%</span>
                            </>
                          ) : (
                            <>
                              <span style={{ fontSize: "11px", color: "#A09990" }}>{formatBytes(u.size)}</span>
                              <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
                                <svg width="10" height="10" viewBox="0 0 10 10" fill="none"><circle cx="5" cy="5" r="4.5" fill="#EEFAF0" stroke="#C6E8CE" /><path d="M3 5l1.5 1.5L7 3.5" stroke="#2E7D32" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                                <span style={{ fontSize: "10px", color: "#2E7D32", fontWeight: "500" }}>Uploaded</span>
                              </div>
                            </>
                          )}
                        </div>
                      </div>
                      <button className="remove-btn" onClick={() => removeUpload(u.id)}
                        style={{ width: "28px", height: "28px", borderRadius: "6px", border: "1px solid #EAE7E2", background: "#fff", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", flexShrink: 0, transition: "all 0.18s", color: "#C4BFB6" }}>
                        <svg width="10" height="10" viewBox="0 0 10 10" fill="none"><path d="M2 2l6 6M8 2l-6 6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" /></svg>
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </section>
        )}

        {/* Requirement hints */}
        <div style={{ padding: "16px 20px", background: "#fff", border: "1px solid #EAE7E2", borderRadius: "8px", marginBottom: "36px", animation: "slideIn 0.35s 0.15s ease both" }}>
          <div style={{ fontSize: "10px", color: "#A09990", textTransform: "uppercase", letterSpacing: "0.1em", fontWeight: "500", marginBottom: "12px" }}>What SKILLSET looks for</div>
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            {[
              { label: "Employment dates and duration", desc: "To verify your 5-year minimum under RA 12124" },
              { label: "Job title and responsibilities", desc: "Mapped to CHED Program Standards (PSG)" },
              { label: "Skills and competencies", desc: "Extracted and matched to academic equivalencies" },
              { label: "Employer information", desc: "Used to validate the authenticity of your evidence" },
            ].map(item => (
              <div key={item.label} style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
                <div style={{ width: "5px", height: "5px", borderRadius: "50%", background: "#C4BFB6", marginTop: "6px", flexShrink: 0 }} />
                <div>
                  <span style={{ fontSize: "12px", fontWeight: "500", color: "#1A1814" }}>{item.label}</span>
                  <span style={{ fontSize: "12px", color: "#A09990" }}> — {item.desc}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer nav */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", paddingTop: "32px", borderTop: "1px solid #EAE7E2" }}>
          <button className="btn-ghost" onClick={() => navigate("/onboarding")} style={{ display: "inline-flex", alignItems: "center", gap: "6px", background: "none", border: "none", color: "#A09990", fontSize: "13px", fontWeight: "500", cursor: "pointer", transition: "color 0.2s", fontFamily: "inherit", letterSpacing: "0.01em", padding: 0 }}>
            <svg width="13" height="13" viewBox="0 0 13 13" fill="none"><path d="M8 2.5L4.5 6.5 8 10.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
            Back
          </button>

          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            {uploads.length === 0 && (
              <span style={{ fontSize: "12px", color: "#C4BFB6", letterSpacing: "0.01em" }}>Upload at least one document to continue</span>
            )}
            <button className="btn-primary" onClick={() => canSubmit && setSubmitted(true)} disabled={!canSubmit}
              style={{ display: "inline-flex", alignItems: "center", gap: "8px", padding: "11px 22px", background: canSubmit ? "#1A1814" : "#EAE7E2", color: canSubmit ? "#F7F6F3" : "#A09990", border: "none", borderRadius: "6px", fontSize: "13px", fontWeight: "500", cursor: canSubmit ? "pointer" : "not-allowed", transition: "background 0.2s", letterSpacing: "0.01em", fontFamily: "inherit" }}>
              Analyse Evidence
              <svg width="13" height="13" viewBox="0 0 13 13" fill="none"><path d="M3 6.5h7M7 3.5l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </button>
          </div>
        </div>
        </div>
      </main>
    </div>
  );
}

// Shared sidebar — mirrors the OnboardingPage sidebar with upload step highlighted
function Sidebar({ active }) {
  const NAV = [
    { id: "onboarding", label: "Smart Onboarding", done: true },
    { id: "upload", label: "Work Evidence Upload", done: false, active: true },
    { id: "mapping", label: "AI Competency Mapping", done: false },
    { id: "scheduler", label: "Study Scheduler", done: false },
    { id: "barangay", label: "Barangay Mission", done: false },
  ];

  return (
    <StudentSidebar activePath="/upload" />
  );
}