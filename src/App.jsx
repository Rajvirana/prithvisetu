import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { HomeProvider } from './context/HomeContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import InfoCards from './components/InfoCards';
import Footer from './components/Footer';
import NatureBackground from './components/NatureBackground';
import SmartHomeQuestions from './pages/SmartHomeQuestions';
import HomeModel from './pages/HomeModel';
import EcoMarketplace from './pages/EcoMarketplace';
import CommunityImpact from './pages/CommunityImpact';
import ComplaintBox from './pages/ComplaintBox';
import './i18n';

// Home Page Component
const HomePage = () => (
  <div className="min-h-screen relative">
    <NatureBackground />
    <div className="relative z-10">
      <Navbar />
      <Hero />
      <InfoCards />
      <Footer />
    </div>
  </div>
);

function App() {
  return (
    <HomeProvider>
      <Router>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/smart-home-questions" element={<SmartHomeQuestions />} />
          <Route path="/home-model" element={<HomeModel />} />
          <Route path="/eco-marketplace" element={<EcoMarketplace />} />
          <Route path="/community-impact" element={<CommunityImpact />} />
          <Route path="/complaints" element={<ComplaintBox />} />
        </Routes>
      </Router>
    </HomeProvider>
  );
}

export default App;

