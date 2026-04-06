import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Astrology from './pages/Astrology';
import Palmistry from './pages/Palmistry';
import Kundli from './pages/Kundli';
import Vastu from './pages/Vastu';
import Puja from './pages/Puja';
import Contact from './pages/Contact';
import TestForm from './pages/TestForm';

function App() {
    return (
        <Router>
            <Header />
            <main>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/astrology" element={<Astrology />} />
                    <Route path="/palmistry" element={<Palmistry />} />
                    <Route path="/kundli" element={<Kundli />} />
                    <Route path="/vastu" element={<Vastu />} />
                    <Route path="/puja" element={<Puja />} />
                    <Route path="/contact" element={<Contact />} />
                    <Route path="/test" element={<TestForm />} />
                </Routes>
            </main>
            <Footer />
        </Router>
    );
}

export default App;