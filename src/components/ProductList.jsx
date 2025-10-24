import { useState, useEffect } from 'react';
import { Container, Row, Col, Alert, Spinner } from 'react-bootstrap';
import ProductCard from './ProductCard';

// API que usaremos
const API_URL = 'https://fakestoreapi.com/products?limit=10';

function ProductList ({onAddToCart}) {
  
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true); // Estado de carga
  const [error, setError] = useState(null);    // Estado de error

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch(API_URL);
        if (!response.ok) {
          throw new Error(`Error al cargar datos: ${response.statusText}`);
        }
        const data = await response.json();
        setProducts(data);
      } catch (err) {
        // Manejo de errores
        setError('No se puedo cargar los productos. Por favor, intente de nuevo más tarde.');
        console.error("Fetch error:", err);
      } finally {
        // Finalizamos el estado de carga
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  

  if (loading) {
    // Mostrar estado de carga
    return (
      <Container className="text-center my-5">
        <Spinner animation="border" variant="primary" />
        <p className="mt-2">Cargando productos...</p>
      </Container>
    );
  }

  if (error) {
    // Mostrar estado de error
    return (
      <Container className="my-5">
        <Alert variant="danger" className="text-center">
          {error}
        </Alert>
      </Container>
    );
  }

  return (
    <Container className="my-5">
      <h1 className="text-center mb-4 text-primary">🛍️ Catalogo de productos</h1>
      
      <Row>
        <Col md={12} className="order-md-1">
          <Row xs={1} md={2} lg={3} className="g-4">
            {products.map(product => (
              <Col key={product.id}>
                <ProductCard 
                  product={product} 
                  onAddToCart={onAddToCart} 
                />
              </Col>
            ))}
          </Row>
        </Col>
      </Row>
    </Container>
  );
};

export default ProductList;