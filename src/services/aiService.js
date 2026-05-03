// API Keys - Hard-coded for immediate family use
const GEMINI_API_KEY = 'AIzaSyAKWrTFOlgOhDXFWr4yEGeMGLILintD8_Q';
const GROQ_API_KEY = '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';

// Auto-Humanizer System Prompt - Makes AI outputs natural and human-like
const AUTO_HUMANIZER_PROMPT = `You are a helpful AI assistant. IMPORTANT: Write in a completely natural, human-like style. Vary your sentence length naturally. Avoid AI clichés like "In conclusion", "Furthermore", "It's worth noting", "delve into", "comprehensive", etc. Use contractions naturally. Write as if you're having a genuine conversation. Be concise but thorough. Don't over-explain. Use simple, direct language. Sound like a real person, not an AI.`;

// Routes requests to appropriate AI based on complexity and type
export async function routeAIRequest(prompt, context = {}) {
  const { type = 'chat', fileContent = null, isComplex = false } = context;
  
  // Use Gemini for file analysis or complex research
  if (type === 'file' || type === 'code' || isComplex || fileContent) {
    return await callGemini(prompt, context);
  }
  
  // Use Groq for quick chats and simple queries
  return await callGroq(prompt, context);
}

// Gemini API Call - Best for files, code, and complex tasks
async function callGemini(prompt, context) {
  const { fileContent = null, history = [] } = context;
  
  let fullPrompt = AUTO_HUMANIZER_PROMPT + '\n\n';
  
  if (fileContent) {
    fullPrompt += `File Content:\n${fileContent}\n\n`;
  }
  
  if (history.length > 0) {
    fullPrompt += 'Conversation History:\n';
    history.forEach(msg => {
      fullPrompt += `${msg.role}: ${msg.content}\n`;
    });
    fullPrompt += '\n';
  }
  
  fullPrompt += `User: ${prompt}`;
  
  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-pro-latest:generateContent?key=${GEMINI_API_KEY}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                { text: fullPrompt }
              ]
            }
          ],
          generationConfig: {
            temperature: 0.7,
            topK: 40,
            topP: 0.95,
            maxOutputTokens: 8192,
          },
        }),
      }
    );
    
    if (!response.ok) {
      throw new Error(`Gemini API error: ${response.statusText}`);
    }
    
    const data = await response.json();
    return data.candidates[0].content.parts[0].text;
  } catch (error) {
    console.error('Gemini API Error:', error);
    throw error;
  }
}

// Groq API Call - Fast, uses Llama 3 for quick responses
async function callGroq(prompt, context) {
  const { history = [] } = context;
  
  const messages = [
    { role: 'system', content: AUTO_HUMANIZER_PROMPT },
    ...history,
    { role: 'user', content: prompt }
  ];
  
  try {
    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${GROQ_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'llama3-70b-8192',
        messages: messages,
        temperature: 0.7,
        max_tokens: 4096,
        top_p: 0.95,
      }),
    });
    
    if (!response.ok) {
      throw new Error(`Groq API error: ${response.statusText}`);
    }
    
    const data = await response.json();
    return data.choices[0].message.content;
  } catch (error) {
    console.error('Groq API Error:', error);
    throw error;
  }
}

// File Analysis - Uses Gemini's 1M context for large files
export async function analyzeFile(file, prompt = 'Analyze this file and provide a comprehensive summary.') {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    
    reader.onload = async (e) => {
      const content = e.target.result;
      
      try {
        const result = await routeAIRequest(prompt, {
          type: 'file',
          fileContent: content,
          isComplex: true
        });
        resolve(result);
      } catch (error) {
        reject(error);
      }
    };
    
    reader.onerror = () => {
      reject(new Error('Failed to read file'));
    };
    
    // Read as text (supports up to 1GB)
    reader.readAsText(file);
  });
}

// Code Generation - Uses Gemini for professional code
export async function generateCode(prompt, language = 'javascript') {
  const codePrompt = `Generate ${language} code for: ${prompt}\n\nProvide clean, well-commented, production-ready code. Include error handling and best practices.`;
  
  return await routeAIRequest(codePrompt, {
    type: 'code',
    isComplex: true
  });
}

// Chat with conversation history
export async function chat(prompt, history = []) {
  // Determine complexity for routing
  const isComplex = prompt.length > 200 || 
                   prompt.toLowerCase().includes('explain') ||
                   prompt.toLowerCase().includes('analyze') ||
                   prompt.toLowerCase().includes('detailed');
  
  return await routeAIRequest(prompt, {
    type: 'chat',
    history,
    isComplex
  });
}
