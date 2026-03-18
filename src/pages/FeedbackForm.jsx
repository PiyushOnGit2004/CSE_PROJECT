import React, { useRef } from 'react';
import { Form, FormGroup } from 'reactstrap';
import '../styles/FeedbackForm.css';

const FeedbackForm = () => {
  const form = useRef();

  const submitHandler = (event) => {
    event.preventDefault();

    // Removed alert

    // Reset form after submission
    form.current.reset();
  };

  return (
    <Form ref={form} onSubmit={submitHandler} className="feedback__form">
      
      <FormGroup className="contact__form">
        <input type="text" placeholder="Your Name" required />
      </FormGroup>

      <FormGroup className="contact__form">
        <input type="email" placeholder="Email" required />
      </FormGroup>

      <FormGroup className="contact__form">
        <input type="text" placeholder="Subject" />
      </FormGroup>

      <FormGroup className="contact__form">
        <textarea rows="5" placeholder="Your Feedback" required></textarea>
      </FormGroup>

      <button className="btn contact__btn feedback__btn" type="submit">
        Send Feedback
      </button>

    </Form>
  );
};

export default FeedbackForm;