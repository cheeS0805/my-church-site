import React from 'react';
import './FeaturesSection.scss';

const FeaturesSection = () => {
    return (
        <section className="features-section">
            <div className="features-section__container">
                <div className="features-section__info">
                    <h2 className="features-section__title">Searching for Purpose?</h2>
                    <p className="features-section__description">
                        Amid the busyness and burnout of life, finding direction can be hard – especially <br /> when you feel like just
                        another face in the crowd.
                    </p>
                    <p className="features-section__subtitle">But you don't have to walk alone.</p>
                </div>

                <div className="features-section__grid">
                    <div className="features-section__card features-section__card--left">
                        <h3 className="features-section__card-title">Gospel</h3>
                        <p className="features-section__card-text">Good News for Everyone</p>
                    </div>

                    <div className="features-section__card features-section__card--center">
                        <h3 className="features-section__card-title">Life Groups</h3>
                        <p className="features-section__card-text">Friends Becoming Family</p>
                    </div>

                    <div className="features-section__card features-section__card--right">
                        <h3 className="features-section__card-title">Upcoming Events</h3>
                        <p className="features-section__card-text">Highlights & Happenings</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default FeaturesSection;