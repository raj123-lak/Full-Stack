import React from 'react';
import { Container, Card, Button } from 'react-bootstrap';

const AuthRequiredMessage = ({ onShowLogin }) => { // Removed sectionName prop
  return (
    <section id="restricted-content-message" className="py-5 bg-dark text-white text-center">
      <Container>
        <Card className="bg-secondary text-white border-0 shadow-lg p-5 mx-auto" style={{ maxWidth: '800px' }}>
          <Card.Body>
            <Card.Title className="display-6 fw-bolder mb-4 text-info">
              Sign In to Explore Our Full Content!
            </Card.Title>
            <Card.Text className="lead mb-4">
              Access our cutting-edge Services, Projects, and Blog insights by logging in or creating an account.
            </Card.Text>
            <Button variant="info" size="lg" onClick={onShowLogin}>
              Sign In / Register
            </Button>
          </Card.Body>
        </Card>
      </Container>
    </section>
  );
};

export default AuthRequiredMessage;