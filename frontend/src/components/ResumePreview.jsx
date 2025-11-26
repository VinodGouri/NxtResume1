import React from "react";

export default function ResumePreview({ data }) {
  if (!data) {
    return (
      <div style={{ padding: 18 }}>
        <div style={{ fontWeight: 700, marginBottom: 6 }}>nxtResume Preview</div>
        <div className="helper">No data yet — fill the form and click Preview.</div>
      </div>
    );
  }

  return (
    <div>
      <header>
        <div className="name">{data.name || "Your Name"}</div>
        <div className="contact">
          {data.email || ""} {data.email && data.phone ? " · " : ""} {data.phone || ""}
          {data.location ? ` · ${data.location}` : ""}
        </div>
      </header>

      <section className="section">
        <h4>Summary</h4>
        <div>{data.summary || "Professional summary will appear here."}</div>
      </section>

      <section className="section">
        <h4>Skills</h4>
        <div className="skill-list">
          {(data.skills || []).map((s, i) => (
            <div key={i} className="skill-pill">
              {s}
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <h4>Experience</h4>
        <div>
          {(data.experience || []).map((exp, idx) => (
            <div key={idx} className="exp-item">
              <div>
                <span className="exp-role">{exp.role || "Role"}</span>
                <span className="exp-company">{exp.company || ""}</span>
              </div>
              <div className="exp-bullets">
                <ul>
                  {(exp.bullets || []).map((b, bi) => (
                    <li key={bi}>{b}</li>
                  ))}
                </ul>
              </div>
              {exp.duration && (
                <div style={{ fontSize: 12, color: "#6b7280", marginTop: 6 }}>
                  {exp.duration}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      <div className="hr" style={{ marginTop: 12 }} />
      <div className="helper" style={{ marginTop: 8 }}>
        Export this area as a PDF using the export button. This is powered by
        nxtResume.
      </div>
    </div>
  );
}
