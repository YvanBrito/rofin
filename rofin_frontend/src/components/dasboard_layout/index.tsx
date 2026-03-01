'use client'
import { useState } from 'react'
import {
  Chart as ChartJS,
  ArcElement,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js'
import Header from '../header'
import Sidebar from '../sidebar'
import { useSession } from 'next-auth/react'

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  ChartJS.register(
    ArcElement,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
  )
  const { data: session } = useSession()
  const [showSidebar, setShowSidebar] = useState<boolean>(false)

  const toogleShowSidebar = () => setShowSidebar(!showSidebar)

  return (
    <div className="flex">
      <Sidebar
        session={session}
        showSidebar={showSidebar}
        toogleShowSidebar={toogleShowSidebar}
      />
      <div className="w-full">
        <Header toogleShowSidebar={toogleShowSidebar} />
        {children}
      </div>
    </div>
  )
}
