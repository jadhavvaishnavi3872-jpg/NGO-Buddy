const express  = require('express');
const router   = express.Router();
const { makeDonation, getDonationsByNeed, getMyDonations } = require('../controllers/donationsController');
const { protect } = require('../middleware/auth');

// @route  POST /api/donations
router.post('/',            protect, makeDonation);

// @route  GET  /api/donations/need/:needId
router.get('/need/:needId', getDonationsByNeed);

// @route  GET  /api/donations/me
router.get('/me',           protect, getMyDonations);

module.exports = router;
