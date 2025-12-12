// ai-robotics-frontend/src/components/AboutUsSection.js

import React from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import { LightbulbFill, Robot, PeopleFill, GearFill } from 'react-bootstrap-icons'; // Example icons
import journeyImage from '../assets/generative-ai.jpg';

const AboutUsSection = ({ onShowLogin }) => {
  return (
    <section id="about" className="py-5 bg-light text-dark"> {/* Changed background to light for contrast */}
      <Container>
        <h2 className="text-center display-4 fw-bold mb-5 text-primary"> {/* Changed text color to primary for contrast */}
          About <span className="text-info">AI Robotics</span>
        </h2>
        <p className="lead text-center mb-5 px-lg-5">
          At AI Robotics, we are a team of visionary engineers, scientists, and innovators dedicated to pushing the boundaries of Artificial Intelligence and Robotics. Our mission is to create intelligent solutions that not only solve complex challenges but also empower businesses and individuals to thrive in a rapidly evolving technological landscape.
        </p>

        {/* Core Values Section */}
        <Row className="justify-content-center text-center mb-5 g-4">
          <Col md={4}>
            <Card className="h-100 shadow-sm border-0 transform-on-hover"> {/* Added shadow and hover effect */}
              <Card.Body className="p-4">
                <LightbulbFill size={50} className="text-info mb-3" /> {/* Icon */}
                <Card.Title className="h5 fw-bold mb-3">Innovation at Core</Card.Title>
                <Card.Text>
                  We constantly explore new frontiers in AI and robotics, fostering a culture of relentless innovation to deliver cutting-edge solutions.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
          <Col md={4}>
            <Card className="h-100 shadow-sm border-0 transform-on-hover">
              <Card.Body className="p-4">
                <Robot size={50} className="text-info mb-3" /> {/* Icon */}
                <Card.Title className="h5 fw-bold mb-3">Excellence in Engineering</Card.Title>
                <Card.Text>
                  Our solutions are built with precision, reliability, and scalability in mind, ensuring robust performance and long-term value.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
          <Col md={4}>
            <Card className="h-100 shadow-sm border-0 transform-on-hover">
              <Card.Body className="p-4">
                <PeopleFill size={50} className="text-info mb-3" /> {/* Icon */}
                <Card.Title className="h5 fw-bold mb-3">Client-Centric Approach</Card.Title>
                <Card.Text>
                  We partner closely with our clients, understanding their unique needs to deliver tailored AI and robotics solutions that drive success.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        {/* Our Journey Section */}
        <Row className="align-items-center mb-5">
          <Col md={6} className="mb-4 mb-md-0">
            <img
              src={journeyImage} // Placeholder image
              alt="Our Journey"
              className="img-fluid rounded shadow-lg"
              style={{ maxWidth: '100%', width: '700px', height: 'auto' }}
            />
          </Col>
          <Col md={6}>
            <h3 className="h2 fw-bold mb-4 text-primary">Our Journey & Vision</h3>
            <p className="mb-3">
              Founded in [2020], AI Robotics began with a clear vision: to democratize advanced AI and robotic technologies. We believe these tools should be accessible and beneficial to all sectors, from manufacturing to healthcare, and beyond.
            </p>
            <p className="mb-3">
              Our journey has been marked by continuous learning, groundbreaking research, and successful deployments across various industries. We are committed to ethical AI development, ensuring our innovations contribute positively to society.
            </p>
            <p>
              We envision a future where intelligent systems seamlessly integrate into daily operations, enhancing human potential and creating new possibilities for growth and discovery.
            </p>
          </Col>
        </Row>

        {/* Call to Action for Login/Register */}
        <Row className="justify-content-center mt-5">
          <Col md={8} className="text-center">
            <Card className="bg-primary text-white border-0 shadow-lg p-4"> {/* Changed card background */}
              <Card.Body>
                <h3 className="h3 fw-bold mb-3">Ready to Explore More?</h3>
                <p className="lead mb-4">
                  Sign in or register to unlock exclusive content, detailed case studies, and advanced features.
                </p>
                <Button variant="info" size="lg" className="fw-bold py-3 px-5 rounded-pill" onClick={onShowLogin}>
                  Sign In / Register to Explore More
                </Button>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
      {/* Custom CSS for hover effect */}
      <style jsx>{`
        .transform-on-hover {
          transition: transform 0.3s ease-in-out, box-shadow 0.3s ease-in-out;
        }
        .transform-on-hover:hover {
          transform: translateY(-10px);
          box-shadow: 0 10px 20px rgba(0, 0, 0, 0.2);
        }
      `}</style>
    </section>
  );
};

export default AboutUsSection;
