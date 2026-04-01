import { Navbar, Nav, Container } from "react-bootstrap";

function Navigation() {
  return (
    <Navbar bg="dark" variant="dark" className="py-3">
      <Container className="d-flex justify-content-between">
        <Navbar.Brand className="fw-bold">
          <span className="text-primary">DEV</span>PORTFOLIO
        </Navbar.Brand>

        <Nav className="flex-row gap-4">
          <Nav.Link href="#">Home</Nav.Link>
          <Nav.Link href="#projects">Projects</Nav.Link>
          <Nav.Link href="#contact">Contact</Nav.Link>
        </Nav>
      </Container>
    </Navbar>
  );
}

export default Navigation;