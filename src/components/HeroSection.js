

import React from 'react';
import HeroImage from '../assets/ai-robot-hero1.jpeg'; 
import { Container, Button } from 'react-bootstrap';


const HeroSection = ({ onExploreSolutions }) => {
  return (
    <section
      id="home" 
      className="position-relative d-flex align-items-center justify-content-center text-center text-white vh-100 overflow-hidden"
      style={{
        backgroundImage: `url(${HeroImage})`, 
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      
      <div className="position-absolute top-0 start-0 w-100 h-100 bg-dark opacity-75"></div>

      
      <Container className="position-relative z-1">
        <h1 className="display-3 display-md-1 fw-bolder mb-4">
          Pioneering the Future of <br className="d-none d-md-inline" /> <span className="text-info">AI & Robotics</span>
        </h1>
        <p className="lead fs-5 fs-md-4 mb-5">
          Innovating intelligent solutions for a smarter, more automated world.
        </p>
        <Button
          
          
          onClick={onExploreSolutions}
          variant="info"
          size="lg"
          className="fw-bold py-3 px-5 rounded-pill"
        >
          Explore Our Solutions
        </Button>
      </Container>
    </section>
  );
};

export default HeroSection;
