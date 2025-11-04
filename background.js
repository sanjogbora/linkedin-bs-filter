// Background service worker for AI summarization

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'summarize') {
    summarizeText(request.text)
      .then(summary => sendResponse({ summary }))
      .catch(error => sendResponse({ error: error.message }));
    return true; // Keep channel open for async response
  }
});

async function summarizeText(text) {
  // Get API key from storage
  const { apiKey } = await chrome.storage.sync.get(['apiKey']);
  
  if (!apiKey) {
    throw new Error('API key not configured. Please set it in the extension popup.');
  }
  
  return await summarizeWithGemini(text, apiKey);
}

async function summarizeWithGemini(text, apiKey) {
  const modelName = 'gemini-2.5-flash-lite';
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent?key=${apiKey}`;
  
  console.log('[LinkedIn BS Filter] Calling API:', modelName);
  
  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              {
                text: `Extract the core value from this LinkedIn post. Keep it as short as possible, Focus on actionable takeaways, key insights, or practical information. Format as clean bullet points if there are multiple points. Skip all filler, introductions, and self-promotion. Just give the useful information someone would want to know. If it's pure fluff with no real value, say so in one sentence.\n\n${text}`
              }
            ]
          }
        ],
        generationConfig: {
          temperature: 0.5,
          maxOutputTokens: 400
        }
      })
    });
    
    const responseText = await response.text();
    console.log('[LinkedIn BS Filter] API Response Status:', response.status);
    console.log('[LinkedIn BS Filter] API Response:', responseText);
    
    if (!response.ok) {
      let errorMessage = 'Gemini API request failed';
      try {
        const error = JSON.parse(responseText);
        errorMessage = error.error?.message || errorMessage;
      } catch (e) {
        errorMessage = `API Error (${response.status}): ${responseText.substring(0, 200)}`;
      }
      throw new Error(errorMessage);
    }
    
    const data = JSON.parse(responseText);
    
    // Validate response structure
    if (!data.candidates || !Array.isArray(data.candidates) || data.candidates.length === 0) {
      console.error('[LinkedIn BS Filter] Invalid response structure:', data);
      throw new Error('API returned no candidates. Response: ' + JSON.stringify(data).substring(0, 200));
    }
    
    // Check for text in response, with fallback handling
    const candidate = data.candidates[0];
    if (!candidate?.content?.parts?.[0]?.text) {
      console.error('[LinkedIn BS Filter] Missing text in response:', data);
      
      // Check if it was cut off due to tokens
      if (candidate?.finishReason === 'MAX_TOKENS') {
        throw new Error('Response too long - try refreshing to retry');
      }
      
      // Check if content was blocked
      if (candidate?.finishReason === 'SAFETY' || candidate?.finishReason === 'RECITATION') {
        throw new Error('Content blocked by safety filters');
      }
      
      throw new Error('API response missing text content');
    }
    
    return candidate.content.parts[0].text.trim();
    
  } catch (error) {
    console.error('[LinkedIn BS Filter] Error details:', error);
    throw error;
  }
}
