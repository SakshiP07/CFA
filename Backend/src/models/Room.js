const mongoose = require('mongoose');

const roomSchema = new mongoose.Schema({
    name: { type: String, required: true, unique: true },
    occupancy: { type: Number, default: 0 },
    capacity: { type: Number, default: 100 } // Default capacity, can be updated later
});

const Room = mongoose.model('Room', roomSchema);
module.exports = Room;
