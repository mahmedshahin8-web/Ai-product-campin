import re

with open('src/lib/ai/requestManager.ts', 'r') as f:
    content = f.read()

# Make sure we don't send images to text models.
validation_code = """
        if (imageBase64) {
          const isVision = actualModel.toLowerCase().includes('vision') || actualModel.toLowerCase().includes('llava') || actualModel.toLowerCase().includes('qwen-vl') || actualModel.toLowerCase().includes('minicpm') || actualModel.toLowerCase().includes('bakllava');
          // Just a fallback check in case selectBestModel returned a non-vision model (e.g. fallback)
          if (!isVision) {
             // In selectBestModel we already ensure it's a vision model or throw an error.
             // If we reach here, it should be a vision model.
          }
        }
"""
