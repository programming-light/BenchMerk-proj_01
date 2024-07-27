const mongoose = require('mongoose');
const { Schema } = mongoose;

const detailsSchema = new Schema({
  detailsTitle: { type: String, required: true },
  description: { type: String, required: true },
  subitems: { type: [String], required: true }
});

const serviceSchema = new Schema({
  title: { type: String, required: true },
  img: { type: String, required: true },
  description: { type: String, required: true },
  subServices: { type: [String], required: true },
  details: {
    type: [detailsSchema],
    required: true
  }
});

const Service = mongoose.model('services', serviceSchema);

module.exports = Service;
