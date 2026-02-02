/* eslint-disable no-unused-vars */
import React, { useState, useRef } from "react";
import { Certificate } from "./Certificate";
import { Download, Loader2 } from "lucide-react";
import html2canvas from "html2canvas";
import { jsPDF } from "jspdf";
import { motion } from "framer-motion";

export const CertificateDownload = () => {
  const [name, setName] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const printRef = useRef(null);

  const handleDownload = async () => {
    if (!name.trim()) {
      alert("Please enter a name first.");
      return;
    }

    setIsGenerating(true);

    try {
      // 1. Capture the High-Res Hidden Certificate
      const element = printRef.current;

      // Wait for fonts to be ready (optional but good practice)
      document.fonts.ready.then(async () => {});

      const canvas = await html2canvas(element, {
        scale: 3, // 3x scale for crisp text (approx 300 DPI)
        useCORS: true,
        backgroundColor: "#ffffff",
        logging: true, // Enable logging for debug
      });

      const imgData = canvas.toDataURL("image/png");

      // 2. Generate PDF
      const pdf = new jsPDF({
        orientation: "landscape",
        unit: "mm",
        format: "a4",
      });

      // A4 Landscape dimensions: 297mm x 210mm
      const pageWidth = 297;
      const pageHeight = 210;

      pdf.addImage(imgData, "PNG", 0, 0, pageWidth, pageHeight);
      pdf.save(`${name.replace(/\s+/g, "_")}_Certificate.pdf`);
    } catch (error) {
      console.error("PDF Generation Failed:", error);
      alert(`Failed to generate PDF: ${error.message}`);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen bg-neutral-900 text-white font-sans selection:bg-red-500 selection:text-white flex flex-col items-center py-12 px-4 sm:px-8">
      {/* Header */}
      <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 text-center">
        Get Your <span className="text-red-500">NSK AI</span> Certificate
      </h1>
      <p className="text-neutral-400 mb-12 text-center max-w-lg">
        Enter your name below to generate your official proof of participation.
      </p>

      {/* Input Section */}
      <div className="w-full max-w-md flex flex-col gap-4 mb-12">
        <label className="flex flex-col gap-2">
          <span className="text-sm font-medium ml-1 text-neutral-300">
            Full Name
          </span>
          <input
            type="text"
            placeholder="e.g. Ifeanyi Okala"
            className="w-full bg-neutral-800 border border-neutral-700 rounded-xl px-5 py-4 text-lg focus:outline-none focus:ring-2 focus:ring-red-500 transition-all placeholder:text-neutral-600"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </label>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleDownload}
          disabled={isGenerating}
          className="group relative w-full bg-white text-neutral-900 font-bold text-lg rounded-xl px-6 py-4 flex items-center justify-center gap-3 overflow-hidden disabled:opacity-70 disabled:cursor-not-allowed"
        >
          {/* Button Content */}
          <span className="relative z-10 flex items-center gap-2">
            {isGenerating ? (
              <>
                <Loader2 className="animate-spin w-5 h-5 text-red-600" />
                Generating...
              </>
            ) : (
              <>
                Download PDF
                <Download className="w-5 h-5 text-red-600 group-hover:translate-y-1 transition-transform" />
              </>
            )}
          </span>

          {/* Hover Effect Background */}
          <div className="absolute inset-0 bg-neutral-200 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
        </motion.button>
      </div>

      {/* Live Preview Section */}
      <div className="relative w-full max-w-5xl flex flex-col items-center">
        <h3 className="text-neutral-500 text-sm font-bold uppercase tracking-widest mb-4">
          Live Preview
        </h3>

        {/* Scale Container - Fits the large certificate into visual space */}
        <div className="w-full overflow-hidden rounded-2xl shadow-2xl border border-neutral-800 bg-neutral-900">
          <div className="w-full relative" style={{ aspectRatio: "1.414" }}>
            {/* 
                 We use CSS container queries or a simple scale transform here. 
                 For simplicity: Responsive scaling using CSS `transform` on a wrapper 
              */}
            <div className="absolute top-0 left-0 origin-top-left transform scale-[0.3] sm:scale-[0.45] md:scale-[0.6] lg:scale-[0.8] xl:scale-[0.9]">
              <Certificate learnerName={name} />
            </div>
          </div>
        </div>
      </div>

      {/* HIDDEN: High-Res Print Version */}
      {/* Positioned off-screen but rendered for html2canvas to grab */}
      <div
        className="fixed top-0 left-0 pointer-events-none opacity-0 overflow-hidden"
        style={{ zIndex: -100 }}
      >
        <div className="p-8 bg-white">
          {" "}
          {/* Add padding to prevent cut-off issues if any */}
          <Certificate ref={printRef} learnerName={name} />
        </div>
      </div>
    </div>
  );
};
