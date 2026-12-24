"use client";

/** Opens the browser print dialog (for saving the CV as a PDF). */
export default function PrintButton() {
  return (
    <button type="button" className="btn min-h-[50px] rounded-[12px] bg-lamp text-navy" onClick={() => window.print()}>
      הדפסה או שמירה כ‑PDF
    </button>
  );
}
