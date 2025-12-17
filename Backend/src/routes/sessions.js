const express = require('express');
const { createSession, getSessions, deleteSession, getRoomStatus } = require('../controllers/sessionController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/', protect, createSession);
router.get('/', protect, getSessions);
router.delete('/:id', protect, deleteSession);
router.get('/room/:name', getRoomStatus); // Public route for checking seats

module.exports = router;
