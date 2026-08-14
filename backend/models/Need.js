const mongoose = require('mongoose');

const NeedSchema = new mongoose.Schema(
  {
    title:       { type: String, required: true, trim: true },
    description: { type: String, required: true },
    category: {
      type: String,
      enum: ['food', 'education', 'health', 'shelter', 'environment', 'women', 'children', 'disaster', 'other'],
      required: true,
    },
    urgency: {
      type: String,
      enum: ['urgent', 'moderate', 'low'],
      default: 'moderate',
    },
    needType: {
      type: String,
      enum: ['funds', 'volunteers', 'supplies'],
      required: true,
    },

    // Monetary goal
    targetAmount:  { type: Number, default: 0 },
    raisedAmount:  { type: Number, default: 0 },

    // Volunteer goal
    volunteersNeeded: { type: Number, default: 0 },
    volunteersJoined: { type: Number, default: 0 },

    location: { type: String },
    deadline: { type: Date },
    status:   { type: String, enum: ['active', 'closed', 'pending'], default: 'active' },

    // Relation to NGO
    postedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },

    // Donors/volunteers who pledged
    supporters: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  },
  { timestamps: true }
);

module.exports = mongoose.model('Need', NeedSchema);
