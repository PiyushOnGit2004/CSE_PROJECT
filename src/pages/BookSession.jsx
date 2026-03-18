import React, { useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Helmet from '../components/Helmet';
import { Container, Row, Col, Form, FormGroup, Input } from 'reactstrap';
import '../styles/product-details.css';
import { tutors } from '../data/tutors';

const BookSession = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const tutor = useMemo(() => tutors.find(t => t.id === id) || tutors[0], [id]);

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    preferredDate: '',
    preferredTime: '',
    message: '',
  });
  const [showToast, setShowToast] = useState(false);

  const handleChange = e => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const submitHandler = e => {
    e.preventDefault();
    setShowToast(true);
    window.setTimeout(() => {
      setShowToast(false);
      navigate(-1);
    }, 1800);
  };

  return (
    <Helmet title="Book Session">
      <section className="pt-0 tutor-details">
        <Container>
          <Row className="mb-3">
            <Col lg="12">
              <button className="coaching__backBtn" type="button" onClick={() => navigate(-1)}>
                <i className="ri-arrow-left-line"></i> Back
              </button>
            </Col>
          </Row>

          <Row className="g-4 align-items-start">
            <Col lg="5" md="12">
              <div className="tutor-details__imageWrap">
                <img src={tutor.imgUrl} alt={tutor.name} className="tutor-details__image" />
              </div>
              <div className="product__details tutor-details__panel mt-4">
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
              </div>
            </Col>

            <Col lg="7" md="12">
              <div className="product__details tutor-details__panel">
                <h3 className="section__title mb-3">Book a session</h3>
                <p className="section__description mb-3">
                  Share your details and preferred time. We will reach out soon to confirm your session with{' '}
                  <strong>{tutor.name}</strong>.
                </p>
                <Form onSubmit={submitHandler} className="tutor-book__form">
                  <FormGroup>
                    <label className="tutor-book__label">Your Name</label>
                    <Input
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Enter your full name"
                      required
                    />
                  </FormGroup>
                  <FormGroup>
                    <label className="tutor-book__label">Email</label>
                    <Input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      required
                    />
                  </FormGroup>
                  <FormGroup>
                    <label className="tutor-book__label">Phone</label>
                    <Input
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+91-XXXXXXXXXX"
                      required
                    />
                  </FormGroup>
                  <Row>
                    <Col md="6">
                      <FormGroup>
                        <label className="tutor-book__label">Preferred Date</label>
                        <Input
                          type="date"
                          name="preferredDate"
                          value={form.preferredDate}
                          onChange={handleChange}
                          required
                        />
                      </FormGroup>
                    </Col>
                    <Col md="6">
                      <FormGroup>
                        <label className="tutor-book__label">Preferred Time</label>
                        <Input
                          type="time"
                          name="preferredTime"
                          value={form.preferredTime}
                          onChange={handleChange}
                          required
                        />
                      </FormGroup>
                    </Col>
                  </Row>
                  <FormGroup>
                    <label className="tutor-book__label">Your Message</label>
                    <Input
                      type="textarea"
                      rows="4"
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Share your goals or specific topics you want to cover…"
                    />
                  </FormGroup>
                  <button className="btn tutor-details__cta px-4 mt-2" type="submit">
                    Book Session
                  </button>
                </Form>
              </div>
            </Col>
          </Row>

          {showToast && (
            <div className="tutor-book__toast">
              <div className="tutor-book__toastInner">
                <i className="ri-check-line"></i>
                <span>Session request received. We will reach out soon.</span>
              </div>
            </div>
          )}
        </Container>
      </section>
    </Helmet>
  );
};

export default BookSession;

