import React, { useState } from 'react';
import { useData } from '../contexts/DataContext';
import { CreditCard, Download, ExternalLink, Search, Filter, ArrowUpRight, ArrowDownRight, Plus } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Modal } from '../components/Modal';

export const Payments: React.FC = () => {
  const { payments, members, users } = useData();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredPayments = payments.filter(payment => {
    const member = members.find(m => m.id === payment.memberId);
    const user = users.find(u => u.uid === member?.userId);
    const searchString = `${user?.displayName} ${payment.id}`.toLowerCase();
    return searchString.includes(searchQuery.toLowerCase());
  }).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const totalRevenue = payments.reduce((acc, curr) => acc + curr.amount, 0);

  return (
    <div className="space-y-6">
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex justify-between items-end mb-8"
      >
        <div>
          <h2 className="text-3xl font-bold text-zinc-900 italic uppercase tracking-widest">Payments & <span className="text-primary">Invoices</span></h2>
          <p className="text-zinc-500 font-medium mt-1">Track revenue, pending payments and generate invoices.</p>
        </div>
        <div className="flex gap-4">
          <button className="flex items-center gap-2 bg-white border border-zinc-100 text-zinc-900 px-6 py-3 rounded-2xl font-bold hover:bg-zinc-50 transition-all shadow-sm group">
            <Download size={20} className="text-primary group-hover:translate-y-0.5 transition-transform" /> Export Report
          </button>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 bg-black text-white px-6 py-3 rounded-2xl font-bold hover:bg-primary hover:text-black transition-all shadow-lg group"
          >
            <Plus size={20} className="group-hover:rotate-90 transition-transform" /> New Payment
          </button>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-primary p-8 rounded-[40px] text-black shadow-xl shadow-primary/20 relative overflow-hidden group"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/20 blur-3xl rounded-full -mr-16 -mt-16" />
          <div className="flex justify-between items-start mb-6 relative z-10">
            <div className="p-3 bg-black/10 rounded-2xl"><ArrowUpRight size={24} /></div>
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] opacity-60">Total Revenue</span>
          </div>
          <h3 className="text-4xl font-bold italic relative z-10">₹{totalRevenue.toLocaleString('en-IN')}</h3>
          <p className="text-xs mt-3 font-bold opacity-60 relative z-10">+12.5% FROM LAST MONTH</p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="bg-black p-8 rounded-[40px] text-white shadow-xl shadow-black/20 relative overflow-hidden group"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 blur-3xl rounded-full -mr-16 -mt-16" />
          <div className="flex justify-between items-start mb-6 relative z-10">
            <div className="p-3 bg-white/10 rounded-2xl text-primary"><ArrowDownRight size={24} /></div>
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] opacity-40">Pending Payments</span>
          </div>
          <h3 className="text-4xl font-bold italic relative z-10 text-primary">₹18,200</h3>
          <p className="text-xs mt-3 font-bold opacity-40 relative z-10">8 MEMBERS PENDING</p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="bg-white p-8 rounded-[40px] border border-zinc-100 shadow-sm relative overflow-hidden group"
        >
          <div className="flex justify-between items-start mb-6 relative z-10">
            <div className="p-3 bg-zinc-50 rounded-2xl text-zinc-400 group-hover:text-primary transition-colors"><CreditCard size={24} /></div>
            <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-[0.2em]">Avg. Ticket</span>
          </div>
          <h3 className="text-4xl font-bold text-zinc-900 italic relative z-10">₹4,500</h3>
          <p className="text-xs mt-3 font-bold text-zinc-400 uppercase tracking-widest relative z-10">Per membership plan</p>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-[40px] border border-zinc-100 overflow-hidden shadow-sm"
      >
        <div className="p-8 border-b border-zinc-50 flex flex-col md:flex-row justify-between gap-6">
          <div className="relative flex-1">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-zinc-400" size={20} />
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by invoice ID or member..." 
              className="w-full pl-14 pr-6 py-3.5 bg-zinc-50/50 border border-zinc-100 rounded-2xl text-sm focus:outline-none focus:ring-4 focus:ring-primary/10 transition-all font-bold" 
            />
          </div>
          <div className="flex gap-3">
            <button className="px-6 py-3.5 bg-white text-zinc-600 rounded-2xl text-sm font-bold border border-zinc-100 hover:bg-zinc-50 transition-all flex items-center gap-2 shadow-sm"><Filter size={18} className="text-primary" /> Filter</button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-zinc-50/50">
                <th className="px-8 py-5 text-[10px] font-bold text-zinc-400 uppercase tracking-[0.2em]">Invoice ID</th>
                <th className="px-8 py-5 text-[10px] font-bold text-zinc-400 uppercase tracking-[0.2em]">Member</th>
                <th className="px-8 py-5 text-[10px] font-bold text-zinc-400 uppercase tracking-[0.2em]">Amount</th>
                <th className="px-8 py-5 text-[10px] font-bold text-zinc-400 uppercase tracking-[0.2em]">Date</th>
                <th className="px-8 py-5 text-[10px] font-bold text-zinc-400 uppercase tracking-[0.2em]">Status</th>
                <th className="px-8 py-5 text-[10px] font-bold text-zinc-400 uppercase tracking-[0.2em]">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-50">
              <AnimatePresence mode="popLayout">
                {filteredPayments.map((payment, index) => {
                  const member = members.find(m => m.id === payment.memberId);
                  const user = users.find(u => u.uid === member?.userId);
                  return (
                    <motion.tr 
                      key={payment.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      transition={{ delay: index * 0.03 }}
                      className="hover:bg-zinc-50/50 transition-colors group"
                    >
                      <td className="px-8 py-6 text-xs font-bold text-zinc-400 font-mono tracking-widest">#{payment.id.toUpperCase()}</td>
                      <td className="px-8 py-6">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center text-xs font-bold text-primary rotate-3 group-hover:rotate-0 transition-transform">{user?.displayName?.[0]}</div>
                          <span className="text-base font-bold text-zinc-900 italic">{user?.displayName}</span>
                        </div>
                      </td>
                      <td className="px-8 py-6 text-lg font-bold text-zinc-900 italic">₹{payment.amount.toLocaleString('en-IN')}</td>
                      <td className="px-8 py-6 text-sm text-zinc-500 font-bold">{new Date(payment.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</td>
                      <td className="px-8 py-6">
                        <span className={`px-4 py-1.5 text-[10px] font-bold rounded-full uppercase tracking-[0.15em] ${
                          payment.status === 'completed' ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'
                        }`}>{payment.status}</span>
                      </td>
                      <td className="px-8 py-6">
                        <button className="p-2.5 text-zinc-400 hover:text-primary hover:bg-primary/10 rounded-xl transition-all"><Download size={20} /></button>
                      </td>
                    </motion.tr>
                  );
                })}
              </AnimatePresence>
            </tbody>
          </table>
        </div>
      </motion.div>

      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        title="Record New Payment"
      >
        <div className="space-y-6">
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
          <div className="space-y-2">
            <label className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Amount (₹)</label>
            <input type="number" className="w-full px-5 py-4 bg-zinc-50 border border-zinc-100 rounded-2xl focus:outline-none focus:ring-4 focus:ring-primary/10 font-bold" placeholder="0.00" />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Payment Method</label>
            <select className="w-full px-5 py-4 bg-zinc-50 border border-zinc-100 rounded-2xl focus:outline-none focus:ring-4 focus:ring-primary/10 font-medium appearance-none">
              <option value="cash">Cash</option>
              <option value="upi">UPI / QR</option>
              <option value="card">Credit/Debit Card</option>
            </select>
          </div>
          <button
            onClick={() => setIsModalOpen(false)}
            className="w-full py-5 bg-black text-white rounded-[24px] font-bold text-lg hover:bg-primary hover:text-black transition-all shadow-xl hover:shadow-primary/20"
          >
            Record Payment
          </button>
        </div>
      </Modal>
    </div>
  );
};
