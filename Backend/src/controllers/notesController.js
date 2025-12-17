const Note = require('../models/Note');

// @desc    Get user notes
// @route   GET /api/notes
// @access  Private
const getNotes = async (req, res) => {
    try {
        let notes = await Note.find({ user: req.user._id }).sort({ updatedAt: -1 });

        // Restore "Pre-made" notes if user has none (First time login)
        if (notes.length === 0) {
            const defaultNotes = [
                {
                    user: req.user._id,
                    title: 'Welcome to ConveneNow',
                    content: 'This is your personal notepad. Use it to jot down thoughts during sessions, save networking contacts, or draft questions for speakers.\n\nEverything you type here is saved to your account!'
                },
                {
                    user: req.user._id,
                    title: 'Project Alpha Ideas',
                    content: 'We need to focus on integrating AI for predictive analytics and prioritizing a mobile-first design approach. The scheduling feature also needs a significant revamp to improve user experience.'
                }
            ];
            notes = await Note.insertMany(defaultNotes);
        }

        res.json(notes);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Create a note
// @route   POST /api/notes
// @access  Private
const createNote = async (req, res) => {
    const { title, content } = req.body;

    try {
        const note = new Note({
            title,
            content,
            user: req.user._id
        });

        const createdNote = await note.save();
        res.status(201).json(createdNote);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Update a note
// @route   PUT /api/notes/:id
// @access  Private
const updateNote = async (req, res) => {
    try {
        const note = await Note.findById(req.params.id);

        if (note) {
            if (note.user.toString() !== req.user._id.toString()) {
                return res.status(401).json({ message: 'Not authorized' });
            }

            note.title = req.body.title !== undefined ? req.body.title : note.title;
            note.content = req.body.content !== undefined ? req.body.content : note.content;

            const updatedNote = await note.save();
            res.json(updatedNote);
        } else {
            res.status(404).json({ message: 'Note not found' });
        }
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Delete a note
// @route   DELETE /api/notes/:id
// @access  Private
const deleteNote = async (req, res) => {
    try {
        const note = await Note.findById(req.params.id);

        if (note) {
            if (note.user.toString() !== req.user._id.toString()) {
                return res.status(401).json({ message: 'Not authorized' });
            }

            await note.deleteOne();
            res.json({ message: 'Note removed' });
        } else {
            res.status(404).json({ message: 'Note not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { getNotes, createNote, updateNote, deleteNote };
