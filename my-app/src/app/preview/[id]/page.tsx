import { createClient } from '@/lib/supabase/server';
import { notFound } from 'next/navigation';
import PreviewDisplay from '@/components/PreviewDisplay';

import { generateSmartCopy } from '@/lib/copyGenerator';

interface Submission {
  id: string;
  email: string;
  app_name: string;
  app_category: string;
  target_audience: string;
  main_benefit: string;
  screenshot_urls: string[];
  brand_colors?: {
    vibrant: string;
    darkVibrant: string;
    lightVibrant: string;
  };
}

export default async function PreviewPage({ params }: { params: { id: string } }) {
  const supabase = await createClient();
  
  const { data: submission, error } = await supabase
    .from('submissions')
    .select('*')
    .eq('id', params.id)
    .single();

  if (error || !submission) {
    notFound();
  }
 

  const data = submission as Submission;

  const brandColors = data.brand_colors || {
    vibrant: '#10b981',
    darkVibrant: '#059669',
    lightVibrant: '#d1fae5',
  };
  const copyInput = {
  appName: data.app_name,
  appCategory: data.app_category,
  targetAudience: data.target_audience,
  mainBenefit: data.main_benefit,
};

  const optimizedUrl = data.screenshot_urls[0]?.replace('/upload/', '/upload/f_auto,q_auto,w_1200/') || '';

  // Generate copy variations
  const cleanAudience = data.target_audience.replace(/,\s*$/, '').trim();
  const benefitWords = data.main_benefit.toLowerCase();

  

  const variants = {
  benefit: generateSmartCopy(copyInput, 1),
  speed: generateSmartCopy(copyInput, 2),
  trust: generateSmartCopy(copyInput, 3),
};

  return (
  <PreviewDisplay
    appName={data.app_name}
    category={data.app_category}
    screenshotUrl={optimizedUrl}
    brandColors={brandColors}
    variants={variants}
  />
);
}