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

export default function Template3MinimalClean({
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
      {/* Simple white background */}
      <div className="absolute inset-0 bg-white" />

      {/* Subtle accent bar */}
      <div
        className="absolute top-0 left-0 right-0 h-2"
        style={{ backgroundColor: brandColors.vibrant }}
      />

      <div className="relative h-full p-20">
        {/* Center aligned content */}
        <div className="h-full flex flex-col items-center justify-center text-center max-w-5xl mx-auto">
          {/* Category */}
          <div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8 border-2"
            style={{
              borderColor: brandColors.vibrant,
              color: brandColors.darkVibrant,
            }}
          >
            <span className="text-sm font-black uppercase tracking-wider">{category}</span>
          </div>

          {/* Headline */}
          <h1 className="text-8xl font-black text-gray-900 leading-[1.05] mb-6">
            {headline}
          </h1>

          {/* Subheadline */}
          <p className="text-2xl text-gray-600 mb-12 max-w-3xl font-medium">
            {subheadline}
          </p>

          {/* Screenshot - Centered, Large */}
          <div className="w-full max-w-4xl">
            <div
              className="bg-white rounded-3xl overflow-hidden border-2 p-8"
              style={{
                borderColor: `${brandColors.vibrant}20`,
                boxShadow: `0 20px 60px -15px ${brandColors.vibrant}30`,
              }}
            >
              <img
                src={screenshotUrl}
                alt="App screenshot"
                className="w-full h-auto object-contain max-h-[400px]"
              />
            </div>
          </div>

          {/* Features Row */}
          <div className="mt-12 flex items-center justify-center gap-8">
            {features.slice(0, 3).map((feature, idx) => (
              <div key={idx} className="flex items-center gap-3">
                <div
                  className="w-6 h-6 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: brandColors.vibrant }}
                >
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path d="M11.5 3.5L5.5 9.5L2.5 6.5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <span className="text-base font-bold text-gray-700">{feature}</span>
              </div>
            ))}
          </div>

          {/* App Name */}
          <div className="mt-12">
            <p className="text-xl font-black text-gray-900">{appName}</p>
            <p className="text-sm text-gray-500">Available on Shopify App Store</p>
          </div>
        </div>
      </div>

      {/* Watermark */}
      <div className="absolute bottom-6 left-6 text-gray-200 text-xs font-bold">APPSHOT</div>
    </div>
  );
}