require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const resumeRoutes = require('./routes/resume');

const app = express();
app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect(process.env.MONGODB_URI || "mongodb://localhost:27017/resume_builder")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

app.use("/api", resumeRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log("Server running on", PORT));
