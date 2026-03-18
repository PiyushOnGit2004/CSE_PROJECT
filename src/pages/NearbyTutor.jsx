import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import Helmet from '../components/Helmet';
import CommonSection from '../components/CommonSection';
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

      <section className="pt-0">
        <CommonSection title="Nearby Tutors" />
      </section>

      <section className="tutor__section pt-0">
        <Container>

          {/* HEADER */}
          <Row className="mb-4">
            <Col lg="12">
              <div className="tutor__head">
                <div>
                  <h2 className="tutor__title">Top Tutors Near You</h2>
                  <p className="tutor__subtitle">
                    Find experienced tutors based on subjects, ratings, and location.
                  </p>
                </div>
                <div className="tutor__pill">{filtered.length} tutors</div>
              </div>
            </Col>
          </Row>

          {/* SEARCH */}
          <Row className="mb-3">
            <Col lg="12">
              <div className="tutor-search">
                <i className="ri-search-line tutor-search__icon"></i>
                <Input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="tutor-search__input"
                  placeholder="Search tutors..."
                />
                {query && (
                  <button
                    className="tutor-search__clear"
                    onClick={() => setQuery('')}
                  >
                    <i className="ri-close-line"></i>
                  </button>
                )}
              </div>
            </Col>
          </Row>

          {/* CARDS */}
          <Row>
            {filtered.map((tutor, idx) => (
              <Col lg="4" md="6" sm="12" key={tutor.id}>
                <div
                  className="tutor__card"
                  style={{ animationDelay: `${idx * 60}ms` }}
                >
                  <div className="tutor__cover">
                    <img src={tutor.imgUrl} alt={tutor.name} />

                    <div className="tutor__badge">
                      ★ {tutor.rating}
                    </div>
                  </div>

                  <div className="tutor__body">
                    <h5 className="tutor__name">{tutor.name}</h5>

                    <div className="tutor__meta">
                      <span>{tutor.role}</span>
                      <span>{tutor.location}</span>
                    </div>

                    <p className="tutor__desc">
                      {tutor.title || 'Experienced tutor'}
                    </p>

                    <div className="tutor__chips">
                      {tutor.subjects.slice(0, 3).map(sub => (
                        <span key={sub} className="tutor__chip">
                          {sub}
                        </span>
                      ))}
                    </div>

                    <Link to={`/tutor/${tutor.id}`} className="tutor__btn">
                      View Profile →
                    </Link>
                  </div>
                </div>
              </Col>
            ))}

            {filtered.length === 0 && (
              <Col lg="12">
                <div className="tutor__empty">
                  No tutors found
                </div>
              </Col>
            )}
          </Row>

        </Container>
      </section>
    </Helmet>
  );
};

export default NearbyTutor;