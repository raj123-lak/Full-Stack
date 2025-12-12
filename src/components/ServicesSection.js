import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';

import { CpuFill, Robot, CameraVideoFill, Truck, GraphUp, Tools } from 'react-bootstrap-icons';


const services = [
  {
    icon: CpuFill, 
    title: 'Advanced AI Development',
    description: 'Custom machine learning models, deep learning solutions, and natural language processing for your business needs.',
  },
  {
    icon: Robot, 
    title: 'Robotic Process Automation (RPA)',
    description: 'Automate repetitive tasks with intelligent robots, boosting efficiency and reducing operational costs.',
  },
  {
    icon: CameraVideoFill, 
    title: 'Computer Vision Systems',
    description: 'Leverage AI for image and video analysis, object detection, facial recognition, and visual inspection.',
  },
  {
    icon: Truck, 
    title: 'Autonomous Systems',
    description: 'Design and deploy self-governing systems for drones, vehicles, and industrial applications.',
  },
  {
    icon: GraphUp, 
    title: 'AI Consulting & Strategy',
    description: 'Guidance on AI adoption, strategy development, and implementation roadmap for digital transformation.',
  },
  {
    icon: Tools, 
    title: 'Industrial Automation',
    description: 'Integrate robotics into manufacturing processes for enhanced precision, speed, and safety.',
  },
];

const ServicesSection = () => {
  return (
    <section id="services" className="py-5 bg-dark">
      <Container>
        <h2 className="text-center text-info mb-5 display-4 fw-bolder">Our Core Services</h2>
        <Row className="g-4">
          {services.map((service, index) => (
            <Col key={index} xs={12} md={6} lg={4}>
              <Card className="h-100 bg-secondary text-white text-center border-0 shadow-lg service-card-hover">
                <Card.Body className="d-flex flex-column align-items-center justify-content-center p-4">
                  
                  {service.icon && <service.icon size={80} className="text-info mb-3" />}
                  <Card.Title className="h4 mb-3 fw-bold">{service.title}</Card.Title>
                  <Card.Text className="lead opacity-75">{service.description}</Card.Text>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
      
      <style jsx>{`
        .service-card-hover {
          transition: transform 0.3s ease-in-out, box-shadow 0.3s ease-in-out;
        }
        .service-card-hover:hover {
          transform: translateY(-10px);
          box-shadow: 0 10px 20px rgba(0, 0, 0, 0.2);
        }
      `}</style>
    </section>
  );
};

export default ServicesSection;
