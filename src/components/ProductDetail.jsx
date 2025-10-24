import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Container, Card, Spinner, Alert, Button, Row, Col } from 'react-bootstrap';

const ProductDetail = ({ onAddToCart }) => {
  const { id } = useParams(); // ID del producto
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      setError(null);
      try {
        // Llamada a la API
        const response = await fetch(`https://fakestoreapi.com/products/${id}`);
        if (!response.ok) {
          throw new Error('Producto no encontrado');
        }
        const data = await response.json();
        setProduct(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <Container className="text-center my-5">
        <Spinner animation="border" variant="info" />
        <p className="mt-2">Cargando detalles del producto...</p>
      </Container>
    );
  }

  if (error) {
    return (
      <Container className="my-5">
        <Alert variant="danger" className="text-center">{error}</Alert>
        <div className="text-center"><Link to="/"><Button variant="secondary">Volver al Catálogo</Button></Link></div>
      </Container>
    );
  }

  return (
    <Container className="my-5">
      <Row>
        <Col md={5}>
            <Card className="shadow-sm p-4 h-100 border-0">
                <Card.Img 
                    variant="top" 
                    src={product.image} 
                    style={{ maxHeight: '400px', objectFit: 'contain' }}
                    className="p-3"
                />
            </Card>
        </Col>
        <Col md={7}>
            <h1 className="display-4 mb-2">{product.title}</h1>
            <p className="text-muted text-uppercase mb-3">{product.category}</p>
            <h2 className="text-success mb-4">${product.price.toFixed(2)}</h2>
            
            <p className="lead">{product.description}</p>
            
            <div className="d-flex align-items-center mt-4">
                <Button 
                    variant="primary" 
                    size="lg"
                    onClick={() => onAddToCart(product)}
                >
                    🛒 Agregar al Carrito
                </Button>
                <Link to="/" className="ms-3">
                    <Button variant="outline-secondary">Volver a Productos</Button>
                </Link>
            </div>
        </Col>
      </Row>
    </Container>
  );
};

export default ProductDetail;