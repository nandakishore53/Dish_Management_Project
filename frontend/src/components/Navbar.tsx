import { Menu, Bell, Search, Sun, Moon } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

interface NavbarProps {
  toggleSidebar: () => void;
}

const Navbar = ({ toggleSidebar }: NavbarProps) => {
  const { admin } = useAuth();
  const { theme, setTheme } = useTheme();

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  return (
    <>
      <header className="sticky top-0 z-30 bg-[var(--bg-main)]/80 backdrop-blur-xl border-b border-[var(--border-color)] px-4 sm:px-6 py-3 flex items-center justify-between">
        <div className="md:hidden flex items-center gap-2">
          <button 
            className="p-2 -ml-2 text-text-secondary hover:text-text-primary cursor-pointer active:scale-95 transition-transform"
            onClick={toggleSidebar}
          >
            <Menu className="w-6 h-6" />
          </button>
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-accent-red to-red-800 flex items-center justify-center font-bold text-white shadow-lg shadow-accent-red/30">
            N
          </div>
        </div>
        
        <div className="hidden md:flex flex-1 max-w-md">
          <div className="relative w-full group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary group-focus-within:text-accent-red transition-colors" />
            <input 
              type="text" 
              placeholder="Search dishes, orders, customers..." 
              className="w-full bg-[rgba(255,255,255,0.03)] border border-[var(--border-color)] rounded-xl py-2 pl-9 pr-4 text-sm outline-none focus:border-accent-red focus:bg-transparent transition-all shadow-inner"
            />
          </div>
        </div>

        <div className="flex items-center gap-3 sm:gap-4 ml-auto">
          <button 
            onClick={toggleTheme}
            className="p-2 text-text-secondary hover:text-white hover:bg-[rgba(255,255,255,0.05)] rounded-full transition-colors cursor-pointer"
          >
            {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>

          <button className="relative p-2 text-text-secondary hover:text-white hover:bg-[rgba(255,255,255,0.05)] rounded-full transition-colors cursor-pointer block">
            <Bell className="w-5 h-5" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-accent-red rounded-full border border-[var(--bg-main)] animate-pulse"></span>
          </button>
          
          <div className="flex items-center gap-3 pl-3 sm:pl-4 border-l border-[var(--border-color)] ml-1">
            <div className="hidden sm:flex flex-col items-end">
              <span className="text-sm font-semibold text-text-primary leading-tight">Admin User</span>
              <span className="text-xs text-text-secondary">{admin?.email}</span>
            </div>
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border-2 border-[var(--border-color)] flex items-center justify-center text-sm font-bold overflow-hidden hover:border-accent-red transition-colors cursor-pointer shadow-lg">
              <img src="https://ui-avatars.com/api/?name=Admin+User&background=E50914&color=fff&bold=true" alt="Avatar" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </header>
    </>
  );
};

export default Navbar;
