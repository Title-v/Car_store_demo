import React from 'react';

const Testimonials = () => {
    return (
        <section className="review-section">
            <div className="container">
                <div className="section-header text-center">
                    <h3 className="section-subtitle">ความประทับใจจากลูกค้า</h3>
                    <h2 className="section-title text-dark">รีวิวจากลูกค้าจริง</h2>
                    <div className="divider"></div>
                </div>

                <div className="testimonials-grid">
                    {/* Review 1 */}
                    <a
                        href="https://maps.app.goo.gl/9MbFpeNhrvs6jRCL9"
                        target="_blank"
                        rel="noreferrer"
                        className="testimonial-card"
                    >
                        <div className="testimonial-header">
                            <div className="author-avatar">
                                <i className="fa-solid fa-user"></i>
                            </div>
                            <div className="author-info">
                                <h4>chayaphorn</h4>
                                <div className="stars">
                                    <i className="fa-solid fa-star"></i>
                                    <i className="fa-solid fa-star"></i>
                                    <i className="fa-solid fa-star"></i>
                                    <i className="fa-solid fa-star"></i>
                                    <i className="fa-solid fa-star"></i>
                                </div>
                            </div>
                        </div>
                        <div className="testimonial-text">
                            "ช่างนวย มืออาชีพ citroen ซ่อมได้ทุกอย่าง อะไหล่มือสองเยอะ
                            ราคาไม่แพง บริการ ให้คำแนะนำดีมาก (ซ่อม citroen c4)"
                        </div>
                        <div className="google-badge">
                            <i className="fa-brands fa-google"></i> Google Review
                        </div>
                    </a>

                    {/* Review 2 */}
                    <a
                        href="https://maps.app.goo.gl/9MbFpeNhrvs6jRCL9"
                        target="_blank"
                        rel="noreferrer"
                        className="testimonial-card"
                    >
                        <div className="testimonial-header">
                            <div className="author-avatar">
                                <i className="fa-solid fa-user"></i>
                            </div>
                            <div className="author-info">
                                <h4>Eakkachai Choy</h4>
                                <div className="stars">
                                    <i className="fa-solid fa-star"></i>
                                    <i className="fa-solid fa-star"></i>
                                    <i className="fa-solid fa-star"></i>
                                    <i className="fa-solid fa-star"></i>
                                    <i className="fa-solid fa-star"></i>
                                </div>
                            </div>
                        </div>
                        <div className="testimonial-text">
                            "เป็นที่พึ่งพาของรถซีตรองได้เมื่อยามมีปัญหา"
                        </div>
                        <div className="google-badge">
                            <i className="fa-brands fa-google"></i> Google Review
                        </div>
                    </a>

                    {/* Review 3 */}
                    <a
                        href="https://maps.app.goo.gl/9MbFpeNhrvs6jRCL9"
                        target="_blank"
                        rel="noreferrer"
                        className="testimonial-card"
                    >
                        <div className="testimonial-header">
                            <div className="author-avatar">
                                <i className="fa-solid fa-user"></i>
                            </div>
                            <div className="author-info">
                                <h4>Tor Saab</h4>
                                <div className="stars">
                                    <i className="fa-solid fa-star"></i>
                                    <i className="fa-solid fa-star"></i>
                                    <i className="fa-solid fa-star"></i>
                                    <i className="fa-solid fa-star"></i>
                                    <i className="fa-solid fa-star"></i>
                                </div>
                            </div>
                        </div>
                        <div className="testimonial-text">
                            "ช่างเฉพาะรถผู้ดีแดนน้ำหอม เก่งเรื่องซ่อมยี่ห้อนี้มือฉมัง
                            พี่ซีตรองน้องเปอโยต์ต้องโอ๋กัน เชิญทุกท่านอู่ช่างนวยช่วยซ่อมเอย"
                        </div>
                        <div className="google-badge">
                            <i className="fa-brands fa-google"></i> Google Review
                        </div>
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
