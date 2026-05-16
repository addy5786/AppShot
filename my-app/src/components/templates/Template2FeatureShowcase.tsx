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

export default function Template2FeatureShowcase({
  appName,
  category,
  headline,
  subheadline,
  screenshotUrl,
  brandColors,
  features,
}: TemplateProps) {
  return (
    <div className="relative w-full h-full bg-white overflow-hidden ">
      {/* Full Background with Brand Color */}
      <div
        className="absolute inset-0"
        style={{
          background: `linear-gradient(to bottom right, ${brandColors.vibrant}, ${brandColors.darkVibrant})`,
        }}
      />

      {/* Content Container */}
      <div className="relative h-full flex flex-col p-16">
        {/* Top Section - Headline */}
        <div className="mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full mb-6">
            <span className="text-white/90 text-sm font-black uppercase tracking-wider">{category}</span>
          </div>
          
          <h1 className="text-8xl font-black text-white leading-[1.05] mb-4 max-w-4xl">
            {headline}
          </h1>
          
          <p className="text-2xl text-white/80 font-medium max-w-3xl">
            {subheadline}
          </p>
        </div>

        {/* Middle Section - Screenshot + Features Grid */}
        <div className="flex-1 grid grid-cols-3 gap-8">
          {/* Large Screenshot - Takes 2 columns */}
          <div className="col-span-2">
            <div className="h-full bg-white rounded-3xl shadow-2xl overflow-hidden p-8">
              <img
                src={screenshotUrl}
                alt="App screenshot"
                className="w-full h-full object-contain"
              />
            </div>
          </div>

          {/* Feature Cards - 1 column */}
          <div className="space-y-6">
            {features.slice(0, 3).map((feature, idx) => (
              <div
                key={idx}
                className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center flex-shrink-0">
                    <span className="text-2xl font-black" style={{ color: brandColors.vibrant }}>
                      {idx + 1}
                    </span>
                  </div>
                  <div>
                    <p className="text-lg font-bold text-white leading-tight">{feature}</p>
                  </div>
                </div>
              </div>
            ))}

            {/* App Badge */}
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-xl bg-white flex items-center justify-center text-2xl font-black"
                  style={{ color: brandColors.vibrant }}
                >
                  {appName.substring(0, 2).toUpperCase()}
                </div>
                <div>
                  <p className="text-lg font-black text-white">{appName}</p>
                  <p className="text-sm text-white/60">Shopify App</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Watermark */}
      <div className="absolute bottom-6 right-6 text-white/20 text-xs font-bold tracking-wide">
        APPSHOT
      </div>
    </div>
  );
}