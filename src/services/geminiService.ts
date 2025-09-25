import { GoogleGenerativeAI } from '@google/generative-ai';

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

if (!API_KEY) {
  console.warn('Gemini API key not found. Please add VITE_GEMINI_API_KEY to your .env file');
}

const genAI = new GoogleGenerativeAI(API_KEY || '');

export interface ProcessedResult {
  jumpKeywords: string[];
  jumpHeadlines: {
    twoWord: string[];
    threeWord: string[];
    fourWord: string[];
    fiveWord: string[];
  };
  headlineshortner: {
    fivetosvnWord: string[];
    fourtosixWord: string[];
    twotothree: string[];
  };
}

export interface HeadlineShortenerResult {
  original: string;
  versions: {
    twelveToThirteen: string[];
    tenToEleven: string[];
    eightToNine: string[];
    sevenToEight: string[];
    sixToSeven: string[];
    fiveToSix: string[];
    fourToFive: string[];
    threeToFour: string[];
    twoToThree: string[];
    oneToTwo: string[];
  };
}

export const shortenHeadline = async (headline: string): Promise<HeadlineShortenerResult> => {
  if (!API_KEY) {
    throw new Error('Gemini API key is required. Please add VITE_GEMINI_API_KEY to your .env file');
  }

  if (!headline.trim()) {
    throw new Error('Please provide a headline to shorten');
  }

  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

    const prompt = `
You are an expert headline editor. Create progressively shorter versions of the given headline following these strict rules:

RULES:
1. Progressive shortening: Create versions with 12-13 words, 10-11 words, 8-9 words, 7-8 words, 6-7 words, 5-6 words, 4-5 words, 3-4 words, 2-3 words, and 1-2 words
2. WORD COUNT REQUIREMENTS: Each headline MUST contain the exact number of words specified for its category:
   - 12-13 words: Add descriptive words, context, or elaboration to reach this count
   - 10-11 words: Expand with relevant details if original is shorter
   - 8-9 words: Add context or descriptive elements if needed
   - Continue this pattern for all categories
3. EXPANSION STRATEGY: If the original headline is shorter than the target word count:
   - Add relevant descriptive words (adjectives, adverbs)
   - Include context or background information
   - Add explanatory phrases that enhance meaning
   - Use synonyms that are longer but maintain meaning
4. Preserve meaning & emotion: Maintain the original headline's meaning, intent, and emotional impact in all versions
5. Keep original words when possible: Use words from the original headline wherever feasible
6. Use appropriate synonyms: Use longer synonyms for expansion, shorter ones for reduction
7. Maintain readability: Ensure every version is grammatically correct and natural
8. Avoid ambiguity: Do not introduce confusion or change the context
9. Keep it catchy: Maintain engagement and attention-grabbing quality
10. Preserve key terms: Keep important brand/product terms when relevant

Create 2-3 versions for each word count range.

Please respond in this exact JSON format:
{
  "original": "${headline}",
  "versions": {
    "twelveToThirteen": ["Version 1", "Version 2", "Version 3"],
    "tenToEleven": ["Version 1", "Version 2", "Version 3"],
    "eightToNine": ["Version 1", "Version 2", "Version 3"],
    "sevenToEight": ["Version 1", "Version 2", "Version 3"],
    "sixToSeven": ["Version 1", "Version 2", "Version 3"],
    "fiveToSix": ["Version 1", "Version 2", "Version 3"],
    "fourToFive": ["Version 1", "Version 2", "Version 3"],
    "threeToFour": ["Version 1", "Version 2", "Version 3"],
    "twoToThree": ["Version 1", "Version 2", "Version 3"],
    "oneToTwo": ["Version 1", "Version 2", "Version 3"]
  }
}

Original headline: "${headline}"
`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const responseText = response.text();
    
    // Extract JSON from the response
    const jsonMatch = responseText.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      throw new Error('Invalid response format from Gemini API');
    }

    const parsedResult = JSON.parse(jsonMatch[0]);
    
    // Validate the response structure
    if (!parsedResult.original || !parsedResult.versions) {
      throw new Error('Incomplete response from Gemini API');
    }

    return parsedResult;
  } catch (error) {
    console.error('Error shortening headline with Gemini:', error);
    
    // Check if it's a GoogleGenerativeAI error with a specific message
    if (error instanceof Error && error.message) {
      throw new Error(error.message);
    }
    
    throw new Error('Failed to shorten headline. Please try again.');
  }
};

