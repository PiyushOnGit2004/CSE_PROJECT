import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import Helmet from '../components/Helmet';
import { Container, Row, Col, Input } from 'reactstrap';
import '../styles/nearby-tutor.css';
import { tutors } from '../data/tutors';

const NearbyTutor = () => {
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return tutors;
    return tutors.filter(t => {
      const haystack = [
        t.name,
        t.role,
        t.title,
        t.location,
        ...(t.subjects || []),
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [query]);

  return (
    <Helmet title="Nearby Tutors">
      <section className="nearby-tutor__hero">
        <Container>
          <Row>
            <Col lg="12" className="text-center">
              <h1 className="section__title">Nearby Tutors</h1>
              <p className="section__description">
                Browse expert tutors in your area and connect instantly for live sessions.
              </p>
            </Col>
          </Row>
        </Container>
      </section>

      <section className="nearby-tutor__list">
        <Container>
          <Row className="mb-3">
            <Col lg="12">
              <div className={`nt-search ${query ? 'is-active' : ''}`}>
                <i className="ri-search-line nt-search__icon"></i>
                <Input
                  value={query}
                  onChange={e => setQuery(e.target.value)}
                  className="nt-search__input"
                  placeholder="Search tutors by name, subject, location…"
                />
                {query ? (
                  <button
                    type="button"
                    className="nt-search__clear"
                    onClick={() => setQuery('')}
                    aria-label="Clear search"
                  >
                    <i className="ri-close-line"></i>
                  </button>
                ) : null}
                <span className="nt-search__count">{filtered.length}</span>
              </div>
            </Col>
          </Row>
          <Row>
            {filtered.map(tutor => (
              <Col lg="3" md="6" sm="12" key={tutor.id} className="mt-4">
                <div className="tutor__card">
                  <img src={tutor.imgUrl} alt={tutor.name} className="tutor__img" />
                  <div className="tutor__content">
                    <h5>{tutor.name}</h5>
                    <p className="tutor__role">{tutor.role}</p>
                    <p className="tutor__location">{tutor.location}</p>
                    <p className="tutor__subjects">
                      <strong>Subjects:</strong> {tutor.subjects.join(', ')}
                    </p>
                    <p className="tutor__rating">Rating: {tutor.rating} / 5</p>
                    <Link to={`/tutor/${tutor.id}`} className="btn tutor__btn">
                      View Profile
                    </Link>
                  </div>
                </div>
              </Col>
            ))}
            {filtered.length === 0 ? (
              <Col lg="12" className="mt-4">
                <div className="nt-empty">No tutors found. Try a different search.</div>
              </Col>
            ) : null}
          </Row>
        </Container>
      </section>
    </Helmet>
  );
};

export default NearbyTutor;
