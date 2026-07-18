import re

with open('src/components/FinalDashboard.tsx', 'r') as f:
    content = f.read()

replacement = """
          {/* 3. Product Analysis */}
          <section className="space-y-8">
            <h2 className="text-3xl font-black text-white flex items-center gap-3">
              <Sparkles className="w-8 h-8 text-amber-500" />
              تحليل المنتج
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-[#050505] p-6 rounded-3xl border border-white/10">
                <span className="text-sm text-zinc-500 font-bold uppercase tracking-widest block mb-4">المزايا التنافسية</span>
                <ul className="space-y-2">
                  {analysis.competitiveAdvantages.map((f, i) => (
                    <li key={i} className="text-zinc-300 text-sm flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-[#050505] p-6 rounded-3xl border border-white/10">
                <span className="text-sm text-zinc-500 font-bold uppercase tracking-widest block mb-4">الجاذبية العاطفية</span>
                <p className="text-zinc-300 text-sm leading-relaxed">{analysis.emotionalAppeal}</p>
                <span className="text-sm text-zinc-500 font-bold uppercase tracking-widest block mt-6 mb-4">شخصية البراند</span>
                <p className="text-zinc-300 text-sm leading-relaxed">{analysis.brandPersonality}</p>
              </div>
            </div>
          </section>
"""

# Need to replace the current section exactly.
# I'll just use a regex between '{/* 3. Product Analysis */}' and '{/* 4. Target Audience */}'

pattern = r'\{\/\* 3\. Product Analysis \*\/\}.*?(?=\{\/\* 4\. Target Audience \*\/\})'
content = re.sub(pattern, replacement.strip() + '\n          ', content, flags=re.DOTALL)

with open('src/components/FinalDashboard.tsx', 'w') as f:
    f.write(content)
