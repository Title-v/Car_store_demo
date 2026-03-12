import React from 'react';

const Intro = () => {
    return (
        <section id="about" className="intro-section">
            <div className="container">
                <div className="intro-grid">
                    <div className="intro-image">
                        <img
                            src="/images/shop_front.png"
                            alt="About Aumnuay Service"
                            className="img-responsive rounded shadow"
                        />
                        <div className="floating-badge">
                            <span>ประสบการณ์กว่า</span>
                            <strong>30+ ปี</strong>
                        </div>
                    </div>
                    <div className="intro-text">
                        <h3 className="section-subtitle">เกี่ยวกับเรา</h3>
                        <h2 className="section-title">
                            ทำไมต้องเลือก <span>Aumnuay Service?</span>
                        </h2>
                        <p>
                            เรามุ่งมั่นให้บริการดูแลรักษารถยนต์ของคุณด้วยมาตรฐานสูงสุด
                            ทีมช่างของเราผ่านการฝึกอบรมและมีความเชี่ยวชาญเฉพาะทาง
                            พร้อมเครื่องมือที่ทันสมัย
                            เพื่อให้คุณมั่นใจได้ว่ารถของคุณจะกลับมาใช้งานได้อย่างเต็มประสิทธิภาพ
                        </p>
                        <div className="feature-list">
                            <div className="feature-item">
                                <div className="icon-box">
                                    <i className="fa-solid fa-wrench"></i>
                                </div>
                                <div className="text">
                                    <h4>ช่างมืออาชีพ</h4>
                                    <p>ทีมงานมากประสบการณ์ ดูแลรถคุณอย่างใกล้ชิด</p>
                                </div>
                            </div>
                            <div className="feature-item">
                                <div className="icon-box">
                                    <i className="fa-solid fa-medal"></i>
                                </div>
                                <div className="text">
                                    <h4>รับประกันงานซ่อม</h4>
                                    <p>อุ่นใจด้วยการรับประกันคุณภาพอะไหล่และงานบริการ</p>
                                </div>
                            </div>
                            <div className="feature-item">
                                <div className="icon-box">
                                    <i className="fa-solid fa-clock"></i>
                                </div>
                                <div className="text">
                                    <h4>รับรถ 24 ชั่วโมง</h4>
                                    <p>มีทีมงานคอยบริการรับรถตลอด 24 ชม.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Intro;
