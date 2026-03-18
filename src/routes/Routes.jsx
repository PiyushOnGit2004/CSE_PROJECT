import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

import Home from '../pages/Home';
import About from '../pages/About';
import Services from '../pages/Services';
import ServiceDetails from '../pages/ServiceDetails';
import CarRental from '../pages/CarRental';
import CarBooking from '../pages/CarBooking';
import Products from '../pages/Products';
import ProductDetails from '../pages/ProductDetails';

import Checkout from '../pages/Checkout';
import Blogs from '../pages/Blogs';
import BlogDetails from '../pages/BlogDetails';
import CommunityHome from '../pages/CommunityHome';
import CommunityAiAssistant from '../pages/CommunityAiAssistant';
import CommunityDoubts from '../pages/CommunityDoubts';
import CoachingCentres from '../pages/CoachingCentres';
import CoachingCentreDetails from '../pages/CoachingCentreDetails';
import SignIn from '../pages/SignIn';
import SignUp from '../pages/SignUp';
import FeedbackForm from '../pages/FeedbackForm';
import NearbyTutor from '../pages/NearbyTutor';
import TutorDetails from '../pages/TutorDetails';
import BookSession from '../pages/BookSession';
import NotFound from '../pages/NotFound';
// import Resources from '../components/Resources';

import Courses from '../components/Courses';
import CourseDetails from '../components/CourseDetails';

const routes = () => {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/home" />} />
      <Route path="/home" element={<Home />} />
      {/* <Route path="/resources" element={<Resources />} /> */}
      <Route path="/courses" element={<Courses />} />
<Route path="/course/:id" element={<CourseDetails />} />


      <Route path="/about" element={<About />} />
      <Route path="/courses" element={<Services />} />
      <Route path="/service-details/:id" element={<ServiceDetails />} />
      <Route path="/tutors" element={<CarRental />} />
      <Route path="/car-details/:id" element={<CarBooking />} />
      <Route path="/resources" element={<Products />} />
      <Route path="/product-details/:id" element={<ProductDetails />} />
      <Route path="/tutor/:id" element={<TutorDetails />} />
      <Route path="/tutor/:id/book" element={<BookSession />} />

      <Route path="/checkout" element={<Checkout />} />
      <Route path="/community" element={<CommunityHome />} />
      <Route path="/community/ai" element={<CommunityAiAssistant />} />
      <Route path="/community/doubts" element={<CommunityDoubts />} />
      <Route path="/blogs" element={<Blogs />} />
      <Route path="/blog-details/:id" element={<BlogDetails />} />
      <Route path="/coaching-centre" element={<CoachingCentres />} />
      <Route path="/coaching-centre/:id" element={<CoachingCentreDetails />} />
      <Route path="/nearby-tutor" element={<NearbyTutor />} />
      <Route path="/signin" element={<SignIn />} />
      <Route path="/signup" element={<SignUp />} />
      <Route path="/feedback-form" element={<FeedbackForm />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default routes;
