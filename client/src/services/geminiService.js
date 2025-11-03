// geminiService.js
// Client-side Gemini API integration - generates each slide individually with targeted prompts
// Pattern inspired by humanizer.py - each slide gets its own specific prompt
// Using OpenAI-compatible Gemini API endpoint (same as humanizer.py)

// Read from environment variables (React uses REACT_APP_ prefix)
const GEMINI_API_KEY = process.env.REACT_APP_GEMINI_API_KEY;
const API_URL = process.env.REACT_APP_GEMINI_API_URL || 'https://generativelanguage.googleapis.com/v1beta/openai/chat/completions';
const MODEL_NAME = process.env.REACT_APP_GEMINI_MODEL || 'gemini-2.5-flash'; // Same model as humanizer.py

// Validate that API key is present
if (!GEMINI_API_KEY) {
  console.error('❌ REACT_APP_GEMINI_API_KEY is not set in environment variables');
}

/**
 * Build a targeted prompt for a specific slide
 * Similar to how humanizer.py builds prompts for each blog
 */
function buildSlidePrompt(slideNumber, totalSlides, topic, category, audience, previousSlides = []) {
  // Determine slide type based on position
  let slideType, specificInstructions;
  
  if (slideNumber === 1) {
    slideType = 'Title Slide';
    specificInstructions = `
- Create a compelling, attention-grabbing title
- Add a professional subtitle that sets context
- Include 2-3 key points about what the presentation will cover`;
  } else if (slideNumber === 2) {
    slideType = 'Overview/Agenda';
    specificInstructions = `
- Outline the main sections of the presentation
- Show the roadmap of topics to be covered
- Make it clear and easy to follow`;
  } else if (slideNumber === totalSlides) {
    slideType = 'Conclusion & Call to Action';
    specificInstructions = `
- Summarize the main takeaways
- Provide actionable next steps
- End with a strong call to action or closing thought`;
  } else if (slideNumber === totalSlides - 1) {
    slideType = 'Key Takeaways/Summary';
    specificInstructions = `
- Highlight the most important points from the presentation
- Reinforce key learnings
- Make it memorable and impactful`;
  } else {
    slideType = `Main Content Slide ${slideNumber - 2} of ${totalSlides - 3}`;
    specificInstructions = `
- Dive deep into one specific aspect of "${topic}"
- Provide detailed, actionable information
- Build logically on previous content`;
  }

  // Build context from previous slides
  const previousContext = previousSlides.length > 0 
    ? `\n\nPrevious slides in this presentation:\n${previousSlides.map((s, i) => `${i + 1}. ${s.title}`).join('\n')}\n\nMake sure this slide builds on the above content without repeating.`
    : '';

  // Create the complete prompt
  const prompt = `You are a professional presentation designer creating slide ${slideNumber} of ${totalSlides}.

PRESENTATION CONTEXT:
- Topic: "${topic}"
- Category: ${category}
- Target Audience: ${audience}
- Slide Type: ${slideType}
- Position: Slide ${slideNumber} of ${totalSlides}${previousContext}

YOUR TASK:
Generate content for this specific slide with:

1. **Title** (5-8 words maximum)
   - Clear, concise, and engaging
   - Directly related to "${topic}"
   - Professional but not boring

2. **Subtitle** (10-15 words maximum)
   - Provides context for the slide
   - Explains what this slide covers
   - Complements the title

3. **Bullet Points** (Exactly 4-5 points)
   - Each bullet: 12-20 words
   - Specific, actionable content (NOT just keywords)
   - Professional and informative
   - Appropriate for ${audience} audience
   ${specificInstructions}

CRITICAL REQUIREMENTS:
- Content MUST be specific to "${topic}"
- Write for ${audience} audience level
- NO generic filler text
- NO repetition from previous slides
- Each bullet point must add real value

Return ONLY valid JSON in this exact format (no markdown, no explanations):
{
  "title": "Your Compelling Title Here",
  "subtitle": "Your descriptive subtitle that provides context",
  "bullets": [
    "First detailed point with specific information and actionable content about the topic",
    "Second detailed point that builds on the first and provides valuable insights",
    "Third detailed point with concrete examples or data relevant to the topic",
    "Fourth detailed point that adds depth and supports the main message",
    "Fifth detailed point that reinforces key concepts (optional but recommended)"
  ]
}`;

  return prompt;
}

/**
 * Call Gemini API for a single slide
 * Using OpenAI-compatible endpoint (same as humanizer.py generate_blog function)
 */
