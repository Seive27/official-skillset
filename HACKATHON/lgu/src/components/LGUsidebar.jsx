import { useNavigate } from "react-router-dom";

const BARANGAY = {
  name: "Barangay San Roque",
  city: "Marikina City",
  captain: "Hon. Ricardo Santos",
};

const NAV_ITEMS = [
  {
    label: "Dashboard",
    path: "/lgu",
    icon: (
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
        <rect x="1.5" y="1.5" width="4" height="4" rx="1" stroke="currentColor" strokeWidth="1.2"/>
        <rect x="8.5" y="1.5" width="4" height="4" rx="1" stroke="currentColor" strokeWidth="1.2"/>
        <rect x="1.5" y="8.5" width="4" height="4" rx="1" stroke="currentColor" strokeWidth="1.2"/>
        <rect x="8.5" y="8.5" width="4" height="4" rx="1" stroke="currentColor" strokeWidth="1.2"/>
      </svg>
    ),
  },
  {
    label: "Post a Need",
    path: "/lgu/post",
    icon: (
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
        <circle cx="7" cy="7" r="5.5" stroke="currentColor" strokeWidth="1.2"/>
        <path d="M7 4.5v5M4.5 7h5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    label: "Competency Tagging",
    path: "/lgu/tagging",
    icon: (
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
        <path d="M2 4h10M2 7h7M2 10h5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    label: "Student Collaboration",
    path: "/lgu/collaboration",
    icon: (
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
        <circle cx="5" cy="5" r="2" stroke="currentColor" strokeWidth="1.2"/>
        <path d="M1.5 12c0-2 1.5-3.5 3.5-3.5S8.5 10 8.5 12" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
        <circle cx="10" cy="5" r="2" stroke="currentColor" strokeWidth="1.2"/>
        <path d="M12.5 12c0-2-1-3.5-2.5-3.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    label: "Certificates",
    path: "/lgu/certificates",
    icon: (
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
        <rect x="2" y="2" width="10" height="10" rx="1.5" stroke="currentColor" strokeWidth="1.2"/>
        <path d="M5 7l2 2 4-4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
];

export default function LGUSidebar({ activePath }) {
  const navigate = useNavigate();

  return (
    <aside style={{
      width: "256px",
      background: "#1A1814",
      padding: "36px 28px",
      display: "flex",
      flexDirection: "column",
      flexShrink: 0,
      position: "fixed",
      top: 0,
      left: 0,
      height: "100vh",
      overflowY: "auto",
      zIndex: 10,
    }}>

      {/* Brand */}
      <div style={{ marginBottom: "32px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "9px", marginBottom: "4px" }}>
          <div style={{
            width: "24px", height: "24px", background: "#F7F6F3",
            borderRadius: "4px", display: "flex", alignItems: "center",
            justifyContent: "center", flexShrink: 0,
          }}>
            <svg width="12" height="12" viewBox="0 0 13 13" fill="none">
              <rect x="1"   y="1"   width="5"   height="5"   fill="#1A1814" />
              <rect x="7.5" y="1"   width="4.5" height="4.5" fill="#1A1814" />
              <rect x="1"   y="7.5" width="4.5" height="4.5" fill="#1A1814" />
              <rect x="7.5" y="7.5" width="4.5" height="4.5" fill="#1A1814" opacity="0.3" />
            </svg>
          </div>
          <span style={{ fontSize: "13px", fontWeight: "600", color: "#F7F6F3", letterSpacing: "0.04em" }}>
            SKILLSET
          </span>
        </div>
        <p style={{
          fontSize: "9px", color: "#2E2B27", letterSpacing: "0.1em",
          textTransform: "uppercase", paddingLeft: "33px",
        }}>
          LGU Portal
        </p>
      </div>

      {/* Barangay identity card */}
      <div style={{
        padding: "14px 16px",
        background: "rgba(247,246,243,0.04)",
        border: "1px solid #252219",
        borderRadius: "8px",
        marginBottom: "28px",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "7px", marginBottom: "8px" }}>
          <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
            <path d="M6.5 1L1 4.5V12h4V8.5h3V12h4V4.5L6.5 1z" stroke="#4A4540" strokeWidth="1.2" strokeLinejoin="round"/>
          </svg>
          <span style={{ fontSize: "11px", fontWeight: "600", color: "#F7F6F3" }}>{BARANGAY.name}</span>
        </div>
        <div style={{ fontSize: "10px", color: "#6E685F", marginBottom: "2px" }}>{BARANGAY.city}</div>
        <div style={{ fontSize: "10px", color: "#4A4540" }}>{BARANGAY.captain}</div>
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, display: "flex", flexDirection: "column", gap: "2px" }}>
        {NAV_ITEMS.map((item) => {
          const isActive = activePath === item.path;
          return (
            <button
              key={item.label}
              onClick={() => navigate(item.path)}
              style={{
                display: "flex", alignItems: "center", gap: "10px",
                padding: "9px 12px", borderRadius: "6px",
                background: isActive ? "rgba(247,246,243,0.09)" : "transparent",
                border: "none", transition: "background 0.15s",
                textAlign: "left", width: "100%", cursor: "pointer",
              }}
              onMouseEnter={e => { if (!isActive) e.currentTarget.style.background = "rgba(247,246,243,0.07)"; }}
              onMouseLeave={e => { if (!isActive) e.currentTarget.style.background = "transparent"; }}
            >
              <span style={{ color: isActive ? "#F7F6F3" : "#3A3631", display: "flex", flexShrink: 0 }}>
                {item.icon}
              </span>
              <span style={{
                fontSize: "12px",
                fontWeight: isActive ? "500" : "400",
                color: isActive ? "#F7F6F3" : "#3A3631",
                flex: 1,
              }}>
                {item.label}
              </span>
              {isActive && (
                <div style={{ width: "4px", height: "4px", borderRadius: "50%", background: "#F7F6F3", flexShrink: 0 }} />
              )}
            </button>
          );
        })}
      </nav>

      {/* Legal */}
      <div style={{
        padding: "12px 14px",
        background: "rgba(255,255,255,0.02)",
        border: "1px solid #252219",
        borderRadius: "6px",
        marginTop: "20px",
      }}>
        <div style={{ fontSize: "9px", color: "#2E2B27", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "4px", fontWeight: "500" }}>
          Legal Basis
        </div>
        <div style={{ fontSize: "11px", color: "#4A4540", lineHeight: "1.5" }}>Republic Act 12124</div>
        <div style={{ fontSize: "10px", color: "#2E2B27" }}>ETEEAP Act · 2025</div>
      </div>
    </aside>
  );
}