import React from 'react';
import './SupportSection.scss';

const SupportSection = () => {
    return (
        <section className="support-section">
            <div className="support-section__container">
                <div className="support-section__wrapper">
                    <div className="support-section__grid">
                        <div className="support-section__content">
                            <h2 className="support-section__title">
                                Support Your Church,<br />
                                Support Your Home!
                            </h2>
                            <p className="support-section__description">
                                Your generosity – past, present, and future is greatly appreciated!
                            </p>
                        </div>
                        <div className="support-section__action">
                            <a href="#" className="support-section__button">GIVE ONLINE</a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default SupportSection;