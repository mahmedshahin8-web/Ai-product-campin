import re

with open('src/lib/ai/requestManager.ts', 'r') as f:
    content = f.read()

content = content.replace(
    "signal?: AbortSignal\n  ): Promise<string> {",
    "signal?: AbortSignal,\n    onModelSelected?: (model: string) => void\n  ): Promise<string> {"
)

content = content.replace(
    "actualModel = bestModel;\n    }",
    "actualModel = bestModel;\n    }\n    if (onModelSelected) onModelSelected(actualModel);"
)

with open('src/lib/ai/requestManager.ts', 'w') as f:
    f.write(content)

