import React, { useState } from 'react';
import { Container, Row, Col, Card, Form, Button, Alert } from 'react-bootstrap';
import axios from 'axios'; // Import axios for API calls

// Ensure this matches your backend's new port and contact route
const API_CONTACT_URL = 'http://localhost:5001/api/contact';

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [status, setStatus] = useState(null); // 'success', 'error', or null
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus(null); // Reset status
    setErrorMessage(''); // Clear previous error messages

    try {
      const res = await axios.post(API_CONTACT_URL, formData, {
        withCredentials: true, // Important for CORS if backend uses credentials
      });
      setStatus('success');
      setFormData({ name: '', email: '', message: '' }); // Clear form
      console.log('Contact form submitted successfully:', res.data);
    } catch (err) {
      setStatus('error');
      console.error('Contact form submission error:', err.response ? err.response.data : err.message);
      setErrorMessage(err.response?.data?.message || 'Failed to send message. Please try again.');
    }
  };

  return (
    <section id="contact" className="py-5 bg-dark text-white">
      <Container>
        <h2 className="text-center display-4 fw-bold mb-4 text-info">Contact Us</h2> {/* Refined heading */}
        <p className="lead text-center mb-5 px-lg-5"> {/* Added introductory paragraph */}
          We're always eager to connect with innovators, partners, and clients. Whether you have a question about our AI and robotics solutions, need support, or just want to explore possibilities, feel free to reach out. Our team is ready to assist you.
        </p>

        <Row className="justify-content-center g-4">
          {/* Contact Form Column - Now takes up more space */}
          <Col md={8} lg={8}> {/* Adjusted column size */}
            <Card className="h-100 bg-secondary text-white border-0 shadow-lg p-4">
              <Card.Body>
                <Card.Title className="h4 mb-4 text-info">Send Us a Message</Card.Title>
                <Form onSubmit={handleSubmit}>
                  {status === 'success' && (
                    <Alert variant="success" className="mb-3">
                      Message sent successfully! We will get back to you soon.
                    </Alert>
                  )}
                  {status === 'error' && (
                    <Alert variant="danger" className="mb-3">
                      {errorMessage}
                    </Alert>
                  )}

                  <Form.Group className="mb-3" controlId="contactName">
                    <Form.Label>Your Name</Form.Label>
                    <Form.Control
                      type="text"
                      placeholder="Enter your name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="bg-dark text-white border-dark"
                    />
                  </Form.Group>
                  <Form.Group className="mb-3" controlId="contactEmail">
                    <Form.Label>Email address</Form.Label>
                    <Form.Control
                      type="email"
                      placeholder="Enter your email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="bg-dark text-white border-dark"
                    />
                  </Form.Group>
                  <Form.Group className="mb-3" controlId="contactMessage">
                    <Form.Label>Your Message</Form.Label>
                    <Form.Control
                      as="textarea"
                      rows={5}
                      placeholder="Type your message here..."
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      className="bg-dark text-white border-dark"
                    />
                  </Form.Group>
                  <Button variant="info" type="submit" className="w-100 mt-3">
                    Send Message
                  </Button>
                </Form>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default ContactSection;
