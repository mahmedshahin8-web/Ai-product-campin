const fs = require('fs');
let code = fs.readFileSync('src/lib/ai/requestManager.ts', 'utf8');

const correctBlock = `
        if (fullResponse) {
          if (format === 'json') {
             // Remove markdown code blocks if the model wrapped the JSON
             fullResponse = fullResponse.replace(/^\\s*\`\`\`(json)?\\n/gm, '').replace(/\`\`\`\\s*$/gm, '').trim();
             
             // Try to parse it to validate
             try {
                JSON.parse(fullResponse);
             } catch(e) {
                console.error("Invalid JSON from model, throwing error to trigger retry.", e.message);
                throw new Error("Invalid JSON returned from model: " + e.message);
             }
          }

          this.cache.set(cacheKey, fullResponse);
          return fullResponse;
`;

// I will just use regex to replace everything from "if (fullResponse) {" to "return fullResponse;"
code = code.replace(/if \(fullResponse\) \{[\s\S]*?return fullResponse;/m, correctBlock.trim());

fs.writeFileSync('src/lib/ai/requestManager.ts', code);
