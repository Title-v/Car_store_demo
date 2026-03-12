import React, { useEffect } from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { servicesData } from '../data/servicesData';

const ServiceDetail = () => {
    const { slug } = useParams();
    const service = servicesData[slug];

    if (!service) {
        return <Navigate to="/" replace />;
    }

    return (
        <>
            <section className="page-banner" style={{ backgroundImage: `url(${service.heroImage})` }}>
                <div className="hero-overlay"></div>
                <div className="hero-content container">
                    {service.heroSubtitle && <h2 className="animate-fade-up">{service.heroSubtitle}</h2>}
                    <h1 className="animate-fade-up delay-100">{service.heroTitleHighlight}</h1>
                </div>
            </section>

            <section className="intro-section">
                <div className="container">
                    <div className="intro-grid">
                        <div className="intro-image">
                            <img src={service.introImage} alt={service.heroTitleHighlight} className="img-responsive rounded shadow" />
                            {service.badge && (
                                <div className="floating-badge">
                                    <span>{service.badge.title}</span>
                                    <strong>{service.badge.value}</strong>
                                </div>
                            )}
                        </div>
                        <div className="intro-text">
                            <h3 className="section-subtitle">{service.introSubtitle}</h3>
                            <h2 className="section-title">{service.introTitle} <span>{service.introTitleSpan}</span></h2>
                            <p>{service.description}</p>

                            <div className="feature-list">
                                {service.features.map((feature, index) => (
                                    <div className="feature-item" key={index}>
                                        <div className="icon-box"><i className={`fa-solid ${feature.icon}`}></i></div>
                                        <div className="text">
                                            <h4>{feature.title}</h4>
                                            <p>{feature.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div style={{ marginTop: '2rem' }}>
                                <a href="https://www.facebook.com/profile.php?id=100092533397702" target="_blank"
                                    rel="noreferrer"
                                    className="btn btn-primary">{service.ctaText}</a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {service.extraContent && (
                <>
                    {service.extraContent}
                </>
            )}
        </>
    );
};
export default ServiceDetail;
