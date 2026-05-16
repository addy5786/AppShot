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

export default function Template4SplitHero({
  appName,
  category,
  headline,
  subheadline,
  screenshotUrl,
  brandColors,
  features,
}: TemplateProps) {
  return (
    <div className="relative w-[1600px] h-[900px] bg-white overflow-hidden">
      {/* Split Design - Left Color, Right White */}
      <div className="absolute inset-0 flex">
        {/* Left Side - Colored */}
        <div 
          className="w-1/2 h-full"
          style={{
            background: `linear-gradient(135deg, ${brandColors.vibrant} 0%, ${brandColors.darkVibrant} 100%)`,
          }}
        />
        
        {/* Right Side - White */}
        <div className="w-1/2 h-full bg-white" />
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex">
        {/* Left Content */}
        <div className="w-1/2 flex flex-col justify-center px-16 py-20">
          {/* Category Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full mb-8 w-fit">
            <span className="text-white text-sm font-black uppercase tracking-wider">
              {category}
            </span>
          </div>

          {/* Headline */}
          <h1 className="text-7xl font-black text-white leading-[1.05] mb-6">
            {headline}
          </h1>

          {/* Subheadline */}
          <p className="text-2xl text-white/90 mb-12 leading-relaxed font-medium">
            {subheadline}
          </p>

          {/* Features */}
          <div className="space-y-4">
            {features.slice(0, 3).map((feature, idx) => (
              <div key={idx} className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full bg-white flex items-center justify-center flex-shrink-0">
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <path
                      d="M10 3L4.5 8.5L2 6"
                      stroke={brandColors.vibrant}
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <span className="text-lg font-bold text-white">{feature}</span>
              </div>
            ))}
          </div>

          {/* App Badge */}
          <div className="mt-12 flex items-center gap-4 px-6 py-4 bg-white/10 backdrop-blur-md rounded-2xl w-fit border border-white/20">
            <div className="w-14 h-14 rounded-xl bg-white flex items-center justify-center text-2xl font-black"
              style={{ color: brandColors.vibrant }}
            >
              {appName.substring(0, 2).toUpperCase()}
            </div>
            <div>
              <p className="text-lg font-black text-white">{appName}</p>
              <p className="text-sm text-white/70">Shopify App</p>
            </div>
          </div>
        </div>

        {/* Right Content - Screenshot */}
        <div className="w-1/2 flex items-center justify-center p-16">
          <div className="relative w-full h-full">
            {/* Phone Mockup */}
            <div className="relative mx-auto" style={{ width: '380px', height: '780px' }}>
              {/* Phone Frame */}
              <div 
                className="absolute inset-0 rounded-[50px] p-4 shadow-2xl"
                style={{
                  background: 'linear-gradient(145deg, #1f2937 0%, #111827 100%)',
                }}
              >
                <div className="relative w-full h-full bg-white rounded-[42px] overflow-hidden">
                  {/* Notch */}
                  <div 
                    className="absolute top-0 left-1/2 transform -translate-x-1/2 w-40 h-7 rounded-b-3xl z-10"
                    style={{ background: 'linear-gradient(145deg, #1f2937 0%, #111827 100%)' }}
                  />
                  
                  {/* Screenshot */}
                  <div className="w-full h-full pt-7">
                    <img
                      src={screenshotUrl}
                      alt="App screenshot"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>

              {/* Floating Badge */}
              <div 
                className="absolute -bottom-6 -right-6 px-6 py-4 bg-white rounded-2xl shadow-2xl border-2"
                style={{ borderColor: brandColors.vibrant }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full animate-pulse" style={{ backgroundColor: brandColors.vibrant }} />
                  <span className="text-sm font-black text-gray-900">Available Now</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Watermark */}
      <div className="absolute bottom-6 left-6 text-white/20 text-xs font-bold tracking-wide">
        APPSHOT
      </div>
    </div>
  );
}