import React, { useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import Helmet from '../components/Helmet';
import { Container, Row, Col } from 'reactstrap';
import '../styles/product-details.css';
import { tutors as tutorData } from '../data/tutors';

const TutorDetails = () => {
  const { id } = useParams();

  const tutor = useMemo(() => tutorData.find(t => t.id === id) || tutorData[0], [id]);

  const relatedTutors = useMemo(
    () => tutorData.filter(t => t.id !== tutor.id).slice(0, 3),
    [tutor]
  );

  return (
    <Helmet title={`Tutor - ${tutor.name}`}>
      <section className="pt-0 tutor-details">
        <Container>
          <Row className="align-items-center">
            <Col lg="5" md="6" sm="12">
              <div className="tutor-details__imageWrap">
                <img src={tutor.imgUrl} alt={tutor.name} className="tutor-details__image" />
              </div>
            </Col>
            <Col lg="7" md="6" sm="12">
              <div className="product__details tutor-details__panel mt-5">
                <div className="tutor-details__top">
                  <div>
                    <h2 className="tutor-details__name">{tutor.name}</h2>
                    <h5 className="section__subtitle tutor-details__title">{tutor.title}</h5>
                  </div>
                  <div className="tutor-details__badge" aria-label={`Rating ${tutor.rating} out of 5`}>
                    <span className="tutor-details__star">★</span>
                    <span className="tutor-details__rating">{tutor.rating}</span>
                    <span className="tutor-details__outof">/ 5</span>
                  </div>
                </div>
                <p className="section__description">{tutor.bio}</p>

                <div className="tutor-details__meta">
                  <div className="tutor-details__metaRow">
                    <span className="tutor-details__label">Subjects</span>
                    <span className="tutor-details__value">{tutor.subjects.join(', ')}</span>
                  </div>
                  <div className="tutor-details__metaRow">
                    <span className="tutor-details__label">Experience</span>
                    <span className="tutor-details__value">{tutor.experience}</span>
                  </div>
                </div>

                <Link
                  className="btn tutor-details__cta px-4 mt-3"
                  to={`/tutor/${tutor.id}/book`}
                >
                  Book a Session
                </Link>
              </div>
            </Col>
          </Row>

          <Row className="mt-5 related__products tutor-details__related">
            <Col lg="12" className="text-center">
              <h2 className="section__title">Other Tutors You May Like</h2>
            </Col>
            {relatedTutors.map(t => (
              <Col lg="4" md="6" sm="12" key={t.id} className="mt-4">
                <div className="product__card p-4 rounded shadow-sm">
                  <img src={t.imgUrl} alt={t.name} className="w-100 rounded mb-3 tutor-details__relatedImg" />
                  <h5>{t.name}</h5>
                  <p className="mb-1">{t.title}</p>
                  <p className="text-muted">Rating: {t.rating} / 5</p>
                  <Link to={`/tutor/${t.id}`} className="btn btn-outline-primary btn-sm">
                    View Profile
                  </Link>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>
    </Helmet>
  );
};

export default TutorDetails;

