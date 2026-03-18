import React from 'react';
import '../styles/footer.css';
import { Container, Row, Col, ListGroup, ListGroupItem } from 'reactstrap';
import { Link } from 'react-router-dom';

const QUICK__LINKS = [
  { display: 'About Us', path: '/about' },
  { display: 'Courses', path: '/courses' },
  { display: 'Tutors', path: '/teachers' },
  { display: 'Community', path: '/community' },
  { display: 'Contact Us', path: '/contact' },
];

const Footer = () => {
  return (
    <footer className="footer">
      <Container>

        {/* ================= TOP ================= */}
        <div className="footer__top">
          <Row>

            {/* LOGO + ABOUT */}
            <Col lg="4" md="6" sm="12">
              <div className="footer__logo__container">
                <h1 className="footer__logo">
                  <Link to="/home">
                    <i className="ri-book-open-line"></i>
                    <span>Acadly</span>
                  </Link>
                </h1>

                <p className="footer__desc">
                  Acadly is your smart learning platform where students connect 
                  with expert tutors, join live classes, and grow together.
                </p>
              </div>
            </Col>

            {/* QUICK LINKS */}
            <Col lg="2" md="6" sm="6">
              <h5 className="footer__title">Quick Links</h5>
              <ListGroup>
                {QUICK__LINKS.map((item, index) => (
                  <ListGroupItem key={index} className="quick__links">
                    <Link to={item.path}>{item.display}</Link>
                  </ListGroupItem>
                ))}
              </ListGroup>
            </Col>

            {/* CONTACT */}
            <Col lg="3" md="6" sm="6">
              <h5 className="footer__title">Contact</h5>
              <p className="footer__info">📍 Jaipur, Rajasthan, India</p>
              <p className="footer__info">📞 +91 9876543210</p>
              <p className="footer__info">✉ support@acadly.com</p>
              <p className="footer__info">🕒 9 AM - 8 PM</p>
            </Col>

            {/* NEWSLETTER */}
            <Col lg="3" md="6" sm="12">
              <h5 className="footer__title">Newsletter</h5>
              <p className="footer__desc">
                Get updates about new courses and tutors.
              </p>

              <div className="newsletter">
                <input type="email" placeholder="Enter your email" />
                <span>
                  <i className="ri-send-plane-line"></i>
                </span>
              </div>
            </Col>

          </Row>
        </div>

        {/* ================= BOTTOM ================= */}
        <Row>
          <Col>
            <div className="footer__bottom">
              <p className="footer__copy">
                <i className="ri-copyright-line"></i> {new Date().getFullYear()} Acadly. All rights reserved.
              </p>
            </div>
          </Col>
        </Row>

      </Container>
    </footer>
  );
};

export default Footer;