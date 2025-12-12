import React, { useState } from 'react'; // Import useState
import { Container, Row, Col, Card, Badge, Modal, Button } from 'react-bootstrap'; // Import Modal and Button


import trafficAiImage from '../assets/traffic-ai.jpg';
import warehouseRobotImage from '../assets/warehouse-robot.jpg';
import medicalAiImage from '../assets/medical-scan.jpg';
import educationalRobotImage from '../assets/education-robot.jpg';
import agriDroneImage from '../assets/agri-drone.jpg';
import chatbotAiImage from '../assets/chatbot-ai.jpg';

const projects = [
  {
    id: 1,
    title: 'Smart City Traffic Management AI',
    description: 'Developed an AI-powered system to optimize urban traffic flow, reducing congestion by 30% through predictive analytics and dynamic signal control.',
    image: trafficAiImage,
    tags: ['AI', 'Smart City', 'Machine Learning'],
  },
  {
    id: 2,
    title: 'Automated Warehouse Robotics',
    description: 'Implemented a fleet of autonomous mobile robots (AMRs) for efficient goods sorting and transportation in a large-scale warehouse.',
    image: warehouseRobotImage,
    tags: ['Robotics', 'Automation', 'Logistics'],
  },
  {
    id: 3,
    title: 'Medical Image Diagnosis Assistant',
    description: 'Created a deep learning model to assist radiologists in detecting early signs of diseases from MRI and CT scans with high accuracy.',
    image: medicalAiImage,
    tags: ['AI', 'Healthcare', 'Deep Learning'],
  },
  {
    id: 4,
    title: 'Humanoid Robot for Education',
    description: 'Designed and programmed a companion humanoid robot to provide interactive learning experiences for K-12 students in STEM subjects.',
    image: educationalRobotImage,
    tags: ['Robotics', 'Education', 'Human-Robot Interaction'],
  },
  {
    id: 5,
    title: 'Agricultural Drone for Crop Monitoring',
    description: 'Developed an AI-enabled drone system for precision agriculture, capable of monitoring crop health, detecting diseases, and optimizing irrigation.',
    image: agriDroneImage,
    tags: ['AI', 'Robotics', 'Agriculture', 'Drones'],
  },
  {
    id: 6,
    title: 'Customer Service AI Chatbot',
    description: 'Built an advanced NLP-driven chatbot integrated with CRM systems to provide 24/7 customer support, handling queries and resolving issues efficiently.',
    image: chatbotAiImage,
    tags: ['AI', 'NLP', 'Customer Service'],
  },
];

