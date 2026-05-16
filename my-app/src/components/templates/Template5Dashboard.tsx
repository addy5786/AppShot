'use client';

interface TemplateProps {
  appName: string;
  category: string;
  headline: string;
  subheadline: string;
  screenshotUrl: string;
  brandColors: {
    vibrant: string;
    darkVibrant: string;
    lightVibrant: string;
  };
  features: string[];
}

export default function Template5Dashboard({
  appName,
  category,
  headline,
  subheadline,
  screenshotUrl,
  brandColors,
  features,
}: TemplateProps) {
  return (
    <div className="relative w-[1600px] h-[900px] bg-gray-50 overflow-hidden">
      {/* Background Pattern */}
      <div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `radial-gradient(circle, ${brandColors.vibrant} 2px, transparent 2px)`,
          backgroundSize: '48px 48px',
        }}
      />

      {/* Header Section */}
      <div className="relative z-10 px-20 pt-16 pb-12">
        {/* Category */}
        <div 
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8 border-2"
          style={{
            backgroundColor: brandColors.lightVibrant,
            borderColor: `${brandColors.vibrant}30`,
          }}
        >
          <div className="w-2 h-2 rounded-full" style={{ backgroundColor: brandColors.vibrant }} />
          <span className="text-sm font-black uppercase tracking-wider" style={{ color: brandColors.darkVibrant }}>
            {category}
          </span>
        </div>

        {/* Headline */}
        <h1 className="text-6xl font-black text-gray-900 leading-[1.1] mb-4 max-w-4xl">
          {headline}
        </h1>

        {/* Subheadline */}
        <p className="text-xl text-gray-600 max-w-2xl font-medium">
          {subheadline}
        </p>
      </div>

      {/* Main Content Area */}
      <div className="relative z-10 px-20">
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-200">
          {/* Browser-style Header */}
          <div className="h-14 bg-gradient-to-r from-gray-50 to-gray-100 border-b border-gray-200 flex items-center px-6 gap-4">
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-red-400" />
              <div className="w-3 h-3 rounded-full bg-yellow-400" />
              <div className="w-3 h-3 rounded-full bg-green-400" />
            </div>
            
            {/* URL Bar */}
            <div className="flex-1 ml-4">
              <div className="h-8 bg-white border border-gray-200 rounded-lg px-4 flex items-center">
                <svg className="w-4 h-4 text-gray-400 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
                <span className="text-sm text-gray-500">
                  {appName.toLowerCase().replace(/\s/g, '-')}.myshopify.com/admin
                </span>
              </div>
            </div>

            {/* App Icon */}
            <div 
              className="w-10 h-10 rounded-lg flex items-center justify-center text-white text-sm font-black shadow-md"
              style={{ backgroundColor: brandColors.vibrant }}
            >
              {appName.substring(0, 2).toUpperCase()}
            </div>
          </div>

          {/* Screenshot Area */}
          <div className="relative bg-white p-8" style={{ height: '520px' }}>
            <img
              src={screenshotUrl}
              alt="App dashboard"
              className="w-full h-full object-contain rounded-xl"
            />

            {/* Stats Overlay */}
            <div className="absolute bottom-12 left-12 right-12 grid grid-cols-3 gap-4">
              {features.slice(0, 3).map((feature, idx) => (
                <div 
                  key={idx}
                  className="bg-white/95 backdrop-blur-md rounded-xl p-5 shadow-xl border"
                  style={{ borderColor: `${brandColors.vibrant}20` }}
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div 
                      className="w-10 h-10 rounded-lg flex items-center justify-center text-white font-black text-lg"
                      style={{ backgroundColor: brandColors.vibrant }}
                    >
                      {idx + 1}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-black text-gray-900 leading-tight">
                        {feature}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Badge */}
      <div className="absolute bottom-8 right-20 flex items-center gap-4 px-6 py-4 bg-white rounded-2xl shadow-xl border-2"
        style={{ borderColor: `${brandColors.vibrant}20` }}
      >
        <div 
          className="w-12 h-12 rounded-xl flex items-center justify-center text-white text-xl font-black"
          style={{ backgroundColor: brandColors.vibrant }}
        >
          {appName.substring(0, 2).toUpperCase()}
        </div>
        <div>
          <p className="text-base font-black text-gray-900">{appName}</p>
          <p className="text-xs text-gray-500">Shopify App Store</p>
        </div>
      </div>

      {/* Watermark */}
      <div className="absolute bottom-6 left-6 text-gray-300 text-xs font-bold tracking-wide">
        APPSHOT
      </div>
    </div>
  );
}