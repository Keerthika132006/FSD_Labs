import { Container, Row, Col, Card, Badge } from "react-bootstrap";

function Projects() {
  return (
    <Container className="py-5" id="projects">

      <h2 className="text-center fw-bold">My Recent Work</h2>
      <p className="text-center text-muted mb-5">
        A showcase of technical skills and creative solutions.
      </p>

      <Row>

        <Col lg={4} md={6} className="mb-4">
          <Card>
            <Card.Img
              variant="top"
              src="https://images.unsplash.com/photo-1556745757-8d76bdb6984b"
            />
            <Card.Body>
              <Badge bg="secondary" className="me-2">React</Badge>
              <Badge bg="secondary" className="me-2">Commerce</Badge>
              <Badge bg="secondary">Node.js</Badge>

              <Card.Title className="mt-2">
                E-Commerce Platform
              </Card.Title>

              <Card.Text>
                A full-featured store with payment gateway integration
                and real-time inventory.
              </Card.Text>

              <a href="#">View Project Details →</a>
            </Card.Body>
          </Card>
        </Col>

        <Col lg={4} md={6} className="mb-4">
          <Card>
            <Card.Img
              variant="top"
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f"
            />
            <Card.Body>
              <Badge bg="secondary" className="me-2">Vue</Badge>
              <Badge bg="secondary" className="me-2">Firebase</Badge>
              <Badge bg="secondary">Collab</Badge>

              <Card.Title className="mt-2">
                Task Management Tool
              </Card.Title>

              <Card.Text>
                A productivity app featuring drag-and-drop tasks
                and team collaboration.
              </Card.Text>

              <a href="#">View Project Details →</a>
            </Card.Body>
          </Card>
        </Col>

        <Col lg={4} md={6} className="mb-4">
          <Card>
            <Card.Img
              variant="top"
              src="https://images.unsplash.com/photo-1500673922987-e212871fec22"
            />
            <Card.Body>
              <Badge bg="secondary" className="me-2">API</Badge>
              <Badge bg="secondary" className="me-2">Charts</Badge>
              <Badge bg="secondary">UI Kit</Badge>

              <Card.Title className="mt-2">
                Weather Dashboard
              </Card.Title>

              <Card.Text>
                Visualizes global weather data with dynamic charts
                and geolocation support.
              </Card.Text>

              <a href="#">View Project Details →</a>
            </Card.Body>
          </Card>
        </Col>

      </Row>
    </Container>
  );
}

export default Projects;