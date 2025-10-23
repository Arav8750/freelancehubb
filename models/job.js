const mongoose = require('mongoose');
const JobSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  budget: String,
  hours: String,
  client: String,
  createdAt: { type: Date, default: Date.now }
});
module.exports = mongoose.model('Job', JobSchema);