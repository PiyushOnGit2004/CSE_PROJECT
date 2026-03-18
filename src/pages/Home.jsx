import React from 'react';
import Helmet from '../components/Helmet';
import { Container, Row, Col } from 'reactstrap';
import { Link } from 'react-router-dom';
import '../styles/home.css';

const Home = () => {
  return (
    <Helmet title="Acadly - Learn Smart, Grow Fast">

      {/* ================= HERO SECTION ================= */}
      <section className="hero__section d-flex align-items-center">
        <Container>
          <Row>
            <Col lg="6">
              <h1 className="hero__title">
                Learn Anytime, Anywhere with <span>Acadly</span>
              </h1>
              <p className="hero__description">
                Find expert tutors near you, join live classes, and solve your doubts instantly.
                Acadly connects students with the best educators to make learning simple and effective.
              </p>

              <div className="hero__btns mt-4">
                <Link to="/signup" className="primary__btn me-3">
                  Get Started
                </Link>
                <Link to="/teachers" className="secondary__btn">
                  Find Tutors
                </Link>
              </div>
            </Col>

            <Col lg="6" className="text-center">
              <img
                src="/images/hero-img.png"
                alt="learning"
                className="w-100"
              />
            </Col>
            <Link to="/community/ai" className="ai__chat__btn">
  <i className="ri-chat-1-line"></i>
</Link>
          </Row>
        </Container>
      </section>

      {/* ================= FEATURES SECTION ================= */}
      <section className="features__section">
        <Container>
          <Row>
            <Col lg="12" className="text-center mb-5">
              <h2>Why Choose Acadly?</h2>
              <p>Everything you need to learn smarter</p>
            </Col>

            <Col lg="4" md="6" className="mb-4">
              <div className="feature__box">
                <i className="ri-map-pin-line"></i>
                <h5>Find Nearby Tutors</h5>
                <p>Discover qualified teachers near your location easily.</p>
              </div>
            </Col>

            <Col lg="4" md="6" className="mb-4">
              <div className="feature__box">
                <i className="ri-live-line"></i>
                <h5>Live Classes</h5>
                <p>Attend real-time interactive sessions with expert tutors.</p>
              </div>
            </Col>

            <Col lg="4" md="6" className="mb-4">
              <div className="feature__box">
                <i className="ri-chat-3-line"></i>
                <h5>Community Support</h5>
                <p>Discuss doubts, share ideas, and grow together.</p>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* ================= HOW IT WORKS ================= */}
      <section className="how__it__works">
        <Container>
          <Row>
            <Col lg="12" className="text-center mb-5">
              <h2>How Acadly Works</h2>
            </Col>

            <Col lg="4" md="6" className="text-center mb-4">
              <div className="step__box">
                <h1>1</h1>
                <h5>Sign Up</h5>
                <p>Create your student or tutor account in seconds.</p>
              </div>
            </Col>

            <Col lg="4" md="6" className="text-center mb-4">
              <div className="step__box">
                <h1>2</h1>
                <h5>Connect</h5>
                <p>Find tutors or students based on your needs.</p>
              </div>
            </Col>

            <Col lg="4" md="6" className="text-center mb-4">
              <div className="step__box">
                <h1>3</h1>
                <h5>Start Learning</h5>
                <p>Join classes and improve your skills.</p>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* ================= CTA SECTION ================= */}
      <section className="cta__section text-center">
        <Container>
          <Row>
            <Col lg="12">
              <h2>Ready to Start Your Learning Journey?</h2>
              <p>Join thousands of students and tutors on Acadly today.</p>

              <Link to="/signup" className="primary__btn mt-3">
                Join Now
              </Link>
            </Col>
          </Row>
        </Container>
      </section>

    </Helmet>
  );
};

export default Home;








