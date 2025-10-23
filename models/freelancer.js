const mongoose = require('mongoose');
const FreelancerSchema = new mongoose.Schema({
  name: { type: String, required: true },
  skills: String,
  rate: String,
  experience: String,
  contact: String,
  createdAt: { type: Date, default: Date.now }
});
module.exports = mongoose.model('Freelancer', FreelancerSchema);