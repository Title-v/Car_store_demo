import React from 'react';

const BookingCTA = () => {
    return (
        <section id="booking" className="cta-section">
            <div className="container">
                <div className="cta-content">
                    <h2 className="animate-fade-up">พร้อมรับบริการซ่อมบำรุงรถยนต์?</h2>
                    <p className="animate-fade-up delay-100">
                        จองคิวล่วงหน้าได้เลยวันนี้ การันตีคิวงาน ไม่ต้องรอนาน
                        เราพร้อมดูแลรถคุณด้วยความใส่ใจ
                    </p>
                    <div className="cta-buttons animate-fade-up delay-200">
                        <a href="tel:0813336440" className="btn-white">
                            <i className="fa-solid fa-phone"></i> โทรจองคิว 081-333-6440
                        </a>
                        <a
                            href="https://www.facebook.com/people/Aumnuay-Service/100092533397702/"
                            target="_blank"
                            rel="noreferrer"
                            className="btn-outline-white"
                        >
                            <i className="fa-brands fa-facebook"></i> จองคิวผ่าน Facebook
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default BookingCTA;
