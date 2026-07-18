import re

with open('src/components/FinalDashboard.tsx', 'r') as f:
    content = f.read()

ad_plan_section = """
          {/* 10. Ad Plan */}
          <section className="space-y-8">
            <h2 className="text-3xl font-black text-white flex items-center gap-3">
              <Target className="w-8 h-8 text-amber-500" />
              خطة الإعلان (Media Buying)
            </h2>
            <div className="bg-[#050505] p-8 rounded-[2rem] border border-white/10 space-y-8">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <div><span className="text-xs text-zinc-500 block">نوع الحملة</span><span className="text-sm font-bold text-white">{assets.adPlan.campaignType}</span></div>
                <div><span className="text-xs text-zinc-500 block">الهدف</span><span className="text-sm font-bold text-white">{assets.adPlan.campaignGoal}</span></div>
                <div><span className="text-xs text-zinc-500 block">الميزانية المقترحة</span><span className="text-sm font-bold text-emerald-400">{assets.adPlan.suggestedBudget}</span></div>
                <div><span className="text-xs text-zinc-500 block">المدة</span><span className="text-sm font-bold text-white">{assets.adPlan.duration}</span></div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-white/10">
                <div>
                  <h4 className="text-white font-bold mb-4">الاستهداف (Targeting)</h4>
                  <ul className="space-y-2 text-sm text-zinc-300">
                    <li><strong className="text-zinc-500 mr-2">العمر:</strong>{assets.adPlan.age}</li>
                    <li><strong className="text-zinc-500 mr-2">النوع:</strong>{assets.adPlan.gender}</li>
                    <li><strong className="text-zinc-500 mr-2">المناطق:</strong>{assets.adPlan.locations.join('، ')}</li>
                    <li><strong className="text-zinc-500 mr-2">الاهتمامات:</strong>{assets.adPlan.interests.join('، ')}</li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-white font-bold mb-4">نصائح التحسين (Optimization)</h4>
                  <ul className="space-y-2">
                    {assets.adPlan.optimizationTips.map((tip, i) => (
                      <li key={i} className="text-sm text-zinc-300 flex items-start gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-1.5 shrink-0" />
                        {tip}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </section>
"""

content = content.replace('{/* 11. Video Production */}', ad_plan_section + '\n          {/* 11. Video Production */}')

with open('src/components/FinalDashboard.tsx', 'w') as f:
    f.write(content)
