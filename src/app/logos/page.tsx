export default function LogoVariations() {
  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white p-6 md:p-12">
      <h1 className="text-2xl font-bold mb-2">SecurityBlox Logo Variations</h1>
      <p className="text-zinc-500 mb-8 text-sm">Enhanced versions of your original logo</p>
      
      <div className="grid md:grid-cols-2 gap-6">
        
        {/* V1: Faithful recreation */}
        <div className="p-6 bg-zinc-900/50 border border-zinc-800 rounded-2xl">
          <p className="text-xs text-zinc-500 mb-4">1. Faithful Recreation</p>
          <div className="flex items-center gap-4">
            <div className="relative w-16 h-16 flex-shrink-0">
              {/* Back tilted block */}
              <div className="absolute top-1 left-2 w-12 h-12 bg-[#1e3756] rounded-xl rotate-[-8deg]"></div>
              {/* Top right light block */}
              <div className="absolute -top-1 right-0 w-7 h-7 bg-[#5aa5dc] rounded-lg rotate-[15deg]"></div>
              {/* Main front block with SB */}
              <div className="absolute bottom-0 left-0 w-12 h-12 bg-[#29426a] rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-lg tracking-tighter">SB</span>
              </div>
              {/* Bottom left small block */}
              <div className="absolute -bottom-1 -left-1 w-4 h-4 bg-[#5aa5dc] rounded-md"></div>
              {/* Small accent squares */}
              <div className="absolute top-2 right-2 w-2 h-2 bg-[#5aa5dc] rounded-sm rotate-12"></div>
              <div className="absolute bottom-3 right-0 w-2 h-2 bg-[#29426a] rounded-sm rotate-45"></div>
            </div>
            <span className="text-xl font-semibold tracking-wide">
              <span className="text-[#29426a]">SECURITY</span><span className="text-[#5aa5dc]">BLOX</span>
            </span>
          </div>
        </div>

        {/* V2: For dark backgrounds */}
        <div className="p-6 bg-zinc-900/50 border border-zinc-800 rounded-2xl">
          <p className="text-xs text-zinc-500 mb-4">2. Dark Background Version</p>
          <div className="flex items-center gap-4">
            <div className="relative w-16 h-16 flex-shrink-0">
              <div className="absolute top-1 left-2 w-12 h-12 bg-[#1e3756] rounded-xl rotate-[-8deg]"></div>
              <div className="absolute -top-1 right-0 w-7 h-7 bg-[#5aa5dc] rounded-lg rotate-[15deg]"></div>
              <div className="absolute bottom-0 left-0 w-12 h-12 bg-[#29426a] rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-lg tracking-tighter">SB</span>
              </div>
              <div className="absolute -bottom-1 -left-1 w-4 h-4 bg-[#5aa5dc] rounded-md"></div>
              <div className="absolute top-2 right-2 w-2 h-2 bg-[#5aa5dc] rounded-sm rotate-12"></div>
              <div className="absolute bottom-3 right-0 w-2 h-2 bg-[#29426a] rounded-sm rotate-45"></div>
            </div>
            <span className="text-xl font-semibold tracking-wide">
              <span className="text-zinc-100">SECURITY</span><span className="text-[#5aa5dc]">BLOX</span>
            </span>
          </div>
        </div>

        {/* V3: Glowing effect */}
        <div className="p-6 bg-zinc-900/50 border border-zinc-800 rounded-2xl">
          <p className="text-xs text-zinc-500 mb-4">3. With Glow Effect</p>
          <div className="flex items-center gap-4">
            <div className="relative w-16 h-16 flex-shrink-0">
              <div className="absolute top-1 left-2 w-12 h-12 bg-[#1e3756] rounded-xl rotate-[-8deg] shadow-lg shadow-blue-900/50"></div>
              <div className="absolute -top-1 right-0 w-7 h-7 bg-[#5aa5dc] rounded-lg rotate-[15deg] shadow-lg shadow-blue-400/30"></div>
              <div className="absolute bottom-0 left-0 w-12 h-12 bg-[#29426a] rounded-xl flex items-center justify-center shadow-xl shadow-blue-500/20">
                <span className="text-white font-bold text-lg tracking-tighter">SB</span>
              </div>
              <div className="absolute -bottom-1 -left-1 w-4 h-4 bg-[#5aa5dc] rounded-md shadow-md shadow-blue-400/40"></div>
              <div className="absolute top-2 right-2 w-2 h-2 bg-[#5aa5dc] rounded-sm rotate-12"></div>
            </div>
            <span className="text-xl font-semibold tracking-wide">
              <span className="text-zinc-100">SECURITY</span><span className="text-[#5aa5dc]">BLOX</span>
            </span>
          </div>
        </div>

        {/* V4: Gradient enhanced */}
        <div className="p-6 bg-zinc-900/50 border border-zinc-800 rounded-2xl">
          <p className="text-xs text-zinc-500 mb-4">4. Gradient Enhanced</p>
          <div className="flex items-center gap-4">
            <div className="relative w-16 h-16 flex-shrink-0">
              <div className="absolute top-1 left-2 w-12 h-12 bg-gradient-to-br from-[#2a4a6e] to-[#1a2d45] rounded-xl rotate-[-8deg]"></div>
              <div className="absolute -top-1 right-0 w-7 h-7 bg-gradient-to-br from-[#6bb5ec] to-[#4a95cc] rounded-lg rotate-[15deg]"></div>
              <div className="absolute bottom-0 left-0 w-12 h-12 bg-gradient-to-br from-[#3a5a8a] to-[#29426a] rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-lg tracking-tighter">SB</span>
              </div>
              <div className="absolute -bottom-1 -left-1 w-4 h-4 bg-gradient-to-br from-[#6bb5ec] to-[#5aa5dc] rounded-md"></div>
              <div className="absolute top-2 right-2 w-2 h-2 bg-[#6bb5ec] rounded-sm rotate-12"></div>
            </div>
            <span className="text-xl font-semibold tracking-wide">
              <span className="text-zinc-100">SECURITY</span><span className="text-[#5aa5dc]">BLOX</span>
            </span>
          </div>
        </div>

        {/* V5: More floating blocks */}
        <div className="p-6 bg-zinc-900/50 border border-zinc-800 rounded-2xl">
          <p className="text-xs text-zinc-500 mb-4">5. Extra Floating Blocks</p>
          <div className="flex items-center gap-4">
            <div className="relative w-20 h-16 flex-shrink-0">
              <div className="absolute top-1 left-4 w-12 h-12 bg-[#1e3756] rounded-xl rotate-[-8deg]"></div>
              <div className="absolute -top-1 right-2 w-7 h-7 bg-[#5aa5dc] rounded-lg rotate-[15deg]"></div>
              <div className="absolute bottom-0 left-2 w-12 h-12 bg-[#29426a] rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-lg tracking-tighter">SB</span>
              </div>
              <div className="absolute bottom-0 left-0 w-4 h-4 bg-[#5aa5dc] rounded-md"></div>
              <div className="absolute top-0 left-0 w-3 h-3 bg-[#5aa5dc]/60 rounded-sm rotate-12"></div>
              <div className="absolute top-4 right-0 w-2 h-2 bg-[#29426a] rounded-sm rotate-45"></div>
              <div className="absolute bottom-2 right-1 w-3 h-3 bg-[#5aa5dc] rounded-sm rotate-[-10deg]"></div>
            </div>
            <span className="text-xl font-semibold tracking-wide">
              <span className="text-zinc-100">SECURITY</span><span className="text-[#5aa5dc]">BLOX</span>
            </span>
          </div>
        </div>

        {/* V6: Larger bolder */}
        <div className="p-6 bg-zinc-900/50 border border-zinc-800 rounded-2xl">
          <p className="text-xs text-zinc-500 mb-4">6. Larger & Bolder</p>
          <div className="flex items-center gap-5">
            <div className="relative w-20 h-20 flex-shrink-0">
              <div className="absolute top-2 left-3 w-14 h-14 bg-[#1e3756] rounded-2xl rotate-[-8deg]"></div>
              <div className="absolute -top-1 right-0 w-9 h-9 bg-[#5aa5dc] rounded-xl rotate-[15deg]"></div>
              <div className="absolute bottom-0 left-0 w-14 h-14 bg-[#29426a] rounded-2xl flex items-center justify-center">
                <span className="text-white font-extrabold text-2xl tracking-tighter">SB</span>
              </div>
              <div className="absolute -bottom-1 -left-1 w-5 h-5 bg-[#5aa5dc] rounded-lg"></div>
              <div className="absolute top-3 right-2 w-3 h-3 bg-[#5aa5dc] rounded-sm rotate-12"></div>
            </div>
            <span className="text-2xl font-bold tracking-wide">
              <span className="text-zinc-100">SECURITY</span><span className="text-[#5aa5dc]">BLOX</span>
            </span>
          </div>
        </div>

        {/* V7: Animated feel (static but positioned for motion) */}
        <div className="p-6 bg-zinc-900/50 border border-zinc-800 rounded-2xl">
          <p className="text-xs text-zinc-500 mb-4">7. Dynamic Arrangement</p>
          <div className="flex items-center gap-4">
            <div className="relative w-18 h-16 flex-shrink-0">
              <div className="absolute top-0 left-5 w-11 h-11 bg-[#1e3756] rounded-xl rotate-[-12deg]"></div>
              <div className="absolute top-0 right-1 w-6 h-6 bg-[#5aa5dc] rounded-lg rotate-[20deg]"></div>
              <div className="absolute bottom-1 left-1 w-11 h-11 bg-[#29426a] rounded-xl flex items-center justify-center rotate-[3deg]">
                <span className="text-white font-bold text-lg tracking-tighter">SB</span>
              </div>
              <div className="absolute bottom-0 left-10 w-4 h-4 bg-[#5aa5dc] rounded-md rotate-[-5deg]"></div>
              <div className="absolute -top-1 left-2 w-2 h-2 bg-[#5aa5dc]/70 rounded-sm"></div>
              <div className="absolute bottom-4 right-0 w-2 h-2 bg-[#29426a] rounded-sm rotate-45"></div>
            </div>
            <span className="text-xl font-semibold tracking-wide">
              <span className="text-zinc-100">SECURITY</span><span className="text-[#5aa5dc]">BLOX</span>
            </span>
          </div>
        </div>

        {/* V8: Clean modern */}
        <div className="p-6 bg-zinc-900/50 border border-zinc-800 rounded-2xl">
          <p className="text-xs text-zinc-500 mb-4">8. Clean Modern</p>
          <div className="flex items-center gap-4">
            <div className="relative w-14 h-14 flex-shrink-0">
              <div className="absolute top-0 left-1 w-11 h-11 bg-[#1e3756] rounded-xl"></div>
              <div className="absolute bottom-0 right-0 w-11 h-11 bg-[#5aa5dc] rounded-xl"></div>
              <div className="absolute top-1.5 left-2.5 w-9 h-9 bg-[#29426a] rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm tracking-tighter">SB</span>
              </div>
            </div>
            <span className="text-xl font-semibold tracking-wide">
              <span className="text-zinc-100">SECURITY</span><span className="text-[#5aa5dc]">BLOX</span>
            </span>
          </div>
        </div>

        {/* V9: Outlined blocks */}
        <div className="p-6 bg-zinc-900/50 border border-zinc-800 rounded-2xl">
          <p className="text-xs text-zinc-500 mb-4">9. Outlined Style</p>
          <div className="flex items-center gap-4">
            <div className="relative w-16 h-16 flex-shrink-0">
              <div className="absolute top-1 left-2 w-11 h-11 border-2 border-[#1e3756] rounded-xl rotate-[-8deg]"></div>
              <div className="absolute -top-1 right-1 w-6 h-6 border-2 border-[#5aa5dc] rounded-lg rotate-[15deg]"></div>
              <div className="absolute bottom-0 left-0 w-11 h-11 bg-[#29426a] rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-lg tracking-tighter">SB</span>
              </div>
              <div className="absolute -bottom-1 -left-1 w-4 h-4 border-2 border-[#5aa5dc] rounded-md"></div>
            </div>
            <span className="text-xl font-semibold tracking-wide">
              <span className="text-zinc-100">SECURITY</span><span className="text-[#5aa5dc]">BLOX</span>
            </span>
          </div>
        </div>

        {/* V10: 3D depth effect */}
        <div className="p-6 bg-zinc-900/50 border border-zinc-800 rounded-2xl">
          <p className="text-xs text-zinc-500 mb-4">10. 3D Depth Effect</p>
          <div className="flex items-center gap-4">
            <div className="relative w-16 h-16 flex-shrink-0">
              {/* Shadow layer */}
              <div className="absolute top-3 left-4 w-12 h-12 bg-black/30 rounded-xl rotate-[-8deg] blur-sm"></div>
              <div className="absolute top-1 left-2 w-12 h-12 bg-[#1e3756] rounded-xl rotate-[-8deg]"></div>
              <div className="absolute -top-1 right-0 w-7 h-7 bg-[#5aa5dc] rounded-lg rotate-[15deg]"></div>
              <div className="absolute bottom-0 left-0 w-12 h-12 bg-[#29426a] rounded-xl flex items-center justify-center border border-[#3a5a8a]/30">
                <span className="text-white font-bold text-lg tracking-tighter drop-shadow">SB</span>
              </div>
              <div className="absolute -bottom-1 -left-1 w-4 h-4 bg-[#5aa5dc] rounded-md"></div>
            </div>
            <span className="text-xl font-semibold tracking-wide">
              <span className="text-zinc-100">SECURITY</span><span className="text-[#5aa5dc]">BLOX</span>
            </span>
          </div>
        </div>

        {/* V11: Neon glow */}
        <div className="p-6 bg-zinc-900/50 border border-zinc-800 rounded-2xl">
          <p className="text-xs text-zinc-500 mb-4">11. Neon Glow</p>
          <div className="flex items-center gap-4">
            <div className="relative w-16 h-16 flex-shrink-0">
              <div className="absolute top-1 left-2 w-12 h-12 bg-[#1e3756] rounded-xl rotate-[-8deg] shadow-[0_0_20px_rgba(90,165,220,0.3)]"></div>
              <div className="absolute -top-1 right-0 w-7 h-7 bg-[#5aa5dc] rounded-lg rotate-[15deg] shadow-[0_0_15px_rgba(90,165,220,0.5)]"></div>
              <div className="absolute bottom-0 left-0 w-12 h-12 bg-[#29426a] rounded-xl flex items-center justify-center shadow-[0_0_25px_rgba(41,66,106,0.5)]">
                <span className="text-white font-bold text-lg tracking-tighter">SB</span>
              </div>
              <div className="absolute -bottom-1 -left-1 w-4 h-4 bg-[#5aa5dc] rounded-md shadow-[0_0_10px_rgba(90,165,220,0.6)]"></div>
            </div>
            <span className="text-xl font-semibold tracking-wide">
              <span className="text-zinc-100">SECURITY</span><span className="text-[#5aa5dc] drop-shadow-[0_0_10px_rgba(90,165,220,0.5)]">BLOX</span>
            </span>
          </div>
        </div>

        {/* V12: Minimal sleek */}
        <div className="p-6 bg-zinc-900/50 border border-zinc-800 rounded-2xl">
          <p className="text-xs text-zinc-500 mb-4">12. Minimal Sleek</p>
          <div className="flex items-center gap-3">
            <div className="relative w-12 h-12 flex-shrink-0">
              <div className="absolute top-0 left-0 w-10 h-10 bg-[#5aa5dc] rounded-lg"></div>
              <div className="absolute bottom-0 right-0 w-10 h-10 bg-[#29426a] rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">SB</span>
              </div>
            </div>
            <span className="text-lg font-semibold tracking-wide">
              <span className="text-zinc-100">SECURITY</span><span className="text-[#5aa5dc]">BLOX</span>
            </span>
          </div>
        </div>

      </div>
      
      <p className="mt-10 text-zinc-500 text-sm">Tell me which number(s) you like and I&apos;ll apply it!</p>
    </div>
  );
}
