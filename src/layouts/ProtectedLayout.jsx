import { Outlet, useLoaderData, useNavigate } from 'react-router'

import Footer from '../components/Footer'
import Navbar from '../components/Navbar'
import { clearSession } from '../utils/auth'

function ProtectedLayout() {
  const { currentUser } = useLoaderData()
  const navigate = useNavigate()

  const handleLogout = () => {
    clearSession()
    navigate('/login')
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar user={currentUser} onLogout={handleLogout} />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

export default ProtectedLayout
