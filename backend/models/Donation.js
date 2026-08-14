const mongoose = require('mongoose');

const DonationSchema = new mongoose.Schema(
  {
    need:        { type: mongoose.Schema.Types.ObjectId, ref: 'Need', required: true },
    donor:       { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    donationType:{ type: String, enum: ['money', 'items'], required: true },

    // Money donation
    amount:      { type: Number },
    anonymous:   { type: Boolean, default: false },
    message:     { type: String },

    // Item donation
    items:       [{ type: String }],
    itemCondition: { type: String, enum: ['new', 'like-new', 'good', 'fair'] },
    deliveryMode:  { type: String, enum: ['dropoff', 'courier', 'pickup', 'event'] },
    donorCity:     { type: String },
    donorPhone:    { type: String },

    status: { type: String, enum: ['pending', 'confirmed', 'completed'], default: 'pending' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Donation', DonationSchema);
