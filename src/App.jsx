import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { GoogleOAuthProvider } from '@react-oauth/google';
import Layout from './components/Layout';
import { AuthProvider } from './context/AuthContext';
// Using lazy loading if desired, but simple imports are fine for this scale:
import Home from './pages/Home';
import ScamRadar from './pages/ScamRadar';
import VisaWiki from './pages/VisaWiki';
import OpportunityLab from './pages/OpportunityLab';
import About from './pages/About';
import Login from './pages/Login';
import Register from './pages/Register';
import StartLayout from './pages/start/StartLayout';
import Step1Goal from './pages/start/Step1Goal';
import Step2Profile from './pages/start/Step2Profile';
import Step3Results from './pages/start/Step3Results';
import { VisaFlowProvider } from './context/VisaFlowContext';

function App() {
  const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID || "YOUR_GOOGLE_CLIENT_ID_HERE";

  return (
    <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>
      <AuthProvider>
        <VisaFlowProvider>
          <Router>
            <Routes>
              <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="scam-radar" element={<ScamRadar />} />
          <Route path="visa-wiki" element={<VisaWiki />} />
          <Route path="opportunity-lab" element={<OpportunityLab />} />
          <Route path="about" element={<About />} />
          <Route path="login" element={<Login />} />
          <Route path="register" element={<Register />} />
          <Route path="start" element={<StartLayout />}>
            <Route index element={<Step1Goal />} />
            <Route path="profile" element={<Step2Profile />} />
            <Route path="results" element={<Step3Results />} />
          </Route>
        </Route>
      </Routes>
    </Router>
        </VisaFlowProvider>
      </AuthProvider>
    </GoogleOAuthProvider>
  );
}

export default App;
