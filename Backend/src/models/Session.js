const mongoose = require('mongoose');

const sessionSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    name: { type: String, required: true },
    email: { type: String, required: true },
    sessionId: { type: String, required: true },
    sessionTitle: { type: String, required: true },
    speaker: { type: String },
    room: { type: String },
    time: { type: String },
    registeredAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Session', sessionSchema);
