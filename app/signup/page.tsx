"use client"

import { useState } from "react"
import Link from "next/link"
import { useAuth } from "@/context/auth-provider"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card } from "@/components/ui/card"
import { ArrowLeft, Loader2, UserPlus } from "lucide-react"
import { motion } from "framer-motion"

export default function SignupPage() {
    const { register } = useAuth()
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState("")
    const [formData, setFormData] = useState({ name: "", email: "", password: "" })

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)
        setError("")
        try {
            await register(formData)
        } catch (err: any) {
            setError(err.message || "Failed to create account")
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="min-h-screen bg-[#F5F5F7] text-[#1D1D1F] flex flex-col items-center justify-center p-6 relative overflow-hidden font-sans">
            {/* Top Brand Link */}
            <div className="absolute top-8 left-8 z-20">
                <Link href="/" className="text-xl font-semibold tracking-tight hover:opacity-80 transition-opacity">
                    Nateya
                </Link>
            </div>

            {/* Background decoration */}
            <div className="absolute -top-40 -right-40 w-96 h-96 bg-[#0071E3]/5 blur-[120px] rounded-full pointer-events-none" />
            <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-[#0071E3]/10 blur-[120px] rounded-full pointer-events-none" />

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
                className="w-full max-w-md relative z-10"
            >
                <Link
                    href="/"
                    className="inline-flex items-center text-sm font-medium text-[#6E6E73] hover:text-[#1D1D1F] mb-8 transition-colors group"
                >
                    <div className="w-8 h-8 rounded-full bg-white border border-[#1D1D1F]/5 flex items-center justify-center mr-3 shadow-sm group-hover:translate-x-[-2px] transition-transform">
                        <ArrowLeft className="w-4 h-4" />
                    </div>
                    Back to home
                </Link>

                <Card className="p-10 rounded-[2.5rem] shadow-[0_32px_64px_-16px_rgba(0,0,0,0.08)] border-[#1D1D1F]/5 bg-white">
                    <div className="space-y-6">
                        <div className="space-y-2">
                            <div className="w-12 h-12 rounded-2xl bg-[#0071E3]/10 flex items-center justify-center mb-4">
                                <UserPlus className="w-6 h-6 text-[#0071E3]" />
                            </div>
                            <h1 className="text-3xl font-bold tracking-tight">Create account</h1>
                            <p className="text-[#6E6E73]">Start your personalized IELTS journey.</p>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="name">Full Name</Label>
                                <Input
                                    id="name"
                                    placeholder="John Doe"
                                    className="h-12 rounded-xl border-[#1D1D1F]/10 focus:ring-[#0071E3]"
                                    required
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="email">Email</Label>
                                <Input
                                    id="email"
                                    type="email"
                                    placeholder="name@example.com"
                                    className="h-12 rounded-xl border-[#1D1D1F]/10 focus:ring-[#0071E3]"
                                    required
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="password">Password</Label>
                                <Input
                                    id="password"
                                    type="password"
                                    className="h-12 rounded-xl border-[#1D1D1F]/10 focus:ring-[#0071E3]"
                                    required
                                    value={formData.password}
                                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                />
                            </div>

                            {error && (
                                <div className="p-3 rounded-lg bg-destructive/10 text-destructive text-xs font-medium border border-destructive/20">
                                    {error}
                                </div>
                            )}

                            <Button
                                type="submit"
                                disabled={loading}
                                className="w-full bg-[#0071E3] hover:bg-[#0071E3]/90 text-white rounded-xl h-12 text-base font-semibold shadow-lg transition-all active:scale-[0.98]"
                            >
                                {loading ? <Loader2 className="w-5 h-5 animate-spin mr-2" /> : "Sign up"}
                            </Button>
                        </form>

                        <div className="text-center pt-4">
                            <p className="text-sm text-[#6E6E73]">
                                Already have an account?{" "}
                                <Link href="/login" className="font-semibold text-[#0071E3] hover:underline">Log in</Link>
                            </p>
                        </div>
                    </div>
                </Card>
            </motion.div>
        </div>
    )
}
