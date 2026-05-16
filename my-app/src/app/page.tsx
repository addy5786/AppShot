import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b border-gray-100">
        <div className="container mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-dark rounded-xl flex items-center justify-center">
                <span className="text-2xl">📸</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xl font-black text-dark">AppShot</span>
                <span className="px-2 py-1 bg-mint-light text-primary text-xs font-bold rounded-md">
                  BETA
                </span>
              </div>
            </div>
            <nav className="flex items-center gap-8">
              <Link href="#how-it-works" className="text-gray-600 hover:text-dark font-medium transition">
                How it works
              </Link>
              <Link href="#pricing" className="text-gray-600 hover:text-dark font-medium transition">
                Pricing
              </Link>
              <Link href="/admin" className="text-gray-600 hover:text-dark font-medium transition">
                Admin
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="container mx-auto px-6 py-20">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-mint-light border border-primary/20 rounded-full mb-8">
          <span className="text-primary text-lg">✨</span>
          <span className="text-dark text-sm font-bold tracking-wide">EXAMPLE PACK</span>
        </div>

        {/* Headline */}
        <h1 className="text-6xl md:text-7xl font-black text-dark mb-6 leading-[1.1] tracking-tight">
          5 Shopify App Store-ready<br />
          screenshots for <span className="text-primary">your app.</span>
        </h1>

        <p className="text-xl text-gray-600 mb-12 max-w-2xl leading-relaxed">
         Stop spending hours formatting screenshots. Upload your app screens, 
            tell us about your app, and get professionally designed screenshot packs 
            ready for the Shopify App Store.
