import React from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import InfoSection from './components/InfoSection';
import FeaturesSection from './components/FeaturesSection';
import BeliefsSection from './components/BeliefsSection';
import PhotoSection from './components/PhotoSection';
import SermonSection from './components/SermonSection';
import PastorsSection from './components/PastorsSection';
import VerseSection from './components/VerseSection';
import SupportSection from './components/SupportSection';

import FAQSection from './components/FAQSection';
import Footer from './components/Footer';
import './styles/main.scss';

function App() {
    return (
        <div className="App">
            <Header />
            <HeroSection />
            <InfoSection />
            <FeaturesSection />
            <BeliefsSection />
            <PhotoSection />
            <SermonSection />
            <PastorsSection />
            <VerseSection />
            <SupportSection />
            
            <FAQSection />
            <Footer />
        </div>
    );
}

export default App;