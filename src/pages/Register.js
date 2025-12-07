import React, { useState } from 'react';
import { Container, Card, Form, Button, Alert, Spinner, InputGroup } from 'react-bootstrap';
import { useNavigate, Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { useAuth } from '../context/AuthContext';
import translations from '../i18n/translations';

function Register() {
  const language = useSelector((state) => state.language);
  const t = translations[language]?.auth || translations.en.auth;
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!formData.name || !formData.email || !formData.password || !formData.confirmPassword) {
      setError(t.registerErrorAllRequired);
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError(t.registerErrorMismatch);
      return;
    }

    if (formData.password.length < 6) {
      setError(t.registerErrorShort);
      return;
    }

    setLoading(true);

    try {
      // Check if user already exists
      const existingUsers = JSON.parse(localStorage.getItem('users') || '[]');
      const userExists = existingUsers.find(user => user.email === formData.email);

      if (userExists) {
        setError(t.registerErrorExists);
        setLoading(false);
        return;
      }

      // Register user
      register(formData.name, formData.email, formData.password);
      navigate('/login');
    } catch (err) {
      setError(t.registerErrorGeneric);
      setLoading(false);
    }
  };

  return (
    <Container className="d-flex justify-content-center align-items-center" style={{ minHeight: 'calc(100vh - 200px)' }}>
      <Card style={{ width: '100%', maxWidth: '400px' }} className="shadow">
        <Card.Body>
          <Card.Title className="text-center mb-4">
            <h2>{t.registerTitle}</h2>
          </Card.Title>

          {error && <Alert variant="danger">{error}</Alert>}

          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>{t.registerNameLabel}</Form.Label>
              <Form.Control
                type="text"
                name="name"
                placeholder={t.registerNamePlaceholder}
                value={formData.name}
                onChange={handleChange}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>{t.registerEmailLabel}</Form.Label>
              <Form.Control
                type="email"
                name="email"
                placeholder={t.registerEmailPlaceholder}
                value={formData.email}
                onChange={handleChange}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>{t.registerPasswordLabel}</Form.Label>
              <InputGroup>
                <Form.Control
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  placeholder={t.registerPasswordPlaceholder}
                  value={formData.password}
                  onChange={handleChange}
                  required
                />
                <Button
                  variant="outline-secondary"
                  onClick={() => setShowPassword(!showPassword)}
                  type="button"
                  style={{ borderLeft: 'none' }}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? (
                    <span>👁️</span>
                  ) : (
                    <span>👁️‍🗨️</span>
                  )}
                </Button>
              </InputGroup>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>{t.registerConfirmPasswordLabel}</Form.Label>
              <InputGroup>
                <Form.Control
                  type={showConfirmPassword ? 'text' : 'password'}
                  name="confirmPassword"
                  placeholder={t.registerConfirmPasswordPlaceholder}
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  required
                />
                <Button
                  variant="outline-secondary"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  type="button"
                  style={{ borderLeft: 'none' }}
                  aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
                >
                  {showConfirmPassword ? (
                    <span>👁️</span>
                  ) : (
                    <span>👁️‍🗨️</span>
                  )}
                </Button>
              </InputGroup>
            </Form.Group>

            <Button
              variant="primary"
              type="submit"
              className="w-100 mb-3"
              disabled={loading}
            >
              {loading ? (
                <>
                  <Spinner
                    as="span"
                    animation="border"
                    size="sm"
                    role="status"
                    aria-hidden="true"
                    className="me-2"
                  />
                  {t.registering}
                </>
              ) : (
                t.registerTitle
              )}
            </Button>

            <div className="text-center">
              <span className="text-muted">{t.registerHaveAccount}</span>
              <Link to="/login">{t.registerGoLogin}</Link>
            </div>
          </Form>
        </Card.Body>
      </Card>
    </Container>
  );
}

export default Register;

