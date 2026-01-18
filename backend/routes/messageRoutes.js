const express = require('express');
const messageController = require('../controllers/messageController');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

// All routes require authentication
router.use(authMiddleware);

// Get all users - MUST be before /:userId
router.get('/users', messageController.getAllUsers);

// Send message
router.post('/send', messageController.sendMessage);

// Mark messages as read
router.put('/read/:userId', messageController.markAsRead);

// Get messages with a specific user - MUST be last (generic :userId)
router.get('/:userId', messageController.getMessages);

module.exports = router;
