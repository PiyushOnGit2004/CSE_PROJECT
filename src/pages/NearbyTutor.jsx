import React from 'react';
import { Link } from 'react-router-dom';
import Helmet from '../components/Helmet';
import { Container, Row, Col } from 'reactstrap';
import '../styles/nearby-tutor.css';

const tutors = [
  {
    id: 't1',
    name: 'Ayesha Khan',
    role: 'Math Tutor',
    location: 'New York, USA',
    subjects: ['Algebra', 'Calculus', 'Geometry'],
    rating: 4.8,
    image: '/assets/img/ava-1.jpg',
  },
  {
    id: 't2',
    name: 'Rohan Patel',
    role: 'Physics Mentor',
    location: 'London, UK',
    subjects: ['Mechanics', 'Optics', 'Thermodynamics'],
    rating: 4.7,
    image: '/assets/img/ava-2.jpg',
  },
  {
    id: 't3',
    name: 'Sara Mehta',
    role: 'Coding Instructor',
    location: 'Toronto, Canada',
    subjects: ['JavaScript', 'React', 'Python'],
    rating: 4.9,
    image: '/assets/img/ava-3.jpg',
  },
  {
    id: 't4',
    name: 'Kabir Sharma',
    role: 'English Coach',
    location: 'Sydney, Australia',
    subjects: ['Speaking', 'Writing', 'Exam Prep'],
    rating: 4.6,
    image: '/assets/img/ava-4.jpg',
  },
];

const NearbyTutor = () => {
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
          <Row>
            {tutors.map(tutor => (
              <Col lg="3" md="6" sm="12" key={tutor.id} className="mt-4">
                <div className="tutor__card">
                  <img src={tutor.image} alt={tutor.name} className="tutor__img" />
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
          </Row>
        </Container>
      </section>
    </Helmet>
  );
};

export default NearbyTutor;
