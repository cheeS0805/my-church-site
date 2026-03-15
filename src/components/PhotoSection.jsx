import React from 'react';
import './PhotoSection.scss';

const PhotoSection = () => {
    return (
        <section className="photo-section">
            <div className="photo-section__wrapper">
                <img 
                    src="https://usaregeneration.church/wp-content/uploads/2026/01/photo_1920х650.jpg" 
                    alt="Church Atmosphere" 
                    className="photo-section__img"
                />
            </div>
        </section>
    );
};

export default PhotoSection;