import { Card, ListGroup, Button, Row, Col } from 'react-bootstrap';

const ShoppingCart = ({ cart, onRemove, onIncrement }) => {
  // Calculo el total
  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const totalItems = cart.reduce((count, item) => count + item.quantity, 0);

  return (
    <>
      <h1 className="mb-4 text-center text-primary">🛒 Mi Carrito</h1>
      <Row className="justify-content-center">
        <Col md={12}>
          <Card className="shadow-lg border-primary">
            <Card.Header as="h5" className="bg-primary text-white">
              Resumen de Compra ({totalItems} items)
            </Card.Header>
            <ListGroup variant="flush">
              {cart.length === 0 ? (
                <ListGroup.Item className="text-center text-muted py-4">
                  Tu carrito está vacío. ¡Añadí algo!
                </ListGroup.Item>
              ) : (
                cart.map((item) => (
                  <ListGroup.Item key={item.id} className="py-3">
                    <Row className="align-items-center">
                      
                      <Col xs={3} className="text-center">
                        <img 
                          src={item.image} 
                          alt={item.title} 
                          style={{ width: '50px', height: '50px', objectFit: 'contain' }}
                          className="border rounded"
                        />
                      </Col>

                      <Col xs={5} className="text-truncate">
                        <strong className="d-block">{item.title}</strong>
                        <div className="small text-muted">
                          ${item.price.toFixed(2)} c/u
                        </div>
                        <div className="small text-dark fw-bold mt-1">
                          Subtotal: ${(item.price * item.quantity).toFixed(2)}
                        </div>
                      </Col>

                      <Col xs={4} className="d-flex justify-content-end align-items-center">
                        <Button 
                          variant="outline-danger" 
                          size="sm" 
                          onClick={() => onRemove(item.id)}
                          className="me-2"
                        >
                          -
                        </Button>
                        <span className="fw-bold me-2">{item.quantity}</span>
                        <Button 
                            variant="outline-success" 
                            size="sm" 
                            onClick={() => onIncrement(item.id)}
                        >
                            +
                        </Button>
                      </Col>
                    </Row>
                  </ListGroup.Item>
                ))
              )}
            </ListGroup>
            <Card.Footer className="fw-bold d-flex justify-content-between">
              <span>Total:</span>
              <span className="text-success fs-5">${total.toFixed(2)}</span>
            </Card.Footer>
          </Card>
        </Col>
      </Row>
    </>
  );
};

export default ShoppingCart;