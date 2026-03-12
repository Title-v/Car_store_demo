import React from 'react';

const Hero = () => {
    return (
        <section id="home" className="hero-section">
            <div className="hero-overlay"></div>
            <div className="hero-content container">
                <h2 className="animate-fade-up">ศูนย์บริการซ่อมบำรุงรถยนต์มาตรฐาน</h2>
                <h1 className="animate-fade-up delay-100">ดูแลรถคุณเหมือนรถเรา</h1>
                <p className="animate-fade-up delay-200">
                    บริการตรวจเช็คสภาพ เปลี่ยนถ่ายน้ำมันเครื่อง และซ่อมบำรุงทั่วไป
                    โดยช่างผู้ชำนาญการ
                </p>
                <ul className="hero-features animate-fade-up delay-300">
                    <li>
                        <i className="fa-solid fa-check-circle"></i> บริการรวดเร็ว ทันใจ
                    </li>
                    <li>
                        <i className="fa-solid fa-check-circle"></i> อะไหล่แท้ มีคุณภาพ
                    </li>
                    <li>
                        <i className="fa-solid fa-check-circle"></i> ราคายุติธรรม
                    </li>
                </ul>
                <a
                    href="https://www.facebook.com/people/Aumnuay-Service/100092533397702/"
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-primary animate-fade-up delay-400"
                >
                    จองคิวซ่อมทันที
                </a>
            </div>
        </section>
    );
};

export default Hero;
