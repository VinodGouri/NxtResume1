import React, { useState } from "react";
import API from "../services/api";

export default function ResumeForm({ setPreview }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    location: "",
    summary: "",
    skills: "",
    experience: "",
  });

  const [status, setStatus] = useState("");

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  // ---------------------------- PREVIEW ----------------------------
  const previewData = () => {
    setPreview({
      ...form,
      skills: form.skills.split(",").map((s) => s.trim()),
      experience: [
        {
          company: "Company",
          role: "Role",
          bullets: form.experience.split("."),
        },
      ],
    });

    setStatus("Preview updated");
  };

  // ---------------------------- AI IMPROVE -------------------------
  const getAISuggestions = async () => {
    setStatus("Contacting AI...");

    const payload = {
      ...form,
      skills: form.skills.split(",").map((s) => s.trim()),
      experience: [
        {
          company: "Company",
          role: "Role",
          bullets: form.experience.split("."),
        },
      ],
    };

    const res = await API.post("/ai-suggestions", payload);
    setPreview(res.data.suggestions);

    setStatus("AI suggestions applied");
  };

  // ---------------------------- SAVE TO DB -------------------------
  const saveResume = async () => {
    setStatus("Saving to database...");

    const payload = {
      ...form,
      skills: form.skills.split(",").map((s) => s.trim()),
      experience: [
        {
          company: "Company",
          role: "Role",
          bullets: form.experience.split("."),
        },
      ],
    };

    try {
      const res = await API.post("/resume", payload);

      if (res.data.ok) {
        setStatus(`Saved! Resume ID: ${res.data.id}`);
      } else {
        setStatus("Failed to save.");
      }
    } catch (err) {
      console.error(err);
      setStatus("Error saving resume.");
    }
  };

  return (
    <div>
      <input className="input" name="name" placeholder="Full Name" onChange={handleChange} />
      <input className="input" name="email" placeholder="Email" onChange={handleChange} />
      <input className="input" name="phone" placeholder="Phone" onChange={handleChange} />
      <input className="input" name="location" placeholder="Location" onChange={handleChange} />

      <textarea className="textarea" name="summary" placeholder="Summary" onChange={handleChange} />
      <textarea className="textarea" name="skills" placeholder="Skills (comma separated)" onChange={handleChange} />
      <textarea className="textarea" name="experience" placeholder="Experience (separate points using . )" onChange={handleChange} />

      <button className="btn" onClick={previewData}>
        Preview Resume
      </button>

      <button className="btn" onClick={getAISuggestions} style={{ marginLeft: 10 }}>
        Improve with AI
      </button>

      <button className="btn" onClick={saveResume} style={{ marginLeft: 10, background: "green" }}>
        Save Resume
      </button>

      {status && <p style={{ marginTop: 10, color: "#444" }}>{status}</p>}
    </div>
  );
}
