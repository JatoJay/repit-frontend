import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AccountType, SignUp, VerifyEmail, Login } from './pages/auth'
import { Interests, Occupation, Location } from './pages/onboarding'
import { Home, Jobs, Organizations, News } from './pages/main'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AccountType />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/verify-email" element={<VerifyEmail />} />
        <Route path="/login" element={<Login />} />

        <Route path="/onboarding/interests" element={<Interests />} />
        <Route path="/onboarding/occupation" element={<Occupation />} />
        <Route path="/onboarding/location" element={<Location />} />

        <Route path="/home" element={<Home />} />
        <Route path="/jobs" element={<Jobs />} />
        <Route path="/organizations" element={<Organizations />} />
        <Route path="/news" element={<News />} />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
