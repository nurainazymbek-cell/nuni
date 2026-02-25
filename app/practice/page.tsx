"use client"

import { Navbar } from "@/components/navbar"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { motion } from "framer-motion"
import { GraduationCap, Globe, Sparkles, ArrowRight, Clock, Target } from "lucide-react"
import Link from "next/link"

export default function PracticePage() {
    const tests = [
        { title: "IELTS Full Simulation", type: "IELTS", duration: "2h 45m", icon: <Globe className="w-6 h-6" />, color: "bg-blue-500" },
        { title: "SAT Digital Mock", type: "SAT", duration: "2h 14m", icon: <GraduationCap className="w-6 h-6" />, color: "bg-purple-500" },
        { title: "ЕНТ Математика", type: "ЕНТ", duration: "60 min", icon: <Sparkles className="w-6 h-6" />, color: "bg-orange-500" },
        { title: "CSCA Architecture", type: "CSCA", duration: "45 min", icon: <Target className="w-6 h-6" />, color: "bg-green-500" },
    ]

    return (
        <div className="min-h-screen bg-[#F5F5F7] text-[#1D1D1F] font-sans">
            <Navbar />
            <main className="max-w-7xl mx-auto px-6 pt-32 pb-32">
                <div className="space-y-12">
                    <div className="space-y-4 text-center">
                        <h1 className="text-5xl font-bold tracking-tight">Practice Tests Hub</h1>
                        <p className="text-xl text-[#6E6E73] max-w-2xl mx-auto">Simulate real exam conditions with AI-powered proctoring and instant feedback.</p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                        {tests.map((test, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.1 }}
                            >
                                <Card className="p-8 rounded-[2.5rem] border-[#1D1D1F]/5 shadow-sm bg-white hover:shadow-xl transition-all group overflow-hidden relative">
                                    <div className="flex items-start justify-between">
                                        <div className="flex items-center gap-6">
                                            <div className={`w-14 h-14 rounded-2xl ${test.color} flex items-center justify-center text-white shadow-lg`}>
                                                {test.icon}
                                            </div>
                                            <div className="space-y-1">
                                                <div className="text-[10px] font-bold text-[#6E6E73] uppercase tracking-[0.2em]">{test.type}</div>
                                                <h3 className="text-2xl font-bold">{test.title}</h3>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-2 text-[#6E6E73] font-medium text-sm">
                                            <Clock className="w-4 h-4" />
                                            {test.duration}
                                        </div>
                                    </div>
                                    <div className="mt-8 flex items-center justify-between pt-6 border-t border-[#1D1D1F]/5">
                                        <div className="flex items-center gap-2 text-xs font-bold text-[#0071E3]">
                                            <Target className="w-4 h-4" />
                                            AI-READY
                                        </div>
                                        <Button className="rounded-full px-6 bg-[#0071E3] hover:bg-[#0071E3]/90 text-white font-bold group">
                                            Start Test
                                            <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                                        </Button>
                                    </div>
                                </Card>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </main>
        </div>
    )
}
