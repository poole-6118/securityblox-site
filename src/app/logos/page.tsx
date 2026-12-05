import Image from 'next/image';

const logos = [
  // Horizontal variants
  { file: 'securityblox-horizontal.svg', name: 'Horizontal', bg: 'light' },
  { file: 'securityblox-horizontal-dark.svg', name: 'Horizontal Dark', bg: 'light' },
  { file: 'securityblox-horizontal-navy.svg', name: 'Horizontal Navy', bg: 'light' },
  { file: 'securityblox-horizontal-white.svg', name: 'Horizontal White', bg: 'dark' },
  
  // Stacked variants
  { file: 'securityblox-stacked.svg', name: 'Stacked', bg: 'light' },
  { file: 'securityblox-stacked-dark.svg', name: 'Stacked Dark', bg: 'light' },
  { file: 'securityblox-stacked-navy.svg', name: 'Stacked Navy', bg: 'light' },
  { file: 'securityblox-stacked-white.svg', name: 'Stacked White', bg: 'dark' },
  { file: 'securityblox-stacked-nopill.svg', name: 'Stacked No Pill', bg: 'light' },
  
  // Icon variants
  { file: 'securityblox-icon.svg', name: 'Icon', bg: 'light' },
  { file: 'securityblox-icon-navy.svg', name: 'Icon Navy', bg: 'light' },
  { file: 'securityblox-icon-white.svg', name: 'Icon White', bg: 'dark' },
  { file: 'securityblox-appicon.svg', name: 'App Icon', bg: 'light' },
  
  // Wordmark variants
  { file: 'securityblox-wordmark.svg', name: 'Wordmark', bg: 'light' },
  { file: 'securityblox-wordmark-dark.svg', name: 'Wordmark Dark', bg: 'light' },
  { file: 'securityblox-wordmark-white.svg', name: 'Wordmark White', bg: 'dark' },
];

export default function LogosPage() {
  return (
    <div className="min-h-screen bg-zinc-100 py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-zinc-900 mb-2">Logo Variations</h1>
        <p className="text-zinc-600 mb-8">Pick one for the site. Currently using <strong>Horizontal White</strong> for the dark background.</p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {logos.map((logo, i) => (
            <div 
              key={i}
              className={`rounded-2xl p-8 flex flex-col items-center justify-center min-h-[200px] border-2 border-transparent hover:border-blue-500 transition-all cursor-pointer ${
                logo.bg === 'dark' ? 'bg-[#0a0a0f]' : 'bg-white'
              }`}
            >
              <div className="flex-1 flex items-center justify-center w-full">
                <Image 
                  src={`/logos/${logo.file}`}
                  alt={logo.name}
                  width={280}
                  height={120}
                  className="max-h-24 w-auto object-contain"
                />
              </div>
              <p className={`mt-4 text-sm font-medium ${logo.bg === 'dark' ? 'text-zinc-400' : 'text-zinc-600'}`}>
                {logo.name}
              </p>
              <p className={`text-xs ${logo.bg === 'dark' ? 'text-zinc-600' : 'text-zinc-400'}`}>
                {logo.file}
              </p>
            </div>
          ))}
        </div>
        
        <div className="mt-12 p-6 bg-white rounded-xl">
          <h2 className="text-xl font-semibold text-zinc-900 mb-4">Recommendation</h2>
          <p className="text-zinc-600">
            For the dark site background, use <strong>Horizontal White</strong> in the nav/footer. 
            For light sections or external use, <strong>Horizontal</strong> or <strong>Horizontal Navy</strong> work great.
          </p>
        </div>
      </div>
    </div>
  );
}
