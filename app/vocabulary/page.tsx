"use client"

import { Navbar } from "@/components/navbar"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { motion } from "framer-motion"
import { BookOpen, Sparkles, ArrowRight, Brain, Milestone } from "lucide-react"

export default function VocabularyPage() {
    const sets = [
        { title: "Academic Collocations", count: "120 words", level: "Band 7.5+", icon: <Brain className="w-6 h-6 text-[#0071E3]" /> },
        { title: "Scientific Method", count: "85 words", level: "SAT Prep", icon: <Milestone className="w-6 h-6 text-[#0071E3]" /> },
        { title: "Connectives & Coherence", count: "45 words", level: "Writing Focus", icon: <Sparkles className="w-6 h-6 text-[#0071E3]" /> },
    ]

    return (
        <div className="min-h-screen bg-[#F5F5F7] text-[#1D1D1F] font-sans">
            <Navbar />
            <main className="max-w-7xl mx-auto px-6 pt-32 pb-32">
                <div className="space-y-12">
                    <div className="max-w-3xl mx-auto text-center space-y-4">
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#0071E3]/10 text-[#0071E3] rounded-full text-xs font-bold uppercase tracking-wider">
                            <BookOpen className="w-3 h-3" />
                            Lexical Resource
                        </div>
                        <h1 className="text-5xl font-bold tracking-tight">Vocabulary Master</h1>
                        <p className="text-xl text-[#6E6E73]">Build the high-level vocabulary required for top-tier university admissions through AI-spaced repetition.</p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {sets.map((set, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.1 }}
                            >
                                <Card className="p-10 rounded-[3rem] border-[#1D1D1F]/5 shadow-sm bg-white hover:shadow-xl transition-all group space-y-8">
                                    <div className="w-16 h-16 rounded-[1.5rem] bg-[#0071E3]/10 flex items-center justify-center">
                                        {set.icon}
                                    </div>
                                    <div className="space-y-2">
                                        <div className="text-[10px] font-bold text-[#6E6E73] uppercase tracking-widest">{set.level}</div>
                                        <h3 className="text-2xl font-bold">{set.title}</h3>
                                        <p className="text-[#6E6E73] font-medium">{set.count}</p>
                                    </div>
                                    <Button variant="ghost" className="p-0 h-auto text-[#0071E3] font-bold hover:bg-transparent hover:text-[#0071E3]/80 group/btn">
                                        Start Learning
                                        <ArrowRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
                                    </Button>
                                </Card>
                            </motion.div>
                        ))}
                    </div>

                    {/* AI Smart Card Preview */}
                    <div className="max-w-3xl mx-auto pt-12">
                        <Card className="p-12 rounded-[4rem] bg-[#1D1D1F] text-white border-none shadow-2xl relative overflow-hidden group text-center space-y-8">
                            <div className="absolute top-0 right-0 w-96 h-96 bg-[#0071E3]/20 blur-[100px] rounded-full -translate-y-1/2 translate-x-1/2" />
                            <div className="space-y-4 relative z-10">
                                <h4 className="text-[#0071E3] font-bold uppercase tracking-[0.2em] text-sm">Daily Smart Card</h4>
                                <div className="text-6xl font-bold tracking-tighter">Ephemeral</div>
                                <p className="text-gray-400 text-lg leading-relaxed max-w-sm mx-auto">"The visual impact of the line graph was ephemeral, lasting only a few moments before the next data set appeared."</p>
                            </div>
                            <Button className="bg-[#0071E3] hover:bg-[#0071E3]/90 text-white rounded-full px-12 py-8 text-xl font-bold shadow-2xl transition-all hover:scale-105 active:scale-95">
                                Mastered it
                            </Button>
                        </Card>
                    </div>
                </div>
            </main>
        </div>
    )
}
