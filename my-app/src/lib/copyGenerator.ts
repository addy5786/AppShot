interface CopyInput {
  appName: string;
  appCategory: string;
  targetAudience: string;
  mainBenefit: string;
}

interface CopyOutput {
  headline: string;
  subheadline: string;
  features: string[];
}

export function generateSmartCopy(input: CopyInput, variant: number): CopyOutput {
  const { appName, appCategory, targetAudience, mainBenefit } = input;
  
  const audience = targetAudience.replace(/,\s*$/, '').trim();
  const benefitLower = mainBenefit.toLowerCase();
  
  // Detect app type
  const isReviews = benefitLower.includes('review');
  const isCart = benefitLower.includes('cart') || benefitLower.includes('abandon');
  const isSEO = benefitLower.includes('seo');
  const isEmail = benefitLower.includes('email');
  const isInventory = benefitLower.includes('inventory') || benefitLower.includes('stock');
  
  // 5 different copy approaches
  const copyVariants: Record<number, CopyOutput> = {
    1: isReviews ? {
      headline: 'Get more reviews after every order',
      subheadline: `Turn ${audience} into 5-star reviewers automatically`,
      features: ['Auto-send requests', 'Photo review prompts', 'Google integration'],
    } : {
      headline: mainBenefit.split('.')[0].substring(0, 55),
      subheadline: `Built for ${audience}`,
      features: ['Easy setup', 'No coding', 'Premium support'],
    },
    
    2: {
      headline: 'Set up in minutes, not days',
      subheadline: `Get ${appName} running for ${audience} instantly`,
      features: ['One-click install', 'Pre-built templates', 'Live in 5 min'],
    },
    
    3: isReviews ? {
      headline: 'Build trust before customers bounce',
      subheadline: `Show proof that converts for ${audience}`,
      features: ['Social proof', 'Real reviews', 'Verified badges'],
    } : {
      headline: 'Turn visitors into loyal customers',
      subheadline: `Trusted by ${audience} worldwide`,
      features: ['Proven results', 'Easy migration', '24/7 support'],
    },
    
    4: isCart ? {
      headline: 'Recover carts before they leave',
      subheadline: `Save abandoned sales for ${audience} automatically`,
      features: ['Exit-intent popups', 'Smart discounts', 'Email sequences'],
    } : isSEO ? {
      headline: 'Rank higher without SEO experts',
      subheadline: `Boost organic traffic for ${audience}`,
      features: ['Auto meta tags', 'Schema markup', 'Speed boost'],
    } : {
      headline: 'Automate your workflow in one click',
      subheadline: `Save time for ${audience} every single day`,
      features: ['Smart automation', 'Real-time sync', 'Zero manual work'],
    },
    
    5: {
      headline: `${appName} dashboard that works`,
      subheadline: `Everything ${audience} need in one clean interface`,
      features: ['Clear analytics', 'Quick actions', 'Mobile ready'],
    },
  };
  
  return copyVariants[variant] || copyVariants[1];
}