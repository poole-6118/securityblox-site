export default function LogoVariations() {
  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white p-12">
      <h1 className="text-3xl font-bold mb-12">Logo Variations</h1>
      
      <div className="grid gap-12">
        {/* Variation 1: Original style blocks */}
        <div className="p-8 bg-zinc-900 rounded-xl">
          <p className="text-sm text-zinc-500 mb-4">Variation 1: Stacked Blocks</p>
          <div className="flex items-center gap-3">
            <div className="relative w-12 h-12">
              <div className="absolute top-0 left-0 w-8 h-8 bg-[#1e3a5f] rounded-lg rotate-[-10deg]"></div>
              <div className="absolute top-2 left-3 w-8 h-8 bg-[#2563eb] rounded-lg rotate-[5deg]"></div>
              <div className="absolute top-1 left-1 w-8 h-8 bg-[#3b82f6] rounded-lg flex items-center justify-center font-bold text-white text-sm">SB</div>
            </div>
            <span className="text-2xl font-semibold tracking-tight"><span className="text-white">SECURITY</span><span className="text-blue-400">BLOX</span></span>
          </div>
        </div>

        {/* Variation 2: Clean gradient */}
        <div className="p-8 bg-zinc-900 rounded-xl">
          <p className="text-sm text-zinc-500 mb-4">Variation 2: Gradient Block</p>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-[#3b82f6] to-[#1e3a5f] rounded-xl flex items-center justify-center font-bold text-white text-lg shadow-lg shadow-blue-500/20">SB</div>
            <span className="text-2xl font-semibold tracking-tight"><span className="text-white">SECURITY</span><span className="text-blue-400">BLOX</span></span>
          </div>
        </div>

        {/* Variation 3: Outline style */}
        <div className="p-8 bg-zinc-900 rounded-xl">
          <p className="text-sm text-zinc-500 mb-4">Variation 3: Outline</p>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 border-2 border-blue-500 rounded-xl flex items-center justify-center font-bold text-blue-400 text-lg">SB</div>
            <span className="text-2xl font-semibold tracking-tight"><span className="text-white">SECURITY</span><span className="text-blue-400">BLOX</span></span>
          </div>
        </div>

        {/* Variation 4: Shield style */}
        <div className="p-8 bg-zinc-900 rounded-xl">
          <p className="text-sm text-zinc-500 mb-4">Variation 4: Shield</p>
          <div className="flex items-center gap-3">
            <div className="w-12 h-14 bg-gradient-to-b from-[#3b82f6] to-[#1e3a5f] rounded-t-xl rounded-b-[50%] flex items-center justify-center font-bold text-white text-lg">SB</div>
            <span className="text-2xl font-semibold tracking-tight"><span className="text-white">SECURITY</span><span className="text-blue-400">BLOX</span></span>
          </div>
        </div>

        {/* Variation 5: Hexagon */}
        <div className="p-8 bg-zinc-900 rounded-xl">
          <p className="text-sm text-zinc-500 mb-4">Variation 5: Hexagon</p>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-[#3b82f6] flex items-center justify-center font-bold text-white text-lg" style={{clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)'}}>SB</div>
            <span className="text-2xl font-semibold tracking-tight"><span className="text-white">SECURITY</span><span className="text-blue-400">BLOX</span></span>
          </div>
        </div>

        {/* Variation 6: Layered blocks like original */}
        <div className="p-8 bg-zinc-900 rounded-xl">
          <p className="text-sm text-zinc-500 mb-4">Variation 6: Layered Blocks (closest to original)</p>
          <div className="flex items-center gap-4">
            <div className="relative w-14 h-14">
              <div className="absolute bottom-0 right-0 w-10 h-10 bg-[#1e3a5f] rounded-lg"></div>
              <div className="absolute top-1 right-2 w-6 h-6 bg-[#60a5fa] rounded-md"></div>
              <div className="absolute top-0 left-0 w-10 h-10 bg-[#2563eb] rounded-lg flex items-center justify-center font-bold text-white text-sm">SB</div>
              <div className="absolute bottom-1 left-8 w-3 h-3 bg-[#93c5fd] rounded-sm"></div>
            </div>
            <div className="flex flex-col">
              <span className="text-2xl font-semibold tracking-wide"><span className="text-[#1e3a5f]">SECURITY</span><span className="text-[#3b82f6]">BLOX</span></span>
            </div>
          </div>
        </div>

        {/* Variation 7: Same as 6 but white text */}
        <div className="p-8 bg-zinc-900 rounded-xl">
          <p className="text-sm text-zinc-500 mb-4">Variation 7: Layered Blocks (white text for dark bg)</p>
          <div className="flex items-center gap-4">
            <div className="relative w-14 h-14">
              <div className="absolute bottom-0 right-0 w-10 h-10 bg-[#1e3a5f] rounded-lg"></div>
              <div className="absolute top-1 right-2 w-6 h-6 bg-[#60a5fa] rounded-md"></div>
              <div className="absolute top-0 left-0 w-10 h-10 bg-[#2563eb] rounded-lg flex items-center justify-center font-bold text-white text-sm">SB</div>
              <div className="absolute bottom-1 left-8 w-3 h-3 bg-[#93c5fd] rounded-sm"></div>
            </div>
            <span className="text-2xl font-semibold tracking-wide"><span className="text-white">SECURITY</span><span className="text-[#3b82f6]">BLOX</span></span>
          </div>
        </div>
      </div>
    </div>
  );
}
