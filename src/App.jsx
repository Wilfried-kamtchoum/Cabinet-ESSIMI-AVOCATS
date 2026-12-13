import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ChatBot from './components/ChatBot';
import Home from './pages/Home';
import About from './pages/About';
import Avocat from './pages/Avocat';
import Services from './pages/Services';
import Actualites from './pages/Actualites';
import Contact from './pages/Contact';
import RendezVous from './pages/RendezVous';

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/a-propos" element={<About />} />
        <Route path="/notre-avocat" element={<Avocat />} />
        <Route path="/services" element={<Services />} />
        <Route path="/actualites" element={<Actualites />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/rendez-vous" element={<RendezVous />} />
      </Routes>
      <ChatBot />
      <Footer />
    </Router>
  );
}

export default App;
