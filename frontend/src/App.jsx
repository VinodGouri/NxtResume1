// frontend/src/App.jsx
import React, { useState, useRef } from "react";
import ResumeForm from "./components/ResumeForm";
import ResumePreview from "./components/ResumePreview";
import PdfExportButton from "./components/PdfExportButton";

export default function App() {
  const [resume, setResume] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const previewRef = useRef();

  const showMessage = (text, timeout = 2500) => {
    setMessage(text);
    setTimeout(() => setMessage(""), timeout);
  };

  const handleSetPreview = (data) => {
    setResume(data);
    setMessage("");
  };

  return (
    <div className="app">
      <header className="header">
        <div className="brand">
          <div className="logo">NX</div>

          <div>
            <div className="title">nxtResume</div>
            <div className="subtitle">AI-powered resume builder</div>
          </div>
        </div>

        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
          <div style={{ fontSize: 13, color: "#6b7280" }}>
            {loading ? "Processing…" : "Ready"}
          </div>
        </div>
      </header>

      <main className="main-grid">
        <div className="panel form">
          <h3 style={{ margin: 0, marginBottom: 10 }}>Your Resume</h3>
          <p className="helper">
            Enter details. Click “Get AI Suggestions” or “Preview”.
          </p>

          <ResumeForm
            setPreview={(data) => handleSetPreview(data)}
            setLoading={setLoading}
            showMessage={showMessage}
          />

          <div className="hr" />

          <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
            <button
              className="btn btn-primary"
              onClick={() => {
                if (!resume) {
                  handleSetPreview({
                    name: "Jane Doe",
                    email: "jane@example.com",
                    phone: "+91-90000-00000",
                    location: "Mumbai, India",
                    summary:
                      "Product-focused software engineer delivering customer value.",
                    skills: ["JavaScript", "React", "Node.js"],
                    experience: [
                      {
                        company: "ACME Corp",
                        role: "Frontend Engineer",
                        bullets: [
                          "Built a customer-facing dashboard used by 10k+ users.",
                          "Reduced page load time by 40% via optimization.",
                        ],
                        duration: "2022 - Present",
                      },
                    ],
                  });
                  showMessage("Sample resume loaded");
                } else {
                  showMessage("Preview updated");
                }
              }}
            >
              Load Sample
            </button>

            <button
              className="btn btn-ghost"
              onClick={() => {
                setResume(null);
                showMessage("Preview cleared");
              }}
            >
              Clear Preview
            </button>
          </div>

          {message && (
            <div className="footer-note" style={{ marginTop: 12 }}>
              {message}
            </div>
          )}
        </div>

        <div>
          <div className="panel">
            <div className="preview-header">
              <div>
                <strong style={{ fontSize: 15 }}>Live Preview</strong>
                <div className="helper">This section exports to PDF.</div>
              </div>
              <PdfExportButton targetRef={previewRef} />
            </div>

            <div ref={previewRef} className="resume-card">
              <ResumePreview data={resume} />
            </div>
          </div>

          <div style={{ marginTop: 12 }}>
            <div className="panel">
              <div style={{ fontSize: 13, color: "#6b7280" }}>
                Tip: Use “Get AI Suggestions” to optimize the resume.
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
