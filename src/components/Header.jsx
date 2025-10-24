import { Link } from "react-router-dom";
import { Container, Navbar, Nav } from "react-bootstrap";

export default function Header({totalItemsCarrito}) {
  return (
    <Navbar bg="primary" variant="dark" expand="lg">
      <Container>
        <Navbar.Brand as={Link} to="/">
          Talento Tech Store
        </Navbar.Brand>
        <Nav className="me-auto">
          <Nav.Link as={Link} to="/">
            🏠 Home
          </Nav.Link>
          <Nav.Link as={Link} to="/productos">
            🛍️ Productos
          </Nav.Link>
          <Nav.Link as={Link} to="/contacto">
            📧 Contacto
          </Nav.Link>
          <Nav.Link as={Link} to="/carrito">
            🛒Carrito ({totalItemsCarrito})
          </Nav.Link>
        </Nav>
      </Container>
    </Navbar>
  );
}