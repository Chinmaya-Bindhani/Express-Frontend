import { Routes, Route } from 'react-router-dom'
import Layout from './layout/layout'
import Page from './pages/page'
import { menu } from './layout/menu'
import Login from './pages/login'
import Register from './pages/register'
import { NotFound } from '@/components/ui/not-found-2'
import GoogleCallback from './pages/google-callback'


const submenuPages = menu.flatMap(item =>
  (item.children ?? [])
    .filter(child => child.to)
    .map(child => ({ path: child.to, title: child.label }))
)

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/" element={<Page title="Dashboard" />} />
        {submenuPages.map(({ path, title }) => (
          <Route key={path} path={path} element={<Page title={title} />} />
        ))}
        <Route path="/Wallet" element={<Page title="Wallet" />} />
        <Route path="/Transfer" element={<Page title="Transfer" />} />
        <Route path="/Banking" element={<Page title="Banking" />} />
        <Route path="/Beneficieries" element={<Page title="Agents" />} />
        <Route path="/Transactions" element={<Page title="Task runs" />} />
        <Route path="/Cards" element={<Page title="Workflows" />} />
        <Route path="/Notifications" element={<Page title="Schedules" />} />
        <Route path="/Disputes" element={<Page title="Performance" />} />
        <Route path="/Security" element={<Page title="Security Center" />} />
        <Route path="/accounts" element={<Page title="Bank account management" />} />
        <Route path="/auth/google/callback" element={<GoogleCallback />} />
      </Route>
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}