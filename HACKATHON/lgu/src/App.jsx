import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import LGUDashboard          from './pages/Lgudashboard.jsx'
import PostANeed              from './pages/Postaneed.jsx'
import CompetencyTagging      from './pages/Competencytagging.jsx'
import StudentCollaboration   from './pages/Studentcollaboration.jsx'
import CompletionCertificate  from './pages/Completioncertificate.jsx'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/lgu" replace />} />

        {/* Built */}
        <Route path="/lgu"       element={<LGUDashboard />} />
        <Route path="/lgu/post"  element={<PostANeed />} />

        {/* Placeholders — swap in as screens are built */}
        <Route path="/lgu/tagging"       element={<CompetencyTagging />} />
        <Route path="/lgu/collaboration" element={<StudentCollaboration />} />
        <Route path="/lgu/certificates"  element={<CompletionCertificate />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App