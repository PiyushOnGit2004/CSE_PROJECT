import React, { useMemo } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import Helmet from '../components/Helmet';
import CommonSection from '../components/CommonSection';
import { Container, Row, Col } from 'reactstrap';
import '../styles/coaching-centres.css';

const coursesData = [
  {
    id: "1",
    name: "React JS Mastery",
    category: "Frontend",
    area: "Online",
    rating: 4.8,
    reviews: 120,
    description: "Learn React from basics to advanced with real projects.",
    highlights: ["Hooks", "Routing", "Projects"],
    imgUrl: "https://images.unsplash.com/photo-1633356122544-f134324a6cee",
    price: 1999,
    discount: 30,
    instructor: "Himanshu Sir",
    duration: "3 Months",
    level: "Beginner to Advanced",
    language: "English",
    learn: [
      "Build real-world React apps",
      "Understand Hooks deeply",
      "Routing & navigation",
      "State management"
    ],
    requirements: ["Basic HTML", "Basic JavaScript"],
    syllabus: ["Intro", "Components", "Hooks", "Routing", "Project"]
  },

  {
    id: "2",
    name: "Full Stack MERN",
    category: "Full Stack",
    area: "Online",
    rating: 4.7,
    reviews: 200,
    description: "Complete MERN stack course.",
    highlights: ["MongoDB", "Express", "React", "Node"],
    imgUrl: "https://images.unsplash.com/photo-1555066931-4365d14bab8c",
    price: 3999,
    discount: 40,
    instructor: "Expert Team",
    duration: "6 Months",
    level: "Intermediate",
    language: "English",
    learn: ["Build full apps", "Backend APIs", "Auth system"],
    requirements: ["Basic JS"],
    syllabus: ["Frontend", "Backend", "Database", "Deployment"]
  },

  {
    id: "3",
    name: "JavaScript Advanced",
    category: "Programming",
    area: "Online",
    rating: 4.6,
    reviews: 95,
    description: "Advanced JS concepts.",
    highlights: ["Closures", "Promises", "Async"],
    imgUrl: "https://images.unsplash.com/photo-1516116216624-53e697fedbea",
    price: 1499,
    discount: 25,
    instructor: "JS Expert",
    duration: "2 Months",
    level: "Advanced",
    language: "English",
    learn: ["Closures", "Async JS", "Event loop"],
    requirements: ["Basic JS"],
    syllabus: ["Closures", "Promises", "Async"]
  },

  {
    id: "4",
    name: "HTML & CSS Bootcamp",
    category: "Frontend",
    area: "Online",
    rating: 4.5,
    reviews: 80,
    description: "Build websites using HTML & CSS.",
    highlights: ["Flexbox", "Grid"],
    imgUrl: "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
    price: 999,
    discount: 20,
    instructor: "Frontend Mentor",
    duration: "1 Month",
    level: "Beginner",
    language: "English",
    learn: ["Layouts", "Responsive Design"],
    requirements: ["None"],
    syllabus: ["HTML", "CSS", "Responsive"]
  },

  {
    id: "5",
    name: "Node.js Backend",
    category: "Backend",
    area: "Online",
    rating: 4.7,
    reviews: 110,
    description: "Backend with Node.js.",
    highlights: ["API", "JWT"],
    imgUrl: "https://images.unsplash.com/photo-1581093588401-22f76f3c1c8d",
    price: 2499,
    discount: 35,
    instructor: "Backend Expert",
    duration: "2 Months",
    level: "Intermediate",
    language: "English",
    learn: ["APIs", "Authentication"],
    requirements: ["Basic JS"],
    syllabus: ["Node", "Express", "Auth"]
  },

  {
    id: "6",
    name: "MongoDB Database",
    category: "Database",
    area: "Online",
    rating: 4.6,
    reviews: 90,
    description: "Learn MongoDB.",
    highlights: ["CRUD"],
    imgUrl: "https://images.unsplash.com/photo-1544383835-bda2bc66a55d",
    price: 1799,
    discount: 30,
    instructor: "DB Expert",
    duration: "1 Month",
    level: "Beginner",
    language: "English",
    learn: ["CRUD", "Aggregation"],
    requirements: ["Basic knowledge"],
    syllabus: ["Intro", "Queries"]
  },

  {
    id: "7",
    name: "DSA with JavaScript",
    category: "DSA",
    area: "Online",
    rating: 4.8,
    reviews: 150,
    description: "DSA for interviews.",
    highlights: ["Arrays", "Graphs"],
    imgUrl: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4",
    price: 2999,
    discount: 40,
    instructor: "DSA Mentor",
    duration: "4 Months",
    level: "Intermediate",
    language: "English",
    learn: ["Sorting", "Trees", "Graphs"],
    requirements: ["Basic JS"],
    syllabus: ["Arrays", "Trees", "Graphs"]
  },

  {
    id: "8",
    name: "Python Programming",
    category: "Programming",
    area: "Online",
    rating: 4.7,
    reviews: 130,
    description: "Learn Python.",
    highlights: ["OOP"],
    imgUrl: "https://images.unsplash.com/photo-1526379095098-d400fd0bf935",
    price: 1999,
    discount: 30,
    instructor: "Python Expert",
    duration: "2 Months",
    level: "Beginner",
    language: "English",
    learn: ["Syntax", "OOP"],
    requirements: ["None"],
    syllabus: ["Basics", "OOP"]
  },

  {
    id: "9",
    name: "UI/UX Design",
    category: "Design",
    area: "Online",
    rating: 4.5,
    reviews: 70,
    description: "UI/UX Design.",
    highlights: ["Figma"],
    imgUrl: "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e",
    price: 1499,
    discount: 25,
    instructor: "Design Mentor",
    duration: "1.5 Months",
    level: "Beginner",
    language: "English",
    learn: ["Figma", "UX"],
    requirements: ["None"],
    syllabus: ["Design basics"]
  },

  {
    id: "10",
    name: "Git & GitHub Mastery",
    category: "Tools",
    area: "Online",
    rating: 4.6,
    reviews: 85,
    description: "Version control.",
    highlights: ["Git"],
    imgUrl: "https://images.unsplash.com/photo-1618401479427-c8ef9465fccb",
    price: 799,
    discount: 20,
    instructor: "DevOps Mentor",
    duration: "15 Days",
    level: "Beginner",
    language: "English",
    learn: ["Git basics"],
    requirements: ["None"],
    syllabus: ["Git", "GitHub"]
  },

  {
    id: "11",
    name: "Cyber Security Basics",
    category: "Security",
    area: "Online",
    rating: 4.4,
    reviews: 60,
    description: "Cyber security intro.",
    highlights: ["Encryption"],
    imgUrl: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b",
    price: 2199,
    discount: 35,
    instructor: "Security Expert",
    duration: "2 Months",
    level: "Beginner",
    language: "English",
    learn: ["Security basics"],
    requirements: ["None"],
    syllabus: ["Intro", "Security"]
  }
];

const CourseDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const course = useMemo(
    () => coursesData.find(c => c.id === id),
    [id]
  );

  if (!course) {
    return (
      <div className="coaching__empty">
        Course Not Found. <Link to="/courses">Go Back</Link>
      </div>
    );
  }

  const finalPrice =
    course.price - (course.price * course.discount) / 100;

  return (
    <Helmet title={course.name}>
      <section className="pt-0">
        <CommonSection title="Course Details" />
      </section>

      <section className="coaching__section pt-0">
        <Container>

          {/* TOP */}
          <Row className="mb-4">
            <Col lg="12">
              <div className="coaching__detailTop">
                <button className="coaching__backBtn" onClick={() => navigate(-1)}>
                  ← Back
                </button>
                <Link to="/courses" className="coaching__ghostLink">
                  All Courses
                </Link>
              </div>
            </Col>
          </Row>

          <Row className="g-4">

            {/* LEFT */}
            <Col lg="5">
              <div className="coaching__detailImage">
                <img src={course.imgUrl} alt={course.name} />
              </div>
            </Col>

            {/* RIGHT */}
            <Col lg="7">
              <div className="coaching__detailCard">

                <h2>{course.name}</h2>
                <p>{course.description}</p>

                {/* BASIC INFO */}
                <div className="coaching__infoGrid">
                  <div><strong>Instructor:</strong> {course.instructor}</div>
                  <div><strong>Duration:</strong> {course.duration}</div>
                  <div><strong>Level:</strong> {course.level}</div>
                  <div><strong>Language:</strong> {course.language}</div>
                </div>

                {/* PRICE */}
                <div className="mt-3">
                  <h5>₹{course.price} ({course.discount}% OFF)</h5>
                  <h4>Final Price: ₹{finalPrice}</h4>
                </div>

                {/* BUTTON */}
                <button className="coaching__btn coaching__btn--primary mt-3">
                  Buy Now
                </button>

              </div>
            </Col>

          </Row>

          {/* EXTRA SECTIONS */}
          {/* EXTRA SECTIONS */}
<Row className="mt-5 g-4">

  {/* WHAT YOU WILL LEARN */}
  <Col lg="6">
    <div className="coaching__detailCard">
      <h4 className="coaching__detailName">What You Will Learn</h4>

      <div className="coaching__chips coaching__chips--spaced">
        {course.learn.map((item, i) => (
          <span className="coaching__chip" key={i}>
            ✔ {item}
          </span>
        ))}
      </div>
    </div>
  </Col>

  {/* REQUIREMENTS */}
  <Col lg="6">
    <div className="coaching__detailCard">
      <h4 className="coaching__detailName">Requirements</h4>

      <div className="coaching__chips coaching__chips--spaced">
        {course.requirements.map((item, i) => (
          <span className="coaching__chip" key={i}>
            ✔ {item}
          </span>
        ))}
      </div>
    </div>
  </Col>

</Row>

{/* SYLLABUS */}
<Row className="mt-4">
  <Col lg="12">
    <div className="coaching__detailCard">
      <h4 className="coaching__detailName">Course Syllabus</h4>

      <div className="coaching__chips coaching__chips--spaced">
        {course.syllabus.map((item, i) => (
          <span className="coaching__chip" key={i}>
            📘 {item}
          </span>
        ))}
      </div>
    </div>
  </Col>
</Row>

        </Container>
      </section>
    </Helmet>
  );
};

export default CourseDetails;