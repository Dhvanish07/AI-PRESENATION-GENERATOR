// pptxGenerator.js
// Generate PowerPoint files client-side using PptxGenJS

import pptxgen from 'pptxgenjs';

const THEME_COLORS = {
  corporate: {
    primary: '#1f2937',
    secondary: '#2563eb',
    accent: '#2563eb',
    background: '#ffffff',
    text: '#111827'
  },
  modern: {
    primary: '#0f172a',
    secondary: '#7c3aed',
    accent: '#7c3aed',
    background: '#f8fafc',
    text: '#0f172a'
  },
  creative: {
    primary: '#111827',
    secondary: '#ef4444',
    accent: '#ef4444',
    background: '#fff7ed',
    text: '#111827'
  },
  minimal: {
    primary: '#111827',
    secondary: '#6b7280',
    accent: '#6b7280',
    background: '#ffffff',
    text: '#111827'
  }
};

export function generatePPTX(presentationData, design) {
  const pres = new pptxgen();
  
  // Get theme colors
  const theme = presentationData.settings?.theme || 'corporate';
  const colors = THEME_COLORS[theme] || THEME_COLORS.corporate;
  
  // Set presentation properties
  pres.author = 'AI Presentation Maker';
  pres.company = 'Smart Presentation Generator';
  pres.subject = presentationData.topic || 'Presentation';
  pres.title = presentationData.topic || 'Presentation';
  
  // Define master slide layout
  pres.defineLayout({ name: 'CUSTOM', width: 10, height: 5.625 });
  pres.layout = 'CUSTOM';

  // Add slides
  if (presentationData.slides && presentationData.slides.length > 0) {
    presentationData.slides.forEach((slideData, index) => {
      const slide = pres.addSlide();
      
      // Add background
      slide.background = { color: colors.background };
      
      // Add header/title bar
      slide.addShape(pres.ShapeType.rect, {
        x: 0,
        y: 0,
        w: '100%',
        h: 0.5,
        fill: { color: colors.accent }
      });
      
      // Add slide number in top right
      slide.addText(`${index + 1}`, {
        x: 9.2,
        y: 0.1,
        w: 0.6,
        h: 0.3,
        fontSize: 14,
        color: 'ffffff',
        align: 'center',
        valign: 'middle'
      });
      
      // Add title
      slide.addText(slideData.title || `Slide ${index + 1}`, {
        x: 0.5,
        y: 0.8,
        w: 9,
        h: 0.8,
        fontSize: 32,
        bold: true,
        color: colors.primary,
        fontFace: design?.font || 'Arial'
      });
      
      // Add subtitle if exists
      if (slideData.subtitle) {
        slide.addText(slideData.subtitle, {
          x: 0.5,
          y: 1.7,
          w: 9,
          h: 0.4,
          fontSize: 16,
          color: colors.secondary,
          fontFace: design?.font || 'Arial',
          italic: true
        });
      }
      
      // Add bullets
      if (slideData.bullets && slideData.bullets.length > 0) {
        const bullets = slideData.bullets.map(b => ({ text: b, options: { bullet: true } }));
        slide.addText(bullets, {
          x: 0.8,
          y: slideData.subtitle ? 2.3 : 2.0,
          w: 8.5,
          h: 2.8,
          fontSize: 14,
          color: colors.text,
          fontFace: design?.font || 'Arial',
          lineSpacing: 24
        });
      }
      
      // Add footer
      slide.addShape(pres.ShapeType.rect, {
        x: 0,
        y: 5.125,
        w: '100%',
        h: 0.5,
        fill: { color: colors.accent, transparency: 80 }
      });
      
      // Add footer text
      const category = presentationData.settings?.category || '';
      slide.addText(`${presentationData.topic} | ${category}`, {
        x: 0.5,
        y: 5.2,
        w: 9,
        h: 0.3,
        fontSize: 10,
        color: colors.primary,
        align: 'center'
      });
    });
  }
  
  return pres;
}

export async function downloadPPTX(presentationData, design) {
  try {
    const pres = generatePPTX(presentationData, design);
    const filename = (presentationData.topic || 'presentation').replace(/\s+/g, '_');
    await pres.writeFile({ fileName: `${filename}.pptx` });
    return { success: true };
  } catch (error) {
    console.error('PPTX generation error:', error);
    return { success: false, error: error.message };
  }
}
