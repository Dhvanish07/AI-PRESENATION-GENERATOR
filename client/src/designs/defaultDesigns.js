// Design presets for every Theme x Category combination
// Exports getDesign(theme, category) which returns a design settings object

const themeDefaults = {
  corporate: {
    font: 'Roboto',
    primary: '#1f2937', // gray-800
    secondary: '#2563eb', // blue-600
    background: '#ffffff',
    textColor: '#111827',
    accent: '#2563eb'
  },
  modern: {
    font: 'Inter',
    primary: '#0f172a', // slate-900
    secondary: '#7c3aed', // purple-600
    background: '#f8fafc',
    textColor: '#0f172a',
    accent: '#7c3aed'
  },
  creative: {
    font: 'Poppins',
    primary: '#111827',
    secondary: '#ef4444', // red-500
    background: '#fff7ed',
    textColor: '#111827',
    accent: '#ef4444'
  },
  minimal: {
    font: 'Helvetica Neue',
    primary: '#111827',
    secondary: '#6b7280', // gray-500
    background: '#ffffff',
    textColor: '#111827',
    accent: '#6b7280'
  }
};

// Category adjustments that tweak palette, layout emphasis or icon style
const categoryAdjustments = {
  education: {
    iconStyle: 'academic',
    chartPalette: ['#2563eb', '#7c3aed', '#10b981'],
    layout: 'teaching'
  },
  business: {
    iconStyle: 'corporate',
    chartPalette: ['#2563eb', '#06b6d4', '#84cc16'],
    layout: 'professional'
  },
  technology: {
    iconStyle: 'tech',
    chartPalette: ['#7c3aed', '#06b6d4', '#111827'],
    layout: 'twoColumn'
  },
  health: {
    iconStyle: 'medical',
    chartPalette: ['#10b981', '#059669', '#06b6d4'],
    layout: 'calm'
  },
  marketing: {
    iconStyle: 'marketing',
    chartPalette: ['#ef4444', '#f59e0b', '#7c3aed'],
    layout: 'creative'
  },
  finance: {
    iconStyle: 'finance',
    chartPalette: ['#0ea5a4', '#2563eb', '#111827'],
    layout: 'dataFirst'
  }
};

// Build a full preset for a given theme + category
const buildPreset = (theme, category) => {
  const t = themeDefaults[theme] || themeDefaults.corporate;
  const c = categoryAdjustments[category] || categoryAdjustments.business;

  // subtle derived values
  const headerBackground = t.accent;
  const footerBackground = lighten(t.accent, 0.9);

  return {
    theme,
    category,
    font: t.font,
    primaryColor: t.primary,
    secondaryColor: t.secondary,
    background: t.background,
    textColor: t.textColor,
    accentColor: t.accent,
    headerBackground,
    footerBackground,
    iconStyle: c.iconStyle,
    chartPalette: c.chartPalette,
    layout: c.layout,
    slideTemplate: pickTemplate(theme, category)
  };
};

// Lightweight helpers
function lighten(hex, factor = 0.8) {
  try {
    const rgb = hexToRgb(hex);
    const r = Math.round(rgb.r + (255 - rgb.r) * (1 - factor));
    const g = Math.round(rgb.g + (255 - rgb.g) * (1 - factor));
    const b = Math.round(rgb.b + (255 - rgb.b) * (1 - factor));
    return rgbToHex(r, g, b);
  } catch (e) {
    return hex;
  }
}

function hexToRgb(hex) {
  const clean = hex.replace('#', '');
  const bigint = parseInt(clean, 16);
  return {
    r: (bigint >> 16) & 255,
    g: (bigint >> 8) & 255,
    b: bigint & 255
  };
}

function rgbToHex(r, g, b) {
  return '#' + [r, g, b].map(x => x.toString(16).padStart(2, '0')).join('');
}

// Simple template picker — ensures deterministic defaults per combo
function pickTemplate(theme, category) {
  // Map combos to a small set of template ids
  const map = {
    corporate: {
      business: 'corp_business',
      education: 'corp_edu',
      technology: 'corp_tech',
      health: 'corp_health',
      marketing: 'corp_marketing',
      finance: 'corp_finance'
    },
    modern: {
      business: 'mod_business',
      education: 'mod_edu',
      technology: 'mod_tech',
      health: 'mod_health',
      marketing: 'mod_marketing',
      finance: 'mod_finance'
    },
    creative: {
      business: 'crea_business',
      education: 'crea_edu',
      technology: 'crea_tech',
      health: 'crea_health',
      marketing: 'crea_marketing',
      finance: 'crea_finance'
    },
    minimal: {
      business: 'min_business',
      education: 'min_edu',
      technology: 'min_tech',
      health: 'min_health',
      marketing: 'min_marketing',
      finance: 'min_finance'
    }
  };

  return (map[theme] && map[theme][category]) || `${theme}_${category}`;
}

// Expose getDesign(theme, category)
export const getDesign = (theme = 'corporate', category = 'business') => {
  const t = theme.toString().toLowerCase();
  const c = category.toString().toLowerCase();
  return buildPreset(t, c);
};
