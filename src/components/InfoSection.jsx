import React from 'react';
import './InfoSection.scss';

const InfoSection = () => {
    return (
        <section className="info-section">
            <div className="info-section__content">
                <span className="info-section__label">
                    WELCOMING YOU INTO GOD'S FAMILY
                </span>
                <h2 className="info-section__title">
                    Jesus is Lord! He is at the heart of our life together as a church, and he wants to be at the centre of your
                    life as well. Why don't you come and join us?
                </h2>
                <a href="#" className="button button--primary">
                    FIND OUT MORE
                </a>
            </div>

            <div className="info-section__sidebar">
                <div className="info-section__row">
                    <h3 className="info-section__heading">
                        ADDRESS
                    </h3>
                    <p className="info-section__text">
                        920 Trenton Rd, Fairless Hills PA 19030
                    </p>
                </div>

                <div className="info-section__row">
                    <h3 className="info-section__heading">
                        SERVICE TIMES:
                    </h3>
                    <div className="info-section__text">
                        <p>Sundays</p>
                        <p>9:30 am English service</p>
                        <p>11:30 am Ukrainian service</p>
                        <p>6:00 pm Evening service</p>
                    </div>
                </div>

                <div className="info-section__events">
                    <h2 className="info-section__event-title">
                        Upcoming Events
                    </h2>
                    <div className="info-section__event-item">
                        <span>Christmas</span>
                        <span className="info-section__date">DEC 25</span>
                    </div>
                    <div className="info-section__event-item">
                        <span>Prayer Week</span>
                        <span className="info-section__date">JAN 5-9</span>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default InfoSection;