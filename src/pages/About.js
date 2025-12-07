import { useSelector } from 'react-redux';
import { Row, Col, Card } from 'react-bootstrap';
import translations from '../i18n/translations';

function About() {
  const language = useSelector((state) => state.language);
  const t = translations[language]?.about || translations.en.about;

  return (
    <div className="container py-5">
      <div className="mb-5 text-center fade-in-up">
        <h1 className="mb-3">{t.title}</h1>
        <p className="lead mb-2">{t.lead}</p>
        <p className="text-muted mb-0">{t.body}</p>
      </div>

      <Row className="g-4">
        <Col md={4}>
          <Card className="h-100 shadow-sm about-card fade-in-up">
            <Card.Body>
              <h3 className="h5 mb-3">{t.visionTitle}</h3>
              <p className="text-muted mb-0">{t.visionBody}</p>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4}>
          <Card className="h-100 shadow-sm about-card fade-in-up delay-1">
            <Card.Body>
              <h3 className="h5 mb-3">{t.missionTitle}</h3>
              <p className="text-muted mb-0">{t.missionBody}</p>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4}>
          <Card className="h-100 shadow-sm about-card fade-in-up delay-2">
            <Card.Body>
              <h3 className="h5 mb-3">{t.valuesTitle}</h3>
              <ul className="text-muted mb-0 ps-3">
                {t.valuesList?.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </div>
  );
}

export default About;
