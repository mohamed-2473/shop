import React, { useEffect, useState } from 'react';
import { Navbar as RBNavbar, Nav, Container, Button } from 'react-bootstrap';
import { useSelector, useDispatch } from 'react-redux';
import { NavLink, useNavigate } from 'react-router-dom';
import changeLanguage from '../store/actions/language';
import { useAuth } from '../context/AuthContext';
import translations from '../i18n/translations';
import BrandLogo from '../assets/BrandLogo.svg';

function Navbar() {
    const language = useSelector((state) => state.language);
    const t = translations[language]?.navbar || translations.en.navbar;
    const dispatch = useDispatch();
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <RBNavbar 
            expand="lg" 
            className={`custom-navbar ${isScrolled ? 'navbar-scrolled' : ''}`}
            fixed="top"
        >
            <Container>
                <RBNavbar.Brand as={NavLink} to="/" end className="navbar-brand-custom">
                    <img
                        src={BrandLogo}
                        alt={t.brand}
                        style={{ width: '32px', height: '32px', marginRight: '8px' }}
                    />
                    <span className="brand-text">{t.brand}</span>
                </RBNavbar.Brand>
                <RBNavbar.Toggle aria-controls="main-navbar" />
                <RBNavbar.Collapse id="main-navbar">
                    <Nav className="me-auto">
                        <Nav.Link as={NavLink} to="/" end className="nav-link-custom">
                            {t.home}
                        </Nav.Link>
                        <Nav.Link as={NavLink} to="/products" className="nav-link-custom">
                            {t.products}
                        </Nav.Link>
                        <Nav.Link as={NavLink} to="/about" className="nav-link-custom">
                            {t.about}
                        </Nav.Link>
                        <Nav.Link as={NavLink} to="/contact" className="nav-link-custom">
                            {t.contact}
                        </Nav.Link>
                    </Nav>
                    <Nav className="ms-auto d-flex align-items-center gap-2">
                        {user ? (
                            <>
                                <RBNavbar.Text className="user-welcome mb-0">
                                    {t.welcome}, <span className="fw-bold">{user.name}</span>!
                                </RBNavbar.Text>
                                <Button
                                    variant="outline-danger"
                                    size="sm"
                                    onClick={handleLogout}
                                    className="logout-btn"
                                >
                                    {t.logout}
                                </Button>
                            </>
                        ) : (
                            <>
                                <Nav.Link as={NavLink} to="/login" className="nav-link-custom">
                                    {t.login}
                                </Nav.Link>
                                <Button
                                    as={NavLink}
                                    to="/register"
                                    variant="primary"
                                    size="sm"
                                    className="register-btn"
                                >
                                    {t.register}
                                </Button>
                            </>
                        )}
                        <div className="language-selector">
                            <button
                                type="button"
                                className="btn btn-outline-secondary btn-sm language-btn"
                                onClick={() => dispatch(changeLanguage(language === 'en' ? 'ar' : 'en'))}
                            >
                                {language === 'en' ? 'AR' : 'EN'}
                            </button>
                        </div>
                    </Nav>
                </RBNavbar.Collapse>
            </Container>
        </RBNavbar>
    );
}

export default Navbar;
