import { Bell, ChevronRight, Menu, Moon, Search, Sun } from 'lucide-react'

type AppHeaderProps = {
  breadcrumbs: string[]
  pageTitle: string
  theme: 'light' | 'dark'
  onMenu: () => void
  onToggleTheme: () => void
}

export function AppHeader({ breadcrumbs, pageTitle, theme, onMenu, onToggleTheme }: AppHeaderProps) {
  return (
    <header className="topbar">
      <button aria-label="Open navigation menu" className="icon-button mobile-menu" onClick={onMenu} type="button">
        <Menu aria-hidden="true" size={20} />
      </button>
      <div className="header-context">
        <div aria-label="Breadcrumb" className="breadcrumbs">
          {breadcrumbs.map((crumb, index) => (
            <span className={index === breadcrumbs.length - 1 ? 'current' : ''} key={`${crumb}-${index}`}>
              {index > 0 && <ChevronRight aria-hidden="true" size={13} />}
              {crumb}
            </span>
          ))}
        </div>
        <h1>{pageTitle}</h1>
      </div>
      <label className="global-search">
        <Search aria-hidden="true" size={17} />
        <input aria-label="Search jobs, candidates, and resumes" placeholder="Search anything..." type="search" />
        <kbd>⌘ K</kbd>
      </label>
      <div className="topbar-actions">
        <button
          aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
          className="icon-button"
          onClick={onToggleTheme}
          type="button"
        >
          {theme === 'light' ? <Moon aria-hidden="true" size={18} /> : <Sun aria-hidden="true" size={18} />}
        </button>
        <button aria-label="Notifications are not configured" className="icon-button notification-button" disabled type="button">
          <Bell aria-hidden="true" size={18} />
        </button>
        <div aria-label="Recruiter profile placeholder" className="profile-button">
          <div aria-hidden="true" className="avatar">AR</div>
          <div className="profile-copy">
            <strong>Recruiter</strong>
            <span>Workspace profile</span>
          </div>
        </div>
      </div>
    </header>
  )
}
