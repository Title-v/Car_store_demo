import React from 'react';
import { HashLink } from 'react-router-hash-link';

const Footer = () => {
    return (
        <footer id="contact" className="main-footer">
            <div className="container">
                <div className="footer-grid">
                    <div className="footer-widget">
                        <h3>
                            AUMNUAY <span>SERVICE</span>
                        </h3>
                        <p>
                            ศูนย์บริการรถยนต์ครบวงจร มุ่งเน้นคุณภาพและความพึงพอใจของลูกค้าเป็นสำคัญ
                        </p>
                        <div className="social-links">
                            <a
                                href="https://www.facebook.com/people/Aumnuay-Service/100092533397702/"
                                target="_blank"
                                rel="noreferrer"
                            >
                                <i className="fa-brands fa-facebook-f"></i>
                            </a>
                            <a href="#">
                                <i className="fa-brands fa-line"></i>
                            </a>
                            <a href="#">
                                <i className="fa-brands fa-instagram"></i>
                            </a>
                        </div>
                    </div>
                    <div className="footer-widget">
                        <h3>เมนูลัด</h3>
                        <ul>
                            <li>
                                <HashLink smooth to="/#home">
                                    หน้าแรก
                                </HashLink>
                            </li>
                            <li>
                                <HashLink smooth to="/#about">
                                    เกี่ยวกับเรา
                                </HashLink>
                            </li>
                            <li>
                                <HashLink smooth to="/#services">
                                    บริการของเรา
                                </HashLink>
                            </li>
                            <li>
                                <HashLink smooth to="/#contact">
                                    ติดต่อเรา
                                </HashLink>
                            </li>
                        </ul>
                    </div>
                    <div className="footer-widget">
                        <h3>ข้อมูลติดต่อ</h3>
                        <ul className="contact-list">
                            <li>
                                <a
                                    href="https://www.google.com/maps?q=Aumnuay+service+69"
                                    target="_blank"
                                    rel="noreferrer"
                                    style={{
                                        color: 'inherit',
                                        display: 'flex',
                                        gap: '10px',
                                        alignItems: 'start',
                                    }}
                                >
                                    <i
                                        className="fa-solid fa-location-dot"
                                        style={{ marginTop: '5px' }}
                                    ></i>{' '}
                                    <span>
                                        อู่อำนวย เพชรเกษม 69 ซอย อินทาปัจ 9/2 แขวงหลักสอง บางแค
                                        กรุงเทพมหานคร 10160
                                    </span>
                                </a>
                            </li>
                            <li>
                                <a href="tel:0813336440" style={{ color: 'inherit' }}>
                                    <i className="fa-solid fa-phone"></i> 081-333-6440 ช่างอำนวย
                                </a>
                            </li>
                            <li>
                                <a href="tel:0928974547" style={{ color: 'inherit' }}>
                                    <i className="fa-solid fa-phone"></i> 092-897-4547 ช่างไอซ์
                                </a>
                            </li>
                            <li>
                                <a href="tel:0654550583" style={{ color: 'inherit' }}>
                                    <i className="fa-solid fa-phone"></i> 065-455-0583 ช่างพีม
                                </a>
                            </li>
                            <li>
                                <a
                                    href="https://www.facebook.com/people/Aumnuay-Service/100092533397702/"
                                    target="_blank"
                                    rel="noreferrer"
                                    style={{ color: 'inherit' }}
                                >
                                    <i className="fa-brands fa-facebook"></i> Aumnuay Service
                                </a>
                            </li>
                            <li>
                                <i className="fa-solid fa-clock"></i> จันทร์ - เสาร์: 08:30 -
                                17:30 น.
                            </li>
                        </ul>
                    </div>
                </div>
                <div className="footer-bottom text-center">
                    <p>&copy; 2026 Aumnuay Service. All Rights Reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
