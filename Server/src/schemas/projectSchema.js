const mongoose = require('mongoose');
const { Schema } = mongoose;


const projectSchema = new Schema({
  project_name: { type: String, required: true },
  service: { type: String, required: true },
  subtitle: { type: String, required: true },
  short_description: { type: String, required: true },
  sector: { type: String, required: true },
  sub_sector: { type: String, required: true },
  about_project: {
    city: { type: String, required: true },
    region: { type: String, required: true },
    fullAddress: { type: String, required: true },
    budget: { type: String, required: true },
    size: { type: String, required: true },
    year_completed: { type: Number, required: true },
    description: { type: String, required: true },
    amenities: { type: [String], required: true }
  },
  contributors: { type: [String], required: true },
  client_challenge_des: { type: String, required: true },
  approach_and_solution_des: { type: String, required: true },
  about_description: { type: String, required: true },

  client: {
    name: { type: String, required: true },
    title: { type: String, required: true },
    number: { type: String, required: true },
    feedback: { type: String, required: true }
  },
  project_images: {
    type: [String],
    required: true,
  },
  thumbnail: {
    type: String,
    required: true
  },
  project_video: { type: String, required: true },
  three_d_image: [Object],
  settings: {
    status: { type: String, required: true },
    project_status: { type: String, required: true },
    isFeatured: { type: Boolean, required: true },
    is3dModel: { type: Boolean, required: true },
    isHeroSlider: { type: Boolean, required: true }
  }
}, { timestamps: true });

const Project = mongoose.model('Project', projectSchema);

module.exports = Project;
