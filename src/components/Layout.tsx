import { Link, Outlet, useLocation } from 'react-router-dom';
import { LayoutDashboard, Plus } from 'lucide-react';
import { useState, useEffect } from 'react';
import type { Service } from '../types';

export default function Layout() {
  const location = useLocation();
  const [services, setServices] = useState<Service[]>([]);

  useEffect(() => {
    fetch('/api/services')
      .then(res => res.json())
      .then(data => setServices(data))
      .catch(console.error);
  }, [location.pathname]); // Refresh when navigating

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="sidebar-header">
          <div className="sidebar-logo"></div>
          <div className="sidebar-title">Clinic VPC</div>
        </div>

        <Link to="/new" className="sidebar-new-chat">
          <Plus size={16} />
          <span>New Service</span>
        </Link>

        <div className="mt-4 flex flex-col gap-1 overflow-y-auto flex-1">
          <div className="text-xs font-semibold text-[#9ca3af] px-2 mb-2 uppercase tracking-wider">Menu</div>
          <Link
            to="/"
            className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
              location.pathname === '/' ? 'bg-[#1b1f2a] text-white' : 'text-[#9ca3af] hover:bg-[#1b1f2a] hover:text-white'
            }`}
          >
            <LayoutDashboard size={16} />
            All Services
          </Link>
          
          <div className="text-xs font-semibold text-[#9ca3af] px-2 mt-6 mb-2 uppercase tracking-wider">Recent Services</div>
          {services.slice(0, 10).map(s => (
            <Link
              key={s.id}
              to={`/services/${s.id}/edit`}
              className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors truncate ${
                location.pathname.includes(`/services/${s.id}`) ? 'bg-[#1b1f2a] text-white' : 'text-[#9ca3af] hover:bg-[#1b1f2a] hover:text-white'
              }`}
            >
              <div className="w-2 h-2 rounded-full bg-[#d97757] shrink-0"></div>
              <span className="truncate">{s.name}</span>
            </Link>
          ))}
        </div>
      </aside>

      <main className="chat-shell">
        <Outlet />
      </main>
    </div>
  );
}
