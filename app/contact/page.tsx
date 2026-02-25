import { Navbar } from "@/components/navbar"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { Mail, Phone, MessageSquare, ArrowRight } from "lucide-react"

export default function ContactPage() {
    return (
        <div className="min-h-screen bg-[#F5F5F7] text-[#1D1D1F] font-sans">
            <Navbar />
            <main className="max-w-7xl mx-auto px-6 pt-32 pb-32">
                <div className="max-w-3xl mx-auto space-y-12">
                    <div className="space-y-4 text-center">
                        <h1 className="text-5xl font-bold tracking-tight">Contact an Advisor</h1>
                        <p className="text-xl text-[#6E6E73]">Expert guidance for your global university journey is just a message away.</p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-6">
                        {[
                            { icon: <MessageSquare className="w-6 h-6" />, label: "Live Chat", val: "Available 24/7" },
                            { icon: <Mail className="w-6 h-6" />, label: "Email", val: "hi@nateya.ai" },
                            { icon: <Phone className="w-6 h-6" />, label: "Phone", val: "+7 (707) 123-4567" }
                        ].map((item, i) => (
                            <div key={i} className="p-8 bg-white rounded-[2rem] border border-[#1D1D1F]/5 shadow-sm text-center space-y-4">
                                <div className="w-12 h-12 rounded-2xl bg-[#0071E3]/10 flex items-center justify-center text-[#0071E3] mx-auto">
                                    {item.icon}
                                </div>
                                <div>
                                    <div className="text-sm font-bold text-[#6E6E73] uppercase tracking-widest">{item.label}</div>
                                    <div className="font-semibold">{item.val}</div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="bg-white p-12 rounded-[3rem] border border-[#1D1D1F]/5 shadow-xl space-y-8">
                        <div className="grid md:grid-cols-2 gap-8">
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-[#6E6E73] uppercase tracking-wider">Full Name</label>
                                <input type="text" className="w-full h-14 px-6 rounded-2xl bg-[#F5F5F7] border-none focus:ring-2 focus:ring-[#0071E3] transition-all" placeholder="Alisher Dosmukhamed" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-[#6E6E73] uppercase tracking-wider">Email Address</label>
                                <input type="email" className="w-full h-14 px-6 rounded-2xl bg-[#F5F5F7] border-none focus:ring-2 focus:ring-[#0071E3] transition-all" placeholder="alisher@example.kz" />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-[#6E6E73] uppercase tracking-wider">Message</label>
                            <textarea rows={4} className="w-full p-6 rounded-2xl bg-[#F5F5F7] border-none focus:ring-2 focus:ring-[#0071E3] transition-all" placeholder="I need help with my SAT prep and Ivy League strategy..." />
                        </div>
                        <Button className="w-full h-16 bg-[#0071E3] hover:bg-[#0071E3]/90 text-white rounded-full text-lg font-bold shadow-xl transition-all active:scale-[0.98]">
                            Send Message
                            <ArrowRight className="w-5 h-5 ml-2" />
                        </Button>
                    </div>
                </div>
            </main>
        </div>
    )
}
