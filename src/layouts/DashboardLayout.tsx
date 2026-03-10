import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  UserSquare2, 
  ClipboardList, 
  CreditCard, 
  CalendarCheck, 
  Dumbbell, 
  Apple, 
  Settings, 
  LogOut,
  Menu,
  X,
  Building2,
  QrCode
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { UserRole } from '../types';
import { motion, AnimatePresence } from 'motion/react';

interface SidebarItem {
  title: string;
  path: string;
  icon: React.ReactNode;
  roles: UserRole[];
}

const sidebarItems: SidebarItem[] = [
  { title: 'Dashboard', path: '/dashboard', icon: <LayoutDashboard size={20} />, roles: ['SUPER_ADMIN', 'GYM_ADMIN', 'TRAINER', 'MEMBER'] },
  { title: 'Gyms', path: '/gyms', icon: <Building2 size={20} />, roles: ['SUPER_ADMIN'] },
  { title: 'Members', path: '/members', icon: <Users size={20} />, roles: ['SUPER_ADMIN', 'GYM_ADMIN', 'TRAINER'] },
  { title: 'Trainers', path: '/trainers', icon: <UserSquare2 size={20} />, roles: ['SUPER_ADMIN', 'GYM_ADMIN'] },
  { title: 'Plans', path: '/plans', icon: <ClipboardList size={20} />, roles: ['SUPER_ADMIN', 'GYM_ADMIN'] },
  { title: 'Payments', path: '/payments', icon: <CreditCard size={20} />, roles: ['SUPER_ADMIN', 'GYM_ADMIN', 'MEMBER'] },
  { title: 'Attendance', path: '/attendance', icon: <CalendarCheck size={20} />, roles: ['SUPER_ADMIN', 'GYM_ADMIN', 'TRAINER', 'MEMBER'] },
  { title: 'Workouts', path: '/workouts', icon: <Dumbbell size={20} />, roles: ['SUPER_ADMIN', 'GYM_ADMIN', 'TRAINER', 'MEMBER'] },
  { title: 'Diet Plans', path: '/diet-plans', icon: <Apple size={20} />, roles: ['SUPER_ADMIN', 'GYM_ADMIN', 'TRAINER', 'MEMBER'] },
  { title: 'Check-in', path: '/check-in', icon: <QrCode size={20} />, roles: ['MEMBER'] },
  { title: 'Settings', path: '/settings', icon: <Settings size={20} />, roles: ['SUPER_ADMIN', 'GYM_ADMIN', 'TRAINER', 'MEMBER'] },
];

export const DashboardLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, signOut } = useAuth();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  const filteredItems = sidebarItems.filter(item => user && item.roles.includes(user.role));

  return (
    <div className="flex h-screen bg-zinc-50 font-sans">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col w-64 bg-black text-white border-r border-white/5">
        <div className="p-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center rotate-3 shadow-lg shadow-primary/20">
              <Dumbbell className="text-black" size={18} />
            </div>
            <h1 className="text-lg font-bold tracking-tight text-white italic uppercase">Jaipur <span className="text-primary">Fitness</span> <span className="text-white">Iconic</span></h1>
          </div>
          <p className="text-[10px] text-zinc-500 uppercase tracking-[0.2em] font-bold ml-11">Iconic SaaS</p>
        </div>
        
        <nav className="flex-1 px-4 space-y-1">
          {filteredItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${
                location.pathname === item.path 
                  ? 'bg-primary text-black shadow-xl shadow-primary/20' 
                  : 'text-zinc-500 hover:bg-white/5 hover:text-white'
              }`}
            >
              <span className={`${location.pathname === item.path ? 'text-black' : 'text-zinc-500 group-hover:text-primary'}`}>
                {item.icon}
              </span>
              <span className="font-bold text-sm">{item.title}</span>
            </Link>
          ))}
        </nav>

        <div className="p-4 border-t border-white/5">
          <button 
            onClick={() => signOut()}
            className="flex items-center gap-3 w-full px-4 py-3 text-zinc-500 hover:text-red-400 hover:bg-red-400/10 rounded-xl transition-all group"
          >
            <LogOut size={20} className="group-hover:scale-110 transition-transform" />
            <span className="font-bold text-sm">Logout</span>
          </button>
        </div>
      </aside>

      {/* Mobile Header */}
      <div className="md:hidden fixed top-0 left-0 right-0 h-16 bg-black flex items-center justify-between px-6 z-50 border-b border-white/5">
        <div className="flex items-center gap-2">
          <Dumbbell className="text-primary" size={20} />
          <h1 className="text-lg font-bold text-white italic uppercase">Jaipur <span className="text-primary">Fitness</span> <span className="text-white">Iconic</span></h1>
        </div>
        <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="text-white bg-white/5 p-2 rounded-lg">
          {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 md:hidden"
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed inset-y-0 left-0 w-72 bg-black z-50 p-6 md:hidden flex flex-col"
            >
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-2">
                  <Dumbbell className="text-primary" size={24} />
                  <h1 className="text-lg font-bold text-white italic uppercase">Jaipur <span className="text-primary">Fitness</span></h1>
                </div>
                <button onClick={() => setIsMobileMenuOpen(false)} className="text-zinc-500 hover:text-white">
                  <X size={24} />
                </button>
              </div>

              <nav className="flex-1 space-y-1 overflow-y-auto">
                {filteredItems.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`flex items-center gap-4 px-5 py-4 rounded-2xl transition-all ${
                      location.pathname === item.path 
                        ? 'bg-primary text-black font-bold shadow-lg shadow-primary/20' 
                        : 'text-zinc-500 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    {item.icon}
                    <span className="text-base">{item.title}</span>
                  </Link>
                ))}
              </nav>

              <div className="pt-6 border-t border-white/5 mt-6">
                <button 
                  onClick={() => signOut()}
                  className="flex items-center gap-4 w-full px-5 py-4 text-red-400 font-bold hover:bg-red-400/10 rounded-2xl transition-all"
                >
                  <LogOut size={20} />
                  <span className="text-base">Logout</span>
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto pt-16 md:pt-0">
        <header className="hidden md:flex h-20 bg-white border-b border-zinc-100 items-center justify-between px-10 sticky top-0 z-30">
          <div className="flex items-center gap-4">
            <h2 className="text-xl font-bold text-zinc-900">
              {sidebarItems.find(i => i.path === location.pathname)?.title || 'Dashboard'}
            </h2>
          </div>
          <div className="flex items-center gap-6">
            <div className="text-right">
              <p className="text-sm font-bold text-zinc-900">{user?.displayName}</p>
              <p className="text-[10px] text-zinc-400 font-bold uppercase tracking-widest">{user?.role.replace('_', ' ')}</p>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary font-bold shadow-sm rotate-3">
              {user?.displayName?.[0]}
            </div>
          </div>
        </header>
        
        <div className="p-6 md:p-10 max-w-7xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
};
