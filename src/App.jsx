function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-slate-900 flex items-center justify-center px-4">
      
      <div className="relative w-full max-w-md p-8 rounded-3xl 
                      bg-white/5 backdrop-blur-xl border border-white/10 
                      shadow-[0_0_40px_rgba(0,0,255,0.3)] text-center">

        {/* Glow Effect */}
        <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 
                        rounded-3xl blur opacity-20 -z-10"></div>

        {/* Badge */}
        <span className="inline-block text-xs uppercase tracking-widest 
                         bg-gradient-to-r from-blue-400 to-pink-400 
                         text-transparent bg-clip-text font-semibold mb-4">
          UI Demo
        </span>

        {/* Title */}
        <h1 className="text-4xl font-extrabold bg-gradient-to-r 
                       from-blue-400 via-purple-400 to-pink-400 
                       text-transparent bg-clip-text mb-3">
          Sai Abhinaya Gudivada
        </h1>

        {/* Subtitle */}
        <p className="text-gray-400 mb-6 text-sm leading-relaxed">
          Crafting modern UI with utility-first design and futuristic vibes.
        </p>

        {/* Feature List */}
        <ul className="text-gray-300 text-sm space-y-3 mb-6">
          <li className="flex items-center justify-center gap-2">
            ⚡ Lightning-fast styling
          </li>
          <li className="flex items-center justify-center gap-2">
            🎨 Responsive by default
          </li>
          <li className="flex items-center justify-center gap-2">
            🚀 Clean & scalable
          </li>
        </ul>

        {/* Input */}
        <input
          type="text"
          placeholder="Enter your name"
          className="w-full bg-white/10 text-white placeholder-gray-400 
                     border border-white/20 rounded-xl px-4 py-2.5 mb-4 
                     focus:outline-none focus:ring-2 focus:ring-pink-500 
                     transition duration-300"
        />

        {/* Buttons */}
        <div className="flex gap-3">
          <button className="flex-1 py-2.5 rounded-xl font-medium text-white
                             bg-gradient-to-r from-blue-500 to-purple-500
                             hover:opacity-90 active:scale-95 
                             transition-all duration-200 shadow-lg">
            Login
          </button>

          <button className="flex-1 py-2.5 rounded-xl font-medium text-white
                             border border-white/20 bg-white/10
                             hover:bg-white/20 active:scale-95
                             transition-all duration-200">
            Register
          </button>
        </div>

        {/* Footer */}
        <p className="text-xs text-gray-500 mt-6">
          Built with Tailwind CSS ✨
        </p>
      </div>
    </div>
  )
}

export default App;


