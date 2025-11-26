// frontend/src/components/PdfExportButton.jsx
import React, { useRef } from "react";

// Try default import first (normal case)
import ReactToPrintDefault from "react-to-print";

/**
 * PdfExportButton
 *
 * Props:
 * - targetRef: React ref pointing to the DOM element that contains only the resume preview
 * - fileName: optional filename for the generated document (default "nxtResume")
 *
 * Behavior:
 * - If react-to-print is present, uses it to print/export only the `targetRef` element.
 * - If not present or import shape is unexpected, falls back to opening a dedicated print window
 *   with only the preview HTML and then calling print().
 */
export default function PdfExportButton({ targetRef, fileName = "nxtResume" }) {
  const triggerRef = useRef();

  // Determine usable react-to-print component (some bundlers require .default)
  const ReactToPrint = ReactToPrintDefault && (ReactToPrintDefault.default || ReactToPrintDefault);

  // Page style injected into the printed document (A4, margins)
  const pageStyle = `
    @page { size: A4; margin: 18mm; }
    @media print {
      html, body {
        width: 210mm;
        height: 297mm;
        margin: 0;
        padding: 0;
      }
      * { -webkit-print-color-adjust: exact; color-adjust: exact; }
    }
  `;

  // Fallback print: open a new window containing only the preview HTML and print it
  const fallbackPrint = () => {
    if (!targetRef?.current) {
      window.print();
      return;
    }

    const html = targetRef.current.outerHTML;

    // Build a minimal HTML page for printing
    const win = window.open("", "_blank", "noopener,noreferrer");
    if (!win) {
      // If popup blocked, fall back to printing current page
      window.print();
      return;
    }

    // Inline small CSS to make printed resume clean
    const inlineCSS = `
      html,body { margin:0; padding:0; font-family: Inter, system-ui, -apple-system, "Segoe UI", Roboto, Arial; -webkit-print-color-adjust: exact; color-adjust: exact; }
      .nxtresume-print-wrapper { box-shadow: none !important; border: none !important; width: 100%; background: white; }
      @page { size: A4; margin: 18mm; }
    `;

    win.document.open();
    win.document.write(`
      <!doctype html>
      <html>
        <head>
          <meta charset="utf-8" />
          <title>${fileName}</title>
          <style>${inlineCSS}</style>
        </head>
        <body>
          <div class="nxtresume-print-wrapper">
            ${html}
          </div>
        </body>
      </html>
    `);
    win.document.close();

    // Give the new window a moment to render before printing
    setTimeout(() => {
      try {
        win.focus();
        win.print();
      } catch (e) {
        console.error("Print failed:", e);
        win.close();
      }
    }, 500);
  };

  // If ReactToPrint is available and is a function/component, use it
  if (ReactToPrint && typeof ReactToPrint === "function") {
    return (
      <ReactToPrint
        content={() => targetRef?.current}
        trigger={() => (
          <button ref={triggerRef} className="btn btn-primary" title="Export nxtResume as PDF">
            Export nxtResume PDF
          </button>
        )}
        pageStyle={pageStyle}
        documentTitle={fileName}
        removeAfterPrint={true}
      />
    );
  }

  // Otherwise render fallback button
  return (
    <button className="btn btn-primary" onClick={fallbackPrint} title="Export nxtResume as PDF">
      Export nxtResume PDF
    </button>
  );
}
