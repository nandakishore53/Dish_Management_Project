import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, UtensilsCrossed, Bell, User, Settings, HelpCircle, LogOut, ChevronLeft, ChevronRight, PieChart } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { useState } from 'react';
import ConfirmDialog from './ConfirmDialog';

interface SidebarProps {
  isOpen: boolean;
  isCollapsed: boolean;
  setIsCollapsed: (val: boolean) => void;
}

const Sidebar = ({ isOpen, isCollapsed, setIsCollapsed }: SidebarProps) => {
  const { pathname } = useLocation();
  const { logout } = useAuth();
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  const links = [
    { name: 'Dashboard', path: '/', icon: LayoutDashboard },
    { name: 'Dishes', path: '/dishes', icon: UtensilsCrossed },
    { name: 'Analytics', path: '/analytics', icon: PieChart },
    { name: 'Notifications', path: '/notifications', icon: Bell },
  ];

  const bottomLinks = [
    { name: 'Profile', path: '/profile', icon: User },
    { name: 'Settings', path: '/settings', icon: Settings },
    { name: 'Help Center', path: '/help', icon: HelpCircle },
  ];

  const renderLink = (link: any) => {
    const isActive = pathname === link.path || (pathname.startsWith(link.path) && link.path !== '/');
    return (
      <Link key={link.name} to={link.path} className="group outline-none block mb-1">
        <div className={`relative px-3 py-2.5 flex items-center gap-3 rounded-lg text-sm font-medium transition-colors ${isCollapsed ? 'justify-center' : ''}`}>
          {isActive ? (
            <motion.div
              layoutId="sidebar-active"
              className="absolute inset-0 bg-accent-red/10 rounded-lg"
              initial={false}
              transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
            />
          ) : (
            <div className="absolute inset-0 bg-transparent rounded-lg group-hover:bg-[rgba(255,255,255,0.05)] transition-colors" />
          )}
          <link.icon className={`w-5 h-5 flex-shrink-0 relative z-10 transition-colors ${isActive ? 'text-accent-red drop-shadow-[0_0_8px_rgba(229,9,20,0.5)]' : 'text-text-secondary group-hover:text-text-primary'}`} />
          {!isCollapsed && (
            <span className={`relative z-10 transition-colors truncate ${isActive ? 'text-text-primary font-semibold' : 'text-text-secondary group-hover:text-text-primary'}`}>
              {link.name}
            </span>
          )}
        </div>
      </Link>
    );
  };

  return (
    <>
      <motion.aside
        initial={false}
        animate={{ 
          width: isCollapsed ? 80 : 260,
          x: isOpen ? 0 : (window.innerWidth < 768 ? -300 : 0)
        }}
        transition={{ type: 'spring', bounce: 0, duration: 0.4 }}
        className={`fixed md:sticky top-0 left-0 z-50 h-screen bg-card-bg border-r border-[var(--border-color)] flex flex-col font-sans whitespace-nowrap`}
      >
        <div className={`p-5 flex items-center mb-2 ${isCollapsed ? 'justify-center' : 'justify-between'}`}>
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="w-8 h-8 rounded-lg shrink-0 bg-gradient-to-tr from-accent-red to-red-800 flex items-center justify-center font-bold text-white shadow-[0_0_15px_rgba(229,9,20,0.4)]">
              N
            </div>
            {!isCollapsed && <span className="text-xl font-bold tracking-tight text-text-primary">NetDish</span>}
          </div>
        </div>
        
        <div className="flex-1 overflow-y-auto overflow-x-hidden py-2 px-3 space-y-8 no-scrollbar">
          <div>
            {!isCollapsed && <div className="px-3 mb-3 text-xs font-semibold uppercase tracking-wider text-text-secondary/50">Overview</div>}
            <div className="space-y-1">
              {links.map(renderLink)}
            </div>
          </div>

          <div>
            {!isCollapsed && <div className="px-3 mb-3 text-xs font-semibold uppercase tracking-wider text-text-secondary/50">Settings</div>}
            <div className="space-y-1">
              {bottomLinks.map(renderLink)}
            </div>
          </div>
        </div>

        <div className="p-3 mt-auto border-t border-[var(--border-color)] space-y-2">
          <button
            onClick={() => setShowLogoutConfirm(true)}
            className={`w-full group px-3 py-2.5 flex items-center gap-3 rounded-lg text-sm font-medium transition-colors hover:bg-[rgba(255,255,255,0.05)] ${isCollapsed ? 'justify-center' : ''}`}
          >
            <LogOut className="w-5 h-5 text-text-secondary group-hover:text-accent-red" />
            {!isCollapsed && <span className="text-text-secondary group-hover:text-text-primary">Log out</span>}
          </button>
          
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="hidden md:flex w-full group px-3 py-2 items-center justify-center rounded-lg text-sm transition-colors hover:bg-[rgba(255,255,255,0.05)] text-text-secondary hover:text-text-primary"
          >
            {isCollapsed ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
          </button>
        </div>
      </motion.aside>

      <ConfirmDialog 
        isOpen={showLogoutConfirm}
        title="Log Out"
        message="Are you sure you want to log out of your session? You will need to log back in to access the dashboard."
        confirmText="Log Out"
        onConfirm={() => {
          setShowLogoutConfirm(false);
          logout();
        }}
        onCancel={() => setShowLogoutConfirm(false)}
      />
    </>
  );
};

export default Sidebar;
