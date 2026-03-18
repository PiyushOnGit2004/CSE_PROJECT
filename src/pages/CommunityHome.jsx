import React from 'react';
import { Link } from 'react-router-dom';
import Helmet from '../components/Helmet';
import { Container, Row, Col } from 'reactstrap';
import { useNavigate } from 'react-router-dom';
import '../styles/community.css';

const CommunityHome = () => {
  const navigate = useNavigate();
  return (
    <Helmet title="Community">
      <section className="community__hero">
        <Container>
          <Row>
            <Col lg="12" className="text-center">
              <button className="community__backBtn" type="button" onClick={() => navigate(-1)}>
                <i className="ri-arrow-left-line"></i> Back
              </button>
              <h1 className="community__title">Community</h1>
              <p className="community__subtitle">
                Choose an area to continue — AI Assistant for quick help, or Doubt Hub for community Q&A.
              </p>
            </Col>
          </Row>
        </Container>
      </section>

      <section className="community__section">
        <Container>
          <Row className="g-4">
            <Col lg="6" md="12">
              <Link to="/community/ai" className="community__linkCard">
                <div className="community__card community__homeCard">
                  <div className="community__homeIcon">
                    <i className="ri-robot-2-line"></i>
                  </div>
                  <h3 className="community__homeTitle">AI Assistant Area</h3>
                  <p className="community__muted">
                    Chat-style help with quick suggestions + call controls (UI).
                  </p>
                  <div className="community__homeCta">
                    Open AI Assistant <i className="ri-arrow-right-line"></i>
                  </div>
                </div>
              </Link>
            </Col>

            <Col lg="6" md="12">
              <Link to="/community/doubts" className="community__linkCard">
                <div className="community__card community__homeCard">
                  <div className="community__homeIcon community__homeIcon--alt">
                    <i className="ri-question-answer-line"></i>
                  </div>
                  <h3 className="community__homeTitle">Doubt Hub</h3>
                  <p className="community__muted">
                    Post doubts, browse questions, and solve with text + image.
                  </p>
                  <div className="community__homeCta">
                    Open Doubt Hub <i className="ri-arrow-right-line"></i>
                  </div>
                </div>
              </Link>
            </Col>
          </Row>
        </Container>
      </section>
    </Helmet>
  );
};

export default CommunityHome;

