const mongoose = require('mongoose');

const apiSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    category: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
    },
    icon: {
      type: String,
      default: '⚡',
    },
    rating: {
      type: String,
      default: '4.8',
    },
    users: {
      type: String,
      default: '1.5k users',
    },
    price: {
      type: String,
      default: 'Free',
    },
    type: {
      type: String,
      enum: ['Free', 'Paid', 'Freemium'],
      default: 'Free',
    },
    endpoint: {
      type: String,
      default: 'https://api.apihub.dev/v1/resource',
    },
    creator: {
      type: String,
      default: 'Community Developer',
    },
  },
  {
    timestamps: true,
  }
);

// Prevent re-compilation of model in dev mode
const Api = mongoose.models.Api || mongoose.model('Api', apiSchema);

module.exports = Api;
