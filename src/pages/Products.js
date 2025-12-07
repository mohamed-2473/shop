import { useEffect, useState, useMemo } from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { Form, InputGroup, Pagination } from 'react-bootstrap';
import api from '../api/axios';

function Products() {
  const [products, setProducts] = useState([]);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('default');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(12);
  const loading = useSelector((state) => state.productsLoading);

  useEffect(() => {
    let isMounted = true;
    api
      .get('/products')
      .then(res => {
        if (isMounted) {
          setProducts(res.data || []);
          setError('');
        }
      })
      .catch(err => {
        if (isMounted) setError('Failed to load products.');
      });
    return () => {
      isMounted = false;
    };
  }, []);

  // Get unique categories
  const categories = useMemo(() => {
    const uniqueCategories = [...new Set(products.map(p => p.category))];
    return uniqueCategories.sort();
  }, [products]);

  // Filter and sort products
  const filteredAndSortedProducts = useMemo(() => {
    let filtered = products;

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(p =>
        p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.description?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Category filter
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(p => p.category === selectedCategory);
    }

    // Sorting
    let sorted = [...filtered];
    switch (sortBy) {
      case 'price-low':
        sorted.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        sorted.sort((a, b) => b.price - a.price);
        break;
      case 'title-asc':
        sorted.sort((a, b) => a.title.localeCompare(b.title));
        break;
      case 'title-desc':
        sorted.sort((a, b) => b.title.localeCompare(a.title));
        break;
      case 'rating':
        sorted.sort((a, b) => (b.rating?.rate || 0) - (a.rating?.rate || 0));
        break;
      default:
        // Keep original order
        break;
    }

    return sorted;
  }, [products, searchTerm, selectedCategory, sortBy]);

  // Pagination
  const totalPages = Math.ceil(filteredAndSortedProducts.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedProducts = filteredAndSortedProducts.slice(startIndex, endIndex);

  // Reset to first page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, selectedCategory, sortBy]);

  return (
    <div className="container py-5">
      <h1 className="mb-4">Products</h1>

      {/* Search, Filter, and Sort Controls */}
      {!loading && !error && (
        <div className="mb-4">
          <div className="row g-3 mb-3">
            {/* Search */}
            <div className="col-md-6">
              <InputGroup>
                <InputGroup.Text>🔍</InputGroup.Text>
                <Form.Control
                  type="text"
                  placeholder="Search products..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </InputGroup>
            </div>

            {/* Category Filter */}
            <div className="col-md-3">
              <Form.Select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
              >
                <option value="all">All Categories</option>
                {categories.map(category => (
                  <option key={category} value={category}>
                    {category.charAt(0).toUpperCase() + category.slice(1)}
                  </option>
                ))}
              </Form.Select>
            </div>

            {/* Sort */}
            <div className="col-md-3">
              <Form.Select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="default">Default</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="title-asc">Title: A to Z</option>
                <option value="title-desc">Title: Z to A</option>
                <option value="rating">Highest Rated</option>
              </Form.Select>
            </div>
          </div>

          {/* Results count */}
          <div className="text-muted mb-3">
            Showing {paginatedProducts.length} of {filteredAndSortedProducts.length} products
          </div>
        </div>
      )}

      {loading && (
        <div
          className="d-flex justify-content-center align-items-center"
          style={{ minHeight: '40vh' }}
        >
          <div className="spinner-border text-primary" role="status" aria-hidden="true"></div>
          <span className="ms-2">Loading products...</span>
        </div>
      )}
      {error && <div className="alert alert-danger" role="alert">{error}</div>}
      {!loading && !error && (
        <>
          {paginatedProducts.length === 0 ? (
            <div className="alert alert-info" role="alert">
              No products found matching your criteria.
            </div>
          ) : (
            <>
              <div className="row g-4">
                {paginatedProducts.map(p => (
                  <div className="col-md-3" key={p.id}>
                    <div className="card h-100">
                      <img src={p.image} alt={p.title} className="card-img-top p-3" style={{ height: '200px', objectFit: 'contain' }} />
                      <div className="card-body d-flex flex-column">
                        <h6 className="card-title" title={p.title} style={{ minHeight: '3rem' }}>{p.title}</h6>
                        {p.rating && (
                          <div className="mb-2">
                            <span className="text-warning">★ {p.rating.rate}</span>
                            <span className="text-muted small ms-1">({p.rating.count})</span>
                          </div>
                        )}
                        <div className="d-flex justify-content-between align-items-center mt-auto">
                          <span className="badge bg-primary">${p.price}</span>
                          <Link className="btn btn-outline-primary btn-sm" to={`/products/${p.id}`}>Details</Link>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="d-flex justify-content-center mt-4">
                  <Pagination>
                    <Pagination.First
                      onClick={() => setCurrentPage(1)}
                      disabled={currentPage === 1}
                    />
                    <Pagination.Prev
                      onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                      disabled={currentPage === 1}
                    />
                    {[...Array(totalPages)].map((_, index) => {
                      const page = index + 1;
                      // Show first page, last page, current page, and pages around current
                      if (
                        page === 1 ||
                        page === totalPages ||
                        (page >= currentPage - 1 && page <= currentPage + 1)
                      ) {
                        return (
                          <Pagination.Item
                            key={page}
                            active={page === currentPage}
                            onClick={() => setCurrentPage(page)}
                          >
                            {page}
                          </Pagination.Item>
                        );
                      } else if (
                        page === currentPage - 2 ||
                        page === currentPage + 2
                      ) {
                        return <Pagination.Ellipsis key={page} />;
                      }
                      return null;
                    })}
                    <Pagination.Next
                      onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                      disabled={currentPage === totalPages}
                    />
                    <Pagination.Last
                      onClick={() => setCurrentPage(totalPages)}
                      disabled={currentPage === totalPages}
                    />
                  </Pagination>
                </div>
              )}
            </>
          )}
        </>
      )}
    </div>
  );
}

export default Products;
