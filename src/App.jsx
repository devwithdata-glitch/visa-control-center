import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import { AuthProvider } from './context/AuthContext';
import { VisaFlowProvider } from './context/VisaFlowContext';
import ProfileSync from './components/ProfileSync';
import Home from './pages/Home';
import ScamRadar from './pages/ScamRadar';
import VisaWiki from './pages/VisaWiki';
import OpportunityLab from './pages/OpportunityLab';
import About from './pages/About';
import MyAnalyses from './pages/MyAnalyses';
import NotFound from './pages/NotFound';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import StartLayout from './pages/start/StartLayout';
import Step1Goal from './pages/start/Step1Goal';
import Step2Profile from './pages/start/Step2Profile';
import Step3Results from './pages/start/Step3Results';

function App() {
  return (
    <AuthProvider>
      <VisaFlowProvider>
        <Router>
          <ProfileSync />
          <Routes>
            <Route path="/" element={<Layout />}>
              <Route index element={<Home />} />
              <Route path="scam-radar" element={<ScamRadar />} />
              <Route path="visa-wiki" element={<VisaWiki />} />
              <Route path="opportunity-lab" element={<OpportunityLab />} />
              <Route path="about" element={<About />} />
              <Route path="my-analyses" element={<MyAnalyses />} />
              <Route path="login" element={<Login />} />
              <Route path="register" element={<Register />} />
              <Route path="start" element={<StartLayout />}>
                <Route index element={<Step1Goal />} />
                <Route path="profile" element={<Step2Profile />} />
                <Route path="results" element={<Step3Results />} />
              </Route>
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </Router>
      </VisaFlowProvider>
    </AuthProvider>
  );
}

export default App;
