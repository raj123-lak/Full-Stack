import React, { useState } from 'react';
import { Container, Row, Col, Form, Button, Card, Alert, Modal } from 'react-bootstrap';
import axios from 'axios';
import { PersonCircle, LockFill, EnvelopeFill, BoxArrowInRight, PersonPlusFill } from 'react-bootstrap-icons'; // Import icons

const API_BASE_URL = 'http://localhost:5001/api/auth'; // Correctly updated to 5001

const AuthSection = ({ onLoginSuccess, onSignupSuccess, showLoginModal, handleCloseLoginModal }) => {
  
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [isLoginLoading, setIsLoginLoading] = useState(false);

  
  const [signupName, setSignupName] = useState('');
  const [signupEmail, setSignupEmail] = useState('');
  const [signupPassword, setSignupPassword] = useState('');
  const [signupConfirmPassword, setSignupConfirmPassword] = useState('');
  const [signupError, setSignupError] = useState('');
  const [signupSuccess, setSignupSuccess] = useState('');
  const [isSignupLoading, setIsSignupLoading] = useState(false);

  
  const [isMainSectionLoginActive, setIsMainSectionLoginActive] = useState(true);

  
  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setLoginError('');
    setIsLoginLoading(true);

    try {
      const res = await axios.post(`${API_BASE_URL}/login`, {
        email: loginEmail,
        password: loginPassword,
      }, {
        withCredentials: true,
      });

      localStorage.setItem('token', res.data.token);
      localStorage.setItem('userName', res.data.user.name);
      onLoginSuccess(res.data.user.name); 
      handleCloseLoginModal(); 
      setLoginPassword(''); 
    } catch (err) {
      console.error('Login error:', err.response ? err.response.data : err.message);
      setLoginError(err.response?.data?.msg || err.response?.data?.message || 'Login failed. Please try again.');
    } finally {
      setIsLoginLoading(false);
    }
  };

  
  const handleSignupSubmit = async (e) => {
    e.preventDefault();
    setSignupError('');
    setSignupSuccess('');
    setIsSignupLoading(true);

    if (signupPassword !== signupConfirmPassword) {
      setSignupError('Passwords do not match.');
      setIsSignupLoading(false);
      return;
    }
    if (signupPassword.length < 6) {
      setSignupError('Password must be at least 6 characters long.');
      setIsSignupLoading(false);
      return;
    }

    try {
      const res = await axios.post(`${API_BASE_URL}/register`, {
        name: signupName,
        email: signupEmail,
        password: signupPassword,
      }, {
        withCredentials: true,
      });

      setSignupSuccess('Account created successfully! You can now log in.');
      // Clear form
      setSignupName('');
      setSignupEmail('');
      setSignupPassword('');
      setSignupConfirmPassword('');
      // Optionally, switch to login tab after successful signup
      setIsMainSectionLoginActive(true);
    } catch (err) {
      console.error('Signup error:', err.response ? err.response.data : err.message);
      setSignupError(err.response?.data?.msg || err.response?.data?.message || 'Registration failed. Please try again.');
    } finally {
      setIsSignupLoading(false);
    }
  };

  const commonFormStyles = "bg-dark text-white border-dark";
  const commonButtonStyles = "w-100 mt-3";

  // Form content that can be reused for both modal and main section
  const renderLoginForm = () => (
    <Form onSubmit={handleLoginSubmit}>
      {loginError && <Alert variant="danger">{loginError}</Alert>}
      <Form.Group className="mb-3" controlId="loginEmailForm">
        <Form.Label>Email address</Form.Label>
        <div className="input-group">
          <span className="input-group-text bg-dark border-dark text-info"><EnvelopeFill /></span>
          <Form.Control
            type="email"
            placeholder="Enter email"
            value={loginEmail}
            onChange={(e) => setLoginEmail(e.target.value)}
            required
            className={commonFormStyles}
          />
        </div>
      </Form.Group>
      <Form.Group className="mb-3" controlId="loginPasswordForm">
        <Form.Label>Password</Form.Label>
        <div className="input-group">
          <span className="input-group-text bg-dark border-dark text-info"><LockFill /></span>
          <Form.Control
            type="password"
            placeholder="Password"
            value={loginPassword}
            onChange={(e) => setLoginPassword(e.target.value)}
            required
            className={commonFormStyles}
          />
        </div>
      </Form.Group>
      <Button variant="info" type="submit" className={commonButtonStyles} disabled={isLoginLoading}>
        {isLoginLoading ? 'Logging In...' : 'Login'}
      </Button>
    </Form>
  );

  const renderSignupForm = () => (
    <Form onSubmit={handleSignupSubmit}>
      {signupError && <Alert variant="danger">{signupError}</Alert>}
      {signupSuccess && <Alert variant="success">{signupSuccess}</Alert>}
      <Form.Group className="mb-3" controlId="signupNameForm">
        <Form.Label>Full Name</Form.Label>
        <div className="input-group">
          <span className="input-group-text bg-dark border-dark text-info"><PersonCircle /></span>
          <Form.Control
            type="text"
            placeholder="Enter your name"
            value={signupName}
            onChange={(e) => setSignupName(e.target.value)}
            required
            className={commonFormStyles}
          />
        </div>
      </Form.Group>
      <Form.Group className="mb-3" controlId="signupEmailForm">
        <Form.Label>Email address</Form.Label>
        <div className="input-group">
          <span className="input-group-text bg-dark border-dark text-info"><EnvelopeFill /></span>
          <Form.Control
            type="email"
            placeholder="Enter email"
            value={signupEmail}
            onChange={(e) => setSignupEmail(e.target.value)}
            required
            className={commonFormStyles}
          />
        </div>
      </Form.Group>
      <Form.Group className="mb-3" controlId="signupPasswordForm">
        <Form.Label>Password</Form.Label>
        <div className="input-group">
          <span className="input-group-text bg-dark border-dark text-info"><LockFill /></span>
          <Form.Control
            type="password"
            placeholder="Password"
            value={signupPassword}
            onChange={(e) => setSignupPassword(e.target.value)}
            required
            className={commonFormStyles}
          />
        </div>
      </Form.Group>
      <Form.Group className="mb-3" controlId="signupConfirmPasswordForm">
        <Form.Label>Confirm Password</Form.Label>
        <div className="input-group">
          <span className="input-group-text bg-dark border-dark text-info"><LockFill /></span>
          <Form.Control
            type="password"
            placeholder="Confirm Password"
            value={signupConfirmPassword}
            onChange={(e) => setSignupConfirmPassword(e.target.value)}
            required
            className={commonFormStyles}
          />
        </div>
      </Form.Group>
      <Button variant="info" type="submit" className="w-100 mt-4" disabled={isSignupLoading}>
        {isSignupLoading ? 'Registering...' : 'Sign Up'}
      </Button>
    </Form>
  );

  return (
    <>
      {/* Login Modal (if showLoginModal is true) */}
      <Modal show={showLoginModal} onHide={handleCloseLoginModal} centered>
        <Modal.Header closeButton className="bg-dark text-white border-bottom border-secondary">
          <Modal.Title className="text-info">Login to Your Account</Modal.Title>
        </Modal.Header>
        <Modal.Body className="bg-dark text-white">
          {renderLoginForm()}
        </Modal.Body>
        <Modal.Footer className="bg-dark text-white border-top border-secondary justify-content-center">
          Don't have an account?{' '}
          <Button
            variant="link"
            className="text-info"
            onClick={() => {
              handleCloseLoginModal();
              setIsMainSectionLoginActive(false); // Switch to signup tab in main section
              document.getElementById('auth-section')?.scrollIntoView({ behavior: 'smooth' }); // Scroll to auth section
            }}
          >
            Sign Up
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Main Auth Section */}
      <section id="auth-section" className="py-5 bg-dark text-white">
        <Container>
          <h2 className="text-center text-info mb-5 display-4 fw-bolder">Access Your Account</h2>

          {/* Toggle buttons for Login/Register in the main section */}
          <Row className="justify-content-center mb-4">
            <Col md={6} lg={5}>
              <div className="d-flex bg-secondary rounded-pill p-1">
                <Button
                  variant={isMainSectionLoginActive ? "info" : "secondary"}
                  className="flex-fill rounded-pill py-2 fw-bold"
                  onClick={() => setIsMainSectionLoginActive(true)}
                >
                  <BoxArrowInRight className="me-2" /> Login
                </Button>
                <Button
                  variant={!isMainSectionLoginActive ? "info" : "secondary"}
                  className="flex-fill rounded-pill py-2 fw-bold"
                  onClick={() => setIsMainSectionLoginActive(false)}
                >
                  <PersonPlusFill className="me-2" /> Register
                </Button>
              </div>
            </Col>
          </Row>

          <Row className="justify-content-center">
            <Col md={6} lg={5}>
              <Card className="bg-secondary text-white border-0 shadow-lg p-4 h-100">
                <Card.Body>
                  <Card.Title className="text-center h3 mb-4 text-info">
                    {isMainSectionLoginActive ? 'Login' : 'Sign Up'}
                  </Card.Title>
                  {isMainSectionLoginActive ? renderLoginForm() : renderSignupForm()}
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>
    </>
  );
};

export default AuthSection;