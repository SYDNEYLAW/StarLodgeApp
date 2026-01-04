import { Outlet, NavLink } from 'react-router-dom';
import { Home, Info, Hotel, Map, HelpCircle } from 'lucide-react';
import data from '../data.json';

const Layout = () => {
  const navItems = [
    { to: "/", icon: Home, label: "Home" },
    { to: "/info", icon: Info, label: "Info" },
    { to: "/services", icon: Hotel, label: "Services" },
    { to: "/guide", icon: Map, label: "Guide" },
    { to: "/faq", icon: HelpCircle, label: "FAQ" },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 text-gray-800 font-sans">
      {/* Header */}
      <header className="bg-blue-900 text-white p-4 shadow-md sticky top-0 z-10">
        <div className="container mx-auto flex justify-between items-center">
          <h1 className="text-xl font-bold tracking-wide">{data.branding.name}</h1>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow container mx-auto p-4 pb-24">
        <Outlet />
      </main>

      {/* Bottom Navigation for Mobile */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg z-20 pb-safe">
        <div className="flex justify-around items-center h-16">
          {navItems.map(({ to, icon: Icon, label }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `flex flex-col items-center justify-center w-full h-full space-y-1 transition-colors ${
                  isActive ? "text-blue-900" : "text-gray-400 hover:text-blue-700"
                }`
              }
            >
              <Icon size={24} />
              <span className="text-xs font-medium">{label}</span>
            </NavLink>
          ))}
        </div>
      </nav>
    </div>
  );
};

export default Layout;
