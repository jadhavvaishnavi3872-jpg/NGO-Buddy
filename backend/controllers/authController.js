const jwt  = require('jsonwebtoken');
const User = require('../models/User');

// Generate JWT
const generateToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '30d' });

// @desc   Register user
// @route  POST /api/auth/register
const registerUser = async (req, res) => {
  const { firstName, lastName, email, password, role, orgName, regNumber, city, phone } = req.body;

  try {
    const exists = await User.findOne({ email });
    if (exists) return res.status(400).json({ message: 'User already exists' });

    const user = await User.create({ firstName, lastName, email, password, role, orgName, regNumber, city, phone });

    res.status(201).json({
      _id:       user._id,
      firstName: user.firstName,
      email:     user.email,
      role:      user.role,
      token:     generateToken(user._id),
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @desc   Login user
// @route  POST /api/auth/login
const loginUser = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });
    if (user && (await user.matchPassword(password))) {
      res.json({
        _id:       user._id,
        firstName: user.firstName,
        email:     user.email,
        role:      user.role,
        token:     generateToken(user._id),
      });
    } else {
      res.status(401).json({ message: 'Invalid email or password' });
    }
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @desc   Get current user
// @route  GET /api/auth/me
const getMe = async (req, res) => {
  res.json(req.user);
};

module.exports = { registerUser, loginUser, getMe };
