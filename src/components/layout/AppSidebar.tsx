import type { LucideIcon } from 'lucide-react'
import {
  BarChart3,
  Bot,
  BriefcaseBusiness,
  ChevronLeft,
  ChevronRight,
  LayoutDashboard,
  Settings,
  Sparkles,
  Upload,
  Users,
} from 'lucide-react'
import { NavLink } from 'react-router-dom'

type NavigationItem = {
  label: string
  to: string
  icon: LucideIcon
}

const workspaceItems: NavigationItem[] = [
  { label: 'Dashboard', to: '/dashboard', icon: LayoutDashboard },
  { label: 'Jobs', to: '/jobs', icon: BriefcaseBusiness },
  { label: 'Candidates', to: '/candidates', icon: Users },
  { label: 'Resume Management', to: '/resumes', icon: Upload },
]

const intelligenceItems: NavigationItem[] = [
  { label: 'AI Matching', to: '/ai/matching', icon: Sparkles },
  { label: 'AI Assistant', to: '/ai/assistant', icon: Bot },
]

const managementItems: NavigationItem[] = [
  { label: 'Analytics', to: '/analytics', icon: BarChart3 },
  { label: 'Settings', to: '/settings', icon: Settings },
]

type AppSidebarProps = {
  collapsed: boolean
  mobileOpen: boolean
  onCollapse: () => void
  onNavigate: () => void
}

function NavigationGroup({
  collapsed,
  items,
  label,
  onNavigate,
}: {
  collapsed: boolean
  items: NavigationItem[]
  label: string
  onNavigate: () => void
}) {
  return (
    <div className="nav-group">
      {!collapsed && <p className="nav-caption">{label}</p>}
      {items.map(({ icon: Icon, label: itemLabel, to }) => (
        <NavLink
          aria-label={itemLabel}
          className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
          key={to}
          onClick={onNavigate}
          title={itemLabel}
          to={to}
        >
          <Icon aria-hidden="true" size={18} strokeWidth={1.8} />
          {!collapsed && <span>{itemLabel}</span>}
        </NavLink>
      ))}
    </div>
  )
}

export function AppSidebar({ collapsed, mobileOpen, onCollapse, onNavigate }: AppSidebarProps) {
  const isCollapsed = collapsed && !mobileOpen

  return (
    <aside
      aria-label="Main navigation"
      className={`sidebar ${isCollapsed ? 'collapsed' : ''} ${mobileOpen ? 'mobile-open' : ''}`}
    >
      <div className="brand">
        <div aria-hidden="true" className="brand-mark">G</div>
        {!isCollapsed && (
          <div className="brand-copy">
            <strong>Genestra</strong>
            <span>CONSULTING</span>
          </div>
        )}
        <button
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          className="collapse-button"
          onClick={onCollapse}
          type="button"
        >
          {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
        </button>
      </div>
      <div className="product-label">
        {!isCollapsed && <span>AI RECRUITER</span>}
      </div>
      <nav className="sidebar-nav">
        <NavigationGroup collapsed={isCollapsed} items={workspaceItems} label="Workspace" onNavigate={onNavigate} />
        <NavigationGroup collapsed={isCollapsed} items={intelligenceItems} label="Intelligence" onNavigate={onNavigate} />
        <NavigationGroup collapsed={isCollapsed} items={managementItems} label="Manage" onNavigate={onNavigate} />
      </nav>
      <div className="sidebar-footer">
        <div aria-hidden="true" className="footer-mark">G</div>
        {!isCollapsed && (
          <div className="footer-copy">
            <strong>Genestra Consulting</strong>
            <span>Recruitment workspace</span>
          </div>
        )}
      </div>
    </aside>
  )
}
