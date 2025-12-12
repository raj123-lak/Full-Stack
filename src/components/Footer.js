import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';

const Footer = () => {
  return (
    <footer id="contact" className="py-5 bg-secondary text-white">
      <Container className="text-center">
        <h3 className="display-5 fw-bold mb-4 text-info">Get in Touch</h3>
        <p className="lead mb-5 mx-auto opacity-90" style={{ maxWidth: '700px' }}>
          Ready to transform your business with AI and Robotics? Contact us today for a consultation.
        </p>

        <Row className="justify-content-center text-center mb-5 gy-4">
          <Col xs={12} md={4}>
            <p className="h5 fw-bold mb-2">Email Us:</p>
            <a href="mailto:info@airobotics.com" className="text-white opacity-75 hover-text-info text-break">info@airobotics.com</a>
          </Col>
          <Col xs={12} md={4}>
            <p className="h5 fw-bold mb-2">Call Us:</p>
            <a href="tel:+919876543210" className="text-white opacity-75 hover-text-info">+91-98765-43210</a>
          </Col>
          <Col xs={12} md={4}>
            <p className="h5 fw-bold mb-2">Location:</p>
            <p className="opacity-75">Bengaluru, Karnataka, India</p>
          </Col>
        </Row>

        <hr className="bg-dark my-5" />

        <p className="text-muted small mb-0">&copy; {new Date().getFullYear()} AI & Robotics Innovations. All rights reserved.</p>
      </Container>
    </footer>
  );
};

export default Footer;