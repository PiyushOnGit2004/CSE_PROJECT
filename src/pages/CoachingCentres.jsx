import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import Helmet from '../components/Helmet';
import CommonSection from '../components/CommonSection';
import { Container, Row, Col, Input } from 'reactstrap';
import '../styles/coaching-centres.css';
import { coachingCentres } from '../data/coachingCentres';

const CoachingCentres = () => {
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return coachingCentres;
    return coachingCentres.filter(c => {
      const haystack = [
        c.name,
        c.category,
        c.area,
        c.address,
        ...(c.highlights || []),
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [query]);

  return (
    <Helmet title="Coaching Centre">
      <section className="pt-0">
        <CommonSection title="Coaching Centre" />
      </section>

      <section className="coaching__section pt-0">
        <Container>
          <Row className="mb-4">
            <Col lg="12">
              <div className="coaching__head">
                <div>
                  <h2 className="coaching__title">Top Coaching Centres in Jaipur</h2>
                  <p className="coaching__subtitle">
                    Explore popular coaching options with categories, ratings, and key highlights.
                  </p>
                </div>
                <div className="coaching__pill">{filtered.length} centres</div>
              </div>
            </Col>
          </Row>

          <Row className="mb-2">
            <Col lg="12">
              <div className={`coaching-search ${query ? 'is-active' : ''}`}>
                <i className="ri-search-line coaching-search__icon"></i>
                <Input
                  value={query}
                  onChange={e => setQuery(e.target.value)}
                  className="coaching-search__input"
                  placeholder="Search coaching centres by name, category, area…"
                />
                {query ? (
                  <button
                    type="button"
                    className="coaching-search__clear"
                    onClick={() => setQuery('')}
                    aria-label="Clear search"
                  >
                    <i className="ri-close-line"></i>
                  </button>
                ) : null}
              </div>
            </Col>
          </Row>

          <Row className="g-4">
            {filtered.map((c, idx) => (
              <Col lg="4" md="6" sm="12" key={c.id}>
                <div className="coaching__card" style={{ animationDelay: `${idx * 60}ms` }}>
                  <div className="coaching__cover">
                    <img src={c.imgUrl} alt={c.name} />
                    <div className="coaching__coverOverlay" />
                    <div className="coaching__badge">
                      <span className="coaching__star">★</span>
                      <span className="coaching__rating">{c.rating}</span>
                      <span className="coaching__reviews">({c.reviews})</span>
                    </div>
                  </div>

                  <div className="coaching__body">
                    <h5 className="coaching__name">{c.name}</h5>
                    <div className="coaching__meta">
                      <span className="coaching__tag">{c.category}</span>
                      <span className="coaching__muted">{c.area}</span>
                    </div>

                    <p className="coaching__desc">{c.description}</p>

                    <div className="coaching__chips">
                      {c.highlights.slice(0, 3).map(h => (
                        <span className="coaching__chip" key={h}>
                          {h}
                        </span>
                      ))}
                    </div>

                    <Link to={`/coaching-centre/${c.id}`} className="coaching__btn">
                      Visit
                      <i className="ri-arrow-right-line"></i>
                    </Link>
                  </div>
                </div>
              </Col>
            ))}
            {filtered.length === 0 ? (
              <Col lg="12">
                <div className="coaching__empty">No coaching centres found. Try a different search.</div>
              </Col>
            ) : null}
          </Row>
        </Container>
      </section>
    </Helmet>
  );
};

export default CoachingCentres;

