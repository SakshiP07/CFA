const Session = require('../models/Session');
const Room = require('../models/Room');

// @desc    Register for a session (Create a session record)
// @route   POST /api/sessions
// @access  Private
const createSession = async (req, res) => {
    const { sessionId, sessionTitle, name, email, room, time, baseCount, speaker } = req.body;

    if (!sessionId || !sessionTitle || !name || !email) {
        return res.status(400).json({ message: 'Please add all required fields' });
    }

    try {
        // Check if already registered
        const existingSession = await Session.findOne({
            user: req.user._id,
            sessionId: sessionId
        });

        if (existingSession) {
            return res.status(400).json({ message: 'Already registered for this session' });
        }

        const session = await Session.create({
            user: req.user._id,
            name,
            email,
            sessionId,
            sessionTitle,
            speaker: speaker || '',
            room,
            time
        });

        // Increment Room Occupancy
        // Increment Room Occupancy
        if (room) {
            const baseCountVal = parseInt(baseCount, 10) || 0;
            const existingRoom = await Room.findOne({ name: room });

            if (existingRoom) {
                existingRoom.occupancy += 1;
                await existingRoom.save();
            } else {
                await Room.create({
                    name: room,
                    occupancy: baseCountVal + 1
                });
            }
        }

        res.status(201).json(session);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get user's sessions
// @route   GET /api/sessions
// @access  Private
const getSessions = async (req, res) => {
    try {
        const sessions = await Session.find({ user: req.user._id }).sort({ registeredAt: -1 });
        res.json(sessions);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Remove session/bookmark
// @route   DELETE /api/sessions/:id
// @access  Private
const deleteSession = async (req, res) => {
    try {
        const session = await Session.findById(req.params.id);

        if (!session) {
            return res.status(404).json({ message: 'Session not found' });
        }

        // Check user ownership
        if (session.user.toString() !== req.user.id) {
            return res.status(401).json({ message: 'User not authorized' });
        }

        const roomName = session.room; // Capture room before delete

        await session.deleteOne();

        // Decrement Room Occupancy
        if (roomName) {
            await Room.findOneAndUpdate(
                { name: roomName },
                { $inc: { occupancy: -1 } }
            );
        }

        res.json({ id: req.params.id });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get room status (occupancy/capacity)
// @route   GET /api/sessions/room/:name
// @access  Public
const getRoomStatus = async (req, res) => {
    try {
        const roomName = req.params.name;
        const room = await Room.findOne({ name: roomName });

        if (roomName === 'Grand Ballroom A') {
            return res.json({
                name: roomName,
                occupancy: 120, // Demo: Fully occupied
                capacity: 120
            });
        }

        if (roomName === 'Conference Room B') {
            return res.json({
                name: roomName,
                occupancy: 46, // Demo: User requested 46
                capacity: 80
            });
        }

        if (!room) {
            // If room doesn't exist yet, it means 0 occupancy. Return default capacity.
            return res.json({
                name: roomName,
                occupancy: 0,
                capacity: 100 // Default capacity
            });
        }

        res.json(room);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { createSession, getSessions, deleteSession, getRoomStatus };
