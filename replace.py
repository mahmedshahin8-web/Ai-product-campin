import re

with open('src/components/FinalDashboard.tsx', 'r') as f:
    content = f.read()

pattern = r"\{activeTab === 'social'.*?\{activeTab === 'qc'"
replacement = """{activeTab === 'formats' && assets.formats && (
              <motion.div key="formats" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-8">
                
                <div className="bg-[#050505] border border-white/10 p-6 rounded-3xl hover:border-white/20 transition-colors">
                  <h5 className="text-[10px] font-bold text-zinc-500 mb-4 uppercase tracking-widest flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-blue-500" />تصميم صورة واحدة (Single Image)</h5>
                  <p className="text-sm leading-relaxed text-zinc-300 whitespace-pre-wrap mb-4">{assets.formats.singleImage.copy}</p>
                  <div className="text-xs font-mono text-zinc-400 bg-black p-3 rounded-xl border border-white/5" dir="ltr">{assets.formats.singleImage.imagePrompt}</div>
                </div>

                <div className="bg-[#050505] border border-white/10 p-6 rounded-3xl hover:border-white/20 transition-colors">
                  <h5 className="text-[10px] font-bold text-zinc-500 mb-4 uppercase tracking-widest flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-purple-500" />كاروسيل (Carousel)</h5>
                  <p className="text-sm leading-relaxed text-zinc-300 whitespace-pre-wrap mb-4">{assets.formats.carousel.caption}</p>
                  <div className="space-y-3">
                    {assets.formats.carousel.slides.map((slide, i) => (
                      <div key={i} className="p-4 bg-[#0a0a0a] rounded-xl border border-white/5">
                        <div className="flex items-center gap-3 mb-2">
                          <span className="w-6 h-6 rounded-full bg-purple-500/10 text-purple-400 flex items-center justify-center text-xs font-bold shrink-0">{i+1}</span>
                          <p className="text-sm text-zinc-300">{slide.copy}</p>
                        </div>
                        <div className="text-xs font-mono text-zinc-500 pl-9" dir="ltr">{slide.imagePrompt}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-[#050505] border border-white/10 p-6 rounded-3xl hover:border-white/20 transition-colors">
                    <h5 className="text-[10px] font-bold text-zinc-500 mb-4 uppercase tracking-widest flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-amber-500" />الستوري (Story)</h5>
                    <div className="space-y-3">
                      {assets.formats.story.frames.map((frame, i) => (
                        <div key={i} className="p-3 bg-[#0a0a0a] rounded-xl border border-white/5">
                          <p className="text-sm text-zinc-300 mb-2 font-bold">{frame.textOverlay}</p>
                          <p className="text-xs text-zinc-500 font-mono" dir="ltr">{frame.visualPrompt}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-[#050505] border border-white/10 p-6 rounded-3xl hover:border-white/20 transition-colors">
                    <h5 className="text-[10px] font-bold text-zinc-500 mb-4 uppercase tracking-widest flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-pink-500" />ريلز (Reel)</h5>
                    <p className="text-sm text-zinc-300 mb-3 whitespace-pre-wrap">{assets.formats.reel.caption}</p>
                    <div className="space-y-3 text-sm">
                      <div className="p-3 bg-black rounded-xl border border-white/5"><span className="text-xs font-bold text-pink-400 block mb-1">Hook Audio</span>{assets.formats.reel.hookAudio}</div>
                      <div className="p-3 bg-black rounded-xl border border-white/5"><span className="text-xs font-bold text-pink-400 block mb-1">Visuals</span>{assets.formats.reel.visuals}</div>
                      <div className="p-3 bg-black rounded-xl border border-white/5"><span className="text-xs font-bold text-pink-400 block mb-1">Voice Over</span>{assets.formats.reel.voiceOver}</div>
                    </div>
                  </div>
                </div>

                <div className="bg-[#050505] border border-white/10 p-6 rounded-3xl hover:border-white/20 transition-colors">
                  <h5 className="text-[10px] font-bold text-zinc-500 mb-4 uppercase tracking-widest flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-rose-500" />فيديو قصير (Short Video)</h5>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      {assets.formats.shortVideo.storyboard.map((scene, i) => (
                        <div key={i} className="flex gap-4 p-3 bg-[#0a0a0a] rounded-xl border border-white/5">
                          <div className="w-6 h-6 rounded-full bg-rose-500/10 text-rose-400 flex items-center justify-center text-xs font-bold shrink-0">{i+1}</div>
                          <p className="text-sm text-zinc-300 leading-relaxed">{scene}</p>
                        </div>
                      ))}
                    </div>
                    <div className="space-y-4">
                      <div className="p-3 bg-[#0a0a0a] rounded-xl border border-white/5"><span className="text-xs font-bold text-rose-400 block mb-1">Camera Movement</span><p className="text-sm text-zinc-300">{assets.formats.shortVideo.cameraMovement}</p></div>
                      <div className="p-3 bg-[#0a0a0a] rounded-xl border border-white/5"><span className="text-xs font-bold text-rose-400 block mb-1">Voice Over</span><p className="text-sm text-zinc-300">{assets.formats.shortVideo.voiceOver}</p></div>
                      <div className="p-3 bg-black rounded-xl border border-white/5"><span className="text-xs font-bold text-rose-400 block mb-1">Video Prompt</span><p className="text-xs text-zinc-400 font-mono" dir="ltr">{assets.formats.shortVideo.videoPrompt}</p></div>
                    </div>
                  </div>
                </div>

              </motion.div>
            )}

            {activeTab === 'social' && assets.socialContent && (
              <motion.div key="social" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold tracking-tight">إدارة المجتمع والنشر</h3>
                  <button onClick={() => copyToClipboard(JSON.stringify(assets.socialContent, null, 2))} className="text-sm flex items-center gap-2 text-indigo-400 hover:text-indigo-300 font-medium px-4 py-2 rounded-lg hover:bg-indigo-500/10 transition-colors">
                    <Copy className="w-4 h-4" /> نسخ الكل
                  </button>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-[#050505] border border-white/10 p-6 rounded-3xl hover:border-white/20 transition-colors space-y-4">
                    <h5 className="text-[10px] font-bold text-zinc-500 mb-4 uppercase tracking-widest flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-blue-500" />التعليقات (Comments)</h5>
                    <div className="p-3 bg-[#0a0a0a] rounded-xl border border-white/5"><span className="text-xs font-bold text-blue-400 block mb-1">التعليق الأول (First Comment)</span><p className="text-sm text-zinc-300">{assets.socialContent.firstComment}</p></div>
                    <div className="p-3 bg-[#0a0a0a] rounded-xl border border-white/5"><span className="text-xs font-bold text-blue-400 block mb-1">التعليق المثبت (Pinned Comment)</span><p className="text-sm text-zinc-300">{assets.socialContent.pinnedComment}</p></div>
                  </div>

                  <div className="bg-[#050505] border border-white/10 p-6 rounded-3xl hover:border-white/20 transition-colors space-y-4">
                    <h5 className="text-[10px] font-bold text-zinc-500 mb-4 uppercase tracking-widest flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />الاكتشاف (Discovery)</h5>
                    <div className="p-3 bg-[#0a0a0a] rounded-xl border border-white/5"><span className="text-xs font-bold text-emerald-400 block mb-1">الهاشتاجات (Hashtags)</span><p className="text-sm text-zinc-300" dir="ltr">{assets.socialContent.hashtags}</p></div>
                    <div className="p-3 bg-[#0a0a0a] rounded-xl border border-white/5"><span className="text-xs font-bold text-emerald-400 block mb-1">كلمات مفتاحية (SEO)</span><p className="text-sm text-zinc-300">{assets.socialContent.seoKeywords}</p></div>
                  </div>

                  <div className="bg-gradient-to-br from-indigo-500/10 to-blue-500/10 border border-indigo-500/20 p-6 rounded-3xl relative overflow-hidden group md:col-span-2">
                    <div className="absolute inset-0 bg-indigo-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                    <h5 className="relative text-[10px] font-bold text-indigo-400 mb-4 uppercase tracking-widest flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse" />توصية النشر (Publishing Intelligence)</h5>
                    <div className="relative space-y-4 text-sm text-zinc-200 leading-relaxed grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div>
                        <p>{assets.socialContent.publishingRecommendation}</p>
                        <div className="pt-4 mt-4 border-t border-indigo-500/20 flex flex-col gap-1">
                          <span className="text-indigo-400/80 text-xs uppercase tracking-widest font-bold">الموعد المقترح للنشـر</span>
                          <span className="font-bold text-lg text-white">{assets.socialContent.postingSchedule}</span>
                        </div>
                      </div>
                      <div>
                        <span className="text-indigo-400/80 text-xs uppercase tracking-widest font-bold block mb-3">اختبار العناوين (A/B Testing)</span>
                        <ul className="space-y-2">
                          {assets.socialContent.abTestingHeadlines?.map((h, i) => (
                            <li key={i} className="p-2.5 bg-black/40 rounded-lg border border-indigo-500/20 flex items-start gap-2">
                              <span className="text-indigo-400 font-bold">{i+1}.</span>
                              <span className="text-white text-sm">{h}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'qc'"""

new_content = re.sub(pattern, replacement, content, flags=re.DOTALL)

with open('src/components/FinalDashboard.tsx', 'w') as f:
    f.write(new_content)