async function generateSingleSlide(slideNumber, totalSlides, topic, category, audience, previousSlides = []) {
  const prompt = buildSlidePrompt(slideNumber, totalSlides, topic, category, audience, previousSlides);
  
  // Request data using OpenAI format (like humanizer.py)
  const requestData = {
    model: MODEL_NAME,
    messages: [
      {
        role: "system",
        content: "You are a professional presentation designer and content creator. Generate high-quality, engaging slide content in valid JSON format."
      },
      {
        role: "user",
        content: prompt
      }
    ],
    temperature: 0.8,
    max_tokens: 2048
  };

  // Headers using Bearer token (same as humanizer.py)
  const headers = {
    'Authorization': `Bearer ${GEMINI_API_KEY}`,
    'Content-Type': 'application/json'
  };

  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: headers,
      body: JSON.stringify(requestData)
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error?.message || `API returned ${response.status}`);
    }

    const data = await response.json();
    
    // Extract content from OpenAI-compatible response format
    const generatedText = data.choices?.[0]?.message?.content;
    
    if (!generatedText) {
      throw new Error('No content generated from Gemini API');
    }

    // Parse JSON response (handle markdown code blocks)
    let jsonText = generatedText.trim();
    
    // Remove markdown code blocks if present
    if (jsonText.startsWith('```json')) {
      jsonText = jsonText.replace(/^```json\n/, '').replace(/\n```$/, '');
    } else if (jsonText.startsWith('```')) {
      jsonText = jsonText.replace(/^```\n/, '').replace(/\n```$/, '');
    }
    
    // Remove any leading/trailing text outside JSON
    const jsonMatch = jsonText.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      jsonText = jsonMatch[0];
    }

    const slideContent = JSON.parse(jsonText);
    
    // Validate and structure the slide
    return {
      index: slideNumber,
      title: slideContent.title || `Slide ${slideNumber}`,
      subtitle: slideContent.subtitle || '',
      bullets: Array.isArray(slideContent.bullets) ? slideContent.bullets : []
    };

  } catch (error) {
    console.error(`❌ Error generating slide ${slideNumber}:`, error);
    throw error;
  }
}

/**
 * Generate all slides - one by one with individual prompts
 * Similar to process_blogs() in humanizer.py - generates each piece individually with retry logic
 */
export async function generatePresentationContent(params) {
  const {
    topic,
    slides = 10,
    category = 'general',
    audience = 'general',
  } = params;

  console.log(`🚀 Starting generation: ${slides} slides about "${topic}"`);
  
  const generatedSlides = [];
  const maxRetries = 3; // Same retry logic as humanizer.py (3 attempts)

  try {
    // Generate each slide one by one (like humanizer.py processes each blog individually)
    for (let i = 1; i <= slides; i++) {
      console.log(`\n� Generating slide ${i}/${slides} for: "${topic}"`);
      
      let slide = null;
      
      // Retry logic - exactly like humanizer.py's blog generation loop
      for (let attempt = 0; attempt < maxRetries; attempt++) {
        try {
          slide = await generateSingleSlide(
            i,
            slides,
            topic,
            category,
            audience,
            generatedSlides // Pass previous slides for context
          );
          
          if (slide && slide.title) {
            console.log(`✅ Slide ${i} complete: "${slide.title}"`);
            break; // Success - exit retry loop
          }
        } catch (err) {
          if (attempt < maxRetries - 1) {
            console.warn(`⚠️ Retry ${attempt + 2} for slide ${i}...`);
            // Wait before retry (like time.sleep(3) in humanizer.py)
            await new Promise(resolve => setTimeout(resolve, 3000));
          } else {
            console.error(`❌ Skipped slide ${i} (generation failed after ${maxRetries} attempts)`);
            throw err;
          }
        }
      }
      
      if (!slide) {
        throw new Error(`Failed to generate slide ${i} after ${maxRetries} attempts`);
      }
      
      generatedSlides.push(slide);
      console.log(`✅ Added slide ${i}`);
      
      // Small delay between slides to avoid rate limiting (like time.sleep(2) in humanizer.py)
      if (i < slides) {
        await new Promise(resolve => setTimeout(resolve, 2000));
      }
    }

    console.log(`\n✅ All ${slides} slides generated successfully!`);
    
    return {
      success: true,
      slides: generatedSlides,
      metadata: {
        slideCount: generatedSlides.length,
        topic: topic,
        category: category,
        audience: audience,
        generatedAt: new Date().toISOString(),
        generatedWith: 'Gemini AI (Individual Slide Generation - humanizer.py pattern)',
        model: MODEL_NAME
      }
    };

  } catch (error) {
    console.error('❌ Generation failed:', error);
    return {
      success: false,
      error: error.message || 'Failed to generate presentation content',
      slides: generatedSlides // Return any slides that were successfully generated
    };
  }
}

/**
 * Test connection to Gemini API
 */
export async function testGeminiConnection() {
  try {
    const result = await generatePresentationContent({
      topic: 'Test Topic',
      slides: 2,
      category: 'general',
      audience: 'general'
    });
    return result.success;
  } catch (error) {
    console.error('❌ Gemini connection test failed:', error);
    return false;
  }
}
