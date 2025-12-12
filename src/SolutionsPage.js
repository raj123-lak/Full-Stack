// ai-robotics-frontend/src/SolutionsPage.js

import React from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';

const SolutionsPage = ({ onGoHome }) => {
  return (
    <div className="bg-dark text-white py-5" style={{ minHeight: '100vh' }}>
      <Container className="text-center">
        <h1 className="display-4 fw-bold mb-5 text-info">Our Innovative AI & Robotics Solutions</h1>
        <p className="lead mb-5">
          At AI Robotics, we are at the forefront of developing groundbreaking solutions that harness the power of artificial intelligence and advanced robotics. Our aim is to revolutionize industries, enhance efficiency, and improve quality of life through intelligent automation and data-driven insights.
        </p>

        {/* Section 1: Core AI Solutions */}
        <h2 className="text-center text-info mb-4">Core AI Capabilities</h2>
        <Row className="justify-content-center g-4 mb-5">
          <Col md={6} lg={4}>
            <Card className="h-100 bg-secondary text-white border-0 shadow-lg p-3">
              <Card.Body>
                <Card.Title className="h4 text-info mb-3">Advanced Machine Learning</Card.Title>
                <Card.Text>
                  Our expertise spans across various machine learning paradigms, including deep learning, reinforcement learning, and natural language processing. We build custom models for predictive analytics, pattern recognition, and complex decision-making, enabling systems to learn and adapt autonomously.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
          <Col md={6} lg={4}>
            <Card className="h-100 bg-secondary text-white border-0 shadow-lg p-3">
              <Card.Body>
                <Card.Title className="h4 text-info mb-3">Computer Vision & Perception</Card.Title>
                <Card.Text>
                  We develop sophisticated computer vision systems that allow machines to "see" and interpret visual information from their environment. This is critical for applications like autonomous navigation, quality inspection, facial recognition, and augmented reality, providing robots with a deeper understanding of their surroundings.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
          <Col md={6} lg={4}>
            <Card className="h-100 bg-secondary text-white border-0 shadow-lg p-3">
              <Card.Body>
                <Card.Title className="h4 text-info mb-3">Natural Language Processing (NLP)</Card.Title>
                <Card.Text>
                  Our NLP solutions enable machines to understand, interpret, and generate human language. This powers intelligent chatbots, sentiment analysis tools, automated content generation, and voice command systems, facilitating more natural human-computer interaction.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        {/* Section 2: Robotics Applications */}
        <h2 className="text-center text-info mb-4">Robotics Applications</h2>
        <Row className="justify-content-center g-4 mb-5">
          <Col md={6} lg={4}>
            <Card className="h-100 bg-secondary text-white border-0 shadow-lg p-3">
              <Card.Body>
                <Card.Title className="h4 text-info mb-3">Autonomous Mobile Robots (AMRs)</Card.Title>
                <Card.Text>
                  Designing and deploying AMRs for logistics, warehousing, and service industries. These robots navigate dynamic environments, transport goods, and perform tasks without human intervention, significantly boosting operational efficiency and safety.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
          <Col md={6} lg={4}>
            <Card className="h-100 bg-secondary text-white border-0 shadow-lg p-3">
              <Card.Body>
                <Card.Title className="h4 text-info mb-3">Collaborative Robots (Cobots)</Card.Title>
                <Card.Text>
                  Creating robots designed to work safely and efficiently alongside human workers. Cobots enhance productivity by assisting with repetitive or physically demanding tasks, fostering a more ergonomic and collaborative work environment.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
          <Col md={6} lg={4}>
            <Card className="h-100 bg-secondary text-white border-0 shadow-lg p-3">
              <Card.Body>
                <Card.Title className="h4 text-info mb-3">Robotic Process Automation (RPA)</Card.Title>
                <Card.Text>
                  Implementing software robots to automate routine, rule-based digital tasks. RPA streamlines business processes, reduces human error, and frees up employees to focus on higher-value activities, leading to significant cost savings and improved accuracy.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        {/* Section 3: Industry-Specific Applications */}
        <h2 className="text-center text-info mb-4">Industry-Specific Applications</h2>
        <Row className="justify-content-center g-4 mb-5">
          <Col md={6} lg={4}>
            <Card className="h-100 bg-secondary text-white border-0 shadow-lg p-3">
              <Card.Body>
                <Card.Title className="h4 text-info mb-3">Manufacturing & Logistics</Card.Title>
                <Card.Text>
                  Automating assembly lines, quality control, inventory management, and material handling to create smart factories and highly efficient supply chains.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
          <Col md={6} lg={4}>
            <Card className="h-100 bg-secondary text-white border-0 shadow-lg p-3">
              <Card.Body>
                <Card.Title className="h4 text-info mb-3">Healthcare</Card.Title>
                <Card.Text>
                  Developing AI-powered diagnostics, robotic surgery assistants, automated drug discovery platforms, and patient care robots to enhance medical outcomes and operational efficiency.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
          <Col md={6} lg={4}>
            <Card className="h-100 bg-secondary text-white border-0 shadow-lg p-3">
              <Card.Body>
                <Card.Title className="h4 text-info mb-3">Agriculture</Card.Title>
                <Card.Text>
                  Implementing autonomous farming robots for precision agriculture, crop monitoring, automated harvesting, and pest detection, leading to increased yields and reduced resource consumption.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        <Button variant="outline-info" size="lg" onClick={onGoHome} className="mt-5">
          ← Back to Home
        </Button>
      </Container>
    </div>
  );
};

export default SolutionsPage;
