import React from 'react';
import { Link } from 'react-router-dom';

const Services = () => {
    return (
        <section id="services" className="services-section">
            <div className="container">
                <div className="section-header text-center">
                    <h3 className="section-subtitle">บริการที่ครบครัน</h3>
                    <h2 className="section-title">บริการของเรา</h2>
                    <div className="divider"></div>
                </div>

                <div className="services-grid">
                    {/* Service 1 */}
                    <Link to="/services/oil" className="service-card">
                        <div className="service-img">
                            <img src="/images/oil_change.png" alt="Oil Change" />
                        </div>
                        <div className="service-content">
                            <h3>เปลี่ยนถ่ายน้ำมันเครื่อง</h3>
                            <p>ใช้น้ำมันเครื่องเกรดพรีเมียม ช่วยยืดอายุการใช้งานเครื่องยนต์</p>
                            <div className="service-note">
                                <i className="fa-solid fa-stopwatch"></i> นัดล่วงหน้า
                                เสร็จภายใน 1 ชม.
                            </div>
                            <span className="read-more">
                                รายละเอียด <i className="fa-solid fa-arrow-right"></i>
                            </span>
                        </div>
                    </Link>

                    {/* Service 2 */}
                    <Link to="/services/suspension" className="service-card">
                        <div className="service-img">
                            <img
                                src="/images/petchkasem_repair/citroen_ds3/suspension.png"
                                alt="General Repair"
                            />
                        </div>
                        <div className="service-content">
                            <h3>ซ่อมบำรุงช่วงล่าง</h3>
                            <p>
                                ตรวจเช็คและซ่อมช่วงล่าง เบรก โช๊คอัพ เพื่อความปลอดภัยในการขับขี่
                            </p>
                            <span className="read-more">
                                รายละเอียด <i className="fa-solid fa-arrow-right"></i>
                            </span>
                        </div>
                    </Link>

                    {/* Service 3 */}
                    <Link to="/services/engine" className="service-card">
                        <div className="service-img">
                            <img src="/images/computer_check.png" alt="Engine Check" />
                        </div>
                        <div className="service-content">
                            <h3>ตรวจเช็คเครื่องยนต์</h3>
                            <p>วิเคราะห์ปัญหาระบบเครื่องยนต์ด้วยคอมพิวเตอร์ที่ทันสมัย</p>
                            <span className="read-more">
                                รายละเอียด <i className="fa-solid fa-arrow-right"></i>
                            </span>
                        </div>
                    </Link>
                </div>
                <div className="text-center" style={{ marginTop: '40px' }}>
                    <Link to="/services" className="btn btn-primary">
                        ดูบริการทั้งหมด
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default Services;
