const Resume = require("../models/Resume");
const { getAIResponse } = require("../services/openai");

exports.getAISuggestions = async (req, res) => {
  try {
    const suggestions = await getAIResponse(req.body);
    res.json({ ok: true, suggestions });
  } catch (e) {
    res.status(500).json({ ok: false, error: e.message });
  }
};

exports.saveResume = async (req, res) => {
  const doc = new Resume(req.body);
  await doc.save();
  res.json({ ok: true, id: doc._id });
};

exports.getResume = async (req, res) => {
  const data = await Resume.findById(req.params.id);
  res.json({ ok: true, resume: data });
};
