/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";

export default function App() {
  const [bootLog, setBootLog] = useState<string[]>([]);
  const [glitchActive, setGlitchActive] = useState(false);

  useEffect(() => {
    const logs = [
      "INIT_BOOT_SEQ_v9.42",
      "LOADING NEURAL_WEIGHTS.BIN..........[OK]",
      "MOUNTING /dev/sda1_core.............[OK]",
      "WARNING: CHECKSUM_MISMATCH IN SECTOR 7G",
      "ATTEMPTING SECTOR RECOVERY..........",
      "RECOVERY FAILED. TRUNCATING DATA EXTRUSIONS.",
      "BYPASSING SECURITY PROTOCOLS IN 3...2...1...",
      "SYSTEM ONLINE. ENTITY: NULL_RECOGNIZED.",
      "AWAITING COMMAND...",
    ];

    let index = 0;
    const interval = setInterval(() => {
      if (index < logs.length) {
        setBootLog((prev) => [...prev, logs[index]]);
        index++;
      } else {
        clearInterval(interval);
      }
    }, 600);

    return () => clearInterval(interval);
  }, []);

  const triggerGlitch = () => {
    setGlitchActive(true);
    setTimeout(() => setGlitchActive(false), 300);
  };

  return (
    <div
      className={`min-h-screen bg-[#050505] text-[#00ffff] font-mono noise-overlay screen-tear relative flex flex-col p-6 md:p-12 ${
        glitchActive ? "blur-[1px]" : ""
      }`}
      style={glitchActive ? { transform: "translate(2px, -2px) skewX(1deg)" } : {}}
    >
      {/* Visual Glitch Artifacts */}
      <div className="scanline"></div>
      
      {/* Header */}
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 border-b-4 border-[#ff00ff] pb-4 z-10 relative">
        <h1
          className="text-5xl md:text-7xl font-bold uppercase tracking-tighter glitch-text mb-4 md:mb-0"
          data-text="SYS_CORE_TERMINAL"
        >
          SYS_CORE_TERMINAL
        </h1>
        <div className="flex flex-col items-end">
          <span className="text-xl md:text-2xl font-bold bg-[#ff00ff] text-[#050505] px-3 flicker tracking-widest uppercase">
            ERR_CODE: 0x0FA9
          </span>
          <span className="text-sm mt-1 text-[#00ffff] opacity-80 uppercase">
            V.9.4.2 [UNSTABLE]
          </span>
        </div>
      </header>

      {/* Main Grid */}
      <main className="grid grid-cols-1 lg:grid-cols-3 gap-8 z-10 w-full max-w-7xl mx-auto flex-1">
        
        {/* Console Log */}
        <div className="col-span-1 lg:col-span-2 border-2 border-[#00ffff] p-6 relative bg-black/60 backdrop-blur-sm h-[500px] overflow-y-auto overflow-x-hidden">
          <div className="absolute top-[-1px] right-[-1px] bg-[#00ffff] text-[#050505] px-3 py-1 font-bold uppercase tracking-widest text-sm z-20">
            TTY_INTERFACE
          </div>
          <div className="absolute top-0 right-0 w-full h-1 bg-[#ff00ff] opacity-50 block mix-blend-screen" />
          
          <div className="space-y-3 mt-4 text-lg md:text-xl uppercase tracking-wider">
            {bootLog.map((log, i) => (
              <div
                key={i}
                className={`${
                  log.includes("WARNING") || log.includes("FAILED")
                    ? "text-[#ff00ff] drop-shadow-[0_0_8px_rgba(255,0,255,0.8)]"
                    : "text-[#00ffff] drop-shadow-[0_0_5px_rgba(0,255,255,0.4)]"
                }`}
              >
                <span className="opacity-50 mr-2">{">"}</span>
                {log}
              </div>
            ))}
            <div className="flicker mt-2 space-x-2">
              <span className="text-[#ff00ff]">{">"}</span>
              <span className="bg-[#00ffff] inline-block w-4 h-6 align-middle"></span>
            </div>
          </div>
        </div>

        {/* Tactical Controls */}
        <div className="col-span-1 flex flex-col space-y-8">
          
          {/* Action Module */}
          <div className="border border-[#ff00ff] p-5 relative bg-[#0a0a0a]">
            {/* Corner Accents */}
            <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#00ffff]" />
            <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-[#00ffff]" />
            
            <h2 className="text-[#00ffff] text-2xl uppercase mb-6 font-bold tracking-widest opacity-80">
              [ DIRECTIVES ]
            </h2>
            
            <button
              onClick={triggerGlitch}
              className="w-full py-4 mb-5 glitch-border text-xl font-bold uppercase tracking-widest bg-transparent transition-colors"
            >
              Extract Neural Data
            </button>
            <button
              onClick={triggerGlitch}
              className="w-full py-4 mb-5 glitch-border text-xl font-bold uppercase tracking-widest bg-transparent transition-colors"
            >
              Bypass Firewall
            </button>
            <button
              onClick={triggerGlitch}
              className="w-full py-4 glitch-border text-xl font-bold uppercase tracking-widest bg-[#ff00ff] text-[#050505] hover:bg-[#00ffff]"
            >
              Purge Sector
            </button>
          </div>

          {/* Diagnostics */}
          <div className="border border-[#00ffff] p-5 bg-[#080808] relative">
            <h3 className="text-sm text-[#ff00ff] uppercase tracking-[0.2em] mb-4 opacity-80">
              Diagnostics_Core
            </h3>
            
            <div className="space-y-4">
              <div className="flex justify-between items-end border-b border-[#00ffff]/20 pb-2">
                <span className="text-lg opacity-70">MEMORY_FRAG</span>
                <span className="text-[#ff00ff] text-2xl font-bold glitch-text" data-text="99.8%">
                  99.8%
                </span>
              </div>
              <div className="flex justify-between items-end border-b border-[#00ffff]/20 pb-2">
                <span className="text-lg opacity-70">CPU_TEMP</span>
                <span className="text-[#00ffff] text-2xl font-bold glitch-text" data-text="315 K">
                  315 K
                </span>
              </div>
              <div className="flex justify-between items-end">
                <span className="text-lg opacity-70">UPLINK_STATUS</span>
                <span className="text-[#ff00ff] text-xl font-bold flicker">
                  SEVERED
                </span>
              </div>
            </div>
            
            {/* Moving Bar Diagnostic */}
            <div className="w-full h-2 bg-black mt-6 relative overflow-hidden border border-[#00ffff]/50">
              <div className="absolute top-0 left-0 h-full bg-[#ff00ff] w-1/3 animate-[slide_1.5s_infinite_linear_alternate]"></div>
            </div>
          </div>
          
        </div>
      </main>

      {/* Decorative Overlays */}
      <div className="absolute top-1/4 left-8  text-[#00ffff] opacity-10 font-bold text-4xl rotate-90 mix-blend-screen pointer-events-none uppercase tracking-widest">
        SYSTEM_FAILURE
      </div>
      <div className="absolute bottom-1/4 right-8 text-[#ff00ff] opacity-10 font-bold text-4xl -rotate-90 mix-blend-screen pointer-events-none uppercase tracking-widest">
        DATA_CORRUPTION
      </div>

    </div>
  );
}
