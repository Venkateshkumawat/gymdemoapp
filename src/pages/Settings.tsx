import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Settings as SettingsIcon, User, Bell, Shield, CreditCard, Globe, Moon } from 'lucide-react';

export const Settings: React.FC = () => {
  const { user } = useAuth();

  const sections = [
    { icon: <User size={20} />, title: 'Profile Information', desc: 'Update your personal details and profile photo.' },
    { icon: <Bell size={20} />, title: 'Notifications', desc: 'Configure how you want to receive alerts and updates.' },
    { icon: <Shield size={20} />, title: 'Security & Privacy', desc: 'Manage your password and two-factor authentication.' },
    { icon: <CreditCard size={20} />, title: 'Billing & Subscriptions', desc: 'View your payment history and manage your plan.' },
    { icon: <Globe size={20} />, title: 'Language & Region', desc: 'Set your preferred language and time zone.' },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-zinc-900">Settings</h2>
        <p className="text-zinc-500">Manage your account preferences and platform configuration.</p>
      </div>

      <div className="bg-white rounded-[40px] border border-zinc-200 shadow-sm overflow-hidden">
        <div className="p-8 border-b border-zinc-100 flex items-center gap-6">
          <div className="w-20 h-20 bg-emerald-100 rounded-3xl flex items-center justify-center text-emerald-700 text-3xl font-bold shadow-inner">
            {user?.displayName?.[0]}
          </div>
          <div>
            <h3 className="text-xl font-bold text-zinc-900">{user?.displayName}</h3>
            <p className="text-zinc-500">{user?.email}</p>
            <span className="inline-block mt-2 px-3 py-1 bg-zinc-100 text-zinc-600 rounded-full text-[10px] font-bold uppercase tracking-widest">
              {user?.role.replace('_', ' ')}
            </span>
          </div>
          <button className="ml-auto px-6 py-2 bg-zinc-900 text-white rounded-xl font-bold text-sm hover:bg-zinc-800 transition-all">
            Edit Profile
          </button>
        </div>

        <div className="divide-y divide-zinc-100">
          {sections.map((section, i) => (
            <button key={i} className="w-full p-8 flex items-center gap-6 hover:bg-zinc-50 transition-all text-left group">
              <div className="w-12 h-12 bg-zinc-50 rounded-2xl flex items-center justify-center text-zinc-400 group-hover:bg-emerald-50 group-hover:text-emerald-500 transition-colors">
                {section.icon}
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-zinc-900">{section.title}</h4>
                <p className="text-sm text-zinc-500">{section.desc}</p>
              </div>
              <ChevronRight className="text-zinc-300 group-hover:text-zinc-900 transition-colors" size={20} />
            </button>
          ))}
        </div>
      </div>

      <div className="bg-red-50 p-8 rounded-[40px] border border-red-100 flex items-center justify-between">
        <div>
          <h4 className="font-bold text-red-900">Danger Zone</h4>
          <p className="text-sm text-red-600">Permanently delete your account and all associated data.</p>
        </div>
        <button className="px-6 py-3 bg-red-600 text-white rounded-xl font-bold text-sm hover:bg-red-700 transition-all shadow-lg shadow-red-600/20">
          Delete Account
        </button>
      </div>
    </div>
  );
};

const ChevronRight = ({ className, size }: { className?: string, size?: number }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width={size || 24} 
    height={size || 24} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="m9 18 6-6-6-6"/>
  </svg>
);
