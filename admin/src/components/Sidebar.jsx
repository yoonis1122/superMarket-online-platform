import { Link, useLocation } from 'react-router-dom';
import { useContext } from 'react';
import { AdminAuthContext } from '../context/AdminAuthContext';

const Sidebar = () => {
  const location = useLocation();
  const { logout, adminUser } = useContext(AdminAuthContext);

  const menuItems = [
    { name: 'Dashboard', path: '/', icon: 'home' },
    { name: 'Products', path: '/products', icon: 'cube' },
    { name: 'Orders', path: '/orders', icon: 'clipboard-list' },
    { name: 'Users', path: '/users', icon: 'users' },
  ];

  const getIcon = (iconStr) => {
    switch(iconStr) {
      case 'home':
        return <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/></svg>;
      case 'cube':
        return <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/></svg>;
      case 'clipboard-list':
        return <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"/></svg>;
      case 'users':
        return <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"/></svg>;
      default: return null;
    }
  }

  return (
    <div className="flex flex-col w-64 bg-slate-900 text-white transition-all duration-300 shadow-2xl z-10">
      <div className="flex items-center justify-center h-20 border-b border-gray-800 bg-slate-950">
        <h1 className="text-xl font-bold tracking-wider text-orange-400">ADMIN PANEL</h1>
      </div>
      
      <div className="py-6 px-4 mb-4 border-b border-slate-800 flex items-center space-x-3">
        <div className="h-10 w-10 rounded-full bg-orange-600 flex items-center justify-center text-white font-bold text-lg">
          {adminUser?.name?.charAt(0) || 'A'}
        </div>
        <div>
          <p className="text-sm font-medium">{adminUser?.name}</p>
          <p className="text-xs text-slate-400">Super Admin</p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto py-4">
        <nav className="space-y-2 px-3">
          {menuItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.name}
                to={item.path}
                className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors group ${
                  isActive 
                    ? 'bg-orange-600 text-white font-medium' 
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                }`}
              >
                <span className={`${isActive ? 'text-white' : 'text-slate-400 group-hover:text-orange-400'}`}>
                  {getIcon(item.icon)}
                </span>
                <span>{item.name}</span>
              </Link>
            )
          })}
        </nav>
      </div>
      
      <div className="p-4 border-t border-slate-800">
        <button
          onClick={logout}
          className="flex items-center space-x-3 text-slate-300 hover:text-white hover:bg-red-600 w-full px-4 py-3 rounded-lg transition-colors group"
        >
          <svg className="w-5 h-5 text-slate-400 group-hover:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"/></svg>
          <span className="font-medium">Logout</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
