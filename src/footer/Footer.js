import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { Link } from 'react-router-dom';

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer-section">
      <Container>
        <Row className="g-4">
          <Col md={4} sm={6}>
            <h5 className="footer-title mb-3">E-Commerce Store</h5>
            <p className="footer-text">
              Your trusted online shopping destination. Discover amazing products at unbeatable prices with fast and secure delivery.
            </p>
            <div className="social-links mt-3">
              <a href="https://www.facebook.com" className="social-link" aria-label="Facebook">
                <span>📘</span>
              </a>
              <a href="https://x.com" className="social-link" aria-label="Twitter">
                <span>🐦</span>
              </a>
              <a href="https://www.instagram.com" className="social-link" aria-label="Instagram">
                <span>📷</span>
              </a>
              <a href="https://www.linkedin.com" className="social-link" aria-label="LinkedIn">
                <span>💼</span>
              </a>
            </div>
          </Col>
          <Col md={2} sm={6}>
            <h6 className="footer-heading mb-3">Quick Links</h6>
            <ul className="footer-links">
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to="/products">Products</Link>
              </li>
              <li>
                <Link to="/about">About Us</Link>
              </li>
              <li>
                <Link to="/contact">Contact</Link>
              </li>
            </ul>
          </Col>
          <Col md={3} sm={6}>
            <h6 className="footer-heading mb-3">Account</h6>
            <ul className="footer-links">
              <li>
                <Link to="/login">Login</Link>
              </li>
              <li>
                <Link to="/register">Register</Link>
              </li>
              <li>
                <a href="#profile">My Account</a>
              </li>
              <li>
                <a href="#orders">Order History</a>
              </li>
            </ul>
          </Col>
          <Col md={3} sm={6}>
            <h6 className="footer-heading mb-3">Support</h6>
            <ul className="footer-links">
              <li>
                <a href="#faq">FAQ</a>
              </li>
              <li>
                <a href="#shipping">Shipping Info</a>
              </li>
              <li>
                <a href="#returns">Returns</a>
              </li>
              <li>
                <a href="#privacy">Privacy Policy</a>
              </li>
              <li>
                <a href="#terms">Terms of Service</a>
              </li>
            </ul>
          </Col>
        </Row>
        <hr className="footer-divider" />
        <Row>
          <Col className="text-center">
            <p className="footer-copyright mb-0">
              © {currentYear} E-Commerce Store. All rights reserved.
            </p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
}

export default Footer;

