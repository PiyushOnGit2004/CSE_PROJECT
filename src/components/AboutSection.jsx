import React from 'react';
import { Row, Col } from 'reactstrap';
import '../styles/about-section.css';
import AboutImg from '../assets/img/About2.jpg';

const AboutSection = () => {
  return (
    <Row>
      <Col lg="6" md="6">
        <div className="about__section__content">
          <h6 className="section__subtitle">About Us</h6>
          <h2 className="section__title">Welcome to LearnHub Platform</h2>
          <p className="section__description">
            Discover a world of knowledge with our comprehensive e-learning platform.
            Access high-quality courses, connect with expert tutors, and achieve your learning goals
            from anywhere, anytime. Join our community of learners and educators today.
          </p>

          <div className="about__section-checkbox d-flex align-items-center ">
            <p className="section__description d-flex align-items-center gap-2">
              <i class="ri-checkbox-circle-line"></i> Expert tutors and instructors.
            </p>
            <p className="section__description d-flex align-items-center gap-2">
              <i class="ri-checkbox-circle-line"></i> Interactive learning experience.
            </p>
          </div>
          <div className="about__section-checkbox d-flex align-items-center  ">
            <p className="section__description d-flex align-items-center gap-2">
              <i class="ri-checkbox-circle-line"></i> Flexible scheduling and pacing.
            </p>
            <p className="section__description d-flex align-items-center gap-2">
              <i class="ri-checkbox-circle-line"></i> Certification upon completion.
            </p>
          </div>
        </div>
      </Col>

     <Col lg="6" md="6">
  <div className="about__section-img">
    <img
      src={AboutImg}
      alt="about"
      className="w-100"
    />
  </div>
</Col>
    </Row>
  );
};

export default AboutSection;
