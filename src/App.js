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



function App() {

  return (

    <Router>

      <Header />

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

        </Routes>

      </main>

      <Footer />

    </Router>

  );

}



export default App;