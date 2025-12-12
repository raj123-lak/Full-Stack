// ai-robotics-backend/routes/contactRoutes.js

const express = require('express');
const { submitContactMessage } = require('../controllers/contactController');

const router = express.Router();

router.post('/', submitContactMessage); // Handles POST requests to /api/contact

module.exports = router;
