"use client";

import React from 'react';

const NeoTicker = () => {
  return (
    <div className="pv-ticker-wrap">
      {/* 1. THE TRACK - Reduced horizontal padding for a tighter fit */}
      <div className="ticker-track">
        
        {/* BLOCK 1 */}
        <span className="t-subject">Pharmacology-II</span>
        <span className="t-sep">✦</span>
        <span className="t-tool"><span className="tool-icon">⚡</span> SOAP Builder</span>
        <span className="t-sep">✦</span>
        <span className="t-subject">Medicinal Chemistry</span>
        <span className="t-sep">✦</span>
        <span className="t-tool"><span className="tool-icon">💊</span> Interaction Checker</span>
        <span className="t-sep">✦</span>
        <span className="t-subject">Pharmacotherapeutics</span>
        <span className="t-sep">✦</span>
        <span className="t-tool"><span className="tool-icon">🧮</span> Renal Calculator</span>
        <span className="t-sep">✦</span>
        <span className="t-subject">Human Anatomy</span>
        <span className="t-sep">✦</span>
        <span className="t-tool"><span className="tool-icon">🧪</span> Lab Values</span>
        <span className="t-sep">✦</span>
        <span className="t-subject">Pathophysiology</span>
        <span className="t-sep">✦</span>
        <span className="t-tool"><span className="tool-icon">📚</span> Drug References</span>
        <span className="t-sep">✦</span>

        {/* BLOCK 2 (REPEATED FOR LOOP) */}
        <span className="t-subject">Pharmacology-II</span>
        <span className="t-sep">✦</span>
        <span className="t-tool"><span className="tool-icon">⚡</span> SOAP Builder</span>
        <span className="t-sep">✦</span>
        <span className="t-subject">Medicinal Chemistry</span>
        <span className="t-sep">✦</span>
        <span className="t-tool"><span className="tool-icon">💊</span> Interaction Checker</span>
        <span className="t-sep">✦</span>
        <span className="t-subject">Pharmacotherapeutics</span>
        <span className="t-sep">✦</span>
        <span className="t-tool"><span className="tool-icon">🧮</span> Renal Calculator</span>
        <span className="t-sep">✦</span>
        <span className="t-subject">Human Anatomy</span>
        <span className="t-sep">✦</span>
        <span className="t-tool"><span className="tool-icon">🧪</span> Lab Values</span>
        <span className="t-sep">✦</span>
        <span className="t-subject">Pathophysiology</span>
        <span className="t-sep">✦</span>
        <span className="t-tool"><span className="tool-icon">📚</span> Drug References</span>
        <span className="t-sep">✦</span>
      </div>

      <div className="ticker-fade"></div>

      {/* WHERE STYLE LIVES: Right here at the bottom */}
      <style jsx>{`
        .pv-ticker-wrap {
          width: 100%;
          height: 60px; /* REDUCED HEIGHT - More sleek/professional */
          display: flex;
          align-items: center;
          overflow: hidden;
          position: relative;
          background: #003B46; /* Matches your clinical theme */
          border-top: 1px solid rgba(255, 255, 255, 0.05);
          border-bottom: 1px solid rgba(255, 255, 255, 0.05);
        }
        .ticker-track {
          display: flex;
          align-items: center;
          width: max-content;
          animation: scrollTick 60s linear infinite;
        }
        .pv-ticker-wrap:hover .ticker-track {
          animation-play-state: paused;
        }
        @keyframes scrollTick {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .t-subject {
          font-size: 13px; /* Slightly smaller font to match height */
          font-weight: 600;
          color: rgba(255, 255, 255, 0.6);
          white-space: nowrap;
          text-transform: uppercase;
          letter-spacing: 0.8px;
        }
        .t-tool {
          font-size: 12px;
          font-weight: 700;
          color: #a5f3fc;
          background: rgba(165, 243, 252, 0.08); 
          border: 1px solid rgba(165, 243, 252, 0.15);
          padding: 6px 14px;
          border-radius: 999px;
          white-space: nowrap;
          display: flex;
          align-items: center;
          gap: 6px;
        }
        .t-sep {
          color: rgba(255, 255, 255, 0.1);
          margin: 0 30px;
          font-size: 10px;
        }
        .ticker-fade {
          position: absolute; top: 0; left: 0;
          width: 100%; height: 100%; pointer-events: none;
          background: linear-gradient(to right, #003B46 0%, transparent 10%, transparent 90%, #003B46 100%);
        }
      `}</style>
    </div>
  );
};

export default NeoTicker;
