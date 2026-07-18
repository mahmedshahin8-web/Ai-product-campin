import re

with open('server.ts', 'r') as f:
    content = f.read()

pattern = r'\} catch \(error: any\) \{\s*console\.error\("Proxy error:", error\);\s*res\.status\(500\)\.json\(\{ error: error\.message \}\);\s*\}'
replacement = """} catch (error: any) {
    console.error("Proxy error:", error);
    if (!res.headersSent) {
      res.status(500).json({ error: error.message });
    } else {
      res.end();
    }
  }"""

content = re.sub(pattern, replacement, content)

# same for the tags endpoint just in case
pattern_tags = r'\} catch \(error: any\) \{\s*console\.error\("Proxy tags error:", error\);\s*res\.status\(500\)\.json\(\{ error: error\.message \}\);\s*\}'
replacement_tags = """} catch (error: any) {
    console.error("Proxy tags error:", error);
    if (!res.headersSent) {
      res.status(500).json({ error: error.message });
    } else {
      res.end();
    }
  }"""

content = re.sub(pattern_tags, replacement_tags, content)

with open('server.ts', 'w') as f:
    f.write(content)
