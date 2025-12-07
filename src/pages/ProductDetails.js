import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../api/axios';

function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let isMounted = true;
    setLoading(true);
    api
      .get(`/products/${id}`)
      .then(res => {
        if (isMounted) {
          setProduct(res.data);
          setError('');
        }
      })
      .catch(() => {
        if (isMounted) setError('Failed to load product.');
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });
    return () => {
      isMounted = false;
    };
  }, [id]);

  return (
    <div className="container py-5">
      {loading && <p>Loading product...</p>}
      {error && (
        <div className="alert alert-danger" role="alert">
          {error} <Link to="/products" className="alert-link">Back to Products</Link>
        </div>
      )}
      {!loading && !error && product && (
        <div className="row g-4">
          <div className="col-md-5 text-center">
            <img src={product.image} alt={product.title} style={{ maxHeight: '360px', objectFit: 'contain' }} className="img-fluid p-3 border rounded" />
          </div>
          <div className="col-md-7">
            <h2 className="mb-3">{product.title}</h2>
            <p className="text-muted mb-2">Category: {product.category}</p>
            <p className="lead">{product.description}</p>
            <div className="d-flex align-items-center gap-3 mt-3">
              <span className="badge bg-primary fs-6">${product.price}</span>
              {product.rating && (
                <span className="text-warning">★ {product.rating.rate} ({product.rating.count})</span>
              )}
            </div>
            <div className="mt-4 d-flex gap-2">
              <button className="btn btn-primary" type="button">Add to cart</button>
              <Link to="/products" className="btn btn-outline-secondary">Back to Products</Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ProductDetails;
