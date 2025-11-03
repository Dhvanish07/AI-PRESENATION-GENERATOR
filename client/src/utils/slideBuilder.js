// slideBuilder.js
// Generate deterministic slide titles and simple content for any topic
// Supports slide counts: 5, 8, 10, 12, 15 — falls back to nearest smaller supported count

const TEMPLATES = {
  5: [
    'Introduction',
    'Problem or Need',
    'Main Concept / Explanation',
    'Applications / Benefits / Impact',
    'Conclusion / Future Scope'
  ],
  8: [
    'Title / Introduction',
    'Background / History',
    'Problem Statement / Objective',
    'Methodology / Working Principle',
    'Results / Analysis / Key Findings',
    'Applications / Case Studies',
    'Challenges / Limitations',
    'Conclusion / Future Prospects'
  ],
  10: [
    'Title Slide',
    'Introduction / Overview',
    'Background / Context',
    'Objectives / Aim',
    'Theory / Concept / Working',
    'Data / Methodology',
    'Results / Observations',
    'Applications / Advantages',
    'Limitations / Future Scope',
    'Conclusion / References'
  ],
  12: [
    'Title Slide',
    'Introduction',
    'Need / Importance',
    'Background Research / Literature Review',
    'Objective / Purpose',
    'Methodology / Working Principle',
    'Experiment / Data / Results',
    'Analysis / Interpretation',
    'Applications / Case Study',
    'Challenges / Limitations',
    'Future Scope / Innovation',
    'Conclusion / Acknowledgment'
  ],
  15: [
    'Title Slide',
    'Introduction',
    'Background / History',
    'Need or Problem Identification',
    'Objectives / Goals',
    'Concept / Theory / Model',
    'Methodology / Working Process',
    'Data Collection / Analysis',
    'Results / Observations',
    'Discussion / Interpretation',
    'Applications / Implementation',
    'Advantages / Benefits',
    'Challenges / Limitations',
    'Future Scope / Recommendations',
    'Conclusion / References'
  ]
};

function nearestSupported(n) {
  const supported = [5, 8, 10, 12, 15];
  if (supported.includes(n)) return n;
  // pick the largest supported less than n, else smallest
  for (let i = supported.length - 1; i >= 0; i--) {
    if (supported[i] < n) return supported[i];
  }
  return supported[0];
}

function sentenceFor(title, topic) {
  // simple heuristics to generate 2-3 bullet starters
  return `${title} for ${topic}. Key points: `;
}

function generateSlideObject(title, index, topic) {
  const base = sentenceFor(title, topic);
  // produce 3 short bullets derived from title + topic
  const bullets = [
    `${base} definition and context`,
    `${base} core idea or mechanism`,
    `${base} takeaway or implication`
  ];

  return {
    index: index + 1,
    title,
    subtitle: `${title} — ${topic}`,
    bullets
  };
}

/**
 * generateSlides(topic, slideCount)
 * returns array of slide objects with { index, title, subtitle, bullets }
 */
export function generateSlides(topic = 'Topic', slideCount = 8) {
  let n = Number(slideCount) || 8;
  n = nearestSupported(n);
  const titles = TEMPLATES[n];
  const slides = titles.map((t, i) => generateSlideObject(t, i, topic));

  return slides;
}
