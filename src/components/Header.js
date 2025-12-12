import React from 'react';
import { Navbar, Nav, Container, Button } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';

const Header = ({ isLoggedIn, onLogout }) => {
  return (
    <Navbar bg="dark" variant="dark" expand="md" sticky="top" className="shadow-lg">
      <Container>
        <Navbar.Brand href="#home" className="text-info fs-3 fw-bold font-monospace">
          AI & Robotics
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            <Nav.Link href="#home" className="text-light fs-5 mx-2 hover-text-info">Home</Nav.Link>
            <Nav.Link href="#about" className="text-light fs-5 mx-2 hover-text-info">About Us</Nav.Link>

            
            {isLoggedIn && (
              <>
                <Nav.Link href="#services" className="text-light fs-5 mx-2 hover-text-info">Services</Nav.Link>
                <Nav.Link href="#projects" className="text-light fs-5 mx-2 hover-text-info">Projects</Nav.Link>
                <Nav.Link href="#blog" className="text-light fs-5 mx-2 hover-text-info">Blog</Nav.Link>
                
              </>
            )}
            <Nav.Link href="#contact" className="text-light fs-5 mx-2 hover-text-info">Contact</Nav.Link>

            {isLoggedIn && ( 
              <Button variant="outline-info" size="sm" className="ms-md-3 me-2 my-2 my-md-0" onClick={onLogout}>
                Logout
              </Button>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Header;