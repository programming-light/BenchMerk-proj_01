const mongoose = require('mongoose');
const { Schema } = mongoose;

const contributorSchema = new Schema({
  name: { type: String, required: true },
  designation: { type: String, required: true },
  experience: { type: String, required: true },
  specialization: { type: String, required: true }
});

const projectSchema = new Schema({
  project_name: { type: String, required: true },
  service: {
    service_id: { type: String, required: true },
    service_name: { type: String, required: true }
  },
  isFeatured: { type: Boolean, required: true },
  subtitle: { type: String, required: true },
  description: { type: String, required: true },
  client: { type: String, required: true },
  region: { type: String, required: true },
  city: { type: String, required: true },
  budget: {
    type: String,
    required: true,
    validate: {
      validator: function(v) {
        return /^\$\d+(\.\d{1,2})? Million$/.test(v);
      },
      message: props => `${props.value} is not a valid budget format!`
    }
  },
  year_completed: { type: Number, required: true },
  size: {
    type: String,
    required: true,
    validate: {
      validator: function(v) {
        return /^\d+,?\d* sq\. ft\.$/.test(v);
      },
      message: props => `${props.value} is not a valid size format!`
    }
  },
  sector: { type: String, required: true },
  sub_sector: { type: String, required: true },
  about_project: {
    description: { type: String, required: true },
    total_floor_area: {
      type: String,
      required: true,
      validate: {
        validator: function(v) {
          return /^\d+,?\d* sq\. ft\.$/.test(v);
        },
        message: props => `${props.value} is not a valid total floor area format!`
      }
    },
    casino_floor_area: {
      type: String,
      required: true,
      validate: {
        validator: function(v) {
          return /^\d+,?\d* sq\. ft\.$/.test(v);
        },
        message: props => `${props.value} is not a valid casino floor area format!`
      }
    },
    guest_rooms: { type: Number, required: true },
    contributors: { type: [contributorSchema], required: true }, 
    amenities: { type: [String], required: true } 
  },
  client_challenge: {
    description: String
  },
  approach_and_solution: {
    description: String
  },
  customer_feedback: {
    customer_name: { type: String, required: true },
    title: { type: String, required: true },
    feedback: { type: String, required: true }
  },
  project_images: {
    type: [String],
    validate: {
      validator: function(v) {
        return v.every(url => /^https?:\/\/[^\s]+$/.test(url));
      },
      message: props => `${props.value} contains invalid URL(s)!`
    }
  },
  thumbnail: {
    type: String,
    validate: {
      validator: function(v) {
        return /^https?:\/\/[^\s]+$/.test(v);
      },
      message: props => `${props.value} is not a valid URL!`
    }
  },
  project_video: {
    type: String,
    validate: {
      validator: function(v) {
        return /^https?:\/\/www\.youtube\.com\/watch\?v=[^\s]+$/.test(v);
      },
      message: props => `${props.value} is not a valid YouTube URL!`
    }
  },
  three_d_image:  String
});

const Project = mongoose.model('Project', projectSchema);

module.exports = Project;
