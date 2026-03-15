import React from 'react';
import './Footer.scss';
import facebookIcon from '../assets/images/icon-facebook.svg';
import youtubeIcon from '../assets/images/icon-youtube.png';
import instagramIcon from '../assets/images/icon-instagram.png';


const Footer = () => {
    const currentYear = new Date().getFullYear();

    const galleryImages = [
        { id: 1, src: "https://usaregeneration.church/wp-content/uploads/2025/10/divch320x320-300x300.png", alt: "Gallery 1" },
        { id: 2, src: "https://usaregeneration.church/wp-content/uploads/2025/10/kitch320x320-300x300.png", alt: "Gallery 2" },
        { id: 3, src: "https://usaregeneration.church/wp-content/uploads/2025/10/4E3A0829-min320x320-300x300.png", alt: "Gallery 3" },
        { id: 4, src: "https://usaregeneration.church/wp-content/uploads/2025/10/pray.320x320-300x300.png", alt: "Gallery 4" },
        { id: 5, src: "https://usaregeneration.church/wp-content/uploads/2025/10/4E3A0692-min.320x320-300x300.png", alt: "Gallery 5" },
        { id: 6, src: "https://usaregeneration.church/wp-content/uploads/2025/10/IMG_0872-min320x320-300x300.png", alt: "Gallery 6" }
    ];

    return (
        <footer className="footer">
            <div className="footer__container">
                <div className="footer__content">
                    <h3 className="footer__title">Connect With Us</h3>
                    <p className="footer__description">
                        Check out what we've been up to within the church and our community on our page.
                    </p>
                </div>

                {/* Соціальні іконки */}
                <div className="footer__social">
                    <a
                        href="https://www.facebook.com/thruChristalone/"
                        className="footer__social-link footer__social-link--facebook"
                        aria-label="Facebook"
                        target="_blank" 
                        rel="noopener noreferrer"
                    >
                       <img src={facebookIcon} alt="Facebook" className="footer__social-icon" />
                    </a>
                    <a
                        href="https://www.youtube.com/c/RegenerationChurch"
                        className="footer__social-link footer__social-link--youtube"
                        aria-label="YouTube"
                        target="_blank" 
                        rel="noopener noreferrer"
                    >
                        <img src={youtubeIcon} alt="YouTube" className="footer__social-icon" />
                    </a>
                     <a
                        href="https://www.instagram.com/regeneration_church"
                        className="footer__social-link  footer__social-link--instagram"
                        aria-label="Instagram"
                        target="_blank" 
                        rel="noopener noreferrer"
                    >
                        <img src={instagramIcon} alt="Instagram" className="footer__social-icon" />
                    </a>
                </div>

                {/* Галерея */}
                <div className="footer__gallery">
                    {galleryImages.map((image) => (
                        <div key={image.id} className="footer__gallery-item">
                            <img 
                                src={image.src} 
                                alt={image.alt}
                                className="footer__gallery-image"
                            />
                        </div>
                    ))}
                </div>

                <div className="footer__copyright">
                    <p>cmsmasters © {currentYear} / All Rights Reserved</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;