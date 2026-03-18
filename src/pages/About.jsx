import React from 'react';
import Helmet from '../components/Helmet';
import { Container, Row, Col } from 'reactstrap';
import CommonSection from '../components/CommonSection';
import AboutSection from '../components/AboutSection';
import BecomeDriver from '../components/BecomeDriver';
import OurMember from '../components/OurMember';
import AboutHeader from '../assets/img/AboutHeader.jpg';

import '../styles/about.css';

const About = () => {
  return (
    <Helmet title="About Acadly">
      <section className="pt-0">
        <CommonSection title="About Acadly" />
        <Container>
          <AboutSection />
        </Container>
      </section>

      {/* ================= MAIN ABOUT ================= */}
      <section>
        <Container>
          <Row>

            {/* IMAGE (UPDATED ONLY THIS PART) */}
            <Col lg="6" md="6" sm="12">
              <div className="about__section-img about__img">
                <img
                  src={AboutHeader}
                  alt="Acadly classroom"
                  className="w-100"
                />
              </div>
            </Col>

            {/* CONTENT (SAME DESIGN, UPDATED TEXT FOR ACADLY) */}
            <Col lg="6" md="6" sm="12">
              <div className="about__section__content">
                <h2 className="section__title about__title">
                  Empowering Students Through Smart Learning
                </h2>

                <p className="section__description">
                  Acadly is a modern e-learning platform designed to connect students 
                  with expert tutors. You can find nearby teachers, attend live classes, 
                  and solve your doubts easily.
                </p>

                <p className="section__description">
                  We aim to create a strong learning community where students and tutors 
                  can interact, share knowledge, and grow together in a smart way.
                </p>

                <div className="mt-4 d-flex align-items-center gap-3">
                  <span className="fs-4">
                    <i className="ri-customer-service-2-line"></i>
                  </span>
                  <div>
                    <h6 className="section__subtitle">Need Any Help?</h6>
                    <h4 className="about__phone">+91 9876543210</h4>
                  </div>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* ================= BECOME TUTOR ================= */}
      <section className="become__driver">
        <Container>
          <BecomeDriver />
        </Container>
      </section>

      {/* ================= TEAM ================= */}
      <section>
        <Container>
          <Row>
            <Col lg="12" className="text-center mb-5">
              <h6 className="section__subtitle">Our Team</h6>
              <h2 className="section__title">Meet Acadly Experts</h2>
            </Col>
            <OurMember />
          </Row>
        </Container>
      </section>
    </Helmet>
  );
};

export default About;