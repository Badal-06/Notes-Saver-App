import { NavLink, Outlet } from 'react-router-dom'
import { useSelector } from 'react-redux'
import Icon from './Icon'

const Navbar = () => {
  const noteCount = useSelector((state) => state.paste.pastes.length)

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <NavLink to="/" end className="brand">
          <span className="brand-mark"><Icon name="brand" /></span>
          <span className="brand-name">Paper<span>trail</span></span>
        </NavLink>

        <NavLink to="/" end className="sidebar-create">
          <Icon name="plus" />
          <span>Write a note</span>
        </NavLink>

        <p className="nav-label">YOUR SPACE</p>
        <nav className="side-nav" aria-label="Main navigation">
          <NavLink to="/" end className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
            <Icon name="compose" />
            <span>New note</span>
          </NavLink>
          <NavLink to="/pastes" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
            <Icon name="notes" />
            <span>All notes</span>
            <span className="nav-count">{noteCount}</span>
          </NavLink>
        </nav>

        <div className="sidebar-bottom">
          <div className="privacy-card">
            <span className="privacy-icon"><Icon name="lock" /></span>
            <div>
              <strong>Your notes, your space</strong>
              <p>Saved privately on this device.</p>
            </div>
          </div>
          <span className="sidebar-caption">A little space for your thoughts.</span>
        </div>
      </aside>

      <div className="workspace">
        <header className="mobile-header">
          <NavLink to="/" end className="brand">
            <span className="brand-mark"><Icon name="brand" /></span>
            <span className="brand-name">Paper<span>trail</span></span>
          </NavLink>
          <nav className="mobile-nav" aria-label="Main navigation">
            <NavLink to="/" end aria-label="New note"><Icon name="compose" /></NavLink>
            <NavLink to="/pastes" aria-label={`All notes, ${noteCount} notes`}>
              <Icon name="notes" /><span>{noteCount}</span>
            </NavLink>
          </nav>
        </header>
        <main className="main-content">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default Navbar
