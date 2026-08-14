const Need = require('../models/Need');

// @desc  Get all needs (with optional filters)
// @route GET /api/needs
const getNeeds = async (req, res) => {
  try {
    const { category, urgency, needType, location, status } = req.query;
    const filter = {};
    if (category) filter.category = category;
    if (urgency)  filter.urgency  = urgency;
    if (needType) filter.needType = needType;
    if (location) filter.location = new RegExp(location, 'i');
    if (status)   filter.status   = status;
    else          filter.status   = 'active';

    const needs = await Need.find(filter)
      .populate('postedBy', 'firstName orgName city isVerified')
      .sort({ createdAt: -1 });

    res.json(needs);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @desc  Get single need
// @route GET /api/needs/:id
const getNeedById = async (req, res) => {
  try {
    const need = await Need.findById(req.params.id)
      .populate('postedBy', 'firstName orgName city isVerified');
    if (!need) return res.status(404).json({ message: 'Need not found' });
    res.json(need);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @desc  Create need (NGO only)
// @route POST /api/needs
const createNeed = async (req, res) => {
  try {
    const need = await Need.create({ ...req.body, postedBy: req.user._id });
    res.status(201).json(need);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// @desc  Update need
// @route PUT /api/needs/:id
const updateNeed = async (req, res) => {
  try {
    const need = await Need.findByIdAndUpdate(req.params.id, req.body, {
      new: true, runValidators: true,
    });
    if (!need) return res.status(404).json({ message: 'Need not found' });
    res.json(need);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// @desc  Delete need
// @route DELETE /api/needs/:id
const deleteNeed = async (req, res) => {
  try {
    const need = await Need.findByIdAndDelete(req.params.id);
    if (!need) return res.status(404).json({ message: 'Need not found' });
    res.json({ message: 'Need removed' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getNeeds, getNeedById, createNeed, updateNeed, deleteNeed };
