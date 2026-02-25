import { Navbar } from "@/components/navbar"
import { WritingInterface } from "@/components/writing-interface"

export default function Page() {
  return (
    <div className="min-h-screen bg-[#F5F5F7]">
      <Navbar />
      <main className="pt-32 pb-32 px-6">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="space-y-4 text-center max-w-3xl mx-auto">
            <h1 className="text-5xl font-bold tracking-tight">AI Writing Hub</h1>
            <p className="text-xl text-[#6E6E73]">Get real-time IELTS band score feedback and detailed criteria breakdown from the Nateya AI Engine.</p>
          </div>
          <WritingInterface />
        </div>
      </main>
    </div>
  )
}
