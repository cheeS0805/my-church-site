import React from 'react';
import './SermonSection.scss';

const SermonSection = () => {
    return (
        <section className="sermon-section">
            <div className="sermon-section__container">
                <span className="sermon-section__label">POWERFUL & LIFE-CHANGING</span>

                <div className="sermon-section__grid">
                    <div className="sermon-section__content">
                        <h2 className="sermon-section__title">
                            Watch the<br />
                            Latest Sermon
                        </h2>

                        <a href="#" className="sermon-section__button">SERMONS ARCHIVE</a>
                    </div>

                    <div className="sermon-section__video">
                        <div className="elementor-widget-cmsmasters-video__container">
                            <div className="elementor-widget-cmsmasters-video__wrap">
                                <div className="elementor-widget-cmsmasters-video__inner">
                                    <iframe 
                                        className="elementor-video-iframe" 
                                        allowFullScreen 
                                        allow="clipboard-write"
                                        src="https://www.youtube.com/embed/videoseries?list=UUuWnBqx7nfF8fdBisvg1ksg&modestbranding=0&cc_load_policy=0&enablejsapi=1&controls=1&fs=1&rel=0&playsinline=0"
                                        title="YouTube Video Player">
                                    </iframe>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default SermonSection;