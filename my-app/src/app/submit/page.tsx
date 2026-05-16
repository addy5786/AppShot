'use client';

import { useState, useEffect, useRef } from 'react';
import { createClient } from '@/lib/supabase/client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

function optimizeCloudinaryUrl(url: string) {
  if (!url.includes('/upload/')) return url;
  return url.replace('/upload/', '/upload/f_auto,q_auto,w_900/');
}

export default function SubmitPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [uploadedUrls, setUploadedUrls] = useState<string[]>([]);
  const [formData, setFormData] = useState({
    email: '',
    appName: '',
    appCategory: '',
    targetAudience: '',
    mainBenefit: '',
  });

  const [brandColors, setBrandColors] = useState<{
  vibrant: string;
  darkVibrant: string;
  lightVibrant: string;
} | null>(null);
  const extractedRef = useRef(false);
  const handleExtractColors = async (imageUrl: string) => {
    try {
      // Clean URL: trim whitespace and remove surrounding quotes
      const cleanUrl = imageUrl.trim().replace(/^['\"]|['\"]$/g, '');
      console.log('Uploaded URL:', cleanUrl);

      const response = await fetch('/api/extract-colors', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ imageUrl: cleanUrl }),
      });
      const result = await response.json();
      if (result.success && result.colors) {
        setBrandColors(result.colors);
        console.log('Extracted colors:', result.colors);
      } else {
        console.error('Error extracting colors:', result.error);
      }
    } catch (err) {
      console.error('Error extracting colors:', err instanceof Error ? err.message : err);
    }
  };

  useEffect(() => {
    if (uploadedUrls.length > 0 && !extractedRef.current) {
      extractedRef.current = true;
      handleExtractColors(uploadedUrls[0]);
    }
  }, [uploadedUrls]);

  // Initialize Cloudinary widget
  const openUploadWidget = () => {
    if (typeof window === 'undefined') return;

    // @ts-expect-error
    if (!window.cloudinary) {
      alert('Cloudinary is loading... Please try again in a moment.');
      return;
    }

    // @ts-expect-error
    const widget = window.cloudinary.createUploadWidget(
      {
        cloudName: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME,
        uploadPreset: process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET,
        sources: ['local', 'url', 'camera'],
        multiple: true,
        maxFiles: 10,
        clientAllowedFormats: ['png', 'jpg', 'jpeg', 'webp'],
        maxFileSize: 10000000, // 10MB
        folder: 'appshots',
      },
      (error: any, result: any) => {
        if (!error && result && result.event === 'success') {
          setUploadedUrls((prev) => [...prev, result.info.secure_url]);
        }
      }
    );

    widget.open();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (uploadedUrls.length === 0) {
      alert('Please upload at least one screenshot');
      return;
    }

    setLoading(true);
    console.log('brandColors before insert:', brandColors);
try {
  const supabase = createClient()

  const { data, error } = await supabase
    .from("submissions")
    .insert([
      {
        email: formData.email,
        app_name: formData.appName,
        app_category: formData.appCategory,
        target_audience: formData.targetAudience,
        main_benefit: formData.mainBenefit,
        screenshot_urls: uploadedUrls,
        brand_colors: brandColors,
        status: "pending",
      },
    ])
    .select("id")
    .single()

if (error) {
  console.error("Supabase insert error full:", {
    message: error.message,
    details: error.details,
    hint: error.hint,
    code: error.code,
  })

  alert(error.message)
  return
}

  if (!data?.id) {
    alert("Submission saved, but no ID was returned.")
    return
  }

  // Redirect to preview page
  router.push(`/preview/${data.id}`)
} catch (error: any) {
  console.error("Error submitting:", error)
  alert(error?.message ?? "Failed to submit. Please try again.")
} finally {
  setLoading(false)
}
};

  const removeImage = (index: number) => {
    const nextUrls = uploadedUrls.filter((_, i) => i !== index);
    if (nextUrls.length === 0) {
      extractedRef.current = false;
      setBrandColors(null);
    }
    setUploadedUrls(nextUrls);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b border-gray-100">
        <div className="container mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-10 h-10 bg-dark rounded-xl flex items-center justify-center">
                <span className="text-2xl">📸</span>
              </div>
              <span className="text-xl font-black text-dark">AppShot</span>
            </Link>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-6 py-16 max-w-3xl">
        {/* Header */}
        <div className="mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-mint-light border border-primary/20 rounded-full mb-6">
            <span className="text-primary text-lg">✨</span>
            <span className="text-dark text-sm font-bold tracking-wide">GET YOUR PACK</span>
          </div>
          
          <h1 className="text-5xl font-black text-dark mb-4 leading-tight">
            Submit Your Screenshots
          </h1>
          <p className="text-xl text-gray-600">
            Upload your app screenshots and tell us about your app. We'll deliver polished packs in less than 90 seconds.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Email */}
          <div>
            <label htmlFor="email" className="block text-sm font-bold text-dark mb-2">
              Email Address *
            </label>
            <input
              type="email"
              id="email"
              required
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder="you@company.com"
              className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            />
            <p className="mt-2 text-sm text-gray-500">We'll send your polished pack here</p>
          </div>

          {/* App Name */}
          <div>
            <label htmlFor="appName" className="block text-sm font-bold text-dark mb-2">
              App Name *
            </label>
            <input
              type="text"
              id="appName"
              required
              value={formData.appName}
              onChange={(e) => setFormData({ ...formData, appName: e.target.value })}
              placeholder="e.g., ReviewBoost Pro"
              className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>

          {/* App Category */}
          <div>
            <label htmlFor="appCategory" className="block text-sm font-bold text-dark mb-2">
              App Category *
            </label>
            <select
              id="appCategory"
              required
              value={formData.appCategory}
              onChange={(e) => setFormData({ ...formData, appCategory: e.target.value })}
              className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            >
              <option value="">Select a category</option>
              <option value="reviews">Reviews & Ratings</option>
              <option value="marketing">Marketing & SEO</option>
              <option value="sales">Sales & Conversion</option>
              <option value="customer-service">Customer Service</option>
              <option value="shipping">Shipping & Fulfillment</option>
              <option value="inventory">Inventory Management</option>
              <option value="analytics">Analytics & Reports</option>
              <option value="other">Other</option>
            </select>
          </div>

          {/* Target Audience */}
          <div>
            <label htmlFor="targetAudience" className="block text-sm font-bold text-dark mb-2">
              Target Audience *
            </label>
            <input
              type="text"
              id="targetAudience"
              required
              value={formData.targetAudience}
              onChange={(e) => setFormData({ ...formData, targetAudience: e.target.value })}
              placeholder="e.g., E-commerce store owners selling physical products"
              className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            />
            <p className="mt-2 text-sm text-gray-500">Who is your app for?</p>
          </div>

          {/* Main Benefit */}
          <div>
            <label htmlFor="mainBenefit" className="block text-sm font-bold text-dark mb-2">
             What outcome does your app help users achieve? *
            </label>
            <textarea
              id="mainBenefit"
              required
              rows={4}
              value={formData.mainBenefit}
              onChange={(e) => setFormData({ ...formData, mainBenefit: e.target.value })}
              placeholder="e.g., Automatically collects reviews from customers, increases trust and conversions"
              className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
            />
            <p className="mt-2 text-sm text-gray-500">What's the main problem your app solves?</p>
          </div>

          {/* Screenshot Upload */}
          <div>
            <label className="block text-sm font-bold text-dark mb-2">
              App Screenshots * (1-5 images)
            </label>
            
            <button
              type="button"
              onClick={openUploadWidget}
              className="w-full px-6 py-8 border-2 border-dashed border-gray-300 rounded-xl hover:border-primary hover:bg-mint-light/20 transition text-center"
            >
              <div className="flex flex-col items-center gap-3">
                <div className="w-16 h-16 bg-mint-light rounded-2xl flex items-center justify-center">
                  <span className="text-3xl">📸</span>
                </div>
                <div>
                  <p className="font-bold text-dark">Click to upload screenshots</p>
                  <p className="text-sm text-gray-500 mt-1">PNG, JPG, or WEBP (max 10MB each)</p>
                </div>
              </div>
            </button>

            {/* Uploaded Images Preview */}
            {uploadedUrls.length > 0 && (
              <div className="mt-6 grid grid-cols-2 md:grid-cols-3 gap-4">
                {uploadedUrls.map((url, index) => (
                  <div key={index} className="relative group">
                    <img
                      src={optimizeCloudinaryUrl(url)}
                      alt={`Screenshot ${index + 1}`}
                      className="w-full h-40 object-cover rounded-xl border border-gray-200"
                    />
                    <button
                      type="button"
                      onClick={() => removeImage(index)}
                      className="absolute top-2 right-2 w-8 h-8 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition"
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            )}

            {brandColors && (
              <div className="mt-6 rounded-3xl border border-gray-200 bg-gray-50 p-5">
                <h3 className="text-sm font-bold text-dark mb-4">Extracted Brand Colors</h3>
                <div className="grid grid-cols-3 gap-4">
                  <div className="rounded-2xl p-4 bg-white border border-gray-200 text-center">
                    <div className="mx-auto mb-3 h-16 w-16 rounded-xl border border-gray-200" style={{ backgroundColor: brandColors.vibrant }} />
                    <p className="text-xs font-semibold text-gray-700">Vibrant</p>
                    <p className="text-xs text-gray-500">{brandColors.vibrant}</p>
                  </div>
                  <div className="rounded-2xl p-4 bg-white border border-gray-200 text-center">
                    <div className="mx-auto mb-3 h-16 w-16 rounded-xl border border-gray-200" style={{ backgroundColor: brandColors.darkVibrant }} />
                    <p className="text-xs font-semibold text-gray-700">Dark</p>
                    <p className="text-xs text-gray-500">{brandColors.darkVibrant}</p>
                  </div>
                  <div className="rounded-2xl p-4 bg-white border border-gray-200 text-center">
                    <div className="mx-auto mb-3 h-16 w-16 rounded-xl border border-gray-200" style={{ backgroundColor: brandColors.lightVibrant }} />
                    <p className="text-xs font-semibold text-gray-700">Light</p>
                    <p className="text-xs text-gray-500">{brandColors.lightVibrant}</p>
                  </div>
                </div>
              </div>
            )}

            {uploadedUrls.length > 0 && (
              <p className="mt-3 text-sm text-gray-600">
                {uploadedUrls.length} screenshot{uploadedUrls.length > 1 ? 's' : ''} uploaded
              </p>
            )}
              <p className="mt-3 text-sm text-gray-600">
                {uploadedUrls.length} screenshot{uploadedUrls.length > 1 ? 's' : ''} uploaded
              </p>
            
          </div>

          {/* Submit Button */}
          <div className="pt-6">
            <button
              type="submit"
              disabled={loading || uploadedUrls.length === 0}
              className="w-full px-8 py-4 bg-primary text-white rounded-xl font-bold hover:bg-primary/90 transition disabled:bg-gray-300 disabled:cursor-not-allowed text-lg"
            >
              {loading ? 'Submitting...' : 'Submit for Review Pack'}
            </button>
            <p className="mt-3 text-center text-sm text-gray-500">
              You'll receive your polished pack less than 90 seconds.
            </p>
          </div>
        </form>
      </main>

      {/* Load Cloudinary Widget Script */}
      <script
        src="https://upload-widget.cloudinary.com/global/all.js"
        async
      />
    </div>
  );
}