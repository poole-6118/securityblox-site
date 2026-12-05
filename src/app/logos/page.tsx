export default function LogoVariations() {
  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white p-8 md:p-12">
      <h1 className="text-3xl font-bold mb-4">Logo Variations</h1>
      <p className="text-zinc-400 mb-12">Based on your SecurityBlox logo colors: Navy #29426a, Blue #5aa5dc</p>
      
      <div className="grid gap-8">
        {/* Variation 1: Exact recreation of original style */}
        <div className="p-8 bg-zinc-900 rounded-xl">
          <p className="text-sm text-zinc-500 mb-6">1. Original Style Recreation</p>
          <div className="flex items-center gap-4">
            <div className="relative w-16 h-16">
              <div className="absolute bottom-0 right-0 w-11 h-11 bg-[#29426a] rounded-xl"></div>
              <div className="absolute top-0 right-1 w-7 h-7 bg-[#5aa5dc] rounded-lg"></div>
              <div className="absolute top-1 left-0 w-11 h-11 bg-[#4f99d6] rounded-xl flex items-center justify-center font-bold text-white text-lg tracking-tight">SB</div>
              <div className="absolute bottom-2 left-10 w-4 h-4 bg-[#5aa5dc] rounded-md"></div>
              <div className="absolute top-0 left-8 w-2 h-2 bg-[#29426a] rounded-sm rotate-12"></div>
            </div>
            <span className="text-2xl font-semibold tracking-wide"><span className="text-[#29426a]">SECURITY</span><span className="text-[#5aa5dc]">BLOX</span></span>
          </div>
        </div>

        {/* Variation 2: Same but white text for dark bg */}
        <div className="p-8 bg-zinc-900 rounded-xl">
          <p className="text-sm text-zinc-500 mb-6">2. Original Style - White Text (for dark backgrounds)</p>
          <div className="flex items-center gap-4">
            <div className="relative w-16 h-16">
              <div className="absolute bottom-0 right-0 w-11 h-11 bg-[#29426a] rounded-xl"></div>
              <div className="absolute top-0 right-1 w-7 h-7 bg-[#5aa5dc] rounded-lg"></div>
              <div className="absolute top-1 left-0 w-11 h-11 bg-[#4f99d6] rounded-xl flex items-center justify-center font-bold text-white text-lg tracking-tight">SB</div>
              <div className="absolute bottom-2 left-10 w-4 h-4 bg-[#5aa5dc] rounded-md"></div>
              <div className="absolute top-0 left-8 w-2 h-2 bg-[#29426a] rounded-sm rotate-12"></div>
            </div>
            <span className="text-2xl font-semibold tracking-wide"><span className="text-white">SECURITY</span><span className="text-[#5aa5dc]">BLOX</span></span>
          </div>
        </div>

        {/* Variation 3: Compact icon only */}
        <div className="p-8 bg-zinc-900 rounded-xl">
          <p className="text-sm text-zinc-500 mb-6">3. Compact - Icon + Text Inline</p>
          <div className="flex items-center gap-3">
            <div className="relative w-12 h-12">
              <div className="absolute bottom-0 right-0 w-8 h-8 bg-[#29426a] rounded-lg"></div>
              <div className="absolute top-0 right-0 w-5 h-5 bg-[#5aa5dc] rounded-md"></div>
              <div className="absolute top-1 left-0 w-8 h-8 bg-[#4f99d6] rounded-lg flex items-center justify-center font-bold text-white text-sm">SB</div>
              <div className="absolute bottom-1 left-7 w-3 h-3 bg-[#5aa5dc] rounded-sm"></div>
            </div>
            <span className="text-xl font-bold tracking-wide"><span className="text-white">SECURITY</span><span className="text-[#5aa5dc]">BLOX</span></span>
          </div>
        </div>

        {/* Variation 4: Stacked layout */}
        <div className="p-8 bg-zinc-900 rounded-xl">
          <p className="text-sm text-zinc-500 mb-6">4. Stacked Layout</p>
          <div className="flex flex-col items-center gap-3">
            <div className="relative w-20 h-20">
              <div className="absolute bottom-0 right-1 w-14 h-14 bg-[#29426a] rounded-xl"></div>
              <div className="absolute top-0 right-2 w-8 h-8 bg-[#5aa5dc] rounded-lg"></div>
              <div className="absolute top-1 left-1 w-14 h-14 bg-[#4f99d6] rounded-xl flex items-center justify-center font-bold text-white text-xl">SB</div>
              <div className="absolute bottom-2 left-12 w-5 h-5 bg-[#5aa5dc] rounded-md"></div>
            </div>
            <span className="text-xl font-semibold tracking-widest"><span className="text-white">SECURITY</span><span className="text-[#5aa5dc]">BLOX</span></span>
          </div>
        </div>

        {/* Variation 5: Minimal blocks */}
        <div className="p-8 bg-zinc-900 rounded-xl">
          <p className="text-sm text-zinc-500 mb-6">5. Minimal Blocks</p>
          <div className="flex items-center gap-3">
            <div className="relative w-11 h-11">
              <div className="absolute bottom-0 right-0 w-7 h-7 bg-[#29426a] rounded-lg"></div>
              <div className="absolute top-0 left-0 w-7 h-7 bg-[#5aa5dc] rounded-lg flex items-center justify-center font-bold text-white text-xs">SB</div>
            </div>
            <span className="text-xl font-semibold"><span className="text-white">SECURITY</span><span className="text-[#5aa5dc]">BLOX</span></span>
          </div>
        </div>

        {/* Variation 6: Single gradient block */}
        <div className="p-8 bg-zinc-900 rounded-xl">
          <p className="text-sm text-zinc-500 mb-6">6. Gradient Block (Simplified)</p>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-[#5aa5dc] to-[#29426a] rounded-xl flex items-center justify-center font-bold text-white text-lg shadow-lg shadow-blue-500/20">SB</div>
            <span className="text-xl font-semibold"><span className="text-white">SECURITY</span><span className="text-[#5aa5dc]">BLOX</span></span>
          </div>
        </div>

        {/* Variation 7: Outlined modern */}
        <div className="p-8 bg-zinc-900 rounded-xl">
          <p className="text-sm text-zinc-500 mb-6">7. Modern Outline</p>
          <div className="flex items-center gap-3">
            <div className="relative w-12 h-12">
              <div className="absolute inset-0 border-2 border-[#29426a] rounded-xl"></div>
              <div className="absolute inset-1 bg-[#5aa5dc] rounded-lg flex items-center justify-center font-bold text-white text-sm">SB</div>
            </div>
            <span className="text-xl font-semibold"><span className="text-white">SECURITY</span><span className="text-[#5aa5dc]">BLOX</span></span>
          </div>
        </div>

        {/* Variation 8: Full block recreation larger */}
        <div className="p-8 bg-zinc-900 rounded-xl">
          <p className="text-sm text-zinc-500 mb-6">8. Large Hero Version</p>
          <div className="flex items-center gap-6">
            <div className="relative w-20 h-20">
              <div className="absolute bottom-0 right-0 w-14 h-14 bg-[#29426a] rounded-2xl"></div>
              <div className="absolute top-0 right-2 w-9 h-9 bg-[#5aa5dc] rounded-xl"></div>
              <div className="absolute top-2 left-0 w-14 h-14 bg-[#4f99d6] rounded-2xl flex items-center justify-center font-bold text-white text-2xl tracking-tight">SB</div>
              <div className="absolute bottom-3 left-12 w-5 h-5 bg-[#5aa5dc] rounded-lg"></div>
              <div className="absolute top-1 left-10 w-3 h-3 bg-[#29426a] rounded-md rotate-12"></div>
            </div>
            <span className="text-3xl font-semibold tracking-wide"><span className="text-white">SECURITY</span><span className="text-[#5aa5dc]">BLOX</span></span>
          </div>
        </div>
      </div>
      
      <p className="mt-12 text-zinc-500 text-sm">Pick a number and I&apos;ll apply it to the site!</p>
    </div>
  );
}
