import React, { forwardRef } from "react";
import { GoldSeal } from "./GoldSeal";
import { RedGlobe } from "./RedGlobe";

export const Certificate = forwardRef(({ learnerName }, ref) => {
  return (
    <div className="w-full overflow-hidden">
      {/* 
        A4 Landscape Ratio: 297mm x 210mm = 1.414 
        NOTE: Replaced Tailwind colors with HEX for html2canvas compatibility (Tailwind 4 uses oklch which html2canvas fail on)
      */}
      <div
        ref={ref}
        id="certificate-node"
        className="relative mx-auto shadow-2xl overflow-hidden flex flex-col p-16 select-none"
        style={{
          width: "1123px",
          height: "794px",
          backgroundColor: "#ffffff",
          color: "#000000",
          // Subtle paper texture gradient
          background:
            "radial-gradient(circle at 30% 30%, #ffffff 0%, #f3f4f6 100%)",
          // Force standard font families as well
          fontFamily: "Montserrat, sans-serif",
        }}
      >
        {/* Background Patterns */}
        <div
          className="absolute top-0 left-0 w-full h-full opacity-30 pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(135deg, #f0f0f0 25%, transparent 25%), linear-gradient(225deg, #f0f0f0 25%, transparent 25%), linear-gradient(45deg, #f0f0f0 25%, transparent 25%), linear-gradient(315deg, #f0f0f0 25%, transparent 25%)",
            backgroundPosition: "10px 0, 10px 0, 0 0, 0 0",
            backgroundSize: "20px 20px",
            backgroundRepeat: "repeat",
          }}
        />

        {/* Top Elements */}
        <div className="relative z-10 flex justify-between items-start">
          <div className="flex flex-col gap-2">
            {/* Logo Placeholder */}
            <div
              className="flex items-center gap-1 font-black text-3xl tracking-tighter"
              style={{ color: "#ff0004", fontWeight: 900 }}
            >
              <span>NSK</span>
              {""}
              <span style={{ color: "#ff0004" }}>AI</span>
            </div>
          </div>

          {/* Gold Seal Positioned Absolutely top right typically, but flex works too */}
          <div className="absolute -top-6 -right-6 w-48 h-60">
            <GoldSeal />
          </div>
        </div>

        {/* Main Title Content */}
        <div className="relative z-10 mt-16 font-montserrat">
          <h1
            className="text-8xl font-black uppercase tracking-wide leading-tight"
            style={{ color: "#111827" }}
          >
            Certificate
          </h1>
          <p
            className="text-4xl font-normal tracking-wide mt-2 ml-1"
            style={{ color: "#4B5563" }}
          >
            of participation
          </p>
        </div>

        {/* Present Text */}
        <div className="relative z-10 mt-16 ml-1">
          <p
            className="text-sm font-bold tracking-[0.2em] uppercase"
            style={{ color: "#6B7280" }}
          >
            We are proudly presenting this to
          </p>
        </div>

        {/* Name Field - The Star */}
        <div className="relative z-10 mt-8 mb-8">
          <h2
            className="text-6xl font-montserrat font-bold inline-block min-w-[500px]"
            style={{
              color: "#111827",
              borderBottom: "4px solid #111827",
              paddingBottom: "30px",
            }}
          >
            {learnerName || "Learner Name"}
          </h2>
        </div>

        {/* Description */}
        <div
          className="relative z-10 max-w-lg font-medium leading-relaxed tracking-wider text-sm mt-4"
          style={{ color: "#374151" }}
        >
          <p className="uppercase">
            As proof of participation in the <br />
            <span className="font-bold">2026 NSK.AI Exchange</span> <br />
            <span className="font-bold">Conference</span>
          </p>
        </div>

        {/* Footer / Signature */}
        <div className="relative z-10 mt-auto flex items-end">
          <div className="flex flex-col">
            {/* Signature Fake */}
            <div
              className="font-pinyon text-6xl mb-2 transform -rotate-12 translate-x-4"
              style={{
                color: "#1F2937",
                fontFamily: '"Pinyon Script", cursive',
              }}
            >
              Ifeanyi
            </div>
            <div
              className="h-0.5 w-64 mb-2"
              style={{ backgroundColor: "#1F2937" }}
            ></div>
            <p className="font-bold text-xl uppercase">Ifeanyi Okala</p>
            <p className="text-xs tracking-wider" style={{ color: "#6B7280" }}>
              FOUNDER/DIRECTOR <br /> OF NSK.AI
            </p>
          </div>
        </div>

        {/* Bottom Right Globe */}
        <div className="absolute -bottom-20 -right-20 w-[600px] h-[600px] pointer-events-none">
          <RedGlobe />
        </div>
      </div>
    </div>
  );
});

Certificate.displayName = "Certificate";
