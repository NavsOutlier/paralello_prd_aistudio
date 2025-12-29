import React from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { LayoutDashboard, MessageSquare, Users, Settings, Bell, LogOut, Search, Menu, X } from 'lucide-react';
import { CURRENT_USER } from '../constants';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
    { icon: MessageSquare, label: 'Workspace', path: '/workspace/p1' }, // Defaulting to first project
    { icon: Users, label: 'Clientes', path: '/clients' },
    { icon: Settings, label: 'Configurações', path: '/settings' },
  ];

  const handleLogout = () => {
    navigate('/login');
  };

  const isActive = (path: string) => {
    if (path.startsWith('/workspace') && location.pathname.startsWith('/workspace')) return true;
    return location.pathname === path;
  };

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      {/* Sidebar Desktop */}
      <aside className="hidden md:flex flex-col w-20 lg:w-64 bg-slate-900 text-white border-r border-slate-800 transition-all duration-300">
        <div className="flex items-center justify-center lg:justify-start h-16 px-4 border-b border-slate-800">
          <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center font-bold text-xl">
            P
          </div>
          <span className="ml-3 font-semibold text-lg hidden lg:block">Paralello</span>
        </div>

        <nav className="flex-1 py-6 space-y-2 px-2">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={`flex items-center px-2 lg:px-4 py-3 rounded-lg transition-colors group ${
                isActive(item.path)
                  ? 'bg-blue-600 text-white'
                  : 'text-slate-400 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <item.icon size={20} />
              <span className="ml-3 hidden lg:block">{item.label}</span>
              {/* Tooltip for small sidebar */}
              <div className="lg:hidden absolute left-16 bg-slate-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity z-50 whitespace-nowrap">
                {item.label}
              </div>
            </NavLink>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-800">
          <div className="flex items-center cursor-pointer hover:bg-slate-800 p-2 rounded-lg transition-colors">
            <img
              src={CURRENT_USER.avatarUrl}
              alt="User"
              className="w-8 h-8 rounded-full"
            />
            <div className="ml-3 hidden lg:block">
              <p className="text-sm font-medium">{CURRENT_USER.name}</p>
              <p className="text-xs text-slate-400">Admin</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="mt-2 w-full flex items-center justify-center lg:justify-start px-2 lg:px-4 py-2 text-slate-400 hover:text-red-400 hover:bg-slate-800 rounded-lg transition-colors"
          >
            <LogOut size={18} />
            <span className="ml-3 hidden lg:block">Sair</span>
          </button>
        </div>
      </aside>

      {/* Mobile Header */}
      <div className="md:hidden fixed top-0 left-0 w-full h-16 bg-slate-900 text-white flex items-center justify-between px-4 z-50">
        <div className="flex items-center">
           <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center font-bold text-xl">
            P
          </div>
          <span className="ml-3 font-semibold">Paralello</span>
        </div>
        <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="md:hidden fixed inset-0 z-40 bg-slate-900 pt-16">
          <nav className="p-4 space-y-2">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => setIsMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `flex items-center px-4 py-3 rounded-lg text-lg ${
                    isActive ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'
                  }`
                }
              >
                <item.icon size={20} className="mr-3" />
                {item.label}
              </NavLink>
            ))}
             <button
              onClick={handleLogout}
              className="flex items-center px-4 py-3 text-red-400 mt-4"
            >
              <LogOut size={20} className="mr-3" />
              Sair
            </button>
          </nav>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-full overflow-hidden relative md:pt-0 pt-16">
        {/* Top bar for non-workspace pages or universal search */}
        {!location.pathname.startsWith('/workspace') && (
            <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 shrink-0">
                <h1 className="text-xl font-semibold text-slate-800 capitalize">
                    {navItems.find(i => location.pathname.startsWith(i.path))?.label || 'Paralello'}
                </h1>
                <div className="flex items-center space-x-4">
                    <div className="relative hidden md:block">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                        <input 
                            type="text" 
                            placeholder="Buscar..." 
                            className="pl-10 pr-4 py-2 bg-slate-100 border-none rounded-full text-sm focus:ring-2 focus:ring-blue-500 outline-none w-64"
                        />
                    </div>
                    <button className="relative p-2 text-slate-500 hover:bg-slate-100 rounded-full">
                        <Bell size={20} />
                        <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                    </button>
                </div>
            </header>
        )}
        <div className="flex-1 overflow-auto bg-slate-50">
           {children}
        </div>
      </main>
    </div>
  );
};

export default Layout;
