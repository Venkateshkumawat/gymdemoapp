import React, { useState } from 'react';
import { useData } from '../contexts/DataContext';
import { Calendar, QrCode, CheckCircle, Clock, Search, Filter, MapPin, Plus } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { motion, AnimatePresence } from 'motion/react';
import { Modal } from '../components/Modal';

export const Attendance: React.FC = () => {
  const { attendance, members, users } = useData();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredAttendance = attendance.filter(att => {
    const member = members.find(m => m.id === att.memberId);
    const user = users.find(u => u.uid === member?.userId);
    return user?.displayName?.toLowerCase().includes(searchQuery.toLowerCase());
  }).sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());

  return (
    <div className="space-y-6">
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex justify-between items-end mb-8"
      >
        <div>
          <h2 className="text-3xl font-bold text-zinc-900 italic uppercase tracking-widest">Attendance <span className="text-primary">Tracker</span></h2>
          <p className="text-zinc-500 font-medium mt-1">Monitor daily check-ins and member activity.</p>
        </div>
        <div className="flex gap-4">
          <button className="flex items-center gap-2 bg-white border border-zinc-100 text-zinc-900 px-6 py-3 rounded-2xl font-bold hover:bg-zinc-50 transition-all shadow-sm group">
            <QrCode size={20} className="text-primary group-hover:scale-110 transition-transform" /> Generate QR
          </button>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 bg-primary text-black px-6 py-3 rounded-2xl font-bold shadow-xl shadow-primary/20 hover:bg-primary-400 transition-all group"
          >
            <CheckCircle size={20} className="group-hover:scale-110 transition-transform" /> Manual Check-in
          </button>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:col-span-2 space-y-8"
        >
          <div className="bg-white p-8 rounded-[40px] border border-zinc-100 shadow-sm">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-xl font-bold text-zinc-900 flex items-center gap-3 italic uppercase tracking-widest"><Clock size={24} className="text-primary" /> Recent Activity</h3>
              <div className="flex gap-3">
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400" size={16} />
                  <input 
                    type="text" 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search activity..." 
                    className="pl-11 pr-6 py-2.5 bg-zinc-50 border border-zinc-100 rounded-xl text-sm w-56 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-bold" 
                  />
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <AnimatePresence mode="popLayout">
                {filteredAttendance.map((att, index) => {
                  const member = members.find(m => m.id === att.memberId);
                  const user = users.find(u => u.uid === member?.userId);
                  return (
                    <motion.div 
                      key={att.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ delay: index * 0.03 }}
                      className="flex items-center justify-between p-5 bg-zinc-50/50 rounded-3xl border border-zinc-100 hover:bg-zinc-50 transition-colors group"
                    >
                      <div className="flex items-center gap-5">
                        <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-primary shadow-sm rotate-3 group-hover:rotate-0 transition-transform">
                          <CheckCircle size={24} />
                        </div>
                        <div>
                          <p className="font-bold text-zinc-900 text-lg italic">{user?.displayName}</p>
                          <p className="text-xs text-zinc-400 font-bold uppercase tracking-widest flex items-center gap-1.5 mt-1"><MapPin size={12} className="text-primary" /> Main Entrance</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-bold text-zinc-900">{new Date(att.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
                        <p className="text-[10px] text-zinc-400 uppercase tracking-[0.2em] font-bold mt-1">{att.type}</p>
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-8"
        >
          <div className="bg-black p-10 rounded-[50px] text-white text-center relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 left-0 w-full h-full bg-primary/10 blur-[80px] rounded-full" />
            <div className="relative z-10">
              <h3 className="text-xl font-bold mb-8 italic uppercase tracking-widest">Scan to <span className="text-primary">Check-in</span></h3>
              <div className="bg-white p-8 rounded-[40px] inline-block mb-8 shadow-2xl rotate-2 hover:rotate-0 transition-transform">
                <QRCodeSVG value="jaipur-fitness-checkin" size={200} />
              </div>
              <p className="text-zinc-400 text-sm px-6 font-medium leading-relaxed">Members can scan this QR code using the Jaipur Fitness mobile app to mark their attendance.</p>
            </div>
          </div>

          <div className="bg-white p-8 rounded-[40px] border border-zinc-100 shadow-sm">
            <h3 className="text-xl font-bold text-zinc-900 mb-6 flex items-center gap-3 italic uppercase tracking-widest"><Calendar size={24} className="text-primary" /> Today's Stats</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center p-5 bg-zinc-50 rounded-2xl border border-zinc-100">
                <span className="text-sm text-zinc-500 font-bold uppercase tracking-widest">Total Check-ins</span>
                <span className="text-xl font-bold text-zinc-900">{attendance.length}</span>
              </div>
              <div className="flex justify-between items-center p-5 bg-zinc-50 rounded-2xl border border-zinc-100">
                <span className="text-sm text-zinc-500 font-bold uppercase tracking-widest">Peak Hour</span>
                <span className="text-xl font-bold text-zinc-900">07:00 AM</span>
              </div>
              <div className="flex justify-between items-center p-5 bg-zinc-50 rounded-2xl border border-zinc-100">
                <span className="text-sm text-zinc-500 font-bold uppercase tracking-widest">Active Now</span>
                <span className="text-xl font-bold text-primary italic">18</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        title="Manual Check-in"
      >
        <div className="space-y-6">
          <p className="text-zinc-500 font-medium italic">Select a member to mark their attendance for today.</p>
          <div className="space-y-2">
            <label className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Select Member</label>
            <select className="w-full px-5 py-4 bg-zinc-50 border border-zinc-100 rounded-2xl focus:outline-none focus:ring-4 focus:ring-primary/10 font-medium appearance-none">
              {members.map(m => {
                const user = users.find(u => u.uid === m.userId);
                return (
                  <option key={m.id} value={m.id}>{user?.displayName}</option>
                );
              })}
            </select>
          </div>
          <button
            onClick={() => setIsModalOpen(false)}
            className="w-full py-5 bg-black text-white rounded-[24px] font-bold text-lg hover:bg-primary hover:text-black transition-all shadow-xl hover:shadow-primary/20"
          >
            Mark Attendance
          </button>
        </div>
      </Modal>
    </div>
  );
};
