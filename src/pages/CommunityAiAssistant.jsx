import React, { useMemo, useRef, useState } from 'react';
import Helmet from '../components/Helmet';
import { Container, Row, Col, Form, Input } from 'reactstrap';
import { useNavigate } from 'react-router-dom';
import '../styles/community.css';

const CommunityAiAssistant = () => {
  const navigate = useNavigate();
  const [chatText, setChatText] = useState('');
  const [chatMessages, setChatMessages] = useState([
    { id: 'm1', from: 'student', text: 'Hi AI! Help me plan my study schedule for this week.' },
    { id: 'm2', from: 'ai', text: 'Sure! Tell me your subjects + daily free time, and I’ll make a plan.' },
  ]);
  const lastReplyIndexRef = useRef(-1);

  const aiReplies = useMemo(
    () => ({
      greeting: [
        'Hey! I’m here. Tell me what you’re working on today.',
        'Hi! What do you want to solve right now?',
        'Hello! Share the topic and your level (school/college), I’ll adjust the explanation.',
      ],
      study: [
        'Nice goal. How many hours/day can you realistically give? I’ll make a simple plan.',
        'Let’s keep it practical: pick 2 subjects/day and do 2 focus blocks each. Want a timetable?',
        'Cool — tell me your exam date and weak topics, I’ll build a schedule around them.',
      ],
      math: [
        'Okay. What exact question is it? Paste it here and tell me where you got stuck.',
        'Let’s do it step-by-step. Share the full problem and your attempted steps.',
        'Got it. Which chapter is this from (algebra/calculus/geometry)?',
      ],
      coding: [
        'Share your code snippet + the error/expected output. I’ll help you debug it.',
        'Okay — what framework/language are you using and what’s breaking?',
        'Let’s fix it quickly. What happens right now vs what should happen?',
      ],
      english: [
        'Sure. Is it grammar, writing, or speaking? Give me one example sentence.',
        'Tell me what you want to improve — vocabulary, fluency, or exam prep?',
        'Okay. Share the paragraph and I’ll suggest a cleaner version.',
      ],
      fallback: [
        'Got it. Can you share a bit more detail so I can help accurately?',
        'Okay — what’s the exact question and what have you tried so far?',
        'I can help. Tell me the topic and your current confusion in one line.',
      ],
    }),
    []
  );

  const pickReply = input => {
    const text = input.toLowerCase();
    let bucket = 'fallback';

    if (/(hi|hello|hey)\b/.test(text)) bucket = 'greeting';
    else if (/(schedule|timetable|plan|routine|time\s*table|study)/.test(text)) bucket = 'study';
    else if (/(math|algebra|calculus|geometry|trigonometry|quadratic|integration|derivative)/.test(text))
      bucket = 'math';
    else if (/(code|coding|react|js|javascript|python|java|bug|error|api|redux)/.test(text))
      bucket = 'coding';
    else if (/(english|grammar|essay|writing|speaking|ielts|toefl)/.test(text)) bucket = 'english';

    const options = aiReplies[bucket] || aiReplies.fallback;
    if (options.length === 1) return options[0];

    let idx = Math.floor(Math.random() * options.length);
    if (idx === lastReplyIndexRef.current) idx = (idx + 1) % options.length;
    lastReplyIndexRef.current = idx;
    return options[idx];
  };

  const sendChat = e => {
    e.preventDefault();
    const trimmed = chatText.trim();
    if (!trimmed) return;

    setChatMessages(prev => [...prev, { id: `m${prev.length + 1}`, from: 'student', text: trimmed }]);
    setChatText('');

    window.setTimeout(() => {
      const reply = pickReply(trimmed);
      setChatMessages(prev => [
        ...prev,
        {
          id: `m${prev.length + 1}`,
          from: 'ai',
          text: reply,
        },
      ]);
    }, 450);
  };

  return (
    <Helmet title="AI Assistant Area">
      {/* <section className="community__hero">
        <Container>
          <Row>
            <Col lg="12" className="text-center">
              <button className="community__backBtn" type="button" onClick={() => navigate(-1)}>
                <i className="ri-arrow-left-line"></i> Back
              </button>
              <h1 className="community__title">AI Assistant Area</h1>
              <p className="community__subtitle">Chat UI demo with voice/video call controls.</p>
            </Col>
          </Row>
        </Container>
      </section> */}

      <section className="community__section">
        <Container>
          <Row className="align-items-stretch">
            <Col lg="8" md="12">
              <div className="community__card community__chat">
                <div className="community__chatTop">
                  <div className="community__chatUser">
                    <div className="community__avatar">AI</div>
                    <div>
                      <div className="community__chatName">Acadly AI</div>
                      <div className="community__chatStatus">Ready to help</div>
                    </div>
                  </div>

                  <div className="community__chatActions">
                    <button className="community__iconBtn" type="button" aria-label="Voice call">
                      <i className="ri-phone-line"></i>
                    </button>
                    <button className="community__iconBtn" type="button" aria-label="Video call">
                      <i className="ri-vidicon-line"></i>
                    </button>
                    <button className="community__iconBtn" type="button" aria-label="More">
                      <i className="ri-more-2-line"></i>
                    </button>
                  </div>
                </div>

                <div className="community__chatBody">
                  {chatMessages.map(m => (
                    <div
                      key={m.id}
                      className={`community__bubble ${
                        m.from === 'student' ? 'community__bubble--me' : 'community__bubble--them'
                      }`}
                    >
                      {m.text}
                    </div>
                  ))}
                </div>

                <Form onSubmit={sendChat} className="community__chatInput">
                  <Input
                    value={chatText}
                    onChange={e => setChatText(e.target.value)}
                    placeholder="Ask something…"
                  />
                  <button className="community__sendBtn" type="submit">
                    <i className="ri-send-plane-2-line"></i>
                    Send
                  </button>
                </Form>
              </div>
            </Col>

            <Col lg="4" md="12">
              <div className="community__card community__playCards">
                <div className="community__miniCard">
                  <div className="community__miniIcon">
                    <i className="ri-lightbulb-flash-line"></i>
                  </div>
                  <div>
                    <div className="community__miniTitle">Instant hints</div>
                    <div className="community__muted">Step-by-step guidance (UI demo).</div>
                  </div>
                </div>
                <div className="community__miniCard">
                  <div className="community__miniIcon">
                    <i className="ri-book-open-line"></i>
                  </div>
                  <div>
                    <div className="community__miniTitle">Quick summaries</div>
                    <div className="community__muted">Simplify topics in seconds.</div>
                  </div>
                </div>
                <div className="community__miniCard">
                  <div className="community__miniIcon">
                    <i className="ri-timer-flash-line"></i>
                  </div>
                  <div>
                    <div className="community__miniTitle">Study plan</div>
                    <div className="community__muted">Turn goals into a schedule.</div>
                  </div>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </section>
    </Helmet>
  );
};

export default CommunityAiAssistant;

