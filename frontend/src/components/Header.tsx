import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAppStore } from '../store';

interface HeaderProps {
  onMenuToggle: () => void;
}

const navItems = [
  { label: 'Dashboard', path: '/' },
  { label: 'Analytics', path: '/analytics' },
  { label: 'Settings', path: '/settings' },
];

const Header: React.FC<HeaderProps> = ({ onMenuToggle }) => {
  const user = useAppStore((state) => state.user);

  return (
    <header className="app-header">
      <div className="header-left">
        <button
          className="menu-toggle"
          onClick={onMenuToggle}
          aria-label="Toggle sidebar"
          type="button"
        >
          <span className="menu-icon" />
        </button>
        <span className="app-title">Tent of Trials</span>
      </div>

      <nav className="header-nav" aria-label="Primary navigation">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === '/'}
            className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
          >
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className="header-right">
        <div className="user-info" role="button" tabIndex={0} aria-label="User menu">
          <span className="user-avatar" aria-hidden="true">
            {user?.username?.charAt(0).toUpperCase() ?? '?'}
          </span>
          <span className="user-name">{user?.username ?? 'Guest'}</span>
        </div>
      </div>
    </header>
  );
};

export default Header;
