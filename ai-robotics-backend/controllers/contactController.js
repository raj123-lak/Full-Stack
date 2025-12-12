// ai-robotics-backend/controllers/contactController.js

const ContactMessage = require('../models/ContactMessage');


exports.submitContactMessage = async (req, res) => {
  const { name, email, message } = req.body;

  
  if (!name || !email || !message) {
    return res.status(400).json({ message: 'Please enter all fields: Name, Email, and Message.' });
  }

  try {
    const newContactMessage = new ContactMessage({
      name,
      email,
      message,
    });

    await newContactMessage.save();

    res.status(201).json({
      message: 'Your message has been sent successfully!',
      data: newContactMessage,
    });
  } catch (error) {
    console.error('Error saving contact message:', error);

    
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(val => val.message);
      return res.status(400).json({ message: messages.join(', ') });
    }

    res.status(500).json({ message: 'Failed to send message. Please try again later.' });
  }
};
