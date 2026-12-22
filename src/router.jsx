import { createBrowserRouter, Navigate } from 'react-router'
import AdminDashboard from './pages/admin/AdminDashboard'
import OnboardingWizard from './pages/admin/OnboardingWizard'
import ResearchJob from './pages/admin/ResearchJob'
import { AppShell } from './components/layout/AppShell'
import { DEFAULT_CLIENT_ID } from './data/clients'
import ContextualizeBrief from './pages/apply/ContextualizeBrief'
import DesignSystem from './pages/DesignSystem'
import ExploreOverview from './pages/explore/ExploreOverview'
import ModulePage from './pages/explore/ModulePage'
import NotFound from './pages/NotFound'

/*
 * Routes
 *   /clients/:clientId/explore                      Explore overview
 *   /clients/:clientId/explore/:moduleId            Modules 01–07
 *   /clients/:clientId/apply/contextualize-brief    Module 08
 *   /clients/:clientId/design-system                Token & pattern reference
 *   /clients/:clientId/admin                        Admin dashboard
 *   /clients/:clientId/admin/onboarding             Add New Client wizard
 *   /clients/:clientId/admin/research/:jobId        Simulated research progress / completion
 *
 * Admin routes sit inside the client shell so the navigation frame
 * stays; their content is not scoped to the active client.
 */
export const router = createBrowserRouter([
  { path: '/', element: <Navigate to={`/clients/${DEFAULT_CLIENT_ID}/explore`} replace /> },
  {
    path: '/clients/:clientId',
    element: <AppShell />,
    children: [
      { index: true, element: <Navigate to="explore" replace /> },
      { path: 'explore', element: <ExploreOverview /> },
      { path: 'explore/:moduleId', element: <ModulePage /> },
      { path: 'apply', element: <Navigate to="contextualize-brief" replace /> },
      { path: 'apply/contextualize-brief', element: <ContextualizeBrief /> },
      { path: 'design-system', element: <DesignSystem /> },
      { path: 'admin', element: <AdminDashboard /> },
      { path: 'admin/onboarding', element: <OnboardingWizard /> },
      { path: 'admin/research/:jobId', element: <ResearchJob /> },
    ],
  },
  { path: '*', element: <NotFound /> },
])
