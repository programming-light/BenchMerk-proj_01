const mongoose = require('mongoose');
const { Schema } = mongoose;

const detailsSchema = new Schema({
  detailsTitle: { type: String, required: true },
  description: { type: String, required: true },
  subitems: { type: [String], required: true }
});

const serviceSchema = new Schema({
  title: { type: String, required: true },
  thumbnail: { type: String, required: true },
  description: { type: String, required: true },
  subServices: { type: [String], required: true },
  status: { type: String, default: 'publish' },
  details: {
    type: [detailsSchema],
    required: true
  }
}, { timestamps: true });

const Service = mongoose.model('services', serviceSchema);

module.exports = Service;