import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import Sidebar from './sidebar'

export default function Layout() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  return (
    <div className="flex h-screen bg-white text-gray-900">
      <Sidebar isAuthenticated={isAuthenticated} />
      <main className="flex-1 overflow-y-auto p-6">
        <Outlet context={{ setIsAuthenticated }} />
      </main>
    </div>
  )
}
