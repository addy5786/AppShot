'use client';

import html2canvas from 'html2canvas';
import { useState } from 'react';

export default function DownloadButton() {
  const [downloading, setDownloading] = useState(false);

  const downloadTemplate = async (templateId: string, filename: string) => {
    setDownloading(true);
    try {
      const element = document.getElementById(templateId);
      if (!element) return;

      const canvas = await html2canvas(element, {
        scale: 2,
        backgroundColor: '#ffffff',
        logging: false,
      });

      const link = document.createElement('a');
      link.download = filename;
      link.href = canvas.toDataURL('image/png');
      link.click();
    } catch (error) {
      console.error('Download failed:', error);
      alert('Failed to download. Please try again.');
    } finally {
      setDownloading(false);
    }
  };

  const downloadAll = async () => {
    await downloadTemplate('template-1', 'appshot-template-1.png');
    await new Promise(resolve => setTimeout(resolve, 500));
    await downloadTemplate('template-2', 'appshot-template-2.png');
    await new Promise(resolve => setTimeout(resolve, 500));
    await downloadTemplate('template-3', 'appshot-template-3.png');
  };

  return (
    <button
      onClick={downloadAll}
      disabled={downloading}
      className="px-8 py-4 bg-primary text-white rounded-full font-bold hover:bg-primary/90 transition disabled:bg-gray-400"
    >
      {downloading ? 'Downloading...' : '⬇️ Download All 3 Templates (PNG)'}
    </button>
  );
}