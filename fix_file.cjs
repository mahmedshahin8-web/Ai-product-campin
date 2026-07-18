const fs = require('fs');
let code = fs.readFileSync('src/lib/ai/requestManager.ts', 'utf8');

code = code.replace(/replace\(\/\^```\(json\)\?\n\/gm, ''\)\.replace\(\/```\n\?\$\/gm, ''\)/g, "replace(/^```(json)?\\\\n/gm, '').replace(/```\\\\n?$/gm, '')");

fs.writeFileSync('src/lib/ai/requestManager.ts', code);
