import React from 'react';
import { Link } from 'react-router-dom';
import { galleryData } from '../data/galleryData';

const Gallery = () => {
    return (
        <>
            <section
                className="page-banner"
                style={{ backgroundImage: "url('/images/portfolio.png')" }}
            >
                <div className="hero-overlay"></div>
                <div className="container hero-content text-center">
                    <h2 className="animate-fade-up">อู่อำนวยเซอร์วิส</h2>
                    <h1 className="animate-fade-up delay-100">บริการมาตรฐานศูนย์บริการ</h1>
                </div>
            </section>

            <section
                className="services-section"
                style={{ backgroundColor: '#f9f9f9', padding: '60px 0' }}
            >
                <div className="container">
                    <div className="section-header text-center">
                        <h3 className="section-subtitle">GALLERY</h3>
                        <h2 className="section-title">ผลงานของเรา</h2>
                        <div className="divider"></div>
                    </div>
                    <div className="gallery-page-grid">
                        {Object.entries(galleryData).map(([id, item]) => (
                            <Link to={`/gallery/${id}`} className="gallery-card" key={id}>
                                <div className="gallery-card-img">
                                    <img src={item.image} alt={item.title} />
                                </div>
                                <div className="gallery-card-body">
                                    <h4 className="gallery-card-title">{item.title}</h4>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
};

export default Gallery;
