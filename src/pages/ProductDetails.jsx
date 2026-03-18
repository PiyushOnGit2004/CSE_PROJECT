import React, { useMemo } from 'react';
import { useParams } from 'react-router-dom';
import Helmet from '../components/Helmet';
import { Container, Row, Col } from 'reactstrap';
import '../styles/product-details.css';

const teacherData = [
  {
    id: '1',
    name: 'Ayesha Khan',
    title: 'Mathematics Expert',
    subjects: ['Algebra', 'Calculus', 'Geometry'],
    experience: '8 years of teaching experience',
    bio: 'Ayesha is passionate about helping students build strong math fundamentals through real-world examples and interactive problem solving.',
    imgUrl: '/assets/img/ava-1.jpg',
    rating: 4.8,
  },
  {
    id: '2',
    name: 'Rohan Patel',
    title: 'Physics Mentor',
    subjects: ['Mechanics', 'Optics', 'Thermodynamics'],
    experience: '6 years teaching high school and college students',
    bio: 'Rohan makes physics fun by breaking down complex concepts into easy-to-understand lessons and demonstrations.',
    imgUrl: '/assets/img/ava-2.jpg',
    rating: 4.7,
  },
  {
    id: '3',
    name: 'Sara Mehta',
    title: 'Coding Instructor',
    subjects: ['JavaScript', 'React', 'Python'],
    experience: '5 years building apps and mentoring students online',
    bio: 'Sara focuses on hands-on learning, guiding students through real projects from start to finish.',
    imgUrl: '/assets/img/ava-3.jpg',
    rating: 4.9,
  },
  {
    id: '4',
    name: 'Kabir Sharma',
    title: 'English Communication Coach',
    subjects: ['Speaking', 'Writing', 'Exam Preparation'],
    experience: '7 years coaching students for TOEFL and IELTS.',
    bio: 'Kabir helps learners gain confidence and fluency through structured practice and feedback.',
    imgUrl: '/assets/img/ava-4.jpg',
    rating: 4.6,
  },
];

const ProductDetails = () => {
  const { id } = useParams();

  const teacher = useMemo(
    () => teacherData.find(t => t.id === id) || teacherData[0],
    [id]
  );

  const relatedTeachers = useMemo(
    () => teacherData.filter(t => t.id !== teacher.id).slice(0, 3),
    [teacher]
  );

  return (
    <Helmet title={`Teacher - ${teacher.name}`}>
      <section className="pt-0">
        <Container>
          <Row className="align-items-center">
            <Col lg="5" md="6" sm="12">
              <img src={teacher.imgUrl} alt={teacher.name} className="w-100 rounded" />
            </Col>
            <Col lg="7" md="6" sm="12">
              <div className="product__details mt-5">
                <h2>{teacher.name}</h2>
                <h5 className="section__subtitle">{teacher.title}</h5>
                <p className="section__description">{teacher.bio}</p>

                <div className="mb-3">
                  <strong>Subjects:</strong> {teacher.subjects.join(', ')}
                </div>
                <div className="mb-3">
                  <strong>Experience:</strong> {teacher.experience}
                </div>
                <div className="mb-3">
                  <strong>Rating:</strong> {teacher.rating} / 5
                </div>

                <button className="btn px-4 mt-3">Book a Session</button>
              </div>
            </Col>
          </Row>

          <Row className="mt-5">
            <Col lg="12" className="text-center">
              <h2 className="section__title">Other Tutors You May Like</h2>
            </Col>
            {relatedTeachers.map(t => (
              <Col lg="4" md="6" sm="12" key={t.id} className="mt-4">
                <div className="product__card p-4 rounded shadow-sm">
                  <img src={t.imgUrl} alt={t.name} className="w-100 rounded mb-3" />
                  <h5>{t.name}</h5>
                  <p className="mb-1">{t.title}</p>
                  <p className="text-muted">Rating: {t.rating} / 5</p>
                  <button className="btn btn-outline-primary btn-sm">
                    View Profile
                  </button>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>
    </Helmet>
  );
};

export default ProductDetails;