.
        </p>

        {/* CTA Button */}
        <Link
          href="/submit"
          className="inline-flex items-center gap-2 px-8 py-4 bg-dark text-white rounded-full font-bold hover:bg-gray-800 transition text-lg shadow-lg hover:shadow-xl"
        >
          Create your own
          <span>→</span>
        </Link>

        {/* How it Works Section */}
        <section id="how-it-works" className="mt-32">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-amber-50 border border-amber-200 rounded-full mb-8">
            <span className="text-amber-600 text-lg">⚡</span>
            <span className="text-dark text-sm font-bold tracking-wide">CORE FEATURE</span>
          </div>

          <div className="mb-4">
            <span className="text-5xl mb-4 inline-block">📸</span>
          </div>

          <h2 className="text-5xl font-black text-dark mb-6 leading-tight">
            Upload Raw Screens
          </h2>

          <p className="text-xl text-gray-600 mb-16 max-w-2xl">
            Just upload your app screenshots as-is. No pre-formatting needed.
          </p>

          {/* Process Cards */}
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl">
            {/* Step 1 */}
            <div className="bg-mint-light/40 border border-primary/10 rounded-2xl p-8 hover:border-primary/30 transition">
              <div className="w-14 h-14 bg-primary rounded-2xl flex items-center justify-center mb-6">
                <span className="text-3xl">📸</span>
              </div>
              <h3 className="text-xl font-black text-dark mb-3">
                Upload Raw Screens
              </h3>
              <p className="text-gray-600 mb-4 leading-relaxed">
                Just upload your app screenshots as-is. No pre-formatting needed.
              </p>
              <span className="text-sm font-bold text-gray-400">Step 1</span>
            </div>

            {/* Step 2 */}
            <div className="bg-mint-light/40 border border-primary/10 rounded-2xl p-8 hover:border-primary/30 transition">
              <div className="w-14 h-14 bg-primary rounded-2xl flex items-center justify-center mb-6">
                <span className="text-3xl">✨</span>
              </div>
              <h3 className="text-xl font-black text-dark mb-3">
                Get Polished Packs
              </h3>
              <p className="text-gray-600 mb-4 leading-relaxed">
                Receive professionally designed screenshot packs optimized for Shopify.
              </p>
              <span className="text-sm font-bold text-gray-400">Step 2</span>
            </div>

            {/* Step 3 */}
            <div className="bg-mint-light/40 border border-primary/10 rounded-2xl p-8 hover:border-primary/30 transition">
              <div className="w-14 h-14 bg-primary rounded-2xl flex items-center justify-center mb-6">
                <span className="text-3xl">🚀</span>
              </div>
              <h3 className="text-xl font-black text-dark mb-3">
                Launch Faster
              </h3>
              <p className="text-gray-600 mb-4 leading-relaxed">
                Skip the design phase and get to market quicker.
              </p>
              <span className="text-sm font-bold text-gray-400">Step 3</span>
            </div>
          </div>
        </section>

        {/* Screenshot Preview Grid */}
        <section className="mt-32">
          <h2 className="text-3xl font-black text-dark mb-8">Example Pack</h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            {/* Screenshot 1 */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-mono text-gray-400">01 Hero value prop</span>
                <span className="text-xs text-gray-400 font-mono">1600×900</span>
              </div>
              <div className="bg-gradient-to-br from-mint-light to-emerald-50 rounded-2xl p-12 h-96 flex items-center justify-center border border-primary/10">
                <div className="text-center">
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/80 backdrop-blur-sm rounded-full mb-6 shadow-sm">
                    <span className="text-primary">✨</span>
                    <span className="text-dark text-xs font-bold tracking-wide">REVIEWS & RATINGS</span>
                  </div>
                  <p className="text-4xl font-black text-dark leading-[1.2]">
                    Turn every<br />
                    buyer into a<br />
                    5-star<br />
                    reviewer —<br />
                    on autopilot.
                  </p>
                </div>
              </div>
            </div>

            {/* Screenshot 2 */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-mono text-gray-400">02 Main feature</span>
                <span className="text-xs text-gray-400 font-mono">1600×900</span>
              </div>
              <div className="bg-white border border-gray-200 rounded-2xl p-8 h-96 hover:border-primary/30 transition">
                {/* <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-mint-light rounded-full mb-6">
                  <span className="text-primary">⚡</span>
                  <span className="text-dark text-xs font-bold tracking-wide">CORE FEATURE</span>
                </div> */}
                {/* <h3 className="text-3xl font-black text-dark mb-4 leading-tight">
                  Auto-send smart<br />
                  review requests
                </h3>
                <p className="text-gray-600 mb-8 leading-relaxed">
                  Say goodbye to chasing customers for reviews one email at a time.
                </p> */}
                {/* <div className="grid grid-cols-3 gap-3"> */}
                  {/* <div className="bg-mint-light/50 rounded-xl p-4 text-center border border-primary/10">
                    <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center mx-auto mb-2">
                      <span className="text-white text-lg">✓</span>
                    </div>
                    <p className="text-xs font-bold text-dark leading-tight mb-1">Auto-send smart review requests</p>
                    <p className="text-xs text-gray-500 font-medium">Step 1</p>
                  </div>
                  <div className="bg-mint-light/50 rounded-xl p-4 text-center border border-primary/10">
                    <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center mx-auto mb-2">
                      <span className="text-white text-lg">✓</span>
                    </div>
                    <p className="text-xs font-bold text-dark leading-tight mb-1">AI-powered photo review prompts</p>
                    <p className="text-xs text-gray-500 font-medium">Step 2</p>
                  </div>
                  <div className="bg-mint-light/50 rounded-xl p-4 text-center border border-primary/10">
                    <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center mx-auto mb-2">
                      <span className="text-white text-lg">✓</span>
                    </div>
                    <p className="text-xs font-bold text-dark leading-tight mb-1">One-click Google & Shop integrations</p>
                    <p className="text-xs text-gray-500 font-medium">Step 3</p>
                  </div> */}
                {/* </div> */}
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="mt-32 text-center">
          <h2 className="text-4xl font-black text-dark mb-4">
            Ready to get your screenshot pack?
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Upload your screens and we'll deliver a polished pack in 90 seconds.
          </p>
          <Link
            href="/submit"
            className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-white rounded-full font-bold hover:bg-primary/90 transition text-lg shadow-lg hover:shadow-xl"
          >
            Get Started Now
            <span>→</span>
          </Link>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-100 mt-32">
        <div className="container mx-auto px-6 py-8">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500">
              © 2026 AppShot. Built for Shopify app developers.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}