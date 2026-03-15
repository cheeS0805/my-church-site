import React from 'react';
import './VerseSection.scss';

const VerseSection = () => {
    return (
        <section className="verse-section">
            <div className="verse-section__container">
                <div className="verse-section__grid">
                    <div className="verse-section__image">
                        <img 
                            src="https://usaregeneration.church/wp-content/uploads/2025/10/bapt_600x960.png" 
                            alt="Baptism"
                            className="verse-section__img" />
                    </div>

                    <div className="verse-section__wrapper">
                        <div className="verse-section__content">
                            <p className="verse-section__text">
                                "Neither death, nor life, nor angels,
                                nor rulers, nor things present, nor
                                things to come, nor powers, nor
                                height, nor depth, nor anything else
                                in all creation, will be able to separate
                                us from the love of God in Christ Jesus
                                our Lord."
                            </p>
                            <span className="verse-section__reference">ROMANS 8:38-39</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default VerseSection;