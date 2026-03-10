import React, { useState } from 'react';
import { useData } from '../contexts/DataContext';
import { useAuth } from '../contexts/AuthContext';
import { User as UserIcon, Plus, Search, Filter, MoreVertical, Mail, Phone, Trash2, Edit2, Calendar, Activity } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Modal } from '../components/Modal';
import { Member } from '../types';

export const Members: React.FC = () => {
  const { members, users, plans, addMember, updateMember, deleteMember } = useData();
  const { user: currentUser } = useAuth();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingMember, setEditingMember] = useState<Member | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  
  const isGymAdmin = currentUser?.role === 'GYM_ADMIN' || currentUser?.role === 'SUPER_ADMIN';

  const [formData, setFormData] = useState({
    gymId: 'gym_1',
    userId: '',
    membershipPlanId: '',
    status: 'active' as const,
    startDate: new Date(),
    endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
    stats: {
      height: 170,
      weight: 70,
      bmi: 24.2,
      fitnessGoals: [] as string[]
    }
  });

  const filteredMembers = members.filter(member => {
    const user = users.find(u => u.uid === member.userId);
    const searchString = `${user?.displayName} ${user?.email}`.toLowerCase();
    return searchString.includes(searchQuery.toLowerCase());
  });

  const handleOpenModal = (member?: Member) => {
    if (member) {
      setEditingMember(member);
      setFormData({
        gymId: member.gymId,
        userId: member.userId,
        membershipPlanId: member.membershipPlanId,
        status: member.status,
        startDate: new Date(member.startDate),
        endDate: new Date(member.endDate),
        stats: { ...member.stats }
      });
    } else {
      setEditingMember(null);
      setFormData({
        gymId: 'gym_1',
        userId: users[0]?.uid || '',
        membershipPlanId: plans[0]?.id || '',
        status: 'active',
        startDate: new Date(),
        endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
        stats: {
          height: 170,
          weight: 70,
          bmi: 24.2,
          fitnessGoals: []
        }
      });
    }
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingMember) {
      updateMember(editingMember.id, formData);
    } else {
      addMember(formData);
    }
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6">
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-8"
      >
        <div>
          <h2 className="text-3xl font-bold text-zinc-900 italic uppercase tracking-widest">Active <span className="text-primary">Members</span></h2>
          <p className="text-zinc-500 font-medium mt-1">Manage your gym members and their fitness journey.</p>
        </div>
        {isGymAdmin && (
          <button 
            onClick={() => handleOpenModal()}
            className="flex items-center gap-2 bg-primary text-black px-6 py-3 rounded-2xl font-bold shadow-xl shadow-primary/20 hover:bg-primary-400 transition-all group w-full sm:w-auto justify-center"
          >
            <Plus size={20} className="group-hover:rotate-90 transition-transform" /> Add Member
          </button>
        )}
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col md:flex-row gap-4 mb-8"
      >
        <div className="flex-1 relative">
          <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-zinc-400" size={20} />
          <input 
            type="text" 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search members by name, email or phone..." 
            className="w-full pl-14 pr-6 py-4 bg-white border border-zinc-100 rounded-[20px] focus:outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary/50 transition-all font-medium shadow-sm"
          />
        </div>
        <button className="flex items-center gap-2 px-8 py-4 bg-white border border-zinc-100 rounded-[20px] font-bold text-zinc-700 hover:bg-zinc-50 transition-all shadow-sm">
          <Filter size={20} className="text-primary" /> Filters
        </button>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white rounded-[40px] border border-zinc-100 overflow-hidden shadow-sm"
      >
        {/* Desktop Table */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-zinc-50/50 border-b border-zinc-100">
                <th className="px-8 py-5 text-xs font-bold text-zinc-400 uppercase tracking-[0.2em]">Member</th>
                <th className="px-8 py-5 text-xs font-bold text-zinc-400 uppercase tracking-[0.2em]">Plan</th>
                <th className="px-8 py-5 text-xs font-bold text-zinc-400 uppercase tracking-[0.2em]">Status</th>
                <th className="px-8 py-5 text-xs font-bold text-zinc-400 uppercase tracking-[0.2em]">Expiry</th>
                <th className="px-8 py-5 text-xs font-bold text-zinc-400 uppercase tracking-[0.2em]">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-50">
              <AnimatePresence mode="popLayout">
                {filteredMembers.map((member, index) => {
                  const user = users.find(u => u.uid === member.userId);
                  const plan = plans.find(p => p.id === member.membershipPlanId);
                  return (
                    <motion.tr 
                      key={member.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      transition={{ delay: index * 0.03 }}
                      className="hover:bg-zinc-50/50 transition-colors group"
                    >
                      <td className="px-8 py-6">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary font-bold text-lg rotate-3 group-hover:rotate-0 transition-transform">
                            {user?.displayName?.[0]}
                          </div>
                          <div>
                            <p className="font-bold text-zinc-900 text-lg italic">{user?.displayName}</p>
                            <div className="flex items-center gap-3 mt-1">
                              <span className="flex items-center gap-1.5 text-xs text-zinc-400 font-medium"><Mail size={12} className="text-primary" /> {user?.email}</span>
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-8 py-6">
                        <span className="text-xs font-bold text-zinc-900 uppercase tracking-widest bg-zinc-100 px-3 py-1.5 rounded-xl border border-zinc-200">{plan?.name}</span>
                      </td>
                      <td className="px-8 py-6">
                        <span className={`px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest ${
                          member.status === 'active' ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600'
                        }`}>
                          {member.status}
                        </span>
                      </td>
                      <td className="px-8 py-6">
                        <div className="flex items-center gap-2 text-sm text-zinc-500 font-bold">
                          <Calendar size={14} className="text-primary" />
                          {new Date(member.endDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                        </div>
                      </td>
                      <td className="px-8 py-6">
                        <div className="flex items-center gap-2">
                          <button 
                            onClick={() => handleOpenModal(member)}
                            className="p-2.5 text-zinc-400 hover:text-primary hover:bg-primary/10 rounded-xl transition-all"
                          >
                            <Edit2 size={18} />
                          </button>
                          <button 
                            onClick={() => deleteMember(member.id)}
                            className="p-2.5 text-zinc-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                      </td>
                    </motion.tr>
                  );
                })}
              </AnimatePresence>
            </tbody>
          </table>
        </div>

        {/* Mobile Card View */}
        <div className="md:hidden divide-y divide-zinc-50">
          <AnimatePresence mode="popLayout">
            {filteredMembers.map((member, index) => {
              const user = users.find(u => u.uid === member.userId);
              const plan = plans.find(p => p.id === member.membershipPlanId);
              return (
                <motion.div
                  key={member.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ delay: index * 0.05 }}
                  className="p-6 space-y-4"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary font-bold text-lg">
                        {user?.displayName?.[0]}
                      </div>
                      <div>
                        <p className="font-bold text-zinc-900">{user?.displayName}</p>
                        <p className="text-xs text-zinc-400">{user?.email}</p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button 
                        onClick={() => handleOpenModal(member)}
                        className="p-2 text-zinc-400 hover:text-primary hover:bg-primary/10 rounded-lg transition-all"
                      >
                        <Edit2 size={16} />
                      </button>
                      <button 
                        onClick={() => deleteMember(member.id)}
                        className="p-2 text-zinc-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 pt-2">
                    <div>
                      <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest mb-1">Plan</p>
                      <span className="text-xs font-bold text-zinc-900 uppercase tracking-widest bg-zinc-100 px-2 py-1 rounded-lg border border-zinc-200 inline-block">{plan?.name}</span>
                    </div>
                    <div>
                      <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest mb-1">Status</p>
                      <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest inline-block ${
                        member.status === 'active' ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600'
                      }`}>
                        {member.status}
                      </span>
                    </div>
                    <div className="col-span-2">
                      <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest mb-1">Expiry Date</p>
                      <div className="flex items-center gap-2 text-sm text-zinc-500 font-bold">
                        <Calendar size={14} className="text-primary" />
                        {new Date(member.endDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </motion.div>

      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        title={editingMember ? 'Edit Member' : 'Add New Member'}
      >
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Select User</label>
            <select
              required
              value={formData.userId}
              onChange={(e) => setFormData({ ...formData, userId: e.target.value })}
              className="w-full px-5 py-4 bg-zinc-50 border border-zinc-100 rounded-2xl focus:outline-none focus:ring-4 focus:ring-primary/10 font-medium appearance-none"
            >
              {users.map(u => (
                <option key={u.uid} value={u.uid}>{u.displayName} ({u.email})</option>
              ))}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Membership Plan</label>
              <select
                required
                value={formData.membershipPlanId}
                onChange={(e) => setFormData({ ...formData, membershipPlanId: e.target.value })}
                className="w-full px-5 py-4 bg-zinc-50 border border-zinc-100 rounded-2xl focus:outline-none focus:ring-4 focus:ring-primary/10 font-medium appearance-none"
              >
                {plans.map(p => (
                  <option key={p.id} value={p.id}>{p.name}</option>
                ))}
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Status</label>
              <select
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value as any })}
                className="w-full px-5 py-4 bg-zinc-50 border border-zinc-100 rounded-2xl focus:outline-none focus:ring-4 focus:ring-primary/10 font-medium appearance-none"
              >
                <option value="active">Active</option>
                <option value="expired">Expired</option>
                <option value="pending">Pending</option>
              </select>
            </div>
          </div>
          
          <div className="p-6 bg-zinc-50 rounded-3xl border border-zinc-100 space-y-4">
            <h4 className="text-sm font-bold text-zinc-900 flex items-center gap-2"><Activity size={16} className="text-primary" /> Physical Stats</h4>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Height (cm)</label>
                <input
                  type="number"
                  value={formData.stats.height}
                  onChange={(e) => setFormData({ ...formData, stats: { ...formData.stats, height: Number(e.target.value) } })}
                  className="w-full px-4 py-3 bg-white border border-zinc-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 font-bold"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Weight (kg)</label>
                <input
                  type="number"
                  value={formData.stats.weight}
                  onChange={(e) => setFormData({ ...formData, stats: { ...formData.stats, weight: Number(e.target.value) } })}
                  className="w-full px-4 py-3 bg-white border border-zinc-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 font-bold"
                />
              </div>
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-5 bg-black text-white rounded-[24px] font-bold text-lg hover:bg-primary hover:text-black transition-all shadow-xl hover:shadow-primary/20 mt-4"
          >
            {editingMember ? 'Update Member' : 'Register Member'}
          </button>
        </form>
      </Modal>
    </div>
  );
};
