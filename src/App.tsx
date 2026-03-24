import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Code2, Settings, Play, Table as TableIcon, FileCode, ChevronRight, Info } from 'lucide-react';
import { MappingRule, ConversionResult } from './types';
import { DEFAULT_MAPPING, INITIAL_VB_CODE } from './constants';

export default function App() {
  const [vbCode, setVbCode] = useState(INITIAL_VB_CODE);
  const [mappingJson, setMappingJson] = useState(JSON.stringify(DEFAULT_MAPPING, null, 2));
  const [mappingError, setMappingError] = useState<string | null>(null);

  const conversionResults = useMemo(() => {
    let rules: MappingRule[] = [];
    try {
      rules = JSON.parse(mappingJson);
      setMappingError(null);
    } catch (e) {
      setMappingError("Invalid JSON configuration");
      return [];
    }

    const lines = vbCode.split('\n');
    return lines.map((line, index) => {
      let javaLine = line;
      
      // Apply all rules sequentially to the line
      // This allows structural rules to run first, then inline operators/types
      for (const rule of rules) {
        try {
          if (rule.isRegex) {
            const regex = new RegExp(rule.pattern, 'g');
            javaLine = javaLine.replace(regex, rule.replacement);
          } else {
            // Global replacement for simple strings
            javaLine = javaLine.split(rule.pattern).join(rule.replacement);
          }
        } catch (err) {
          console.error("Rule error:", err);
        }
      }

      return {
        line: index + 1,
        vb: line,
        java: javaLine
      };
    });
  }, [vbCode, mappingJson]);

  return (
    <div className="min-h-screen bg-[#E4E3E0] text-[#141414] font-sans selection:bg-[#141414] selection:text-[#E4E3E0]">
      {/* Header */}
      <header className="border-b border-[#141414] p-6 flex justify-between items-center bg-white/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <div className="bg-[#141414] p-2 rounded-lg text-[#E4E3E0]">
            <Code2 size={24} />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight uppercase">VB to Java Converter</h1>
            <p className="text-[10px] font-mono opacity-50 uppercase tracking-widest">VSCode Extension Simulator v1.0.4</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 text-[11px] font-mono opacity-60">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            LIVE SIMULATION ACTIVE
          </div>
        </div>
      </header>

      <main className="max-w-[1600px] mx-auto p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Input Section */}
        <div className="lg:col-span-5 space-y-6">
          {/* VB Code Input */}
          <section className="bg-white border border-[#141414] rounded-xl overflow-hidden shadow-[4px_4px_0px_0px_rgba(20,20,20,1)]">
            <div className="border-b border-[#141414] p-4 flex items-center justify-between bg-[#141414]/5">
              <div className="flex items-center gap-2">
                <FileCode size={18} />
                <span className="text-xs font-bold uppercase tracking-wider">VB Source Code</span>
              </div>
              <div className="text-[10px] font-mono opacity-50">.vb</div>
            </div>
            <div className="p-4">
              <textarea
                value={vbCode}
                onChange={(e) => setVbCode(e.target.value)}
                className="w-full h-64 font-mono text-sm bg-transparent border-none focus:ring-0 resize-none leading-relaxed"
                placeholder="Paste your VB code here..."
                spellCheck={false}
              />
            </div>
          </section>

          {/* Mapping Config */}
          <section className="bg-white border border-[#141414] rounded-xl overflow-hidden shadow-[4px_4px_0px_0px_rgba(20,20,20,1)]">
            <div className="border-b border-[#141414] p-4 flex items-center justify-between bg-[#141414]/5">
              <div className="flex items-center gap-2">
                <Settings size={18} />
                <span className="text-xs font-bold uppercase tracking-wider">Mapping Configuration</span>
              </div>
              {mappingError && (
                <div className="flex items-center gap-1 text-red-600 text-[10px] font-bold uppercase">
                  <Info size={12} />
                  {mappingError}
                </div>
              )}
            </div>
            <div className="p-4">
              <textarea
                value={mappingJson}
                onChange={(e) => setMappingJson(e.target.value)}
                className={`w-full h-80 font-mono text-xs bg-[#141414]/5 p-4 rounded-lg border focus:ring-1 focus:ring-[#141414] transition-all resize-none ${
                  mappingError ? 'border-red-500 bg-red-50' : 'border-transparent'
                }`}
                spellCheck={false}
              />
            </div>
          </section>
        </div>

        {/* Output Section */}
        <div className="lg:col-span-7">
          <section className="bg-white border border-[#141414] rounded-xl overflow-hidden shadow-[8px_8px_0px_0px_rgba(20,20,20,1)] h-full flex flex-col">
            <div className="border-b border-[#141414] p-4 flex items-center justify-between bg-[#141414] text-[#E4E3E0]">
              <div className="flex items-center gap-2">
                <TableIcon size={18} />
                <span className="text-xs font-bold uppercase tracking-wider">Conversion Preview</span>
              </div>
              <div className="flex items-center gap-4 text-[10px] font-mono">
                <span>LINES: {conversionResults.length}</span>
                <span className="opacity-50">|</span>
                <span>STATUS: READY</span>
              </div>
            </div>

            <div className="flex-1 overflow-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="border-b border-[#141414] bg-[#141414]/5">
                    <th className="w-16 p-4 text-left font-mono text-[10px] uppercase opacity-50 border-r border-[#141414]">Line</th>
                    <th className="p-4 text-left font-serif italic text-xs uppercase tracking-widest border-r border-[#141414]">VB Code</th>
                    <th className="p-4 text-left font-serif italic text-xs uppercase tracking-widest">Java Code</th>
                  </tr>
                </thead>
                <tbody>
                  <AnimatePresence mode="popLayout">
                    {conversionResults.map((result) => (
                      <motion.tr
                        key={result.line}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="border-b border-[#141414]/10 hover:bg-[#141414] hover:text-[#E4E3E0] transition-colors group cursor-default"
                      >
                        <td className="p-4 font-mono text-xs opacity-40 group-hover:opacity-100 border-r border-[#141414]/10">
                          {result.line.toString().padStart(2, '0')}
                        </td>
                        <td className="p-4 font-mono text-sm border-r border-[#141414]/10">
                          <div className="whitespace-pre-wrap">{result.vb || <span className="opacity-20 italic">empty</span>}</div>
                        </td>
                        <td className="p-4 font-mono text-sm">
                          <div className="flex items-center gap-2">
                            {result.vb !== result.java && (
                              <ChevronRight size={14} className="text-emerald-500 shrink-0" />
                            )}
                            <span className={result.vb !== result.java ? "text-emerald-600 group-hover:text-emerald-400 font-bold" : ""}>
                              {result.java || <span className="opacity-20 italic">empty</span>}
                            </span>
                          </div>
                        </td>
                      </motion.tr>
                    ))}
                  </AnimatePresence>
                </tbody>
              </table>
              {conversionResults.length === 0 && (
                <div className="p-20 text-center">
                  <Play size={48} className="mx-auto mb-4 opacity-10" />
                  <p className="font-serif italic opacity-40">Waiting for input code...</p>
                </div>
              )}
            </div>

            <div className="border-t border-[#141414] p-4 bg-[#141414]/5 flex justify-between items-center">
              <div className="text-[10px] font-mono opacity-50">
                AUTO-CONVERSION ENGINE ACTIVE
              </div>
              <div className="flex gap-2">
                <button 
                  onClick={() => {
                    const text = conversionResults.map(r => `| ${r.line} | ${r.vb} | ${r.java} |`).join('\n');
                    navigator.clipboard.writeText(`| Line | VB Code | Java Code |\n${text}`);
                  }}
                  className="px-4 py-2 bg-[#141414] text-[#E4E3E0] text-[10px] font-bold uppercase tracking-widest rounded hover:bg-[#333] transition-colors"
                >
                  Copy Markdown Table
                </button>
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-12 border-t border-[#141414] p-8 text-center opacity-40">
        <p className="text-[10px] font-mono uppercase tracking-[0.2em]">
          Designed for high-precision syntax mapping & simulation
        </p>
      </footer>
    </div>
  );
}
