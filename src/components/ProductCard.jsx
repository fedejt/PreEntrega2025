import { Card, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';

function ProductCard ({ product, onAddToCart }) {
  return (
    <Card className="h-100 shadow-sm border-0">
      <Link to={`/product/${product.id}`} className="text-decoration-none text-dark">
      <div style={{ height: '200px', overflow: 'hidden' }} className="p-3 text-center">
        <Card.Img 
          variant="top" 
          src={product.image} 
          style={{ maxHeight: '100%', maxWidth: '100%', objectFit: 'contain' }}
        />
      </div>
      </Link>
      <Card.Body className="d-flex flex-column">
        <Card.Title className="fs-6 mb-1">{product.title}</Card.Title>
        <Card.Text className="text-muted small mb-2 text-capitalize">
          {product.category}
        </Card.Text>
        <div className="mt-auto">
            <Card.Subtitle className="mb-3 text-dark fw-bold">${product.price.toFixed(2)}</Card.Subtitle>
        
            <Button 
              variant="success" 
              className="w-100"
              onClick={() => onAddToCart(product)}
            >
              ➕ Agregar
            </Button>
        </div>
      </Card.Body>
    </Card>
  );
};

export default ProductCard;