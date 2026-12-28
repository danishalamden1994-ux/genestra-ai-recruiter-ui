import { useEffect, useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { AppHeader } from './AppHeader'
import { AppSidebar } from './AppSidebar'
import { PageContainer } from '../ui/PageContainer'

const routeTitles: Record<string, string> = {
  '/dashboard': 'Dashboard',
  '/jobs': 'Jobs',
  '/candidates': 'Candidates',
  '/resumes': 'Resume Management',
  '/ai/matching': 'AI Matching',
  '/ai/assistant': 'AI Assistant',
  '/analytics': 'Analytics',
  '/settings': 'Settings',
}

function getInitialTheme() {
  const preference = window.localStorage.getItem('genestra-theme')
  if (preference === 'dark' || preference === 'light') return preference
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

export function AppLayout() {
  const [collapsed, setCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [theme, setTheme] = useState<'light' | 'dark'>(getInitialTheme)
  const location = useLocation()
  const pageTitle = routeTitles[location.pathname] ?? 'Dashboard'
  const breadcrumbs = location.pathname === '/dashboard' ? [] : ['Dashboard', pageTitle]

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    window.localStorage.setItem('genestra-theme', theme)
  }, [theme])

  useEffect(() => {
    if (!mobileOpen) return
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileOpen(false)
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [mobileOpen])

  return (
    <div className="app-shell">
      <AppSidebar
        collapsed={collapsed}
        mobileOpen={mobileOpen}
        onCollapse={() => setCollapsed((value) => !value)}
        onNavigate={() => setMobileOpen(false)}
      />
      {mobileOpen && (
        <button
          aria-label="Close navigation menu"
          className="sidebar-backdrop"
          onClick={() => setMobileOpen(false)}
        />
      )}
      <div className={`main-shell ${collapsed ? 'main-shell-collapsed' : ''}`}>
        <AppHeader
          breadcrumbs={breadcrumbs}
          pageTitle={pageTitle}
          theme={theme}
          onMenu={() => setMobileOpen(true)}
          onToggleTheme={() => setTheme((value) => value === 'light' ? 'dark' : 'light')}
        />
        <PageContainer>
          <Outlet />
        </PageContainer>
      </div>
    </div>
  )
}