const ProjectsSection = () => {
  // State for modal visibility and content
  const [showModal, setShowModal] = useState(false);
  const [modalTitle, setModalTitle] = useState('');
  const [modalBody, setModalBody] = useState('');

  // Data for each tag's information
  const infoByTag = {
    'AI': {
      title: 'Artificial Intelligence (AI)',
      body: 'Artificial Intelligence is a broad field of computer science that enables machines to perform tasks typically requiring human intelligence. This includes learning, problem-solving, perception, and language understanding. Our AI solutions leverage cutting-edge algorithms to drive innovation across various sectors.'
    },
    'Smart City': {
      title: 'Smart City Technologies',
      body: 'Smart City initiatives integrate advanced technologies like AI, IoT, and data analytics to improve urban infrastructure and services. Our solutions contribute to more efficient traffic management, public safety, energy consumption, and overall urban living quality.'
    },
    'Machine Learning': {
      title: 'Machine Learning',
      body: 'Machine Learning is a subset of AI that focuses on building systems that can learn from data. We develop supervised, unsupervised, and reinforcement learning models to enable predictive analytics, pattern recognition, and autonomous decision-making in complex environments.'
    },
    'Robotics': {
      title: 'Robotics',
      body: 'Robotics is the branch of engineering and computer science that deals with the design, construction, operation, and application of robots. Our robotics projects focus on creating intelligent, autonomous, and collaborative robots for various industrial and service applications.'
    },
    'Automation': {
      title: 'Automation',
      body: 'Automation involves using technology to perform tasks with minimal human intervention. In our projects, automation is achieved through robotic systems and AI-driven software, leading to increased efficiency, reduced errors, and optimized workflows across industries.'
    },
    'Logistics': {
      title: 'Logistics Automation',
      body: 'Our logistics solutions leverage robotics and AI to automate warehouse operations, inventory management, and supply chain processes. This results in faster delivery times, reduced operational costs, and improved accuracy in goods handling and distribution.'
    },
    'Healthcare': {
      title: 'AI in Healthcare',
      body: 'We apply AI to healthcare for enhanced diagnostics, personalized treatment plans, drug discovery, and efficient hospital operations. Our solutions aim to improve patient outcomes, reduce medical errors, and make healthcare more accessible and precise.'
    },
    'Deep Learning': {
      title: 'Deep Learning',
      body: 'Deep Learning is a specialized area of Machine Learning that uses neural networks with many layers (deep neural networks) to learn complex patterns from large amounts of data. It is particularly effective for tasks like image recognition, natural language processing, and advanced predictive modeling.'
    },
    'Education': {
      title: 'Robotics in Education',
      body: 'We develop educational robotics solutions that make learning STEM subjects engaging and interactive. Our robots serve as teaching aids, helping students develop critical thinking, problem-solving, and programming skills in a hands-on environment.'
    },
    'Human-Robot Interaction': {
      title: 'Human-Robot Interaction (HRI)',
      body: 'Human-Robot Interaction focuses on designing robots that can interact effectively and safely with humans. Our projects emphasize intuitive interfaces, natural communication, and collaborative capabilities to ensure seamless integration of robots into human environments.'
    },
    'Agriculture': {
      title: 'AI & Robotics in Agriculture',
      body: 'Our agricultural solutions utilize AI and robotics for precision farming, crop monitoring, automated harvesting, and smart irrigation. These technologies help optimize resource use, increase yields, and promote sustainable agricultural practices.'
    },
    'Drones': {
      title: 'Drone Technology',
      body: 'We integrate advanced drone technology with AI for aerial data collection, surveillance, and automated tasks. Drones equipped with AI can perform inspections, mapping, and delivery services more efficiently and safely than traditional methods.'
    },
    'NLP': {
      title: 'Natural Language Processing (NLP)',
      body: 'Natural Language Processing (NLP) is a branch of AI that enables computers to understand, interpret, and generate human language. Our NLP solutions power intelligent chatbots, sentiment analysis, and automated text processing for enhanced communication and data insights.'
    },
    'Customer Service': {
      title: 'AI in Customer Service',
      body: 'AI-powered solutions for customer service include intelligent chatbots, virtual assistants, and sentiment analysis tools. These technologies automate routine inquiries, provide instant support, and personalize customer interactions, leading to improved satisfaction and operational efficiency.'
    },
    // Add more tags and their descriptions as needed
  };

  const handleTagClick = (tag) => {
    const info = infoByTag[tag];
    if (info) {
      setModalTitle(info.title);
      setModalBody(info.body);
      setShowModal(true);
    } else {
      setModalTitle('Information Not Available');
      setModalBody('No detailed information found for this tag yet.');
      setShowModal(true);
    }
  };

  const handleCloseModal = () => setShowModal(false);

  return (
    <section id="projects" className="py-5 bg-dark">
      <Container>
        <h2 className="text-center text-info mb-5 display-4 fw-bolder">Our Groundbreaking Projects</h2>
        <Row className="g-4">
          {projects.map((project) => (
            <Col key={project.id} xs={12} md={6} lg={4}>
              <Card className="h-100 bg-secondary text-white border-0 shadow-lg project-card-hover">
                <Card.Img variant="top" src={project.image} className="card-img-top" style={{ height: '250px', objectFit: 'cover' }} />
                <Card.Body className="d-flex flex-column">
                  <Card.Title className="h4 mb-3 fw-bold">{project.title}</Card.Title>
                  <Card.Text className="opacity-75 flex-grow-1">{project.description}</Card.Text>
                  <div className="mt-3">
                    {project.tags.map((tag, idx) => (
                      <Badge
                        key={idx}
                        bg="info"
                        className="me-2 mb-2 p-2 cursor-pointer" // Added cursor-pointer for visual feedback
                        onClick={() => handleTagClick(tag)} // <--- Add onClick handler
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>

      {/* Info Modal */}
      <Modal show={showModal} onHide={handleCloseModal} centered>
        <Modal.Header closeButton className="bg-dark text-white border-bottom border-secondary">
          <Modal.Title className="text-info">{modalTitle}</Modal.Title>
        </Modal.Header>
        <Modal.Body className="bg-dark text-white">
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
        .project-card-hover {
          transition: transform 0.3s ease-in-out, box-shadow 0.3s ease-in-out;
        }
        .project-card-hover:hover {
          transform: translateY(-10px);
          box-shadow: 0 10px 20px rgba(0, 0, 0, 0.2);
        }
        .cursor-pointer {
            cursor: pointer;
        }
      `}</style>
    </section>
  );
};

export default ProjectsSection;
