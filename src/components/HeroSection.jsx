import React from 'react';
import './HeroSection.scss';

const HeroSection = () => {
    return (
        <section className="hero-section">
            <div className="container">
                <div className="hero-section__content">
                    <h1 className="hero-section__title">
                        Helping people find and follow Jesus
                    </h1>
                    <p className="hero-section__subtitle">
                        Come to know Jesus and live out your life's purpose.
                    </p>
                    <div className="hero-section__actions">
                        <a href="#" className="button button--primary">
                            JOIN IN PERSON
                        </a>
                        <a href="#" className="button button--outline">
                            WATCH ONLINE
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HeroSection;