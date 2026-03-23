import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Historia from './pages/Historia';
import Jugadores from './pages/Jugadores';
import Estadio from './pages/Estadio';

function App() {
  return (
    <Router>
      <div className="bg-background text-on-background font-body min-h-screen flex flex-col">
        <Navbar />
        <div className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/historia" element={<Historia />} />
            <Route path="/jugadores" element={<Jugadores />} />
            <Route path="/estadio" element={<Estadio />} />
            {/* Fallback for Tienda as it's in the menu */}
            <Route path="/tienda" element={<Home />} /> 
          </Routes>
        </div>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
