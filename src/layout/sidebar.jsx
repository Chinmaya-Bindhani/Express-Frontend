import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { NavLink } from 'react-router-dom'
import { ChevronRight, Settings, X, LogIn, LogOut } from 'lucide-react'
import { menu } from './menu'
import FrequentTransfers from './frequent-transfers'

export default function Sidebar({ isAuthenticated }) {
  const [selectedMenu, setSelectedMenu] = useState(null)
  const [flyoutLeft, setFlyoutLeft] = useState(0)
  const [notificationSettings, setNotificationSettings] = useState({})
  const sidebarRef = useRef(null)
  const flyoutRef = useRef(null)
  const activeMenu = menu.find(item => item.to === selectedMenu)

  useEffect(() => {
    if (!selectedMenu) return

    function closeOnOutsideClick(event) {
      if (sidebarRef.current?.contains(event.target) || flyoutRef.current?.contains(event.target)) return
      setSelectedMenu(null)
    }
    function closeOnEscape(event) {
      if (event.key === 'Escape') setSelectedMenu(null)
    }
    function closeOnResize() {
      setSelectedMenu(null)
    }

    document.addEventListener('pointerdown', closeOnOutsideClick)
    document.addEventListener('keydown', closeOnEscape)
    window.addEventListener('resize', closeOnResize)
    return () => {
      document.removeEventListener('pointerdown', closeOnOutsideClick)
      document.removeEventListener('keydown', closeOnEscape)
      window.removeEventListener('resize', closeOnResize)
    }
  }, [selectedMenu])

  function toggleMenu(item) {
    if (selectedMenu === item.to) {
      setSelectedMenu(null)
      return
    }

    const sidebar = sidebarRef.current.getBoundingClientRect()
    setFlyoutLeft(Math.min(sidebar.right + 8, Math.max(8, window.innerWidth - 232)))
    setSelectedMenu(item.to)
  }

  return (
    <>
      <aside ref={sidebarRef} className="flex h-screen w-60 shrink-0 flex-col overflow-hidden border-r bg-gray-50 p-3">
        <div className="mb-4 flex items-center gap-2 px-2 py-1">
          <div className="flex h-7 w-7 items-center justify-center rounded-md bg-black text-xs font-bold text-white">
            EB
          </div>
          <span className="text-sm font-semibold">Express bank</span>
        </div>

        <input
          type="search"
          placeholder="Search menu..."
          aria-label="Search menu"
          className="mb-4 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm outline-none focus:border-gray-500"
        />

        <nav className="min-h-0 flex-1 space-y-1 overflow-y-auto" aria-label="Sidebar menu" onScroll={() => setSelectedMenu(null)}>
          {menu.map(item => {
            const Icon = item.icon
            return item.children ? (
              <button
                key={item.to}
                type="button"
                onClick={() => toggleMenu(item)}
                aria-expanded={selectedMenu === item.to}
                aria-haspopup="true"
                className={`flex w-full items-center gap-2 rounded-md px-3 py-2 text-left text-sm transition-colors ${
                  selectedMenu === item.to ? 'bg-gray-200 font-medium text-gray-900' : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <Icon size={16} aria-hidden="true" />
                <span className="flex-1">{item.label}</span>
                <ChevronRight size={16} aria-hidden="true" />
              </button>
            ) : (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setSelectedMenu(null)}
                className={({ isActive }) =>
                  `flex items-center gap-2 rounded-md px-3 py-2 text-sm transition ${
                    isActive
                      ? 'bg-white font-medium shadow-sm ring-1 ring-gray-200'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`
                }
              >
                <Icon size={16} aria-hidden="true" />
                {item.label}
              </NavLink>
            )
          })}
        </nav>

        <FrequentTransfers />

        <NavLink
          to="/Accounts/balance"
          onClick={() => setSelectedMenu(null)}
          className="mb-3 flex items-center justify-between rounded-lg bg-white px-3 py-2 text-gray-900 shadow-sm hover:bg-gray-100"
        >
          <span className="text-xs text-gray-600">Available balance</span>
          <span className="text-sm font-semibold">₹ —</span>
        </NavLink>

        <div className="flex items-center gap-4 px-3 py-2 text-sm">

  <div className="flex items-center gap-2 text-gray-600">
    <Settings size={16} aria-hidden="true" />
    Settings
  </div>

  {isAuthenticated ? (
    <div className="flex items-center gap-2 rounded-md bg-red-50 px-3 py-2 text-red-700">
      <LogOut size={16} aria-hidden="true" />
      Logout
    </div>
  ) : (
    <NavLink
      to="/login"
      className="flex items-center gap-2 rounded-md bg-rose-50 px-3 py-2 text-rose-700 hover:bg-rose-100"
    >
      <LogIn size={16} aria-hidden="true" />
      Login
    </NavLink>
  )}

</div>
        

      </aside>

      

      {activeMenu && createPortal(
        <div
          ref={flyoutRef}
          role="dialog"
          aria-label={`${activeMenu.label} menu`}
          style={{ top: '7rem', left: flyoutLeft }}
          className="fixed z-50 w-56 max-h-[calc(100vh-7.5rem)] overflow-y-auto rounded-2xl border border-gray-200 bg-white p-2 shadow-xl"
        >
          <div className="mb-1 flex items-center justify-between px-2 py-1.5">
            <h2 className="text-sm font-semibold text-gray-900">{activeMenu.label}</h2>
            <button type="button" onClick={() => setSelectedMenu(null)} aria-label="Close submenu" className="rounded-md p-1 text-gray-500 hover:bg-gray-100">
              <X size={16} aria-hidden="true" />
            </button>
          </div>
          <ul className="space-y-1">
            {activeMenu.children.map(child => (
              <li key={child.to ?? child.id}>
                {child.type === 'toggle' ? (
                  <button
                    type="button"
                    role="switch"
                    aria-checked={Boolean(notificationSettings[child.id])}
                    onClick={() => setNotificationSettings(current => ({
                      ...current,
                      [child.id]: !current[child.id],
                    }))}
                    className="flex w-full items-center justify-between gap-2 rounded-lg px-3 py-2 text-left text-sm text-gray-700 hover:bg-gray-100"
                  >
                    <span>{child.label}</span>
                    <span className={`relative h-5 w-9 shrink-0 rounded-full transition-colors ${
                      notificationSettings[child.id] ? 'bg-green-600' : 'bg-gray-300'
                    }`}>
                      <span className={`absolute top-0.5 left-0.5 h-4 w-4 rounded-full bg-white transition-transform ${
                        notificationSettings[child.id] ? 'translate-x-4' : ''
                      }`} />
                    </span>
                  </button>
                ) : (
                  <NavLink
                    to={child.to}
                    onClick={() => setSelectedMenu(null)}
                    className={({ isActive }) =>
                      `block rounded-lg px-3 py-2 text-sm ${
                        isActive ? 'bg-gray-100 font-medium text-gray-900' : 'text-gray-700 hover:bg-gray-100'
                      }`
                    }
                  >
                    {child.label}
                  </NavLink>
                )}
              </li>
            ))}
          </ul>
        </div>,
        document.body,
      )}
    </>
  )
}
