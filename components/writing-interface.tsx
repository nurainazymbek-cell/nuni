"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Loader2, Sparkles, Target, Highlighter, BookOpen, Clock, ArrowRight } from "lucide-react"

type Feedback = {
    overallScore: number
    criteria: {
        taskResponse: { score: number; feedback: string }
        coherence: { score: number; feedback: string }
        lexical: { score: number; feedback: string }
        grammar: { score: number; feedback: string }
    }
    improvements: string[]
}

export function WritingInterface() {
    const [text, setText] = useState("")
    const [loading, setLoading] = useState(false)
    const [feedback, setFeedback] = useState<Feedback | null>(null)

    const analyzeText = async () => {
        if (!text || text.length < 50) {
            alert("Please write at least a few sentences (50+ words) for a meaningful analysis.")
            return
        }

        setLoading(true)
        try {
            const response = await fetch('/api/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    messages: [
                        {
                            role: 'system',
                            content: `You are an expert IELTS Writing Examiner. Analyze the user's essay and provide a detailed band score (1-9) analysis.
                            Return ONLY a JSON object in this format:
                            {
                                "overallScore": 7.5,
                                "criteria": {
                                    "taskResponse": { "score": 7, "feedback": "Detailed feedback..." },
                                    "coherence": { "score": 8, "feedback": "Detailed feedback..." },
                                    "lexical": { "score": 7, "feedback": "Detailed feedback..." },
                                    "grammar": { "score": 8, "feedback": "Detailed feedback..." }
                                },
                                "improvements": ["Suggestion 1", "Suggestion 2", "Suggestion 3"]
                            }`
                        },
                        {
                            role: 'user',
                            content: text
                        }
                    ]
                })
            })

            const result = await response.json()
            const content = JSON.parse(result.choices[0].message.content.replace(/```json|```/g, "").trim())
            setFeedback(content)
        } catch (error) {
            console.error("Analysis failed:", error)
            alert("Could not analyze text. Please try again later.")
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="max-w-6xl mx-auto w-full grid lg:grid-cols-5 gap-8">
            <div className="lg:col-span-3 space-y-6">
                <Card className="p-8 rounded-[2.5rem] border-[#1D1D1F]/5 shadow-sm bg-white overflow-hidden flex flex-col min-h-[500px]">
                    <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center gap-3">
                            <Highlighter className="w-5 h-5 text-[#0071E3]" />
                            <h2 className="text-xl font-bold">Your Writing Console</h2>
                        </div>
                        <div className="text-sm font-medium text-[#6E6E73] flex items-center gap-2">
                            <Clock className="w-4 h-4" />
                            {text.split(/\s+/).filter(Boolean).length} words
                        </div>
                    </div>

                    <Textarea
                        placeholder="Type or paste your IELTS Task 1 or Task 2 essay here..."
                        className="flex-1 min-h-[400px] border-none focus-visible:ring-0 bg-[#F5F5F7]/30 rounded-2xl p-6 text-lg leading-relaxed selection:bg-[#0071E3]/10 resize-none font-sans"
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                    />

                    <div className="mt-8 flex justify-end">
                        <Button
                            onClick={analyzeText}
                            disabled={loading || !text}
                            className="bg-[#0071E3] hover:bg-[#0071E3]/90 text-white rounded-full px-8 py-6 h-12 text-lg font-medium shadow-lg transition-all active:scale-95 flex items-center gap-2"
                        >
                            {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Sparkles className="w-5 h-5" />}
                            {loading ? "Analyzing..." : "Analyze with Nateya AI"}
                        </Button>
                    </div>
                </Card>
            </div>

            <div className="lg:col-span-2 space-y-6">
                <AnimatePresence mode="wait">
                    {!feedback && !loading ? (
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0 }}
                            className="h-full"
                        >
                            <Card className="p-10 rounded-[2.5rem] bg-[#1D1D1F] text-white border-none shadow-xl h-full flex flex-col items-center justify-center text-center space-y-6 relative overflow-hidden">
                                <div className="absolute top-0 right-0 w-64 h-64 bg-[#0071E3]/20 blur-[80px] rounded-full" />
                                <Target className="w-12 h-12 text-[#0071E3]" />
                                <div className="space-y-2">
                                    <h3 className="text-2xl font-bold">Ready for Feedback?</h3>
                                    <p className="text-gray-400">Write at least 50 words to receive a detailed IELTS band score analysis.</p>
                                </div>
                            </Card>
                        </motion.div>
                    ) : loading ? (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="flex flex-col items-center justify-center h-full space-y-4 py-32"
                        >
                            <Loader2 className="w-12 h-12 text-[#0071E3] animate-spin" />
                            <p className="text-[#6E6E73] font-medium">Scanning lexical resources...</p>
                        </motion.div>
                    ) : feedback && (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="space-y-6"
                        >
                            {/* Score Card */}
                            <Card className="p-8 rounded-[2.5rem] bg-white border-[#1D1D1F]/5 shadow-sm text-center space-y-4">
                                <span className="text-[10px] font-bold text-[#6E6E73] uppercase tracking-widest">Predicted Band Score</span>
                                <div className="text-7xl font-bold text-[#0071E3] tracking-tighter">{feedback.overallScore}</div>
                                <div className="flex items-center justify-center gap-1.5 px-3 py-1 bg-green-50 text-green-600 rounded-full text-xs font-bold w-fit mx-auto">
                                    <Sparkles className="w-3.5 h-3.5" />
                                    EXPERT ANALYSIS
                                </div>
                            </Card>

                            {/* Criteria Grid */}
                            <div className="grid grid-cols-2 gap-4">
                                {Object.entries(feedback.criteria).map(([key, val], i) => (
                                    <Card key={i} className="p-6 rounded-3xl border-[#1D1D1F]/5 bg-white space-y-2">
                                        <span className="text-[9px] font-bold text-[#6E6E73] uppercase tracking-wider">{key.replace(/([A-Z])/g, ' $1').trim()}</span>
                                        <div className="text-2xl font-bold">{val.score}.0</div>
                                    </Card>
                                ))}
                            </div>

                            {/* Improvements */}
                            <Card className="p-8 rounded-[2.5rem] bg-white border-[#1D1D1F]/5 shadow-sm space-y-6">
                                <div className="flex items-center gap-3">
                                    <BookOpen className="w-5 h-5 text-[#0071E3]" />
                                    <h3 className="font-bold text-lg">Ways to Improve</h3>
                                </div>
                                <div className="space-y-4">
                                    {feedback.improvements.map((item, i) => (
                                        <div key={i} className="flex gap-4 group">
                                            <div className="w-6 h-6 rounded-full bg-[#F5F5F7] flex items-center justify-center text-[10px] font-bold shrink-0 group-hover:bg-[#0071E3] group-hover:text-white transition-colors">
                                                {i + 1}
                                            </div>
                                            <p className="text-[#6E6E73] text-sm font-medium leading-relaxed">{item}</p>
                                        </div>
                                    ))}
                                </div>
                                <Button variant="ghost" className="w-full rounded-2xl h-12 text-[#0071E3] font-bold group">
                                    See full breakdown
                                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                                </Button>
                            </Card>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    )
}
