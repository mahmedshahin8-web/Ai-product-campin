import re

with open('src/components/FinalDashboard.tsx', 'r') as f:
    content = f.read()

# Add JSZip import
if "import JSZip from 'jszip';" not in content:
    content = content.replace("import { cn } from '../lib/utils';", "import { cn } from '../lib/utils';\nimport JSZip from 'jszip';")

export_func = """
  const handleExportTxt = async () => {
    try {
      const zip = new JSZip();
      
      // JSON
      const json = JSON.stringify(assets, null, 2);
      zip.file("Campaign/Final Delivery/campaign-data.json", json);
      
      // Markdown
      const markdown = `# ${assets.coverPage.campaignName}
## ${assets.coverPage.campaignIdea}
Date: ${assets.coverPage.date}

### Quick Summary
${assets.quickSummary.ideaExplanation}

### Marketing Strategy
- Objective: ${assets.marketingStrategy.objective}
- Selling Angle: ${assets.marketingStrategy.sellingAngle}
- Message: ${assets.marketingStrategy.message}

### Target Audience
- Age: ${assets.targetAudienceAnalysis.age}
- Gender: ${assets.targetAudienceAnalysis.gender}
- Interests: ${assets.targetAudienceAnalysis.interests.join(', ')}

### Social Media
- Facebook: ${assets.socialMediaContent.facebookPost}
- Instagram: ${assets.socialMediaContent.instagramCaption}
`;
      zip.file("Campaign/Presentation/Campaign_Summary.md", markdown);
      
      // TXT
      zip.file("Campaign/Copywriting/Social_Media_Copy.txt", `Facebook:\n${assets.socialMediaContent.facebookPost}\n\nInstagram:\n${assets.socialMediaContent.instagramCaption}`);
      zip.file("Campaign/Prompts/AI_Prompts.txt", JSON.stringify(assets.prompts, null, 2));
      
      // Image
      if (originalImage) {
        const base64Data = originalImage.replace(/^data:image\\/(png|jpg|jpeg);base64,/, "");
        zip.file("Campaign/Product Images/original-product.jpg", base64Data, {base64: true});
      }

      const blob = await zip.generateAsync({ type: "blob" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'Client_Delivery_Package.zip';
      a.click();
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error("Export failed", err);
    }
  };
"""

content = re.sub(r'const handleExportTxt = \(\) => \{.*?\URL\.revokeObjectURL\(url\);\n  \};', export_func.strip(), content, flags=re.DOTALL)

with open('src/components/FinalDashboard.tsx', 'w') as f:
    f.write(content)

