import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { galleryData } from '../data/galleryData';

const GalleryDetail = () => {
    const { id } = useParams();
    const item = galleryData[id];

    if (!item) {
        return (
            <div className="container text-center" style={{ padding: '100px 0' }}>
                <h2>ไม่พบผลงานที่ต้องการ</h2>
                <Link to="/gallery" className="btn btn-primary" style={{ marginTop: '20px' }}>กลับไปหน้าผลงาน</Link>
            </div>
        );
    }

    return (
        <>
            <section className="page-banner" style={{ backgroundImage: `url(${item.image})` }}>
                <div className="hero-overlay"></div>
                <div className="hero-content container">
                    <h2 className="animate-fade-up">รายละเอียดผลงาน</h2>
                    <h1 className="animate-fade-up delay-100">{item.title}</h1>
                </div>
            </section>

            <section className="intro-section">
                <div className="container">
                    <div className="intro-grid">
                        <div className="intro-image">
                            <img src={item.image} alt={item.title} className="img-responsive rounded shadow" />
                        </div>
                        <div className="intro-text">
                            <h3 className="section-subtitle">PROJECT DETAIL</h3>
                            <h2 className="section-title">{item.title}</h2>
                            <div dangerouslySetInnerHTML={{ __html: item.description }}></div>

                            <div style={{ marginTop: '2rem' }}>
                                <Link to="/gallery" className="btn btn-primary" style={{ backgroundColor: '#555', borderColor: '#555', marginRight: '10px' }}>
                                    <i className="fa-solid fa-arrow-left"></i> กลับไปหน้าผลงาน
                                </Link>
                                <a href="https://www.facebook.com/profile.php?id=100092533397702" target="_blank" rel="noreferrer" className="btn btn-primary">
                                    สอบถามเพิ่มเติม
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};
export default GalleryDetail;
