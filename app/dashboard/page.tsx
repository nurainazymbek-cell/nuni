"use client"

import { DashboardView } from "@/components/dashboard-view"
import { Navbar } from "@/components/navbar"

export default function Page() {
  return (
    <div className="pt-14 overflow-x-hidden">
      <Navbar />
      <DashboardView />
    </div>
  )
}
