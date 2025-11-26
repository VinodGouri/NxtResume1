const express = require("express");
const router = express.Router();
const { getAISuggestions, saveResume, getResume } = require("../controllers/resumeController");

router.post("/ai-suggestions", getAISuggestions);
router.post("/resume", saveResume);
router.get("/resume/:id", getResume);

module.exports = router;
