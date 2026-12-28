import { lazy, Suspense } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import { AppLayout } from './components/layout/AppLayout'
import Jobs from './pages/Jobs'
import Candidates from './pages/Candidates'
import Resumes from './pages/Resumes'
import Placeholder from './pages/Placeholder'
import { BarChart3, Bot, Settings, Sparkles } from 'lucide-react'
import { LoadingState } from './components/ui/LoadingState'

const Dashboard = lazy(() => import('./pages/Dashboard'))

export default function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route
          path="/dashboard"
          element={
            <Suspense fallback={<LoadingState label="Loading dashboard" />}>
              <Dashboard />
            </Suspense>
          }
        />
        <Route path="/jobs" element={<Jobs />} />
        <Route path="/candidates" element={<Candidates />} />
        <Route path="/resumes" element={<Resumes />} />
        <Route
          path="/ai/matching"
          element={
            <Placeholder
              description="Explore candidate-to-role alignment when the matching experience is introduced."
              emptyDescription="AI matching is not enabled in this stage. No candidate data is being analyzed."
              emptyTitle="Matching is not configured"
              icon={Sparkles}
              title="AI Matching"
            />
          }
        />
        <Route
          path="/ai/assistant"
          element={
            <Placeholder
              description="A focused workspace for recruiter assistance is planned for a future stage."
              emptyDescription="The assistant is not connected to an AI service and cannot answer recruitment questions yet."
              emptyTitle="Assistant is not configured"
              icon={Bot}
              title="AI Assistant"
            />
          }
        />
        <Route
          path="/analytics"
          element={
            <Placeholder
              description="Review hiring activity and recruitment performance in one place."
              emptyDescription="Analytics will be available when this workspace is connected to live recruitment data."
              emptyTitle="No analytics available"
              icon={BarChart3}
              title="Analytics"
            />
          }
        />
        <Route
          path="/settings"
          element={
            <Placeholder
              description="Manage workspace preferences and application configuration."
              emptyDescription="Workspace settings will be available in a future development stage."
              emptyTitle="Settings are not available yet"
              icon={Settings}
              title="Settings"
            />
          }
        />
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Route>
    </Routes>
  )
}
