import React, { useState } from 'react';
import { Form, FormGroup, Input, Button } from 'reactstrap';
import '../styles/find-cars-from.css';

const FindCarForm = () => {
  const [enterSubject, setEnterSubject] = useState('');
  const [enterLevel, setEnterLevel] = useState('');
  const [enterStartDate, setEnterStartDate] = useState('');
  const [enterDuration, setEnterDuration] = useState('');
  const [selectedType, setSelectedType] = useState('Online Course');
  const submitHandler = e => {
    e.preventDefault();
  };

  return (
    <Form className="form" onSubmit={submitHandler}>
      <div className=" d-flex align-items-center justify-content-between flex-wrap">
        <FormGroup className="form__group">
          <Input
            placeholder="Subject"
            type="text"
            required
            value={enterSubject}
            onChange={e => setEnterSubject(e.target.value)}
          />
        </FormGroup>
        <FormGroup className="form__group">
          <Input
            placeholder="Level"
            type="text"
            required
            value={enterLevel}
            onChange={e => setEnterLevel(e.target.value)}
          />
        </FormGroup>

        <FormGroup className="form__group">
          <Input
            placeholder="Start Date"
            type="date"
            required
            value={enterStartDate}
            onChange={e => setEnterStartDate(e.target.value)}
          />
        </FormGroup>

        <FormGroup className="form__group">
          <Input
            placeholder="Duration"
            type="text"
            required
            value={enterDuration}
            onChange={e => setEnterDuration(e.target.value)}
          />
        </FormGroup>
        <FormGroup className="select__form">
          <select
            value={selectedType}
            onChange={e => setSelectedType(e.target.value)}
          >
            <option value="Online Course">Online Course</option>
            <option value="Offline Class">Offline Class</option>
          </select>
        </FormGroup>
        <FormGroup className="form__group">
          <Button className="btn find__car__btn">Find Course</Button>
        </FormGroup>
      </div>
    </Form>
  );
};

export default FindCarForm;
