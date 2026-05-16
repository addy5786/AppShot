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

export default function Template1BenefitFocused({
  appName,
  category,
  headline,
  subheadline,
  screenshotUrl,
  brandColors,
  features,
}: TemplateProps) {
  return (
    <div
      className="relative w-[1600px] h-[900px] bg-white overflow-hidden"
      style={{
        background: `linear-gradient(135deg, ${brandColors.lightVibrant}20 0%, white 50%, ${brandColors.vibrant}08 100%)`,
      }}
    >
      {/* Grid Background Pattern */}
      <div className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `radial-gradient(circle, ${brandColors.vibrant} 1px, transparent 1px)`,
          backgroundSize: '40px 40px',
        }}
      />

      <div className="relative h-full grid grid-cols-2 gap-0">
        {/* LEFT SIDE - Copy */}
        <div className="flex flex-col justify-center px-20 py-16">
          {/* Category Badge */}
          <div
            className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full mb-8 w-fit shadow-sm"
            style={{
              backgroundColor: brandColors.lightVibrant,
              border: `2px solid ${brandColors.vibrant}30`,
            }}
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path
                d="M10 2L12.5 7.5L18.5 8.5L14 13L15 19L10 16L5 19L6 13L1.5 8.5L7.5 7.5L10 2Z"
                fill={brandColors.vibrant}
              />
            </svg>
            <span
              className="text-sm font-black uppercase tracking-wider"
              style={{ color: brandColors.darkVibrant }}
            >
              {category}
            </span>
          </div>

          {/* Headline */}
          <h1
            className="text-7xl font-black leading-[1.1] mb-6"
            style={{
              color: '#0f172a',
              letterSpacing: '-0.02em',
            }}
          >
            {headline}
          </h1>

          {/* Subheadline */}
          <p className="text-2xl text-gray-600 mb-12 leading-relaxed font-medium">
            {subheadline}
          </p>

          {/* Feature Checkmarks */}
          <div className="space-y-4">
            {features.slice(0, 3).map((feature, idx) => (
              <div key={idx} className="flex items-center gap-4">
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 shadow-md"
                  style={{ backgroundColor: brandColors.vibrant }}
                >
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path
                      d="M13.5 4L6 11.5L2.5 8"
                      stroke="white"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <span className="text-xl font-bold text-gray-800">{feature}</span>
              </div>
            ))}
          </div>

          {/* App Badge */}
          <div className="mt-12 flex items-center gap-4">
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center text-white text-2xl font-black shadow-lg"
              style={{ backgroundColor: brandColors.vibrant }}
            >
              {appName.substring(0, 2).toUpperCase()}
            </div>
            <div>
              <p className="text-lg font-black text-gray-900">{appName}</p>
              <p className="text-sm text-gray-500 font-medium">For Shopify</p>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE - Screenshot Mockup */}
        <div className="flex items-center justify-center p-16">
          <div className="relative w-full h-full">
            {/* Browser Frame */}
            <div className="absolute inset-0 bg-white rounded-3xl overflow-hidden"
              style={{
                boxShadow: `0 25px 50px -12px ${brandColors.vibrant}40, 0 0 0 1px ${brandColors.vibrant}10`,
              }}
            >
              {/* Browser Chrome */}
              <div className="h-14 bg-gray-50 border-b border-gray-200 flex items-center px-6 gap-3">
                <div className="flex gap-2">
                  <div className="w-3.5 h-3.5 rounded-full bg-red-400" />
                  <div className="w-3.5 h-3.5 rounded-full bg-yellow-400" />
                  <div className="w-3.5 h-3.5 rounded-full bg-green-400" />
                </div>
                <div className="flex-1 ml-6">
                  <div className="h-8 bg-white border border-gray-200 rounded-lg px-4 flex items-center">
                    <svg className="w-4 h-4 text-gray-400 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                    <span className="text-sm text-gray-500">
                      app.shopify.com/{appName.toLowerCase().replace(/\s/g, '-')}
                    </span>
                  </div>
                </div>
              </div>

              {/* Screenshot */}
              <div className="relative bg-white" style={{ height: 'calc(100% - 56px)' }}>
                <img
                  src={screenshotUrl}
                  alt="App screenshot"
                  className="w-full h-full object-contain p-6"
                />

                {/* Floating Badge */}
                <div
                  className="absolute bottom-8 right-8 flex items-center gap-3 px-5 py-3 bg-white/95 backdrop-blur-md rounded-2xl shadow-xl border-2"
                  style={{ borderColor: `${brandColors.vibrant}30` }}
                >
                  <div className="w-3 h-3 rounded-full animate-pulse" style={{ backgroundColor: brandColors.vibrant }} />
                  <span className="text-sm font-black text-gray-900">Live on Shopify</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle Watermark */}
      <div className="absolute bottom-6 left-6 flex items-center gap-2 opacity-30">
        <div className="w-8 h-8 bg-gray-900 rounded-lg flex items-center justify-center">
          <span className="text-lg">📸</span>
        </div>
        <span className="text-xs font-bold text-gray-400 tracking-wide">APPSHOT</span>
      </div>
    </div>
  );
}