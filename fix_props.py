import re

with open('src/App.tsx', 'r') as f:
    content = f.read()

content = content.replace(
    '<FinalDashboard assets={finalAssets} originalImage={imageBase64!} selectedIdea={selectedIdea!} />',
    '<FinalDashboard assets={finalAssets} originalImage={imageBase64!} selectedIdea={selectedIdea!} analysis={analysis!} />'
)

with open('src/App.tsx', 'w') as f:
    f.write(content)

with open('src/components/FinalDashboard.tsx', 'r') as f:
    content2 = f.read()

content2 = content2.replace('import { FinalAssets, CampaignIdea } from \'../types\';', 'import { FinalAssets, CampaignIdea, ProductAnalysis } from \'../types\';')
content2 = content2.replace('selectedIdea: CampaignIdea;\n}', 'selectedIdea: CampaignIdea;\n  analysis: ProductAnalysis;\n}')
content2 = content2.replace('export function FinalDashboard({ assets, originalImage, selectedIdea }: Props) {', 'export function FinalDashboard({ assets, originalImage, selectedIdea, analysis }: Props) {')

# Insert the Product Analysis section right after Quick Summary
product_analysis_section = """
          {/* 3. Product Analysis */}
          <section className="space-y-8">
            <h2 className="text-3xl font-black text-white flex items-center gap-3">
              <Sparkles className="w-8 h-8 text-amber-500" />
              تحليل المنتج
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-[#050505] p-6 rounded-3xl border border-white/10">
                <span className="text-sm text-zinc-500 font-bold uppercase tracking-widest block mb-4">مميزات المنتج</span>
                <ul className="space-y-2">
                  {analysis.coreFeatures.map((f, i) => (
                    <li key={i} className="text-zinc-300 text-sm flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-[#050505] p-6 rounded-3xl border border-white/10">
                <span className="text-sm text-zinc-500 font-bold uppercase tracking-widest block mb-4">القيمة المقدمة (Value Proposition)</span>
                <p className="text-zinc-300 text-sm leading-relaxed">{analysis.valueProposition}</p>
                <span className="text-sm text-zinc-500 font-bold uppercase tracking-widest block mt-6 mb-4">زوايا التصوير المقترحة</span>
                <ul className="space-y-2">
                  {analysis.visualGuidelines.bestAngles.map((a, i) => (
                    <li key={i} className="text-zinc-300 text-sm flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                      {a}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
"""

content2 = content2.replace('{/* 4. Target Audience */}', product_analysis_section + '\n          {/* 4. Target Audience */}')

with open('src/components/FinalDashboard.tsx', 'w') as f:
    f.write(content2)

