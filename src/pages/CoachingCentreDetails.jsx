import React, { useMemo } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import Helmet from '../components/Helmet';
import CommonSection from '../components/CommonSection';
import { Container, Row, Col } from 'reactstrap';
import '../styles/coaching-centres.css';
import { coachingCentres } from '../data/coachingCentres';

const CoachingCentreDetails = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const centre = useMemo(() => coachingCentres.find(c => c.id === id) || null, [id]);

  if (!centre) {
    return (
      <Helmet title="Coaching Centre">
        <section className="pt-0">
          <CommonSection title="Coaching Centre" />
        </section>
        <section className="coaching__section pt-0">
          <Container>
            <div className="coaching__empty">
              Centre not found. <Link to="/coaching-centre">Go back</Link>
            </div>
          </Container>
        </section>
      </Helmet>
    );
  }

  return (
    <Helmet title={centre.name}>
      <section className="pt-0">
        <CommonSection title="Coaching Centre" />
      </section>

      <section className="coaching__section pt-0">
        <Container>
          <Row className="mb-4">
            <Col lg="12">
              <div className="coaching__detailTop">
                <button className="coaching__backBtn" type="button" onClick={() => navigate(-1)}>
                  <i className="ri-arrow-left-line"></i> Back
                </button>
                <Link to="/coaching-centre" className="coaching__ghostLink">
                  All centres
                </Link>
              </div>
            </Col>
          </Row>

          <Row className="g-4 align-items-stretch">
            <Col lg="5" md="12">
              <div className="coaching__detailImage">
                <img src={centre.imgUrl} alt={centre.name} />
                <div className="coaching__detailBadge">
                  <span className="coaching__star">★</span>
                  <span className="coaching__rating">{centre.rating}</span>
                  <span className="coaching__reviews">({centre.reviews})</span>
                </div>
              </div>
            </Col>

            <Col lg="7" md="12">
              <div className="coaching__detailCard">
                <h2 className="coaching__detailName">{centre.name}</h2>
                <div className="coaching__meta">
                  <span className="coaching__tag">{centre.category}</span>
                  <span className="coaching__muted">{centre.area}</span>
                </div>

                <p className="coaching__detailDesc">{centre.description}</p>

                <div className="coaching__infoGrid">
                  <div className="coaching__infoRow">
                    <span className="coaching__label">Address</span>
                    <span className="coaching__value">{centre.address}</span>
                  </div>
                  <div className="coaching__infoRow">
                    <span className="coaching__label">Timings</span>
                    <span className="coaching__value">{centre.timings}</span>
                  </div>
                  <div className="coaching__infoRow">
                    <span className="coaching__label">Fees</span>
                    <span className="coaching__value">{centre.fees}</span>
                  </div>
                  <div className="coaching__infoRow">
                    <span className="coaching__label">Phone</span>
                    <span className="coaching__value">{centre.phone}</span>
                  </div>
                </div>

                <div className="coaching__chips coaching__chips--spaced">
                  {centre.highlights.map(h => (
                    <span className="coaching__chip" key={h}>
                      {h}
                    </span>
                  ))}
                </div>

                <div className="coaching__actions">
                  <a className="coaching__btn coaching__btn--primary" href={centre.website} target="_blank" rel="noreferrer">
                    Visit website <i className="ri-external-link-line"></i>
                  </a>
                  <Link className="coaching__btn coaching__btn--secondary" to="/contact">
                    Enquire <i className="ri-mail-send-line"></i>
                  </Link>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </section>
    </Helmet>
  );
};

export default CoachingCentreDetails;

