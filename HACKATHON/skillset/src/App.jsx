import { BrowserRouter, Routes, Route } from 'react-router-dom'
import IntroductionPage from './pages/Introductionpage.jsx'
import OnboardingPage from './pages/Onboardingpage.jsx'
import WorkExperienceUploadPage from './pages/Workexperienceuploadpage.jsx'
import MappingDashboard from './pages/Mappingdashboard.jsx'
import StudyScheduler from './pages/Studyscheduler.jsx'
import BarangayMission from './pages/Barangaymission.jsx'
import PublicBarangayProjects from './pages/Publicbarangayprojects.jsx'

// Screen 6 — Panel Defense (future build)
function DefensePlaceholder() {
  return (
    <div style={{ minHeight: "100vh", background: "#F7F6F3", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Inter, sans-serif" }}>
      <div style={{ textAlign: "center" }}>
        <p style={{ fontSize: "11px", color: "#A09990", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "10px" }}>Final Step</p>
        <h1 style={{ fontSize: "28px", fontFamily: "Georgia, serif", color: "#1A1814", marginBottom: "8px" }}>CHED Panel Defense</h1>
        <p style={{ fontSize: "14px", color: "#A09990", marginBottom: "24px" }}>Screen 6 — under construction</p>
        <p style={{ fontSize: "12px", color: "#C4BFB6" }}>🎓 You've completed all 5 steps of the SKILLSET journey.</p>
      </div>
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public */}
        <Route path="/" element={<IntroductionPage />} />
        <Route path="/projects" element={<PublicBarangayProjects />} />

        {/* Student journey */}
        <Route path="/onboarding" element={<OnboardingPage />} />
        <Route path="/upload" element={<WorkExperienceUploadPage />} />
        <Route path="/mapping" element={<MappingDashboard />} />
        <Route path="/scheduler" element={<StudyScheduler />} />
        <Route path="/barangay" element={<BarangayMission />} />
        <Route path="/defense" element={<DefensePlaceholder />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App