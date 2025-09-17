import React from "react";

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import "./App.css";



import Header from "./components/Header";



import HomePage from "./components/homepage";





import Footer from "./components/Footer";



import GuidePage from "./pages/GuidePage";

import InteractiveMap from "./components/InteractiveMap";

import CrowdsourcedReporting from "./components/CrowdsourcedReporting";

import OfficialDashboard from "./components/OfficialDashboard";

import DisasterPreparedness from "./components/DisasterPreparedness";

import FloatingEmergencyButton from "./components/FloatingEmergencyButton";

import AIFeaturesPage from "./components/AIFeaturesPage";

import CommunityBulletin from "./components/CommunityBulletin";



function App() {
  const [theme, setTheme] = React.useState(() => {
    const stored = typeof window !== 'undefined' ? localStorage.getItem('theme') : null;
    if (stored === 'light' || stored === 'dark') return stored;
    const prefersDark = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    return prefersDark ? 'dark' : 'light';
  });

  React.useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme(t => (t === 'dark' ? 'light' : 'dark'));

  return (

    <Router>

      <Header theme={theme} onToggleTheme={toggleTheme} />

      <main className="main-content">

        <Routes>

          {/* Home page */}

          <Route

            path="/"

            element={

              <>

                

                

                <HomePage/>
                <GuidePage/>
                <InteractiveMap/>
                <FloatingEmergencyButton/>
                
                

              </>

            }

          />



       



          {/* Crowdsourced Reporting Page */}

          <Route path="/reporting" element={<CrowdsourcedReporting />} />



          



          {/* Dashboard Page */}

          <Route path="/dashboard" element={<OfficialDashboard />} />

          {/* AI Page */}

          <Route path="/aifeatures" element={<AIFeaturesPage />} />

          
          

          {/* Disaster Preparedness Page */}

          <Route path="/preparedness" element={<DisasterPreparedness />} />

          {/* Community Bulletin Page */}
          <Route path="/community" element={<CommunityBulletin />} />

        </Routes>

      </main>

      <Footer />

    </Router>

  );

}



export default App;