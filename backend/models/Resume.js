const mongoose = require('mongoose');

const ExperienceSchema = new mongoose.Schema({
  company: String,
  role: String,
  bullets: [String],
  duration: String
});

const ResumeSchema = new mongoose.Schema({
  name: String,
  email: String,
  phone: String,
  location: String,
  summary: String,
  skills: [String],
  experience: [ExperienceSchema],
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Resume', ResumeSchema);
