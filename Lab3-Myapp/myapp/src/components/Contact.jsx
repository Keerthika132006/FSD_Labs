import { Container, Form, Button } from "react-bootstrap";

function Contact() {
  return (
    <Container className="py-5" id="contact">

      <div className="mx-auto" style={{ maxWidth: "500px" }}>
        <h3 className="text-center fw-bold">Get In Touch</h3>
        <p className="text-center text-muted">
          Have a project in mind? Let's talk.
        </p>

        <Form>

          <Form.Group className="mb-3">
            <Form.Label>Full Name</Form.Label>
            <Form.Control
              type="text"
              placeholder="Enter your name"
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Email Address</Form.Label>
            <Form.Control
              type="email"
              placeholder="name@example.com"
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Your Message</Form.Label>
            <Form.Control
              as="textarea"
              rows={3}
              placeholder="How can I help you?"
            />
          </Form.Group>

          <Button variant="primary" className="w-100">
            Send Message
          </Button>

        </Form>
      </div>

    </Container>
  );
}

export default Contact;