export const processTextWithGemini = async (text: string): Promise<ProcessedResult> => {
  if (!API_KEY) {
    throw new Error('Gemini API key is required. Please add VITE_GEMINI_API_KEY to your .env file');
  }

  if (!text.trim()) {
    return {
      jumpKeywords: [],
      jumpHeadlines: {
        twoWord: [],
        threeWord: [],
        fourWord: [],
        fiveWord: []
      },
      headlineshortner: []
    };
  }

  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

    const prompt = `
You are an expert editorial designer assistant. Analyze the following story content and extract:

1. JUMP KEYWORDS: Extract 8-10 single, meaningful words that would work as jump references in page layout. These should be:
   - Single words only (no phrases)
   - Content-rich and meaningful
   - Avoid common words like "the", "and", "but", "said"
   - Focus on nouns, proper nouns, and significant verbs
   - Capitalize the first letter
   - Avoid the word which will be in jump headlines

2. JUMP HEADLINES: Create headlines of different word counts that could work for continued sections:
   - 6 two-word headlines
   - 6 three-word headlines  
   - 6 four-word headlines
   - 6 five-word headlines
   
   Headlines should be:
   - Engaging and descriptive
   - Suitable for newspaper/magazine layout
   - Capture key story elements
   - Professional and editorial in tone
   - There should number of words in each headline as specified

3. HEADLINE SHORTNER: Refine the exsting headlines to be more concise and impactful:
   - make existing headlines to 12-13 words 
   - Shorten existing headlines to 10-11 words
   - Shorten existing headlines to 8-9 words
   - Shorten existing headlines to 7-8 words
   - Shorten existing headlines to 6-7 words
   - Shorten existing headlines to 5-6 words
   - Shorten existing headlines to 4-5 words
   - Shorten existing headlines to 3-4 words
   - Shorten existing headlines to 2-3 words
   - Shorten existing headlines to 1-2 words
   - Maintain clarity and meaning
   - Generate 3 headlines for each category
   - There should number of words in each headline as specified
   - You can increase the 

Please respond in this exact JSON format:
{
  "jumpKeywords": ["Word1", "Word2", "Word3", ...],
  "jumpHeadlines": {
    "twoWord": ["Headline One", "Headline Two", ...],
    "threeWord": ["Three Word Headline", ...],
    "fourWord": ["Four Word Headline Example", ...],
    "fiveWord": ["Five Word Headline Example Here", ...]
  },
  "headlineshortner": {
    "twltothrtnWord": ["Headlineshrtn one", "Headlineshrtn Two", ...],
    "tentoelvnWord": ["Threeshrtn Word Headline", ...],
    "eigttonine": ["Fourshrtn Word Headline Example", ...],
    "svntoeigt": ["fveshrtn Word Headline Example", ...],
    "sixtosvn": ["sixshrtn Word Headline Example", ...],
    "fveosix": ["Svnshrtn Word Headline Example", ...],
    "fourtofve": ["Eghtshrtn Word Headline Example", ...],
    "threetofour": ["Nineshrtn Word Headline Example", ...],
    "twotothree": ["Tenshrtn Word Headline Example", ...],
    "onetotwo": ["Elvnshrtn Word Headline Example", ...],
    }
}

Story content:
${text}
`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const responseText = response.text();
    
    // Extract JSON from the response
    const jsonMatch = responseText.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      throw new Error('Invalid response format from Gemini API');
    }

    const parsedResult = JSON.parse(jsonMatch[0]);
    
    // Validate the response structure
    if (!parsedResult.jumpKeywords || !parsedResult.jumpHeadlines || !parsedResult.headlineshortner) {
      throw new Error('Incomplete response from Gemini API');
    }

    return parsedResult;
  } catch (error) {
    console.error('Error processing text with Gemini:', error);
    
    // Check if it's a GoogleGenerativeAI error with a specific message
    if (error instanceof Error && error.message) {
      throw new Error(error.message);
    }
    
    throw new Error('Failed to process text. Please try again.');
  }
};