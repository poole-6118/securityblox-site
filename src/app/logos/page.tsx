export default function LogoVariations() {
  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white p-6 md:p-12">
      <h1 className="text-2xl font-bold mb-2">Variation 4 - Font Styles for SB</h1>
      <p className="text-zinc-500 mb-8 text-sm">Gradient Enhanced with different SB lettering</p>
      
      <div className="grid md:grid-cols-2 gap-6">
        
        {/* 4A: Bold rounded */}
        <div className="p-6 bg-zinc-900/50 border border-zinc-800 rounded-2xl">
          <p className="text-xs text-zinc-500 mb-4">4A. Bold Rounded</p>
          <div className="flex items-center gap-4">
            <div className="relative w-16 h-16 flex-shrink-0">
              <div className="absolute top-1 left-2 w-12 h-12 bg-gradient-to-br from-[#2a4a6e] to-[#1a2d45] rounded-xl rotate-[-8deg]"></div>
              <div className="absolute -top-1 right-0 w-7 h-7 bg-gradient-to-br from-[#6bb5ec] to-[#4a95cc] rounded-lg rotate-[15deg]"></div>
              <div className="absolute bottom-0 left-0 w-12 h-12 bg-gradient-to-br from-[#3a5a8a] to-[#29426a] rounded-xl flex items-center justify-center">
                <span className="text-white font-black text-xl tracking-tighter" style={{fontFamily: 'system-ui'}}>SB</span>
              </div>
              <div className="absolute -bottom-1 -left-1 w-4 h-4 bg-gradient-to-br from-[#6bb5ec] to-[#5aa5dc] rounded-md"></div>
              <div className="absolute top-2 right-2 w-2 h-2 bg-[#6bb5ec] rounded-sm rotate-12"></div>
            </div>
            <span className="text-xl font-semibold tracking-wide">
              <span className="text-zinc-100">SECURITY</span><span className="text-[#5aa5dc]">BLOX</span>
            </span>
          </div>
        </div>

        {/* 4B: Thin elegant */}
        <div className="p-6 bg-zinc-900/50 border border-zinc-800 rounded-2xl">
          <p className="text-xs text-zinc-500 mb-4">4B. Thin Elegant</p>
          <div className="flex items-center gap-4">
            <div className="relative w-16 h-16 flex-shrink-0">
              <div className="absolute top-1 left-2 w-12 h-12 bg-gradient-to-br from-[#2a4a6e] to-[#1a2d45] rounded-xl rotate-[-8deg]"></div>
              <div className="absolute -top-1 right-0 w-7 h-7 bg-gradient-to-br from-[#6bb5ec] to-[#4a95cc] rounded-lg rotate-[15deg]"></div>
              <div className="absolute bottom-0 left-0 w-12 h-12 bg-gradient-to-br from-[#3a5a8a] to-[#29426a] rounded-xl flex items-center justify-center">
                <span className="text-white font-extralight text-2xl tracking-tight">SB</span>
              </div>
              <div className="absolute -bottom-1 -left-1 w-4 h-4 bg-gradient-to-br from-[#6bb5ec] to-[#5aa5dc] rounded-md"></div>
              <div className="absolute top-2 right-2 w-2 h-2 bg-[#6bb5ec] rounded-sm rotate-12"></div>
            </div>
            <span className="text-xl font-semibold tracking-wide">
              <span className="text-zinc-100">SECURITY</span><span className="text-[#5aa5dc]">BLOX</span>
            </span>
          </div>
        </div>

        {/* 4C: Stacked letters */}
        <div className="p-6 bg-zinc-900/50 border border-zinc-800 rounded-2xl">
          <p className="text-xs text-zinc-500 mb-4">4C. Stacked S/B</p>
          <div className="flex items-center gap-4">
            <div className="relative w-16 h-16 flex-shrink-0">
              <div className="absolute top-1 left-2 w-12 h-12 bg-gradient-to-br from-[#2a4a6e] to-[#1a2d45] rounded-xl rotate-[-8deg]"></div>
              <div className="absolute -top-1 right-0 w-7 h-7 bg-gradient-to-br from-[#6bb5ec] to-[#4a95cc] rounded-lg rotate-[15deg]"></div>
              <div className="absolute bottom-0 left-0 w-12 h-12 bg-gradient-to-br from-[#3a5a8a] to-[#29426a] rounded-xl flex flex-col items-center justify-center leading-none">
                <span className="text-white font-bold text-sm -mb-1">S</span>
                <span className="text-white font-bold text-sm">B</span>
              </div>
              <div className="absolute -bottom-1 -left-1 w-4 h-4 bg-gradient-to-br from-[#6bb5ec] to-[#5aa5dc] rounded-md"></div>
              <div className="absolute top-2 right-2 w-2 h-2 bg-[#6bb5ec] rounded-sm rotate-12"></div>
            </div>
            <span className="text-xl font-semibold tracking-wide">
              <span className="text-zinc-100">SECURITY</span><span className="text-[#5aa5dc]">BLOX</span>
            </span>
          </div>
        </div>

        {/* 4D: Outlined SB */}
        <div className="p-6 bg-zinc-900/50 border border-zinc-800 rounded-2xl">
          <p className="text-xs text-zinc-500 mb-4">4D. Outlined SB</p>
          <div className="flex items-center gap-4">
            <div className="relative w-16 h-16 flex-shrink-0">
              <div className="absolute top-1 left-2 w-12 h-12 bg-gradient-to-br from-[#2a4a6e] to-[#1a2d45] rounded-xl rotate-[-8deg]"></div>
              <div className="absolute -top-1 right-0 w-7 h-7 bg-gradient-to-br from-[#6bb5ec] to-[#4a95cc] rounded-lg rotate-[15deg]"></div>
              <div className="absolute bottom-0 left-0 w-12 h-12 bg-gradient-to-br from-[#3a5a8a] to-[#29426a] rounded-xl flex items-center justify-center">
                <span className="text-transparent text-xl font-bold tracking-tighter" style={{WebkitTextStroke: '1.5px white'}}>SB</span>
              </div>
              <div className="absolute -bottom-1 -left-1 w-4 h-4 bg-gradient-to-br from-[#6bb5ec] to-[#5aa5dc] rounded-md"></div>
              <div className="absolute top-2 right-2 w-2 h-2 bg-[#6bb5ec] rounded-sm rotate-12"></div>
            </div>
            <span className="text-xl font-semibold tracking-wide">
              <span className="text-zinc-100">SECURITY</span><span className="text-[#5aa5dc]">BLOX</span>
            </span>
          </div>
        </div>

        {/* 4E: Italic stylized */}
        <div className="p-6 bg-zinc-900/50 border border-zinc-800 rounded-2xl">
          <p className="text-xs text-zinc-500 mb-4">4E. Italic Style</p>
          <div className="flex items-center gap-4">
            <div className="relative w-16 h-16 flex-shrink-0">
              <div className="absolute top-1 left-2 w-12 h-12 bg-gradient-to-br from-[#2a4a6e] to-[#1a2d45] rounded-xl rotate-[-8deg]"></div>
              <div className="absolute -top-1 right-0 w-7 h-7 bg-gradient-to-br from-[#6bb5ec] to-[#4a95cc] rounded-lg rotate-[15deg]"></div>
              <div className="absolute bottom-0 left-0 w-12 h-12 bg-gradient-to-br from-[#3a5a8a] to-[#29426a] rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-xl italic tracking-tight">SB</span>
              </div>
              <div className="absolute -bottom-1 -left-1 w-4 h-4 bg-gradient-to-br from-[#6bb5ec] to-[#5aa5dc] rounded-md"></div>
              <div className="absolute top-2 right-2 w-2 h-2 bg-[#6bb5ec] rounded-sm rotate-12"></div>
            </div>
            <span className="text-xl font-semibold tracking-wide">
              <span className="text-zinc-100">SECURITY</span><span className="text-[#5aa5dc]">BLOX</span>
            </span>
          </div>
        </div>

        {/* 4F: Monospace tech */}
        <div className="p-6 bg-zinc-900/50 border border-zinc-800 rounded-2xl">
          <p className="text-xs text-zinc-500 mb-4">4F. Monospace Tech</p>
          <div className="flex items-center gap-4">
            <div className="relative w-16 h-16 flex-shrink-0">
              <div className="absolute top-1 left-2 w-12 h-12 bg-gradient-to-br from-[#2a4a6e] to-[#1a2d45] rounded-xl rotate-[-8deg]"></div>
              <div className="absolute -top-1 right-0 w-7 h-7 bg-gradient-to-br from-[#6bb5ec] to-[#4a95cc] rounded-lg rotate-[15deg]"></div>
              <div className="absolute bottom-0 left-0 w-12 h-12 bg-gradient-to-br from-[#3a5a8a] to-[#29426a] rounded-xl flex items-center justify-center">
                <span className="text-white font-mono font-bold text-lg">SB</span>
              </div>
              <div className="absolute -bottom-1 -left-1 w-4 h-4 bg-gradient-to-br from-[#6bb5ec] to-[#5aa5dc] rounded-md"></div>
              <div className="absolute top-2 right-2 w-2 h-2 bg-[#6bb5ec] rounded-sm rotate-12"></div>
            </div>
            <span className="text-xl font-semibold tracking-wide">
              <span className="text-zinc-100">SECURITY</span><span className="text-[#5aa5dc]">BLOX</span>
            </span>
          </div>
        </div>

        {/* 4G: Connected letters */}
        <div className="p-6 bg-zinc-900/50 border border-zinc-800 rounded-2xl">
          <p className="text-xs text-zinc-500 mb-4">4G. Connected Flow</p>
          <div className="flex items-center gap-4">
            <div className="relative w-16 h-16 flex-shrink-0">
              <div className="absolute top-1 left-2 w-12 h-12 bg-gradient-to-br from-[#2a4a6e] to-[#1a2d45] rounded-xl rotate-[-8deg]"></div>
              <div className="absolute -top-1 right-0 w-7 h-7 bg-gradient-to-br from-[#6bb5ec] to-[#4a95cc] rounded-lg rotate-[15deg]"></div>
              <div className="absolute bottom-0 left-0 w-12 h-12 bg-gradient-to-br from-[#3a5a8a] to-[#29426a] rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-xl tracking-[-0.15em]">SB</span>
              </div>
              <div className="absolute -bottom-1 -left-1 w-4 h-4 bg-gradient-to-br from-[#6bb5ec] to-[#5aa5dc] rounded-md"></div>
              <div className="absolute top-2 right-2 w-2 h-2 bg-[#6bb5ec] rounded-sm rotate-12"></div>
            </div>
            <span className="text-xl font-semibold tracking-wide">
              <span className="text-zinc-100">SECURITY</span><span className="text-[#5aa5dc]">BLOX</span>
            </span>
          </div>
        </div>

        {/* 4H: Shield icon inside */}
        <div className="p-6 bg-zinc-900/50 border border-zinc-800 rounded-2xl">
          <p className="text-xs text-zinc-500 mb-4">4H. With Shield Accent</p>
          <div className="flex items-center gap-4">
            <div className="relative w-16 h-16 flex-shrink-0">
              <div className="absolute top-1 left-2 w-12 h-12 bg-gradient-to-br from-[#2a4a6e] to-[#1a2d45] rounded-xl rotate-[-8deg]"></div>
              <div className="absolute -top-1 right-0 w-7 h-7 bg-gradient-to-br from-[#6bb5ec] to-[#4a95cc] rounded-lg rotate-[15deg]"></div>
              <div className="absolute bottom-0 left-0 w-12 h-12 bg-gradient-to-br from-[#3a5a8a] to-[#29426a] rounded-xl flex items-center justify-center">
                <div className="relative">
                  <span className="text-white font-bold text-lg tracking-tighter">SB</span>
                  <div className="absolute -top-1 -right-1 w-2 h-2 border border-white/60 rounded-full"></div>
                </div>
              </div>
              <div className="absolute -bottom-1 -left-1 w-4 h-4 bg-gradient-to-br from-[#6bb5ec] to-[#5aa5dc] rounded-md"></div>
              <div className="absolute top-2 right-2 w-2 h-2 bg-[#6bb5ec] rounded-sm rotate-12"></div>
            </div>
            <span className="text-xl font-semibold tracking-wide">
              <span className="text-zinc-100">SECURITY</span><span className="text-[#5aa5dc]">BLOX</span>
            </span>
          </div>
        </div>

        {/* 4I: Gradient text */}
        <div className="p-6 bg-zinc-900/50 border border-zinc-800 rounded-2xl">
          <p className="text-xs text-zinc-500 mb-4">4I. Gradient SB Text</p>
          <div className="flex items-center gap-4">
            <div className="relative w-16 h-16 flex-shrink-0">
              <div className="absolute top-1 left-2 w-12 h-12 bg-gradient-to-br from-[#2a4a6e] to-[#1a2d45] rounded-xl rotate-[-8deg]"></div>
              <div className="absolute -top-1 right-0 w-7 h-7 bg-gradient-to-br from-[#6bb5ec] to-[#4a95cc] rounded-lg rotate-[15deg]"></div>
              <div className="absolute bottom-0 left-0 w-12 h-12 bg-gradient-to-br from-[#3a5a8a] to-[#29426a] rounded-xl flex items-center justify-center">
                <span className="font-bold text-xl tracking-tighter bg-gradient-to-b from-white to-[#5aa5dc] bg-clip-text text-transparent">SB</span>
              </div>
              <div className="absolute -bottom-1 -left-1 w-4 h-4 bg-gradient-to-br from-[#6bb5ec] to-[#5aa5dc] rounded-md"></div>
              <div className="absolute top-2 right-2 w-2 h-2 bg-[#6bb5ec] rounded-sm rotate-12"></div>
            </div>
            <span className="text-xl font-semibold tracking-wide">
              <span className="text-zinc-100">SECURITY</span><span className="text-[#5aa5dc]">BLOX</span>
            </span>
          </div>
        </div>

        {/* 4J: Blocky letters */}
        <div className="p-6 bg-zinc-900/50 border border-zinc-800 rounded-2xl">
          <p className="text-xs text-zinc-500 mb-4">4J. Blocky Bold</p>
          <div className="flex items-center gap-4">
            <div className="relative w-16 h-16 flex-shrink-0">
              <div className="absolute top-1 left-2 w-12 h-12 bg-gradient-to-br from-[#2a4a6e] to-[#1a2d45] rounded-xl rotate-[-8deg]"></div>
              <div className="absolute -top-1 right-0 w-7 h-7 bg-gradient-to-br from-[#6bb5ec] to-[#4a95cc] rounded-lg rotate-[15deg]"></div>
              <div className="absolute bottom-0 left-0 w-12 h-12 bg-gradient-to-br from-[#3a5a8a] to-[#29426a] rounded-xl flex items-center justify-center">
                <span className="text-white font-black text-xl tracking-tight" style={{fontStretch: 'expanded'}}>SB</span>
              </div>
              <div className="absolute -bottom-1 -left-1 w-4 h-4 bg-gradient-to-br from-[#6bb5ec] to-[#5aa5dc] rounded-md"></div>
              <div className="absolute top-2 right-2 w-2 h-2 bg-[#6bb5ec] rounded-sm rotate-12"></div>
            </div>
            <span className="text-xl font-semibold tracking-wide">
              <span className="text-zinc-100">SECURITY</span><span className="text-[#5aa5dc]">BLOX</span>
            </span>
          </div>
        </div>

        {/* 4K: Uppercase small caps feel */}
        <div className="p-6 bg-zinc-900/50 border border-zinc-800 rounded-2xl">
          <p className="text-xs text-zinc-500 mb-4">4K. Condensed</p>
          <div className="flex items-center gap-4">
            <div className="relative w-16 h-16 flex-shrink-0">
              <div className="absolute top-1 left-2 w-12 h-12 bg-gradient-to-br from-[#2a4a6e] to-[#1a2d45] rounded-xl rotate-[-8deg]"></div>
              <div className="absolute -top-1 right-0 w-7 h-7 bg-gradient-to-br from-[#6bb5ec] to-[#4a95cc] rounded-lg rotate-[15deg]"></div>
              <div className="absolute bottom-0 left-0 w-12 h-12 bg-gradient-to-br from-[#3a5a8a] to-[#29426a] rounded-xl flex items-center justify-center">
                <span className="text-white font-semibold text-lg tracking-[0.2em]">SB</span>
              </div>
              <div className="absolute -bottom-1 -left-1 w-4 h-4 bg-gradient-to-br from-[#6bb5ec] to-[#5aa5dc] rounded-md"></div>
              <div className="absolute top-2 right-2 w-2 h-2 bg-[#6bb5ec] rounded-sm rotate-12"></div>
            </div>
            <span className="text-xl font-semibold tracking-wide">
              <span className="text-zinc-100">SECURITY</span><span className="text-[#5aa5dc]">BLOX</span>
            </span>
          </div>
        </div>

        {/* 4L: Curly/script hint */}
        <div className="p-6 bg-zinc-900/50 border border-zinc-800 rounded-2xl">
          <p className="text-xs text-zinc-500 mb-4">4L. Script Accent</p>
          <div className="flex items-center gap-4">
            <div className="relative w-16 h-16 flex-shrink-0">
              <div className="absolute top-1 left-2 w-12 h-12 bg-gradient-to-br from-[#2a4a6e] to-[#1a2d45] rounded-xl rotate-[-8deg]"></div>
              <div className="absolute -top-1 right-0 w-7 h-7 bg-gradient-to-br from-[#6bb5ec] to-[#4a95cc] rounded-lg rotate-[15deg]"></div>
              <div className="absolute bottom-0 left-0 w-12 h-12 bg-gradient-to-br from-[#3a5a8a] to-[#29426a] rounded-xl flex items-center justify-center">
                <span className="text-white text-xl font-medium italic" style={{fontFamily: 'Georgia, serif'}}>SB</span>
              </div>
              <div className="absolute -bottom-1 -left-1 w-4 h-4 bg-gradient-to-br from-[#6bb5ec] to-[#5aa5dc] rounded-md"></div>
              <div className="absolute top-2 right-2 w-2 h-2 bg-[#6bb5ec] rounded-sm rotate-12"></div>
            </div>
            <span className="text-xl font-semibold tracking-wide">
              <span className="text-zinc-100">SECURITY</span><span className="text-[#5aa5dc]">BLOX</span>
            </span>
          </div>
        </div>

      </div>
      
      <p className="mt-10 text-zinc-500 text-sm">Pick a letter (4A-4L) and I&apos;ll apply it to the site!</p>
    </div>
  );
}
