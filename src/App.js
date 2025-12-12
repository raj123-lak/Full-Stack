

import React, { useState, useEffect } from 'react';


import Header from './components/Header';
import HeroSection from './components/HeroSection';
import AboutUsSection from './components/AboutUsSection';
import ServicesSection from './components/ServicesSection';
import ProjectsSection from './components/ProjectsSection';
import ContactSection from './components/ContactSection';
import BlogSection from './components/BlogSection'; 
import AuthSection from './components/AuthSection';
import Footer from './components/Footer';
import SolutionsPage from './SolutionsPage';



import 'bootstrap/dist/css/bootstrap.min.css';
import './index.css';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  
  const [userName, setUserName] = useState('');
  const [showLoginModal, setShowLoginModal] = useState(false);
  
  const [currentPage, setCurrentPage] = useState('home');
  
  const [showAuthSection, setShowAuthSection] = useState(false);

  

  useEffect(() => {
    const token = localStorage.getItem('token');
    const storedUserName = localStorage.getItem('userName');
    if (token && storedUserName) {
      setIsLoggedIn(true);
      setUserName(storedUserName);
    }
  }, []);

  const handleLogin = (name) => {
    setIsLoggedIn(true);
    setUserName(name);
    console.log(`${name} logged in!`);
    setShowAuthSection(false); 
    handleCloseLoginModal(); 
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserName('');
    localStorage.removeItem('token');
    localStorage.removeItem('userName');
    console.log('Logged out!');
    
    setCurrentPage('home'); 
  };

  const handleShowLoginModal = () => {
    setShowLoginModal(true);
    setShowAuthSection(true); 
  };
  const handleCloseLoginModal = () => setShowLoginModal(false);

  const navigateToSolutions = () => {
    setCurrentPage('solutions');
    window.scrollTo(0, 0);
  };

  const navigateToHome = () => {
    setCurrentPage('home');
    window.scrollTo(0, 0);
  };

  
  const handleShowAuthSection = () => {
    setShowAuthSection(true);
    
    setTimeout(() => {
      document.getElementById('auth-section')?.scrollIntoView({ behavior: 'smooth' });
    }, 100); 
  };

  return (
    <div className="d-flex flex-column min-vh-100">
      <Header
        isLoggedIn={isLoggedIn}
        onLogout={handleLogout}
        userName={userName} 
      />
      <main className="flex-grow-1">
       
        {currentPage === 'home' && (
          <>
            <HeroSection onExploreSolutions={navigateToSolutions} />
            
            <AboutUsSection onShowLogin={handleShowAuthSection} />

            {isLoggedIn ? (
              <>
                <ServicesSection />
                <ProjectsSection />
                <BlogSection /> 
                <ContactSection />
              </>
            ) : (
              
              showAuthSection && (
                <AuthSection
                  onLoginSuccess={handleLogin}
                  onSignupSuccess={handleLogin} 
                  showLoginModal={showLoginModal}
                  handleCloseLoginModal={handleCloseLoginModal}
                />
              )
            )}
          </>
        )}

        {currentPage === 'solutions' && (
          <SolutionsPage onGoHome={navigateToHome} />
        )}
      </main>
      <Footer />
    </div>
  );
}



export default App; 