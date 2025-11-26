import { useState, useRef } from "react";
import ResumeForm from "../components/ResumeForm";
import ResumePreview from "../components/ResumePreview";
import PdfExportButton from "../components/PdfExportButton";

export default function Home() {
  const [resume, setResume] = useState(null);
  const ref = useRef();

  return (
    <div>
      <ResumeForm setPreview={setResume} />
      <PdfExportButton targetRef={ref} />
      <div ref={ref}>
        <ResumePreview data={resume} />
      </div>
    </div>
  );
}
