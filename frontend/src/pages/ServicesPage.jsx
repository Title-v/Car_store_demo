import React from 'react';
import Services from '../components/Services';

const ServicesPage = () => {
    return (
        <>
            <section className="page-banner" style={{ backgroundImage: "url('/images/shop_front.png')" }}>
                <div className="hero-overlay"></div>
                <div className="hero-content container">
                    <h2 className="animate-fade-up">บริการของทางร้าน</h2>
                    <h1 className="animate-fade-up delay-100">บริการทั้งหมด</h1>
                </div>
            </section>
            <Services />
        </>
    );
};

export default ServicesPage;
