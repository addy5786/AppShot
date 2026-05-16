'use client';

import { useState } from 'react';
import html2canvas from 'html2canvas';
import Template1BenefitFocused from './templates/Template1BenefitFocused';
import Template2FeatureShowcase from './templates/Template2FeatureShowcase';
import Template3MinimalClean from './templates/Template3MinimalClean';
import Template4SplitHero from './templates/Template4SplitHero';
import Template5Dashboard from './templates/Template5Dashboard';

interface PreviewDisplayProps {
  appName: string;
  category: string;
  screenshotUrl: string;
  brandColors: {
    vibrant: string;
    darkVibrant: string;
    lightVibrant: string;
  };
  variants: {
    benefit: { headline: string; subheadline: string; features: string[] };
    speed: { headline: string; subheadline: string; features: string[] };
    trust: { headline: string; subheadline: string; features: string[] };
  };
}

export default function PreviewDisplay({
  appName,
  category,
  screenshotUrl,
  brandColors,
  variants,
}: PreviewDisplayProps) {
  const [downloading, setDownloading] = useState(false);
  const [currentDownload, setCurrentDownload] = useState('');

  const downloadTemplate = async (templateId: string, filename: string, templateName: string) => {
    setCurrentDownload(templateName);
    try {
      const element = document.getElementById(templateId);
      if (!element) {
        alert(`Template ${templateName} not found`);
        return;
      }

      // Create canvas at actual size (1600x900)
      const canvas = await html2canvas(element, {
        scale: 1, // Don't scale, use actual dimensions
        backgroundColor: '#ffffff',
        logging: false,
        width: 1600,
        height: 900,
      });

      // Download
      const link = document.createElement('a');
      link.download = filename;
      link.href = canvas.toDataURL('image/png');
      link.click();
    } catch (error) {
      console.error('Download failed:', error);
      alert(`Failed to download ${templateName}. Please try again.`);
    }
  };

  // const downloadAll = async () => {
  //   setDownloading(true);
    
  //   await downloadTemplate('template-1', `${appName.toLowerCase().replace(/\s/g, '-')}-benefit.png`, 'Template 1');
  //   await new Promise(resolve => setTimeout(resolve, 1000));
    
  //   await downloadTemplate('template-2', `${appName.toLowerCase().replace(/\s/g, '-')}-speed.png`, 'Template 2');
  //   await new Promise(resolve => setTimeout(resolve, 1000));
    
  //   await downloadTemplate('template-3', `${appName.toLowerCase().replace(/\s/g, '-')}-trust.png`, 'Template 3');
    
  //   setDownloading(false);
  //   setCurrentDownload('');
  //   alert('✅ All 3 templates downloaded successfully!');
  // };

  const downloadAll = async () => {
  setDownloading(true);
  
  await downloadTemplate('template-1', `${appName.toLowerCase().replace(/\s/g, '-')}-benefit.png`, 'Template 1');
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  await downloadTemplate('template-2', `${appName.toLowerCase().replace(/\s/g, '-')}-speed.png`, 'Template 2');
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  await downloadTemplate('template-3', `${appName.toLowerCase().replace(/\s/g, '-')}-minimal.png`, 'Template 3');
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  await downloadTemplate('template-4', `${appName.toLowerCase().replace(/\s/g, '-')}-split.png`, 'Template 4');
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  await downloadTemplate('template-5', `${appName.toLowerCase().replace(/\s/g, '-')}-dashboard.png`, 'Template 5');
  
  setDownloading(false);
  setCurrentDownload('');
  alert('✅ All 5 templates downloaded successfully!');
};

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-12 text-center">
          <h1 className="text-4xl font-black text-dark mb-3">Your Preview Pack</h1>
          <p className="text-gray-600 mb-6">
  5 screenshot variations for <strong>{appName}</strong>
</p>

<button
  onClick={downloadAll}
  disabled={downloading}
  className="px-8 py-4 bg-primary text-white rounded-full font-bold hover:bg-primary/90 transition disabled:bg-gray-400 shadow-lg"
>
  {downloading 
    ? `⏳ Downloading ${currentDownload}...` 
    : '⬇️ Download All 5 Templates (1600×900 PNG)'}
</button>

<p className="mt-4 text-sm text-gray-500">
  Templates are 1600×900px, ready for Shopify App Store
</p>
        </div>

        {/* Templates - Hidden off-screen for proper rendering */}
        <div className="fixed left-[-9999px] top-0">
          <div id="template-1">
            <Template1BenefitFocused
              appName={appName}
              category={category}
              headline={variants.benefit.headline}
              subheadline={variants.benefit.subheadline}
              screenshotUrl={screenshotUrl}
              brandColors={brandColors}
              features={variants.benefit.features}
            />
          </div>

          <div id="template-2">
            <Template2FeatureShowcase
              appName={appName}
              category={category}
              headline={variants.speed.headline}
              subheadline={variants.speed.subheadline}
              screenshotUrl={screenshotUrl}
              brandColors={brandColors}
              features={variants.speed.features}
            />
          </div>

          <div id="template-3">
            <Template3MinimalClean
              appName={appName}
              category={category}
              headline={variants.trust.headline}
              subheadline={variants.trust.subheadline}
              screenshotUrl={screenshotUrl}
              brandColors={brandColors}
              features={variants.trust.features}
            />
          </div>

           <div id="template-4">
    <Template4SplitHero
              appName={appName}
              category={category}
              headline={variants.trust.headline}
              subheadline={variants.trust.subheadline}
              screenshotUrl={screenshotUrl}
              brandColors={brandColors}
              features={variants.trust.features}

      />
  </div>

  <div id="template-5">
    <Template5Dashboard  
              appName={appName}
              category={category}
              headline={variants.speed.headline}
              subheadline={variants.speed.subheadline}
              screenshotUrl={screenshotUrl}
              brandColors={brandColors}
              features={variants.speed.features}
    />
  </div>
        </div>
       

        {/* Visual Previews - Scaled down for viewing */}
        <div className="space-y-12">
          {/* Preview 1 */}
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
            <div className="p-6 border-b border-gray-100">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-black text-dark">Template 1: Benefit-Focused</h3>
                  <p className="text-sm text-gray-500">Clean layout highlighting key outcomes</p>
                </div>
                <button
                  onClick={() => downloadTemplate('template-1', `${appName.toLowerCase().replace(/\s/g, '-')}-benefit.png`, 'Template 1')}
                  disabled={downloading}
                  className="px-4 py-2 bg-gray-100 text-dark rounded-lg font-medium hover:bg-gray-200 transition disabled:bg-gray-300"
                >
                  ⬇️ Download
                </button>
              </div>
            </div>
            <div className="p-8 bg-gray-50">
              <div className="w-full aspect-video bg-white rounded-lg shadow-md overflow-hidden transform scale-[0.7] origin-top-left"
                style={{ width: '142.857%' }} // Scale to fit: 100% / 0.7 = 142.857%
              >
                <Template1BenefitFocused
                  appName={appName}
                  category={category}
                  headline={variants.benefit.headline}
                  subheadline={variants.benefit.subheadline}
                  screenshotUrl={screenshotUrl}
                  brandColors={brandColors}
                  features={variants.benefit.features}
                />
              </div>
            </div>
          </div>

          {/* Preview 2 */}
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
            <div className="p-6 border-b border-gray-100">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-black text-dark">Template 2: Feature Showcase</h3>
                  <p className="text-sm text-gray-500">Bold design with gradient background</p>
                </div>
                <button
                  onClick={() => downloadTemplate('template-2', `${appName.toLowerCase().replace(/\s/g, '-')}-speed.png`, 'Template 2')}
                  disabled={downloading}
                  className="px-4 py-2 bg-gray-100 text-dark rounded-lg font-medium hover:bg-gray-200 transition disabled:bg-gray-300"
                >
                  ⬇️ Download
                </button>
              </div>
            </div>
            <div className="p-8 bg-gray-50">
              <div className="w-full aspect-video bg-white rounded-lg shadow-md overflow-hidden transform scale-[0.7] origin-top-left"
                style={{ width: '142.857%' }}
              >
                <Template2FeatureShowcase
                  appName={appName}
                  category={category}
                  headline={variants.speed.headline}
                  subheadline={variants.speed.subheadline}
                  screenshotUrl={screenshotUrl}
                  brandColors={brandColors}
                  features={variants.speed.features}
                />
              </div>
            </div>
          </div>

          {/* Preview 3 */}
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
            <div className="p-6 border-b border-gray-100">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-black text-dark">Template 3: Minimal Clean</h3>
                  <p className="text-sm text-gray-500">Simple centered design with maximum impact</p>
                </div>
                <button
                  onClick={() => downloadTemplate('template-3', `${appName.toLowerCase().replace(/\s/g, '-')}-trust.png`, 'Template 3')}
                  disabled={downloading}
                  className="px-4 py-2 bg-gray-100 text-dark rounded-lg font-medium hover:bg-gray-200 transition disabled:bg-gray-300"
                >
                  ⬇️ Download
                </button>
              </div>
            </div>
            <div className="p-8 bg-gray-50">
              <div className="w-full aspect-video bg-white rounded-lg shadow-md overflow-hidden transform scale-[0.7] origin-top-left"
                style={{ width: '142.857%' }}
              >
                <Template3MinimalClean
                  appName={appName}
                  category={category}
                  headline={variants.trust.headline}
                  subheadline={variants.trust.subheadline}
                  screenshotUrl={screenshotUrl}
                  brandColors={brandColors}
                  features={variants.trust.features}
                />
              </div>
            </div>
          </div>

          {/* Preview 4 */}
<div className="bg-white rounded-2xl shadow-xl overflow-hidden">
  <div className="p-6 border-b border-gray-100">
    <div className="flex items-center justify-between">
      <div>
        <h3 className="text-xl font-black text-dark">Template 4: Split Hero</h3>
        <p className="text-sm text-gray-500">Bold split design with phone mockup</p>
      </div>
      <button
        onClick={() => downloadTemplate('template-4', `${appName.toLowerCase().replace(/\s/g, '-')}-split.png`, 'Template 4')}
        disabled={downloading}
        className="px-4 py-2 bg-gray-100 text-dark rounded-lg font-medium hover:bg-gray-200 transition disabled:bg-gray-300"
      >
        ⬇️ Download
      </button>
    </div>
  </div>
  <div className="p-8 bg-gray-50">
    <div className="w-full aspect-video bg-white rounded-lg shadow-md overflow-hidden">
      <div className="transform scale-[0.5] origin-top-left" style={{ width: '200%', height: '200%' }}>
        <Template4SplitHero 
          appName={appName}
          category={category}
          headline={variants.trust.headline}  
          subheadline={variants.trust.subheadline}
          screenshotUrl={screenshotUrl}
          brandColors={brandColors}
          features={variants.trust.features}  
        
        />
      </div>
    </div>
  </div>
</div>

{/* Preview 5 */}
<div className="bg-white rounded-2xl shadow-xl overflow-hidden">
  <div className="p-6 border-b border-gray-100">
    <div className="flex items-center justify-between">
      <div>
        <h3 className="text-xl font-black text-dark">Template 5: Dashboard</h3>
        <p className="text-sm text-gray-500">Professional dashboard showcase</p>
      </div>
      <button
        onClick={() => downloadTemplate('template-5', `${appName.toLowerCase().replace(/\s/g, '-')}-dashboard.png`, 'Template 5')}
        disabled={downloading}
        className="px-4 py-2 bg-gray-100 text-dark rounded-lg font-medium hover:bg-gray-200 transition disabled:bg-gray-300"
      >
        ⬇️ Download
      </button>
    </div>
  </div>
  <div className="p-8 bg-gray-50">
    <div className="w-full aspect-video bg-white rounded-lg shadow-md overflow-hidden">
      <div className="transform scale-[0.5] origin-top-left" style={{ width: '200%', height: '200%' }}>
        <Template5Dashboard 
          appName={appName}
          category={category}
          headline={variants.speed.headline}
          subheadline={variants.speed.subheadline}
          screenshotUrl={screenshotUrl}
          brandColors={brandColors}
          features={variants.speed.features}
        />
      </div>
    </div>
  </div>
</div>

        </div>

        {/* Info */}
        <div className="mt-12 bg-blue-50 border border-blue-200 rounded-xl p-6">
          <h3 className="font-bold text-dark mb-2">📐 About These Templates</h3>
          <ul className="text-sm text-gray-700 space-y-1">
            <li>• Each template is <strong>1600×900 pixels</strong> (perfect for Shopify App Store)</li>
            <li>• Downloads are high-quality PNG files ready to upload</li>
            <li>• Colors extracted from your brand: {brandColors.vibrant}</li>
            <li>• Previews above are scaled for viewing, downloads are full size</li>
          </ul>
        </div>
      </div>
    </div>
  );
}