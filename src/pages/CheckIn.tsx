import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useData } from '../contexts/DataContext';
import { QRCodeSVG } from 'qrcode.react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  QrCode, 
  CheckCircle2, 
  Clock, 
  History, 
  User, 
  Calendar,
  Scan,
  AlertCircle
} from 'lucide-react';

export const CheckIn: React.FC = () => {
  const { user } = useAuth();
  const { members, users } = useData();
  const [status, setStatus] = useState<'idle' | 'scanning' | 'success' | 'error'>('idle');
  const [lastCheckIn, setLastCheckIn] = useState<string | null>(null);

  const member = members.find(m => m.userId === user?.uid);

  const handleCheckIn = () => {
    setStatus('scanning');
    setTimeout(() => {
      setStatus('success');
      setLastCheckIn(new Date().toLocaleTimeString());
      setTimeout(() => setStatus('idle'), 3000);
    }, 2000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-20">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h2 className="text-3xl font-bold text-zinc-900 italic uppercase tracking-widest">Smart <span className="text-primary">Check-in</span></h2>
          <p className="text-zinc-500 font-medium mt-1">Quick entry using your unique member QR code.</p>
        </div>
        <div className="flex items-center gap-3 px-6 py-3 bg-white border border-zinc-100 rounded-2xl shadow-sm">
          <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
          <span className="text-xs font-bold text-zinc-900 uppercase tracking-widest">System Online</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* QR Code Section */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-black text-white p-10 rounded-[50px] relative overflow-hidden shadow-2xl shadow-primary/10 border border-white/5 flex flex-col items-center text-center"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 blur-[100px] rounded-full" />
          
          <div className="relative z-10 space-y-8 w-full">
            <div className="p-8 bg-white rounded-[40px] shadow-2xl shadow-primary/20 inline-block">
              <QRCodeSVG 
                value={user?.uid || 'anonymous'} 
                size={200}
                level="H"
                includeMargin={true}
                fgColor="#000000"
              />
            </div>
            
            <div>
              <h3 className="text-2xl font-bold italic uppercase tracking-tight text-primary">{user?.displayName}</h3>
              <p className="text-zinc-500 text-xs font-bold uppercase tracking-[0.2em] mt-2">Member ID: {user?.uid?.slice(0, 8).toUpperCase()}</p>
            </div>

            <div className="pt-8 border-t border-white/10 w-full">
              <div className="flex justify-between items-center text-left">
                <div>
                  <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest mb-1">Status</p>
                  <span className="px-3 py-1 bg-emerald-500/10 text-emerald-400 rounded-full text-[10px] font-bold uppercase tracking-widest">Active Member</span>
                </div>
                <div className="text-right">
                  <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest mb-1">Expiry</p>
                  <p className="text-sm font-bold">24 Dec 2026</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Status & History Section */}
        <div className="space-y-8">
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white p-8 rounded-[40px] border border-zinc-100 shadow-sm flex flex-col items-center justify-center text-center min-h-[300px]"
          >
            <AnimatePresence mode="wait">
              {status === 'idle' && (
                <motion.div 
                  key="idle"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="space-y-6"
                >
                  <div className="w-20 h-20 bg-zinc-50 rounded-3xl flex items-center justify-center text-zinc-400 mx-auto">
                    <Scan size={40} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-zinc-900">Ready to Scan</h3>
                    <p className="text-sm text-zinc-500 mt-2">Show your QR code to the gym scanner or tap below to simulate check-in.</p>
                  </div>
                  <button 
                    onClick={handleCheckIn}
                    className="px-8 py-4 bg-black text-white rounded-2xl font-bold text-sm hover:bg-primary hover:text-black transition-all italic uppercase tracking-tight"
                  >
                    Simulate Check-in
                  </button>
                </motion.div>
              )}

              {status === 'scanning' && (
                <motion.div 
                  key="scanning"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="space-y-6"
                >
                  <div className="w-20 h-20 bg-primary/10 rounded-3xl flex items-center justify-center text-primary mx-auto relative overflow-hidden">
                    <motion.div 
                      animate={{ y: [-40, 40, -40] }}
                      transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                      className="absolute inset-x-0 h-1 bg-primary shadow-[0_0_10px_rgba(242,159,5,0.8)]"
                    />
                    <QrCode size={40} />
                  </div>
                  <h3 className="text-xl font-bold text-zinc-900 animate-pulse">Verifying Identity...</h3>
                </motion.div>
              )}

              {status === 'success' && (
                <motion.div 
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="space-y-6"
                >
                  <div className="w-20 h-20 bg-emerald-500 rounded-3xl flex items-center justify-center text-white mx-auto shadow-xl shadow-emerald-500/20">
                    <CheckCircle2 size={40} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-zinc-900">Welcome, {user?.displayName}!</h3>
                    <p className="text-sm text-emerald-600 font-bold mt-2">Check-in Successful at {lastCheckIn}</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          <div className="bg-white p-8 rounded-[40px] border border-zinc-100 shadow-sm">
            <h3 className="text-lg font-bold mb-6 flex items-center gap-2 italic uppercase tracking-tight"><History size={20} className="text-primary" /> Recent Activity</h3>
            <div className="space-y-4">
              {[
                { date: 'Today', time: '06:45 AM', type: 'Entry' },
                { date: 'Yesterday', time: '07:12 AM', type: 'Entry' },
                { date: '08 Mar', time: '05:30 PM', type: 'Entry' },
                { date: '07 Mar', time: '06:00 AM', type: 'Entry' },
              ].map((h, i) => (
                <div key={i} className="flex items-center justify-between p-4 bg-zinc-50 rounded-2xl border border-zinc-100">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-zinc-400">
                      <Clock size={18} />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-zinc-900">{h.date}</p>
                      <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest">{h.time}</p>
                    </div>
                  </div>
                  <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest">{h.type}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
