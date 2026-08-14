const Donation = require('../models/Donation');
const Need     = require('../models/Need');

// @desc  Make a donation (money or items)
// @route POST /api/donations
const makeDonation = async (req, res) => {
  try {
    const donation = await Donation.create({ ...req.body, donor: req.user._id });

    // Update raised amount if money donation
    if (req.body.donationType === 'money' && req.body.amount) {
      await Need.findByIdAndUpdate(req.body.need, {
        $inc: { raisedAmount: req.body.amount },
        $addToSet: { supporters: req.user._id },
      });
    } else {
      await Need.findByIdAndUpdate(req.body.need, {
        $addToSet: { supporters: req.user._id },
      });
    }

    res.status(201).json(donation);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// @desc  Get donations for a specific need
// @route GET /api/donations/need/:needId
const getDonationsByNeed = async (req, res) => {
  try {
    const donations = await Donation.find({ need: req.params.needId })
      .populate('donor', 'firstName anonymous');
    res.json(donations);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @desc  Get my donations
// @route GET /api/donations/me
const getMyDonations = async (req, res) => {
  try {
    const donations = await Donation.find({ donor: req.user._id })
      .populate('need', 'title category');
    res.json(donations);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { makeDonation, getDonationsByNeed, getMyDonations };
