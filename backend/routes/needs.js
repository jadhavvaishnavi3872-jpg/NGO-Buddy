const express = require('express');
const router  = express.Router();
const {
  getNeeds, getNeedById, createNeed, updateNeed, deleteNeed,
} = require('../controllers/needsController');
const { protect, authorize } = require('../middleware/auth');

// @route  GET  /api/needs
router.get('/',    getNeeds);

// @route  GET  /api/needs/:id
router.get('/:id', getNeedById);

// @route  POST /api/needs  (NGO only)
router.post('/',      protect, authorize('ngo', 'admin'), createNeed);

// @route  PUT  /api/needs/:id
router.put('/:id',   protect, authorize('ngo', 'admin'), updateNeed);

// @route  DELETE /api/needs/:id
router.delete('/:id', protect, authorize('ngo', 'admin'), deleteNeed);

module.exports = router;
