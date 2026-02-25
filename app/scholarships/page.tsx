"use client"

import { Navbar } from "@/components/navbar"
import { ScholarshipFinder } from "@/components/scholarship-finder"

export default function ScholarshipsPage() {
    return (
        <div className="pt-24 min-h-screen bg-[#F5F5F7] px-6 lg:px-12 pb-20">
            <Navbar />
            <div className="max-w-7xl mx-auto">
                <ScholarshipFinder />
            </div>
        </div>
    )
}
