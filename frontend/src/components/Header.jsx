import React, { useState, useEffect } from 'react';
import { HashLink } from 'react-router-hash-link';
import { Link, useLocation } from 'react-router-dom';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <>
      <div className="top-bar">
        <div className="container">
          <div className="contact-info">
            <a href="tel:0813336440" style={{ color: 'inherit' }}>
              <i className="fa-solid fa-phone"></i> 081-333-6440
            </a>
            <span>
              <i className="fa-brands fa-line"></i> @aumnuayservice
            </span>
            <span>
              <i className="fa-brands fa-facebook"></i> Aumnuay Service
            </span>
          </div>
        </div>
      </div>

      <header className={`main-header ${isScrolled ? 'scrolled' : ''}`}>
        <div className="container header-content">
          <div className="logo">
            <h1>
              AUMNUAY <span>SERVICE</span>
            </h1>
          </div>
          <nav className="main-nav">
            <ul className={isMenuOpen ? 'active' : ''}>
              <li>
                <HashLink smooth to="/#home" onClick={closeMenu}>
                  หน้าแรก
                </HashLink>
              </li>
              <li>
                <HashLink smooth to="/#about" onClick={closeMenu}>
                  เกี่ยวกับเรา
                </HashLink>
              </li>
              <li>
                <HashLink smooth to="/#services" onClick={closeMenu}>
                  บริการของเรา
                </HashLink>
              </li>
              <li>
                <Link to="/gallery" onClick={closeMenu}>
                  ผลงานของเรา
                </Link>
              </li>
              <li>
                <HashLink smooth to="/#booking" className="btn-contact" onClick={closeMenu}>
                  ติดต่อเรา
                </HashLink>
              </li>
            </ul>
            <div className="mobile-menu-toggle" onClick={toggleMenu}>
              <i className="fa-solid fa-bars"></i>
            </div>
          </nav>
        </div>
      </header>
    </>
  );
};

export default Header;
