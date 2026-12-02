const express = require('express');
const {
  createNote,
  getNotes,
  getAllNotesAdmin,
  getNoteById,
  updateNote,
  deleteNote,
} = require('../controllers/noteController');
const { verifyToken, authorizeRoles } = require('../middleware/authMiddleware');

const router = express.Router();

router.use(verifyToken);

router.post('/', createNote);
router.get('/', getNotes);
router.get('/admin/all', authorizeRoles('admin'), getAllNotesAdmin);
router.get('/:id', getNoteById);
router.put('/:id', updateNote);
router.delete('/:id', deleteNote);

module.exports = router;
