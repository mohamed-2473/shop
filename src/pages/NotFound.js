function NotFound() {
  return (
    <div className="container py-5 text-center">
      <h1 className="display-5 mb-3">404 - Page Not Found</h1>
      <p className="lead">The page you are looking for does not exist or has been moved.</p>
      <a className="btn btn-primary" href="/">Go to Home</a>
    </div>
  );
}

export default NotFound;
