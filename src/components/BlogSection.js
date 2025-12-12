// ai-robotics-frontend/src/components/BlogSection.js

import React, { useState } from 'react'; // Import useState for modal state
import { Container, Row, Col, Card, Button, Modal } from 'react-bootstrap'; // Import Modal

// Import your local images here for the blog posts/insights
// Make sure these paths are correct and the images exist in your src/assets/ folder
import generativeAiImage from '../assets/generative-ai.jpg';
import aiEthicsImage from '../assets/ai-ethics.jpg';
import sustainableRoboticsImage from '../assets/sustainable-robotics.jpg';
import healthcareAiImage from '../assets/healthcare-ai.jpg';
import cobotsImage from '../assets/cobots.jpg';


const blogPosts = [
  {
    id: 1, // Using numeric IDs is fine if not used for URL slugs
    title: 'The Rise of Generative AI in Robotics',
    excerpt: 'Explore how generative AI is revolutionizing robot design, simulation, and task learning, leading to more adaptable and intelligent machines.',
    fullContent: 'Generative AI is transforming robotics by enabling robots to design new components, simulate complex environments, and learn tasks from minimal data. This paradigm shift allows for rapid prototyping, personalized robot behaviors, and the creation of highly specialized machines that can adapt to unforeseen circumstances, pushing the boundaries of what autonomous systems can achieve.',
    image: generativeAiImage,
    date: 'July 10, 2025',
    link: '#',
  },
  {
    id: 2,
    title: 'Ethical Considerations in AI Deployment',
    excerpt: 'A deep dive into the critical ethical challenges faced during the deployment of AI systems, focusing on bias, transparency, and accountability.',
    fullContent: 'As AI systems become more pervasive, addressing ethical considerations is paramount. This includes mitigating algorithmic bias, ensuring transparency in decision-making processes, and establishing clear lines of accountability. Our approach to AI deployment prioritizes fairness, privacy, and human well-being, fostering trust and responsible innovation.',
    image: aiEthicsImage,
    date: 'June 28, 2025',
    link: '#',
  },
  {
    id: 3,
    title: 'Robotics in Sustainable Manufacturing',
    excerpt: 'Discover how industrial robots are contributing to greener manufacturing processes, reducing waste and energy consumption.',
    fullContent: 'Robotics plays a crucial role in achieving sustainable manufacturing goals. By automating precise tasks, robots significantly reduce material waste and optimize energy consumption in production lines. Their ability to work continuously and consistently also leads to higher efficiency and lower carbon footprints, contributing to a more environmentally friendly industrial future.',
    image: sustainableRoboticsImage,
    date: 'June 15, 2025',
    link: '#',
  },
  {
    id: 4,
    title: 'AI in Healthcare: Transforming Diagnostics',
    excerpt: 'How artificial intelligence is revolutionizing medical diagnostics, leading to earlier detection and more personalized treatments.',
    fullContent: 'AI is making profound impacts on healthcare diagnostics by analyzing complex medical images (like X-rays, MRIs, CT scans) and patient data with unparalleled speed and accuracy. This leads to earlier disease detection, more precise diagnoses, and the development of personalized treatment plans, ultimately improving patient outcomes and streamlining healthcare processes.',
    image: healthcareAiImage,
    date: 'May 15, 2025',
    link: '#',
  },
  {
    id: 5,
    title: 'The Rise of Collaborative Robots (Cobots)',
    excerpt: 'An in-depth look at how cobots are improving safety and efficiency by working alongside humans in various industrial settings.',
    fullContent: 'Collaborative robots, or cobots, are designed to work in close proximity with humans, enhancing productivity and safety in shared workspaces. Unlike traditional industrial robots, cobots are lightweight, flexible, and equipped with sensors that allow them to adapt to human movements, making them ideal for tasks requiring human dexterity and robotic precision.',
    image: cobotsImage,
    date: 'April 28, 2025',
    link: '#',
  },
];

const BlogSection = () => {
  // State for modal visibility and content
  const [showModal, setShowModal] = useState(false);
  const [modalTitle, setModalTitle] = useState('');
  const [modalBody, setModalBody] = useState('');

  // Function to open the modal with specific content
  const handleReadMoreClick = (post) => {
    setModalTitle(post.title);
    setModalBody(post.fullContent);
    setShowModal(true);
  };

  // Function to close the modal
  const handleCloseModal = () => setShowModal(false);

  return (
    <section id="blog" className="py-5 bg-primary text-white">
      <Container>
        <h2 className="text-center text-info mb-5 display-4 fw-bolder">Our Latest Insights</h2>
        <Row className="g-4 justify-content-center">
          {blogPosts.map((post) => (
            <Col key={post.id} xs={12} md={6} lg={4}>
              <Card className="h-100 bg-secondary text-white border-0 shadow-lg blog-card-hover">
                <Card.Img variant="top" src={post.image} style={{ height: '200px', objectFit: 'cover' }} />
                <Card.Body className="d-flex flex-column">
                  <Card.Title className="h5 fw-bold mb-2">{post.title}</Card.Title>
                  <Card.Text className="text-muted small mb-3">{post.date}</Card.Text>
                  <Card.Text className="opacity-75 flex-grow-1">{post.excerpt}</Card.Text>
                  <Button
                    variant="info"
                    onClick={() => handleReadMoreClick(post)}
                    className="mt-3 align-self-start"
                  >
                    Read More
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
         <div className="text-center mt-5">
          {/* Since individual pages are not needed, this can be just a placeholder or link to # */}
          {/* <Button variant="outline-info" href="#" size="lg">View All Blog Posts</Button> */}
        </div> 
      </Container>

      {/* Modal for displaying full blog post content */}
      <Modal show={showModal} onHide={handleCloseModal} centered>
        <Modal.Header closeButton className="bg-dark text-white border-bottom border-secondary">
          <Modal.Title className="text-info">{modalTitle}</Modal.Title>
        </Modal.Header>
        <Modal.Body className="bg-dark text-white">
          {/* Using dangerouslySetInnerHTML if modalBody contains HTML, otherwise just {modalBody} */}
          <p>{modalBody}</p>
        </Modal.Body>
        <Modal.Footer className="bg-dark text-white border-top border-secondary">
          <Button variant="secondary" onClick={handleCloseModal}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Custom CSS for hover effect */}
      <style jsx>{`
        .blog-card-hover {
          transition: transform 0.3s ease-in-out, box-shadow 0.3s ease-in-out;
        }
        .blog-card-hover:hover {
          transform: translateY(-10px);
          box-shadow: 0 10px 20px rgba(0, 0, 0, 0.2);
        }
      `}</style>
    </section>
  );
};

export default BlogSection;