import { NextRequest, NextResponse } from 'next/server';
import { Vibrant } from 'node-vibrant/node';
import sharp from 'sharp';

export async function POST(request: NextRequest) {
  try {
    let { imageUrl } = await request.json();

    if (!imageUrl || typeof imageUrl !== 'string') {
      return NextResponse.json(
        { success: false, error: 'imageUrl is required and must be a string' },
        { status: 400 }
      );
    }

    // Sanitize imageUrl: trim whitespace and remove surrounding quotes
    imageUrl = imageUrl.trim().replace(/^["']|["']$/g, '');

    // Validate imageUrl starts with http
    if (!imageUrl.startsWith('http')) {
      return NextResponse.json(
        { success: false, error: 'imageUrl must be a valid HTTP(S) URL' },
        { status: 400 }
      );
    }

    // Fetch the image from the URL
    const response = await fetch(imageUrl);

    if (!response.ok) {
      throw new Error(`Failed to fetch image: ${response.statusText}`);
    }

    const arrayBuffer = await response.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    // Process image with sharp to ensure it's in a compatible format
    const processedBuffer = await sharp(buffer)
      .resize(800, 800, { fit: 'inside', withoutEnlargement: true }) // Resize for faster processing
      .png() // Convert to PNG for consistency
      .toBuffer();

    // Extract color palette using Vibrant
    const palette = await Vibrant.from(processedBuffer).getPalette();

    // Get top 3 colors with fallbacks
    const vibrant = palette.Vibrant?.hex ?? palette.Muted?.hex ?? '#10b981';
    const darkVibrant = palette.DarkVibrant?.hex ?? palette.DarkMuted?.hex ?? '#059669';
    const lightVibrant = palette.LightVibrant?.hex ?? palette.LightMuted?.hex ?? '#d1fae5';

    return NextResponse.json({
      success: true,
      colors: {
        vibrant,
        darkVibrant,
        lightVibrant,
      },
    });
  } catch (error) {
    console.error("===== EXTRACT COLORS API ERROR =====")
    console.error(error)
    console.error("====================================")
    return NextResponse.json(
      {
        success: false,
        error:
          error instanceof Error
            ? error.message
            : "Unexpected color extraction error",
      },
      { status: 500 }
    );
  }
}