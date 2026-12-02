const Note = require('../models/Note');
const appEvents = require('../events/appEvents');

const createNote = async (req, res) => {
  try {
    const { title, content } = req.body;

    if (!title || !content) {
      return res
        .status(400)
        .json({ message: 'Title and content are required' });
    }

    const note = await Note.create({
      title,
      content,
      owner: req.user.id,
    });

    appEvents.emit('note:created', {
      noteId: note._id.toString(),
      owner: req.user.id,
    });

    return res.status(201).json(note);
  } catch (error) {
    return res
      .status(500)
      .json({ message: 'Error creating note', error: error.message });
  }
};

const getNotes = async (req, res) => {
  try {
    const notes = await Note.find({ owner: req.user.id }).sort({
      createdAt: 1,
    });
    return res.status(200).json(notes);
  } catch (error) {
    return res
      .status(500)
      .json({ message: 'Error fetching notes', error: error.message });
  }
};

const getAllNotesAdmin = async (req, res) => {
  try {
    const notes = await Note.find()
      .populate('owner', 'username email role')
      .sort({ createdAt: -1 });
    return res.status(200).json(notes);
  } catch (error) {
    return res
      .status(500)
      .json({ message: 'Error fetching all notes', error: error.message });
  }
};

const getNoteById = async (req, res) => {
  try {
    const note = await Note.findById(req.params.id);
    if (!note) {
      return res.status(404).json({ message: 'Note not found' });
    }

    if (
      note.owner.toString() !== req.user.id &&
      req.user.role !== 'admin'
    ) {
      return res
        .status(403)
        .json({ message: 'Access denied: you do not own this note' });
    }

    return res.status(200).json(note);
  } catch (error) {
    return res
      .status(500)
      .json({ message: 'Error fetching note', error: error.message });
  }
};

const updateNote = async (req, res) => {
  try {
    const { title, content } = req.body;
    const note = await Note.findById(req.params.id);

    if (!note) {
      return res.status(404).json({ message: 'Note not found' });
    }

    if (
      note.owner.toString() !== req.user.id &&
      req.user.role !== 'admin'
    ) {
      return res
        .status(403)
        .json({ message: 'Access denied: you do not own this note' });
    }

    if (title !== undefined) note.title = title;
    if (content !== undefined) note.content = content;

    const updatedNote = await note.save();

    appEvents.emit('note:updated', {
      noteId: updatedNote._id.toString(),
      owner: req.user.id,
    });

    return res.status(200).json(updatedNote);
  } catch (error) {
    return res
      .status(500)
      .json({ message: 'Error updating note', error: error.message });
  }
};

const deleteNote = async (req, res) => {
  try {
    const note = await Note.findById(req.params.id);

    if (!note) {
      return res.status(404).json({ message: 'Note not found' });
    }

    if (
      note.owner.toString() !== req.user.id &&
      req.user.role !== 'admin'
    ) {
      return res
        .status(403)
        .json({ message: 'Access denied: you do not own this note' });
    }

    await note.deleteOne();

    appEvents.emit('note:deleted', {
      noteId: req.params.id,
      owner: req.user.id,
    });

    return res.status(200).json({ message: 'Note deleted successfully' });
  } catch (error) {
    return res
      .status(500)
      .json({ message: 'Error deleting note', error: error.message });
  }
};

module.exports = {
  createNote,
  getNotes,
  getAllNotesAdmin,
  getNoteById,
  updateNote,
  deleteNote,
};
