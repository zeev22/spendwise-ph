import { useEffect } from 'react'
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { ThemeProvider } from 'next-themes'
import { Toaster } from 'react-hot-toast'
import { AuthProvider, useAuthContext } from './context/AuthContext.tsx'
import { SearchProvider } from './context/SearchContext.tsx'
import { LoginPage, RegisterPage } from './pages/Auth/LoginPage.tsx'
import { DashboardPage } from './pages/DashboardPage.tsx'
import { ExpensesPage } from './pages/ExpensesPage.tsx'
import { SavingsPage } from './pages/SavingsPage.tsx'
import { DebtsPage } from './pages/DebtsPage.tsx'
import { ReportsPage } from './pages/ReportsPage.tsx'
import { SettingsPage } from './pages/SettingsPage.tsx'

function AppRoutes() {
  const { user, loading } = useAuthContext()
  const location = useLocation()

  useEffect(() => {
    // Register service worker
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js').catch(() => {})
    }
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen bg-sw-page flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-3 border-sw-accent border-t-transparent rounded-full animate-spin" />
          <p className="text-sm text-sw-muted">Loading...</p>
        </div>
      </div>
    )
  }

  const isAuthPage = location.pathname === '/login' || location.pathname === '/register'

  if (!user && !isAuthPage) {
    return <Navigate to="/login" replace />
  }

  if (user && isAuthPage) {
    return <Navigate to="/" replace />
  }

  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/" element={<DashboardPage />} />
      <Route path="/expenses" element={<ExpensesPage />} />
      <Route path="/savings" element={<SavingsPage />} />
      <Route path="/debts" element={<DebtsPage />} />
      <Route path="/reports" element={<ReportsPage />} />
      <Route path="/settings" element={<SettingsPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default function App() {
  return (
    <ThemeProvider defaultTheme="dark" attribute="class" enableSystem={false} storageKey="spendwise-theme">
      <BrowserRouter>
        <AuthProvider>
          <SearchProvider>
            <AppRoutes />
            <Toaster
              position="top-center"
              toastOptions={{
                duration: 3000,
                style: {
                  background: 'var(--sw-card)',
                  color: 'var(--sw-text)',
                  border: '1px solid var(--sw-border)',
                  borderRadius: '12px',
                  fontSize: '13px',
                },
              }}
            />
          </SearchProvider>
        </AuthProvider>
      </BrowserRouter>
    </ThemeProvider>
  )
}
