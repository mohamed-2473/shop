import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { Row, Col, Card, Form, Button, Alert } from 'react-bootstrap';
import translations from '../i18n/translations';

function Contact() {
  const navigate = useNavigate();
  const language = useSelector((state) => state.language);
  const t = translations[language]?.contact || translations.en.contact;
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setError('');
    setSuccess('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setError(t.errorRequired);
      setSuccess('');
      return;
    }
    setError('');
    setSuccess(t.successMessage);
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <div className="container py-5">
      <Row className="g-4">
        <Col md={5} className="fade-in-up">
          <h1 className="mb-3">{t.title}</h1>
          <p className="lead">{t.lead}</p>
          <p className="mb-4">{t.supportText}</p>
          <ul className="list-unstyled mb-4">
            <li><strong>{t.emailLabel}:</strong> contact@example.com</li>
            <li><strong>{t.phoneLabel}:</strong> +1 (555) 123-4567</li>
            <li><strong>{t.addressLabel}:</strong> 123 Demo Street, React City</li>
            <li><strong>{t.hoursLabel}:</strong> {t.hoursValue}</li>
          </ul>
        </Col>
        <Col md={7} className="fade-in-up delay-1">
          <Card className="shadow-sm">
            <Card.Body>
              <h2 className="h4 mb-3">{t.formTitle}</h2>
              {error && <Alert variant="danger">{error}</Alert>}
              {success && <Alert variant="success">{success}</Alert>}
              <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-3">
                  <Form.Label>{t.nameLabel}</Form.Label>
                  <Form.Control
                    type="text"
                    name="name"
                    value={formData.name}
                    placeholder={t.namePlaceholder}
                    onChange={handleChange}
                  />
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Label>{t.emailLabel}</Form.Label>
                  <Form.Control
                    type="email"
                    name="email"
                    value={formData.email}
                    placeholder={t.formEmailPlaceholder}
                    onChange={handleChange}
                  />
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Label>{t.messageLabel}</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={4}
                    name="message"
                    value={formData.message}
                    placeholder={t.messagePlaceholder}
                    onChange={handleChange}
                  />
                </Form.Group>
                <Button type="submit" variant="primary" className="mt-2">
                  {t.submitLabel}
                </Button>
              </Form>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </div>
  );
}

export default Contact;
