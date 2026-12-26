import { ChefHat, LogOut } from 'lucide-react'
import { Link } from 'react-router'

import ThemeSwap from './ThemeSwap'

/**
 * @param {{ user?: { name: string }, onLogout?: () => void }} props
 * Tanpa `user` = navbar halaman publik (login/register).
 */
const Navbar = ({ user, onLogout }) => {
  return (
    <header className="navbar bg-base-100 px-4 shadow-sm">
      <div className="flex-1">
        <Link to="/" className="btn btn-ghost text-xl">
          <ChefHat size={22} />
          Katalog Resep
        </Link>
      </div>
      <div className="flex flex-none items-center gap-2">
        {user && (
          <span className="hidden text-sm sm:inline">
            Halo, <strong>{user.name}</strong>
          </span>
        )}
        <ThemeSwap />
        {user && (
          <button
            type="button"
            className="btn btn-outline btn-sm"
            onClick={onLogout}
          >
            <LogOut size={16} />
            Keluar
          </button>
        )}
      </div>
    </header>
  )
}

export default Navbar
