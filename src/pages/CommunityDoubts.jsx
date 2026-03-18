import React, { useMemo, useState } from 'react';
import Helmet from '../components/Helmet';
import { Container, Row, Col, Form, FormGroup, Input } from 'reactstrap';
import { useNavigate } from 'react-router-dom';
import '../styles/community.css';
import { initialDoubts } from '../data/doubts';

const CommunityDoubts = () => {
  const navigate = useNavigate();
  const [view, setView] = useState('home'); // home | open | post
  const [doubts, setDoubts] = useState(initialDoubts);
  const [selectedId, setSelectedId] = useState(initialDoubts[0]?.id || null);

  const selected = useMemo(() => doubts.find(d => d.id === selectedId) || null, [doubts, selectedId]);

  const [newDoubt, setNewDoubt] = useState({
    title: '',
    subject: 'Mathematics',
    description: '',
  });

  const [solution, setSolution] = useState({
    text: '',
    image: null,
  });

  const submitDoubt = e => {
    e.preventDefault();
    const title = newDoubt.title.trim();
    const description = newDoubt.description.trim();
    if (!title || !description) return;

    const created = {
      id: `d${Date.now()}`,
      title,
      subject: newDoubt.subject,
      description,
      author: 'You',
      createdAt: 'Just now',
      status: 'open',
      tags: [newDoubt.subject],
      replies: 0,
    };

    setDoubts(prev => [created, ...prev]);
    setSelectedId(created.id);
    setNewDoubt({ title: '', subject: newDoubt.subject, description: '' });
    setSolution({ text: '', image: null });
    setView('open');
  };

  const solveDoubt = e => {
    e.preventDefault();
    if (!selected) return;
    const text = solution.text.trim();
    if (!text && !solution.image) return;

    setDoubts(prev =>
      prev.map(d =>
        d.id === selected.id
          ? {
              ...d,
              status: 'solved',
              replies: d.replies + 1,
            }
          : d
      )
    );

    setSolution({ text: '', image: null });
  };

  const deleteSelected = () => {
    if (!selected) return;
    setDoubts(prev => {
      const next = prev.filter(d => d.id !== selected.id);
      const nextSelected = next[0]?.id || null;
      setSelectedId(nextSelected);
      return next;
    });
  };

  return (
    <Helmet title="Doubt Hub">
      <section className="community__hero">
        <Container>
          <Row>
            <Col lg="12" className="text-center">
              <button className="community__backBtn" type="button" onClick={() => navigate(-1)}>
                <i className="ri-arrow-left-line"></i> Back
              </button>
              <h1 className="community__title">Doubt Hub</h1>
              <p className="community__subtitle">
                Post your doubt, browse community questions, and solve with text + image.
              </p>
            </Col>
          </Row>
        </Container>
      </section>

      <section className="community__section">
        <Container>
          {view === 'home' ? (
            <Row className="g-4">
              <Col lg="6" md="12">
                <button
                  type="button"
                  className="community__linkCard community__plainBtn"
                  onClick={() => setView('open')}
                >
                  <div className="community__card community__homeCard">
                    <div className="community__homeIcon community__homeIcon--alt">
                      <i className="ri-chat-1-line"></i>
                    </div>
                    <h3 className="community__homeTitle">Open Doubts</h3>
                    <p className="community__muted">Browse all doubts and solve them.</p>
                    <div className="community__homeCta">
                      View doubts <i className="ri-arrow-right-line"></i>
                    </div>
                  </div>
                </button>
              </Col>

              <Col lg="6" md="12">
                <button
                  type="button"
                  className="community__linkCard community__plainBtn"
                  onClick={() => setView('post')}
                >
                  <div className="community__card community__homeCard">
                    <div className="community__homeIcon">
                      <i className="ri-add-circle-line"></i>
                    </div>
                    <h3 className="community__homeTitle">Post Doubt</h3>
                    <p className="community__muted">Create a new doubt with details.</p>
                    <div className="community__homeCta">
                      Create doubt <i className="ri-arrow-right-line"></i>
                    </div>
                  </div>
                </button>
              </Col>
            </Row>
          ) : view === 'post' ? (
            <Row className="g-4">
              <Col lg="12">
                <div className="community__subHead">
                  <button className="community__subBack" type="button" onClick={() => setView('home')}>
                    <i className="ri-arrow-left-line"></i> Back
                  </button>
                </div>
              </Col>
              <Col lg="7" md="12">
                <div className="community__card community__formCard">
                  <h5 className="community__cardTitle">Post doubt</h5>
                  <Form onSubmit={submitDoubt}>
                    <FormGroup>
                      <label className="community__label">Title</label>
                      <Input
                        value={newDoubt.title}
                        onChange={e => setNewDoubt(v => ({ ...v, title: e.target.value }))}
                        placeholder="e.g. Need help with integration by parts"
                        required
                      />
                    </FormGroup>
                    <FormGroup>
                      <label className="community__label">Subject</label>
                      <Input
                        type="select"
                        value={newDoubt.subject}
                        onChange={e => setNewDoubt(v => ({ ...v, subject: e.target.value }))}
                      >
                        <option>Mathematics</option>
                        <option>Physics</option>
                        <option>English</option>
                        <option>Coding</option>
                      </Input>
                    </FormGroup>
                    <FormGroup>
                      <label className="community__label">Description</label>
                      <Input
                        type="textarea"
                        rows="6"
                        value={newDoubt.description}
                        onChange={e => setNewDoubt(v => ({ ...v, description: e.target.value }))}
                        placeholder="Explain your doubt with details…"
                        required
                      />
                    </FormGroup>
                    <button className="community__primaryBtn" type="submit">
                      Post Doubt
                    </button>
                  </Form>
                </div>
              </Col>
              <Col lg="5" md="12">
                <div className="community__card community__empty">
                  Tip: after posting, you’ll be taken to “Open Doubts” automatically.
                </div>
              </Col>
            </Row>
          ) : (
            <Row className="g-4">
              <Col lg="12">
                <div className="community__subHead">
                  <button className="community__subBack" type="button" onClick={() => setView('home')}>
                    <i className="ri-arrow-left-line"></i> Back
                  </button>
                </div>
              </Col>
              <Col lg="12">
                <div className="community__card community__doubtCard">
                  <div className="community__doubtSplit">
                    <div className="community__doubtList">
                      <div className="community__doubtListHead">
                        <h5 className="community__cardTitle">All doubts</h5>
                        <span className="community__pill">{doubts.length} total</span>
                      </div>

                      <div className="community__doubtItems">
                        {doubts.map(d => (
                          <button
                            key={d.id}
                            type="button"
                            className={`community__doubtItem ${selectedId === d.id ? 'is-active' : ''}`}
                            onClick={() => setSelectedId(d.id)}
                          >
                            <div className="community__doubtItemTop">
                              <span className="community__doubtTitle">{d.title}</span>
                              <span className={`community__status community__status--${d.status}`}>
                                {d.status}
                              </span>
                            </div>
                            <div className="community__doubtMeta">
                              <span className="community__tag">{d.subject}</span>
                              <span className="community__muted">by {d.author}</span>
                              <span className="community__muted">{d.createdAt}</span>
                              <span className="community__muted">{d.replies} replies</span>
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="community__doubtDetail">
                      {selected ? (
                        <>
                          <div className="community__detailHead">
                            <div>
                              <h5 className="community__detailTitle">{selected.title}</h5>
                              <div className="community__doubtMeta">
                                <span className="community__tag">{selected.subject}</span>
                                <span className="community__muted">by {selected.author}</span>
                                <span className="community__muted">{selected.createdAt}</span>
                              </div>
                            </div>
                            <div className="community__detailActions">
                              <span className={`community__status community__status--${selected.status}`}>
                                {selected.status}
                              </span>
                              <button
                                type="button"
                                className="community__dangerBtn"
                                onClick={deleteSelected}
                              >
                                <i className="ri-delete-bin-6-line"></i> Delete
                              </button>
                            </div>
                          </div>

                          <p className="community__detailBody">{selected.description}</p>

                          <div className="community__divider" />

                          <h6 className="community__detailSub">Solve this doubt</h6>
                          <Form onSubmit={solveDoubt} className="community__solveForm">
                            <FormGroup>
                              <label className="community__label">Solution (text)</label>
                              <Input
                                type="textarea"
                                rows="4"
                                value={solution.text}
                                onChange={e => setSolution(v => ({ ...v, text: e.target.value }))}
                                placeholder="Write your solution…"
                              />
                            </FormGroup>

                            <FormGroup>
                              <label className="community__label">Attach image</label>
                              <Input
                                type="file"
                                accept="image/*"
                                onChange={e =>
                                  setSolution(v => ({
                                    ...v,
                                    image:
                                      e.target.files && e.target.files[0] ? e.target.files[0] : null,
                                  }))
                                }
                              />
                              {solution.image ? (
                                <div className="community__fileChip">
                                  <i className="ri-image-line"></i>
                                  <span className="community__fileName">{solution.image.name}</span>
                                </div>
                              ) : null}
                            </FormGroup>

                            <button className="community__primaryBtn" type="submit">
                              Solve
                            </button>
                          </Form>
                        </>
                      ) : (
                        <div className="community__empty">No doubts found.</div>
                      )}
                    </div>
                  </div>
                </div>
              </Col>
            </Row>
          )}
        </Container>
      </section>
    </Helmet>
  );
};

export default CommunityDoubts;

