import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import AboutUs from './pages/AboutUs';
import ProjectDetail from './pages/ProjectDetail';
import GetQuote from './pages/GetQuote';

/**
 * Main App component with routing setup
 * Includes responsive navigation, page routing, and footer
 */
function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/project/:id" element={<ProjectDetail />} />
          <Route path="/quote" element={<GetQuote />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
