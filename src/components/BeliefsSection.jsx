import React from 'react';
import './BeliefsSection.scss';

const BeliefsSection = () => {
    return (
        <section className="beliefs-section">
            <div className="beliefs-section__container">
                <div className="beliefs-section__grid">
                    {/* Лівий блок з текстом */}
                    <div className="beliefs-section__wrapper">
                        <div className="beliefs-section__top">
                            <span className="beliefs-section__label">
                                BELIEFS THAT UNITE US
                            </span>
                            <h2 className="beliefs-section__title">
                                Experience the life change<br />
                                that only comes<br />
                                through the gospel
                            </h2>
                        </div>

                        <div className="beliefs-section__bottom">
                            <p className="beliefs-section__description">
                                Our community makes us unique. They have an energy that reverberates around them. Their mission in life is to ensure the wonder in the world is not overlooked.
                            </p>
                            <a href="#" className="beliefs-section__button">
                                MORE ABOUT US
                            </a>
                        </div>
                    </div>

                    {/* Правий блок з фото */}
                    <div className="beliefs-section__image">
                        <img 
                            src="https://usaregeneration.church/wp-content/uploads/2026/01/welcome-640x800-1.webp" 
                            alt="Church community" 
                            className="beliefs-section__img"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default BeliefsSection;