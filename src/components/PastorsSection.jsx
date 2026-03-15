import React from 'react';
import './PastorsSection.scss';


import facebookIcon from '../assets/images/icon-facebook.svg';
import youtubeIcon from '../assets/images/icon-youtube.png';

const PastorsSection = () => {
    return (
        <section className="pastors-section">
            <div className="pastors-section__container">
                <span className="pastors-section__sublabel">SERVING OUR SAVIOR</span>
                <h2 className="pastors-section__title">Meet Our Pastors</h2>

                <div className="pastors-section__grid">
                    {/* Пастор 1: Ioann Ustenko */}
                    <div className="pastors-section__card">
                        <div className="pastors-section__image-wrapper">
                            <img 
                                src="https://usaregeneration.church/wp-content/uploads/elementor/thumbs/Ioann_U-400x360-Photoroom-rhrnmsyn4lxz70ajpsjb5r6eylk0c5ua3az0gr0tu8.webp"
                                alt="Pastor Ioann Ustenko"
                                className="pastors-section__img" />

                            <div className="pastors-section__social-overlay">
                                <a 
                                    href="https://www.facebook.com/ioann.ustenko" 
                                    className="pastors-section__social-link" 
                                    aria-label="Facebook"
                                    target="_blank" 
                                    rel="noopener noreferrer">
                                    <img 
                                        src={facebookIcon} 
                                        alt="Facebook" 
                                        className="pastors-section__social-icon" />
                                </a>
                                <a 
                                    href="https://www.youtube.com/watch?v=zuXCQSGfoRw&list=PLQR60Ona_FQx0x-2j89-y-3TtRY2E4n3G&index=4" 
                                    className="pastors-section__social-link" 
                                    aria-label="YouTube"
                                    target="_blank" 
                                    rel="noopener noreferrer">
                                    <img 
                                        src={youtubeIcon}
                                        alt="YouTube" 
                                        className="pastors-section__social-icon" />
                                </a>
                            </div>
                        </div>

                        <div className="pastors-section__content">
                            <h3 className="pastors-section__name">Ioann Ustenko</h3>
                            <span className="pastors-section__position">SENIOR PASTOR</span>
                            <p className="pastors-section__description">
                                Leads people to Christ through preaching the Word of God, spiritual mentorship, and prayer
                                support. He helps believers grow in faith, overcome life's challenges, and discover God's will
                                for their lives.
                            </p>
                        </div>
                    </div>

                    {/* Пастор 2: Dennis Kanchurin */}
                    <div className="pastors-section__card">
                        <div className="pastors-section__image-wrapper">
                            <img 
                                src="https://usaregeneration.church/wp-content/uploads/elementor/thumbs/Denis-K-rd28slvuerbos8tndjybri1eynyks10pn4m4vw5dzk.webp"
                                alt="Pastor Dennis Kanchurin" 
                                className="pastors-section__img" />

                            <div className="pastors-section__social-overlay">
                                <a 
                                    href="https://www.facebook.com/denniskanchurin" 
                                    className="pastors-section__social-link" 
                                    aria-label="Facebook"
                                    target="_blank" 
                                    rel="noopener noreferrer">
                                    <img 
                                        src={facebookIcon} 
                                        alt="Facebook" 
                                        className="pastors-section__social-icon" />
                                </a>
                                <a 
                                    href="https://youtu.be/plGPi6Tm8LU?list=PLQR60Ona_FQx0x-2j89-y-3TtRY2E4n3G&t=13" 
                                    className="pastors-section__social-link" 
                                    aria-label="YouTube"
                                    target="_blank" 
                                    rel="noopener noreferrer">
                                    <img 
                                        src={youtubeIcon} 
                                        alt="YouTube" 
                                        className="pastors-section__social-icon" />
                                </a>
                            </div>
                        </div>
                        <div className="pastors-section__content">
                            <h3 className="pastors-section__name">Dennis Kanchurin</h3>
                            <span className="pastors-section__position">PASTOR</span>
                            <p className="pastors-section__description">
                                Cares for the spiritual health of the church community by teaching biblical truths, providing
                                pastoral care, and inspiring people to serve. He creates an atmosphere of love, unity, and
                                spiritual growth in the church.
                            </p>
                        </div>
                    </div>

                    {/* Пастор 3: Andrey Vodolazhsky */}
                    <div className="pastors-section__card">
                        <div className="pastors-section__image-wrapper">
                            <img 
                                src="https://usaregeneration.church/wp-content/uploads/elementor/thumbs/Screen-Shot-2022-01-25-at-3.54.04-PM_Andrey-min-rd28tr8qrgwaz35ko1twt7lp3maq6pkwgtbi02g2ds.webp"
                                alt="Pastor Andrey Vodolazhsky" 
                                className="pastors-section__img" />
                            <div className="pastors-section__social-overlay">
                                <a 
                                    href="https://www.facebook.com/avodolazhsky" 
                                    className="pastors-section__social-link" 
                                    aria-label="Facebook"
                                    target="_blank" 
                                    rel="noopener noreferrer">
                                    <img 
                                        src={facebookIcon} 
                                        alt="Facebook" 
                                        className="pastors-section__social-icon" />
                                </a>
                                <a 
                                    href="https://www.youtube.com/watch?v=cMJ8zCBQf-8&list=PLQR60Ona_FQx0x-2j89-y-3TtRY2E4n3G&index=5" 
                                    className="pastors-section__social-link" 
                                    aria-label="YouTube"
                                    target="_blank" 
                                    rel="noopener noreferrer">
                                    <img 
                                        src={youtubeIcon} 
                                        alt="YouTube" 
                                        className="pastors-section__social-icon" />
                                </a>
                            </div>
                        </div>
                        <div className="pastors-section__content">
                            <h3 className="pastors-section__name">Andrey Vodolazhsky</h3>
                            <span className="pastors-section__position">PASTOR</span>
                            <p className="pastors-section__description">
                                Proclaims the Gospel through preaching, personal testimony, and the example of his life. He
                                leads people to salvation, strengthens their faith, and prepares them for service to God,
                                forming a living community of Christ's followers.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default PastorsSection;