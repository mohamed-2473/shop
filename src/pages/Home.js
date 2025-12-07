import { useEffect, useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Carousel, Card, Container, Row, Col } from 'react-bootstrap';
import { useSelector } from 'react-redux';
import api from '../api/axios';
import translations from '../i18n/translations';

function Home() {
  const language = useSelector((state) => state.language);
  const tHome = translations[language]?.home || translations.en.home;
  const stats = tHome.stats.map((s, index) => ({
    ...s,
    number: [1000, 50, 4.8, 24][index],
  }));
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [animatedStats, setAnimatedStats] = useState([0, 0, 0, 0]);
  const statsRef = useRef(null);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    let isMounted = true;
    // Fetch some products for the carousel
    api
      .get('/products?limit=5')
      .then(res => {
        if (isMounted) {
          setFeaturedProducts(res.data || []);
        }
      })
      .catch(err => {
        console.error('Failed to load featured products:', err);
      });
    return () => {
      isMounted = false;
    };
  }, []);

  // Animate stats when scrolling into view
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimatedRef.current) {
            hasAnimatedRef.current = true;
            stats.forEach((stat, index) => {
              const duration = 2000; // 2 seconds
              const steps = 60;
              const increment = stat.number / steps;
              const stepDuration = duration / steps;
              let current = 0;

              const timer = setInterval(() => {
                current += increment;
                if (current >= stat.number) {
                  current = stat.number;
                  clearInterval(timer);
                }
                setAnimatedStats((prev) => {
                  const newStats = [...prev];
                  newStats[index] = current;
                  return newStats;
                });
              }, stepDuration);
            });
            observer.disconnect();
          }
        });
      },
      { threshold: 0.3 }
    );

    if (statsRef.current) {
      observer.observe(statsRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'Regular Customer',
      image: 'https://i.pravatar.cc/150?img=1',
      text: 'Amazing shopping experience! The product quality is outstanding and delivery was super fast. Highly recommended!',
      rating: 5,
    },
    {
      name: 'Michael Chen',
      role: 'Tech Enthusiast',
      image: 'https://i.pravatar.cc/150?img=2',
      text: 'Best online store I\'ve ever used. Great prices, excellent customer service, and the search functionality is fantastic!',
      rating: 5,
    },
    {
      name: 'Emily Rodriguez',
      role: 'Fashion Lover',
      image: 'https://i.pravatar.cc/150?img=3',
      text: 'Love the variety of products and how easy it is to find what I need. The filtering and sorting features are a game-changer!',
      rating: 5,
    },
    {
      name: 'David Thompson',
      role: 'Business Owner',
      image: 'https://i.pravatar.cc/150?img=4',
      text: 'Professional service and reliable delivery. The user interface is clean and intuitive. Will definitely shop again!',
      rating: 5,
    },
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="hero-section">
        <div className="container">
          <div className="row align-items-center min-vh-50">
            <div className="col-lg-6">
              <h1 className="display-3 fw-bold mb-4 hero-title">
                {tHome.heroTitle}
              </h1>
              <p className="lead mb-4 hero-subtitle">
                {tHome.heroSubtitle}
              </p>
              <div className="d-flex flex-wrap gap-3">
                <Link to="/products" className="btn btn-primary btn-lg px-4">
                  {tHome.heroPrimaryCta}
                </Link>
                <Link to="/about" className="btn btn-outline-primary btn-lg px-4">
                  {tHome.heroSecondaryCta}
                </Link>
              </div>
            </div>
            <div className="col-lg-6 text-center mt-4 mt-lg-0">
              <div className="hero-image-wrapper">
                <div className="hero-icon">🛍️</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section py-5" ref={statsRef}>
        <div className="container">
          <Row className="g-4">
            {stats.map((stat, index) => (
              <Col md={3} sm={6} key={index}>
                <Card className="text-center h-100 stat-card border-0 shadow-sm">
                  <Card.Body className="py-4">
                    <div className="stat-icon mb-3">{stat.icon}</div>
                    <h2 className="fw-bold text-primary mb-2">
                      {stat.suffix === '/7' 
                        ? `${Math.round(animatedStats[index])}${stat.suffix}`
                        : stat.suffix === '+'
                        ? `${Math.round(animatedStats[index])}${stat.suffix}`
                        : stat.suffix === 'K+'
                        ? `${Math.round(animatedStats[index])}${stat.suffix}`
                        : animatedStats[index].toFixed(1)}
                    </h2>
                    <p className="text-muted mb-0">{stat.label}</p>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </div>
      </section>

      {/* Featured Products Carousel */}
      <section className="carousel-section py-5 bg-light">
        <Container>
          <div className="text-center mb-5">
            <h2 className="display-5 fw-bold mb-3">{tHome.featuredTitle}</h2>
            <p className="text-muted">{tHome.testimonialsSubtitle}</p>
          </div>
          {featuredProducts.length > 0 && (
            <Carousel fade controls className="featured-carousel">
              {featuredProducts.map((product, index) => (
                <Carousel.Item key={product.id || index}>
                  <div className="carousel-content">
                    <Row className="align-items-center">
                      <Col md={6}>
                        <div className="carousel-image-wrapper">
                          <img
                            src={product.image}
                            alt={product.title}
                            className="carousel-image"
                          />
                        </div>
                      </Col>
                      <Col md={6}>
                        <div className="carousel-text">
                          <h3 className="mb-3">{product.title}</h3>
                          <p className="text-muted mb-3">
                            {product.description?.substring(0, 150)}...
                          </p>
                          <div className="d-flex align-items-center gap-3 mb-4">
                            <span className="badge bg-primary fs-5">${product.price}</span>
                            {product.rating && (
                              <span className="text-warning fs-5">
                                ★ {product.rating.rate} ({product.rating.count})
                              </span>
                            )}
                          </div>
                          <Link
                            to={`/products/${product.id}`}
                            className="btn btn-primary btn-lg"
                          >
                            View Details
                          </Link>
                        </div>
                      </Col>
                    </Row>
                  </div>
                </Carousel.Item>
              ))}
            </Carousel>
          )}
        </Container>
      </section>

      {/* Features Section */}
      <section className="features-section py-5">
        <Container>
          <div className="text-center mb-5">
            <h2 className="display-5 fw-bold mb-3">{tHome.featuresTitle}</h2>
            <p className="text-muted">{tHome.testimonialsSubtitle}</p>
          </div>
          <Row className="g-4">
            <Col md={4}>
              <Card className="h-100 feature-card border-0 shadow-sm">
                <Card.Body className="p-4">
                  <div className="feature-icon mb-3">
                    <span className="fs-1">⚡</span>
                  </div>
                  <h5 className="card-title fw-bold">Fast Delivery</h5>
                  <p className="card-text text-muted">
                    {tHome.featureFastText}
                  </p>
                </Card.Body>
              </Card>
            </Col>
            <Col md={4}>
              <Card className="h-100 feature-card border-0 shadow-sm">
                <Card.Body className="p-4">
                  <div className="feature-icon mb-3">
                    <span className="fs-1">🔒</span>
                  </div>
                  <h5 className="card-title fw-bold">Secure Shopping</h5>
                  <p className="card-text text-muted">
                    {tHome.featureSecureText}
                  </p>
                </Card.Body>
              </Card>
            </Col>
            <Col md={4}>
              <Card className="h-100 feature-card border-0 shadow-sm">
                <Card.Body className="p-4">
                  <div className="feature-icon mb-3">
                    <span className="fs-1">🎯</span>
                  </div>
                  <h5 className="card-title fw-bold">Easy Search</h5>
                  <p className="card-text text-muted">
                    {tHome.featureSearchText}
                  </p>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials-section py-5 bg-light">
        <Container>
          <div className="text-center mb-5">
            <h2 className="display-5 fw-bold mb-3">{tHome.testimonialsTitle}</h2>
            <p className="text-muted">{tHome.testimonialsSubtitle}</p>
          </div>
          <Row className="g-4">
            {testimonials.map((testimonial, index) => (
              <Col md={6} lg={3} key={index}>
                <Card className="h-100 testimonial-card border-0 shadow-sm">
                  <Card.Body className="p-4">
                    <div className="d-flex align-items-center mb-3">
                      <img
                        src={testimonial.image}
                        alt={testimonial.name}
                        className="testimonial-avatar me-3"
                      />
                      <div>
                        <h6 className="mb-0 fw-bold">{testimonial.name}</h6>
                        <small className="text-muted">{testimonial.role}</small>
                      </div>
                    </div>
                    <div className="mb-3">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <span key={i} className="text-warning">★</span>
                      ))}
                    </div>
                    <p className="text-muted mb-0">"{testimonial.text}"</p>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* CTA Section */}
      <section className="cta-section py-5">
        <Container>
          <Card className="border-0 shadow-lg cta-card">
            <Card.Body className="p-5 text-center">
              <h2 className="display-6 fw-bold mb-3">{tHome.ctaTitle}</h2>
              <p className="lead text-muted mb-4">
                {tHome.ctaText}
              </p>
              <div className="d-flex justify-content-center gap-3 flex-wrap">
                <Link to="/products" className="btn btn-primary btn-lg px-5">
                  {tHome.ctaBrowse}
                </Link>
                <Link to="/register" className="btn btn-outline-primary btn-lg px-5">
                  {tHome.ctaRegister}
                </Link>
              </div>
            </Card.Body>
          </Card>
        </Container>
      </section>
    </>
  );
}

export default Home;
