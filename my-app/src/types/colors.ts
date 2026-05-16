export interface ColorPalette {
  vibrant: string | null;
  darkVibrant: string | null;
  lightVibrant: string | null;
  muted: string | null;
  darkMuted: string | null;
  lightMuted: string | null;
}

export interface ExtractColorsResult {
  success: boolean;
  colors?: {
    vibrant: string;
    darkVibrant: string;
    lightVibrant: string;
  };
  fullPalette?: ColorPalette;
  error?: string;
}