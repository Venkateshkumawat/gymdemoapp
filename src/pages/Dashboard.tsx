import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { QRCodeSVG } from 'qrcode.react';
import { 
  Users, 
  TrendingUp, 
  CreditCard, 
  Calendar, 
  Activity,
  ArrowUpRight,
  ArrowDownRight,
  Plus,
  Sparkles,
  Clock,
  CheckCircle2,
  BrainCircuit,
  MessageSquare,
  ChevronRight,
  Target,
  QrCode,
  X
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { motion, AnimatePresence } from 'motion/react';
import { AIAssistant } from '../components/AIAssistant';
import { AIPlanGenerator } from '../components/AIPlanGenerator';
import { MOCK_MEMBERS, MOCK_USERS } from '../lib/mockData';

const data = [
  { name: 'Jan', revenue: 4000, members: 240 },
  { name: 'Feb', revenue: 3000, members: 139 },
  { name: 'Mar', revenue: 2000, members: 980 },
  { name: 'Apr', revenue: 2780, members: 390 },
  { name: 'May', revenue: 1890, members: 480 },
  { name: 'Jun', revenue: 2390, members: 380 },
  { name: 'Jul', revenue: 3490, members: 430 },
];

const StatCard = ({ title, value, change, icon: Icon, trend }: any) => (
  <div className="bg-white p-6 rounded-3xl border border-zinc-100 shadow-sm hover:shadow-md transition-shadow">
    <div className="flex justify-between items-start mb-4">
      <div className="p-3 bg-primary/10 rounded-2xl">
        <Icon className="text-primary" size={24} />
      </div>
      <div className={`flex items-center gap-1 text-sm font-bold ${trend === 'up' ? 'text-emerald-500' : 'text-red-500'}`}>
        {trend === 'up' ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
        {change}
      </div>
    </div>
    <p className="text-zinc-500 text-sm font-bold uppercase tracking-widest">{title}</p>
    <h3 className="text-3xl font-bold text-zinc-900 mt-1">{value}</h3>
  </div>
);

export const Dashboard: React.FC = () => {
  const { user } = useAuth();
  const [showAIGenerator, setShowAIGenerator] = useState<{ type: 'workout' | 'diet', member: any } | null>(null);
  const [showPTBooking, setShowPTBooking] = useState(false);
  const [showQRCode, setShowQRCode] = useState(false);
  const [assignedPlans, setAssignedPlans] = useState<any>(() => {
    const saved = localStorage.getItem('assigned_plans');
    return saved ? JSON.parse(saved) : {};
  });

  const savePlan = (memberId: string, type: 'workout' | 'diet', plan: any) => {
    const newPlans = {
      ...assignedPlans,
      [memberId]: {
        ...assignedPlans[memberId],
        [type]: plan
      }
    };
    setAssignedPlans(newPlans);
    localStorage.setItem('assigned_plans', JSON.stringify(newPlans));
    setShowAIGenerator(null);
  };

  const COLORS = ['#F29F05', '#10b981', '#3b82f6', '#ef4444'];

  const renderSuperAdminDashboard = () => (
    <div className="space-y-8 pb-20">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Gyms" value="124" change="+12%" icon={Users} trend="up" />
        <StatCard title="Total Revenue" value="$45,230" change="+8%" icon={CreditCard} trend="up" />
        <StatCard title="Active Subscriptions" value="98" change="+5%" icon={TrendingUp} trend="up" />
        <StatCard title="Platform Usage" value="89%" change="-2%" icon={Activity} trend="down" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white p-8 rounded-[40px] border border-zinc-100 shadow-sm">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-xl font-bold italic uppercase tracking-tight">Revenue & Growth Forecast</h3>
            <div className="flex items-center gap-2 px-3 py-1 bg-primary/10 text-primary rounded-full text-[10px] font-bold uppercase tracking-widest">
              <Sparkles size={12} /> AI Predicted
            </div>
          </div>
          <div className="h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#F29F05" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#F29F05" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#64748b'}} />
                <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#64748b'}} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#fff', borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Area type="monotone" dataKey="revenue" stroke="#F29F05" strokeWidth={4} fillOpacity={1} fill="url(#colorRev)" />
                <Area type="monotone" dataKey="revenue" stroke="#F29F05" strokeWidth={2} strokeDasharray="5 5" fillOpacity={0} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="space-y-8">
          <div className="bg-black text-white p-8 rounded-[40px] relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 blur-3xl rounded-full" />
            <h3 className="text-lg font-bold mb-6 flex items-center gap-2 italic uppercase tracking-tight"><BrainCircuit className="text-primary" size={20} /> Platform AI Health</h3>
            <div className="space-y-6">
              <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                <p className="text-xs text-zinc-500 font-bold uppercase tracking-widest mb-2">Churn Risk</p>
                <div className="flex justify-between items-end">
                  <p className="text-2xl font-bold text-emerald-400 italic">Low</p>
                  <p className="text-[10px] text-zinc-400 font-bold uppercase tracking-widest">2.4% Predicted</p>
                </div>
              </div>
              <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                <p className="text-xs text-zinc-500 font-bold uppercase tracking-widest mb-2">Growth Vector</p>
                <div className="flex justify-between items-end">
                  <p className="text-2xl font-bold text-primary italic">+15%</p>
                  <p className="text-[10px] text-zinc-400 font-bold uppercase tracking-widest">Next Quarter</p>
                </div>
              </div>
            </div>
            <button className="w-full mt-8 py-4 bg-primary text-black font-bold rounded-2xl text-sm hover:bg-primary-400 transition-all italic uppercase tracking-tight">
              Full AI Report
            </button>
          </div>

          <div className="bg-white p-8 rounded-[40px] border border-zinc-100 shadow-sm">
            <h3 className="text-xl font-bold mb-8 italic uppercase tracking-tight">Top Performing Gyms</h3>
            <div className="space-y-4">
              {[
                { name: 'Jaipur Fitness Iconic', revenue: '$12.4k', growth: '+22%' },
                { name: 'Elite Muscle Gym', revenue: '$8.2k', growth: '+15%' },
                { name: 'Power House', revenue: '$7.5k', growth: '+10%' },
              ].map((gym, i) => (
                <div key={i} className="flex items-center justify-between p-4 bg-zinc-50 rounded-2xl border border-zinc-100">
                  <div>
                    <p className="font-bold text-zinc-900 text-sm">{gym.name}</p>
                    <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest mt-1">{gym.revenue}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs font-bold text-emerald-500">{gym.growth}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderGymAdminDashboard = () => (
    <div className="space-y-8 pb-20">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Members" value="450" change="+15%" icon={Users} trend="up" />
        <StatCard title="Active Plans" value="380" change="+10%" icon={TrendingUp} trend="up" />
        <StatCard title="Monthly Revenue" value="$12,400" change="+22%" icon={CreditCard} trend="up" />
        <StatCard title="Daily Attendance" value="85" change="+5%" icon={Calendar} trend="up" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white p-8 rounded-[40px] border border-zinc-100 shadow-sm">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-xl font-bold italic uppercase tracking-tight">Member Engagement AI</h3>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-primary rounded-full" />
                <span className="text-xs font-bold text-zinc-500 uppercase tracking-widest">Active</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-zinc-200 rounded-full" />
                <span className="text-xs font-bold text-zinc-500 uppercase tracking-widest">At Risk</span>
              </div>
            </div>
          </div>
          <div className="h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#fff', borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="members" fill="#F29F05" radius={[10, 10, 0, 0]} />
                <Bar dataKey="revenue" fill="#e5e7eb" radius={[10, 10, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="space-y-8">
          <div className="bg-zinc-900 text-white p-8 rounded-[40px] relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 blur-3xl rounded-full" />
            <h3 className="text-lg font-bold mb-6 flex items-center gap-2 italic uppercase tracking-tight"><Sparkles className="text-primary" size={20} /> AI Churn Prediction</h3>
            <div className="space-y-4">
              {[
                { name: 'Rahul Sharma', risk: 'High', reason: 'Low Attendance' },
                { name: 'Priya Singh', risk: 'Medium', reason: 'Plan Expiring' },
              ].map((m, i) => (
                <div key={i} className="p-4 bg-white/5 rounded-2xl border border-white/10">
                  <div className="flex justify-between items-start mb-2">
                    <p className="font-bold text-sm">{m.name}</p>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-widest ${
                      m.risk === 'High' ? 'bg-red-500/20 text-red-400' : 'bg-amber-500/20 text-amber-400'
                    }`}>{m.risk} Risk</span>
                  </div>
                  <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest">{m.reason}</p>
                </div>
              ))}
            </div>
            <button className="w-full mt-6 py-4 border border-white/10 hover:bg-white/5 text-white font-bold rounded-2xl text-xs transition-all uppercase tracking-widest">
              Retention Strategy
            </button>
          </div>

          <div className="bg-white p-8 rounded-[40px] border border-zinc-100 shadow-sm">
            <h3 className="text-xl font-bold mb-8 italic uppercase tracking-tight">Staff Overview</h3>
            <div className="space-y-6">
              {[
                { name: 'Trainer Mike', members: 24, rating: 4.9 },
                { name: 'Trainer Sarah', members: 18, rating: 4.8 },
                { name: 'Trainer Alex', members: 20, rating: 4.7 },
              ].map((staff, i) => (
                <div key={i} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-zinc-100 rounded-xl flex items-center justify-center text-zinc-400 font-bold">
                      {staff.name[8]}
                    </div>
                    <div>
                      <p className="font-bold text-zinc-900 text-sm">{staff.name}</p>
                      <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest">{staff.members} Members</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 text-primary font-bold text-xs">
                    <Sparkles size={12} /> {staff.rating}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-primary text-black p-8 rounded-[40px] relative overflow-hidden group cursor-pointer">
            <div className="absolute -right-4 -bottom-4 w-32 h-32 bg-black/5 rounded-full group-hover:scale-110 transition-transform" />
            <h3 className="text-lg font-bold mb-2 flex items-center gap-2 italic uppercase tracking-tight"><MessageSquare size={20} /> AI Marketing</h3>
            <p className="text-xs font-bold opacity-70 mb-6">Generate social media posts & ads for your gym.</p>
            <button className="w-full py-3 bg-black text-white text-xs font-bold rounded-xl uppercase tracking-widest">Launch Assistant</button>
          </div>
        </div>
      </div>
    </div>
  );

  const renderTrainerDashboard = () => (
    <div className="space-y-8 pb-20">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard title="Assigned Members" value="24" change="+2" icon={Users} trend="up" />
        <StatCard title="Today's Sessions" value="8" change="0" icon={Calendar} trend="up" />
        <StatCard title="Avg. Progress" value="78%" change="+5%" icon={Activity} trend="up" />
      </div>

      <AnimatePresence>
        {showAIGenerator && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="fixed inset-0 z-[60] flex items-center justify-center p-6 bg-black/60 backdrop-blur-sm"
          >
            <div className="w-full max-w-4xl max-h-[90vh] overflow-y-auto">
              <div className="relative">
                <button 
                  onClick={() => setShowAIGenerator(null)}
                  className="absolute top-6 right-6 z-10 p-2 bg-white/10 text-white rounded-full hover:bg-white/20 transition-all"
                >
                  <Plus className="rotate-45" size={24} />
                </button>
                <AIPlanGenerator 
                  type={showAIGenerator.type} 
                  member={showAIGenerator.member} 
                  onSave={(plan) => savePlan(showAIGenerator.member.uid, showAIGenerator.type, plan)}
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-white p-8 rounded-[40px] border border-zinc-100 shadow-sm">
            <div className="flex justify-between items-center mb-8">
              <h3 className="text-xl font-bold italic uppercase tracking-tight">Member Management</h3>
              <div className="flex gap-2">
                <button className="p-2 bg-zinc-50 text-zinc-400 rounded-xl hover:text-zinc-900 transition-all"><Plus size={20} /></button>
              </div>
            </div>
            <div className="space-y-4">
              {MOCK_MEMBERS.map((member) => {
                const memberUser = MOCK_USERS.find(u => u.uid === member.userId);
                return (
                  <div key={member.id} className="flex items-center justify-between p-6 bg-zinc-50 rounded-3xl border border-zinc-100 hover:border-primary/30 transition-all group">
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-zinc-400 shadow-sm group-hover:bg-primary group-hover:text-black transition-all">
                        <Users size={24} />
                      </div>
                      <div>
                        <p className="font-bold text-zinc-900">{memberUser?.displayName}</p>
                        <p className="text-xs text-zinc-500 font-bold uppercase tracking-widest mt-1">Goal: {member.stats?.fitnessGoals?.join(', ')}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <button 
                        onClick={() => setShowAIGenerator({ type: 'workout', member: memberUser })}
                        className="flex items-center gap-2 px-4 py-2 bg-black text-white text-xs font-bold rounded-xl hover:bg-primary hover:text-black transition-all"
                      >
                        <BrainCircuit size={14} /> AI Workout
                      </button>
                      <button 
                        onClick={() => setShowAIGenerator({ type: 'diet', member: memberUser })}
                        className="flex items-center gap-2 px-4 py-2 bg-zinc-200 text-zinc-700 text-xs font-bold rounded-xl hover:bg-primary hover:text-black transition-all"
                      >
                        <Sparkles size={14} /> AI Diet
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="bg-white p-8 rounded-[40px] border border-zinc-100 shadow-sm">
            <h3 className="text-xl font-bold mb-8 italic uppercase tracking-tight">Today's PT Sessions</h3>
            <div className="space-y-4">
              {[
                { time: '07:00 AM', member: 'Vikram Singh', type: 'Weight Loss', status: 'completed' },
                { time: '09:00 AM', member: 'Anjali Devi', type: 'Strength Training', status: 'ongoing' },
                { time: '05:00 PM', member: 'Karan Mehra', type: 'Body Building', status: 'upcoming' },
                { time: '07:00 PM', member: 'Sonia Jain', type: 'Yoga', status: 'upcoming' },
              ].map((s, i) => (
                <div key={i} className="flex items-center gap-6 p-5 border border-zinc-100 rounded-3xl hover:bg-zinc-50 transition-colors group">
                  <div className="w-20 text-sm font-bold text-zinc-400">{s.time}</div>
                  <div className="flex-1">
                    <p className="font-bold text-zinc-900">{s.member}</p>
                    <p className="text-xs text-primary font-bold uppercase tracking-widest mt-1">{s.type}</p>
                  </div>
                  {s.status === 'completed' ? (
                    <div className="flex items-center gap-2 text-emerald-500 font-bold text-xs uppercase tracking-widest">
                      <CheckCircle2 size={16} /> Done
                    </div>
                  ) : s.status === 'ongoing' ? (
                    <button className="px-6 py-2.5 bg-primary text-black text-xs font-bold rounded-xl animate-pulse">Ongoing</button>
                  ) : (
                    <button className="px-6 py-2.5 bg-black text-white text-xs font-bold rounded-xl hover:bg-primary hover:text-black transition-all">Start</button>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-8">
          <div className="bg-black text-white p-8 rounded-[40px] relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 blur-3xl rounded-full" />
            <h3 className="text-lg font-bold mb-6 flex items-center gap-2"><Sparkles className="text-primary" size={20} /> Trainer Insights</h3>
            <div className="space-y-6">
              <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                <p className="text-xs text-zinc-500 font-bold uppercase tracking-widest mb-2">Top Performer</p>
                <p className="font-bold text-primary">Vikram Singh</p>
                <p className="text-[10px] text-zinc-400 mt-1">Consistency: 98% this month</p>
              </div>
              <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                <p className="text-xs text-zinc-500 font-bold uppercase tracking-widest mb-2">Needs Attention</p>
                <p className="font-bold text-red-400">Karan Mehra</p>
                <p className="text-[10px] text-zinc-400 mt-1">Missed last 2 sessions</p>
              </div>
            </div>
            <button className="w-full mt-8 py-4 bg-primary text-black font-bold rounded-2xl text-sm hover:bg-primary-400 transition-all italic uppercase tracking-tight">
              View All Analytics
            </button>
          </div>

          <div className="bg-white p-8 rounded-[40px] border border-zinc-100 shadow-sm">
            <h3 className="text-xl font-bold mb-8 italic uppercase tracking-tight">Progress Tracking</h3>
            <div className="space-y-8">
              {[
                { name: 'Vikram Singh', progress: 85, goal: 'Lose 10kg' },
                { name: 'Anjali Devi', progress: 60, goal: 'Build Muscle' },
                { name: 'Karan Mehra', progress: 45, goal: 'Endurance' },
              ].map((p, i) => (
                <div key={i}>
                  <div className="flex justify-between mb-3">
                    <span className="font-bold text-sm text-zinc-900">{p.name}</span>
                    <span className="text-xs font-bold text-zinc-400 uppercase tracking-widest">{p.goal}</span>
                  </div>
                  <div className="w-full bg-zinc-100 h-3 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${p.progress}%` }}
                      className="bg-primary h-full rounded-full"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderMemberDashboard = () => {
    const memberPlans = assignedPlans[user?.uid || ''] || {};
    const currentWorkout = memberPlans.workout || {
      name: "Today's Workout Plan",
      days: [{
        exercises: [
          { name: 'Bench Press', sets: '4 Sets', reps: '10-12 Reps', completed: true },
          { name: 'Incline Dumbbell Press', sets: '3 Sets', reps: '12 Reps', completed: true },
          { name: 'Cable Flyes', sets: '3 Sets', reps: '15 Reps', completed: false },
          { name: 'Tricep Pushdowns', sets: '4 Sets', reps: '12-15 Reps', completed: false },
        ]
      }]
    };

    const currentDiet = memberPlans.diet || {
      days: [{
        meals: [
          { meal: 'Breakfast', items: 'Oats, Protein Shake', calories: '450 kcal', time: '08:00 AM' },
          { meal: 'Lunch', items: 'Chicken, Rice, Broccoli', calories: '650 kcal', time: '01:30 PM' },
          { meal: 'Snack', items: 'Almonds, Apple', calories: '200 kcal', time: '04:30 PM' },
          { meal: 'Dinner', items: 'Fish, Quinoa, Salad', calories: '550 kcal', time: '08:30 PM' },
        ]
      }]
    };

    const progressData = [
      { date: '01 Mar', weight: 75, bmi: 25.5 },
      { date: '03 Mar', weight: 74.5, bmi: 25.3 },
      { date: '05 Mar', weight: 74.2, bmi: 25.2 },
      { date: '07 Mar', weight: 73.8, bmi: 25.0 },
      { date: '09 Mar', weight: 73.5, bmi: 24.9 },
    ];

    return (
      <div className="space-y-8">
        <AnimatePresence>
          {showPTBooking && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[60] flex items-center justify-center p-6 bg-black/60 backdrop-blur-sm"
            >
              <motion.div 
                initial={{ scale: 0.95, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                className="bg-white w-full max-w-md rounded-[40px] p-8 shadow-2xl"
              >
                <div className="flex justify-between items-center mb-8">
                  <h3 className="text-xl font-bold italic uppercase tracking-tight">Book PT Session</h3>
                  <button onClick={() => setShowPTBooking(false)} className="p-2 bg-zinc-50 rounded-full"><Plus className="rotate-45" size={20} /></button>
                </div>
                <div className="space-y-6">
                  <div>
                    <label className="block text-xs font-bold text-zinc-500 uppercase tracking-widest mb-2">Select Trainer</label>
                    <select className="w-full p-4 bg-zinc-50 border border-zinc-100 rounded-2xl font-bold">
                      <option>Trainer Mike (Assigned)</option>
                      <option>Trainer Sarah</option>
                      <option>Trainer Alex</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-zinc-500 uppercase tracking-widest mb-2">Select Date</label>
                    <input type="date" className="w-full p-4 bg-zinc-50 border border-zinc-100 rounded-2xl font-bold" />
                  </div>
                  <button 
                    onClick={() => {
                      alert('Session booked successfully!');
                      setShowPTBooking(false);
                    }}
                    className="w-full py-4 bg-primary text-black font-bold rounded-2xl shadow-lg shadow-primary/20 italic uppercase tracking-tight"
                  >
                    Confirm Booking
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="bg-black text-white p-10 rounded-[50px] relative overflow-hidden shadow-2xl shadow-primary/10 border border-white/5">
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary/20 blur-[120px] rounded-full" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-zinc-800/20 blur-[100px] rounded-full" />
          
          <div className="relative z-10">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
              <div>
                <h2 className="text-4xl md:text-5xl font-bold mb-3 italic uppercase tracking-tight">Welcome back, <span className="text-primary">{user?.displayName}!</span></h2>
                <p className="text-zinc-400 text-lg font-medium">You're on track to hit your fitness goals this month.</p>
              </div>
              <div className="flex items-center gap-4">
                <button 
                  onClick={() => setShowQRCode(true)}
                  className="p-4 bg-white/10 rounded-2xl text-primary border border-white/10 hover:bg-primary hover:text-black transition-all group"
                >
                  <QrCode size={32} className="group-hover:scale-110 transition-transform" />
                </button>
                <div className="text-right">
                  <p className="text-xs text-zinc-500 font-bold uppercase tracking-widest mb-1">Current Streak</p>
                  <p className="text-3xl font-bold text-primary italic">12 Days</p>
                </div>
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary border border-primary/20">
                  <TrendingUp size={32} />
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-12 mt-16">
              <div className="p-6 bg-white/5 rounded-3xl border border-white/10 backdrop-blur-sm">
                <p className="text-xs text-zinc-500 font-bold uppercase tracking-[0.2em] mb-2">Membership</p>
                <p className="text-2xl font-bold text-primary italic">Gold Annual</p>
              </div>
              <div className="p-6 bg-white/5 rounded-3xl border border-white/10 backdrop-blur-sm">
                <p className="text-xs text-zinc-500 font-bold uppercase tracking-[0.2em] mb-2">Days Left</p>
                <p className="text-2xl font-bold">245 Days</p>
              </div>
              <div className="p-6 bg-white/5 rounded-3xl border border-white/10 backdrop-blur-sm">
                <p className="text-xs text-zinc-500 font-bold uppercase tracking-[0.2em] mb-2">Attendance</p>
                <p className="text-2xl font-bold">18/22 Days</p>
              </div>
              <div className="p-6 bg-white/5 rounded-3xl border border-white/10 backdrop-blur-sm">
                <p className="text-xs text-zinc-500 font-bold uppercase tracking-[0.2em] mb-2">Next Session</p>
                <p className="text-2xl font-bold">Today, 5 PM</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white p-8 rounded-[40px] border border-zinc-100 shadow-sm">
              <div className="flex justify-between items-center mb-8">
                <h3 className="text-xl font-bold italic uppercase tracking-tight">Your Progress</h3>
                <div className="flex items-center gap-2 text-xs font-bold text-emerald-500 uppercase tracking-widest">
                  <TrendingUp size={14} /> -1.5kg this week
                </div>
              </div>
              <div className="h-[250px]">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={progressData}>
                    <defs>
                      <linearGradient id="colorWeight" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#F29F05" stopOpacity={0.1}/>
                        <stop offset="95%" stopColor="#F29F05" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis dataKey="date" axisLine={false} tickLine={false} />
                    <YAxis axisLine={false} tickLine={false} domain={['dataMin - 1', 'dataMax + 1']} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#fff', borderRadius: '16px', border: 'none', shadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                    />
                    <Area type="monotone" dataKey="weight" stroke="#F29F05" strokeWidth={4} fillOpacity={1} fill="url(#colorWeight)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="bg-white p-8 rounded-[40px] border border-zinc-100 shadow-sm">
              <div className="flex justify-between items-center mb-8">
                <h3 className="text-xl font-bold italic uppercase tracking-tight">{currentWorkout.name}</h3>
                <div className="flex items-center gap-2 text-xs font-bold text-zinc-400 uppercase tracking-widest">
                  <Clock size={14} /> 45-60 Min
                </div>
              </div>
              <div className="space-y-4">
                {(currentWorkout.days?.[0]?.exercises || []).map((ex: any, i: number) => (
                  <div key={i} className={`flex items-center justify-between p-6 border rounded-3xl transition-all group ${
                    ex.completed ? 'bg-zinc-50 border-zinc-100' : 'bg-white border-zinc-200 hover:border-primary/30'
                  }`}>
                    <div className="flex items-center gap-5">
                      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-bold text-lg rotate-3 group-hover:rotate-0 transition-transform ${
                        ex.completed ? 'bg-emerald-500/10 text-emerald-500' : 'bg-primary/10 text-primary'
                      }`}>
                        {ex.completed ? <CheckCircle2 size={24} /> : i + 1}
                      </div>
                      <div>
                        <p className={`font-bold ${ex.completed ? 'text-zinc-400 line-through' : 'text-zinc-900'}`}>{ex.name}</p>
                        <p className="text-xs text-zinc-500 font-bold uppercase tracking-widest mt-1">{ex.sets} • {ex.reps}</p>
                      </div>
                    </div>
                    {!ex.completed && (
                      <button className="px-6 py-2 bg-black text-white text-xs font-bold rounded-xl hover:bg-primary hover:text-black transition-all">Log Set</button>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white p-8 rounded-[40px] border border-zinc-100 shadow-sm">
              <h3 className="text-xl font-bold mb-8 italic uppercase tracking-tight">Personal Training Sessions</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  { date: 'Tomorrow', time: '05:00 PM', trainer: 'Trainer Mike', focus: 'Leg Day' },
                  { date: 'Friday', time: '06:00 PM', trainer: 'Trainer Mike', focus: 'Full Body' },
                ].map((s, i) => (
                  <div key={i} className="p-6 bg-zinc-900 text-white rounded-3xl relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-24 h-24 bg-primary/10 blur-2xl rounded-full" />
                    <div className="relative z-10">
                      <div className="flex justify-between items-start mb-4">
                        <div className="p-3 bg-white/10 rounded-2xl text-primary">
                          <Calendar size={20} />
                        </div>
                        <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">{s.date}</span>
                      </div>
                      <p className="text-lg font-bold italic uppercase tracking-tight">{s.focus}</p>
                      <p className="text-sm text-zinc-400 mt-1">{s.trainer} • {s.time}</p>
                      <button className="w-full mt-6 py-3 bg-white/10 hover:bg-primary hover:text-black text-white text-xs font-bold rounded-xl transition-all uppercase tracking-widest">Reschedule</button>
                    </div>
                  </div>
                ))}
                <button 
                  onClick={() => setShowPTBooking(true)}
                  className="p-6 border-2 border-dashed border-zinc-200 rounded-3xl flex flex-col items-center justify-center gap-3 text-zinc-400 hover:border-primary hover:text-primary transition-all group"
                >
                  <div className="w-12 h-12 bg-zinc-50 rounded-2xl flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                    <Plus size={24} />
                  </div>
                  <span className="text-sm font-bold uppercase tracking-widest">Book New Session</span>
                </button>
              </div>
            </div>
          </div>

          <div className="space-y-8">
            <div className="bg-white p-8 rounded-[40px] border border-zinc-100 shadow-sm">
              <h3 className="text-xl font-bold mb-8 italic uppercase tracking-tight">AI Nutrition Plan</h3>
              <div className="space-y-4">
                {(currentDiet.days?.[0]?.meals || []).map((m: any, i: number) => (
                  <div key={i} className="p-6 bg-zinc-50 rounded-3xl border border-zinc-100 hover:border-primary/30 transition-all group">
                    <div className="flex justify-between items-start mb-2">
                      <p className="text-xs font-bold text-primary uppercase tracking-[0.2em]">{m.meal || m.time}</p>
                      <p className="text-[10px] text-zinc-400 font-bold uppercase tracking-widest">{m.time}</p>
                    </div>
                    <p className="text-sm font-bold text-zinc-900">{m.items}</p>
                    <div className="flex items-center gap-2 mt-4 text-[10px] font-bold text-zinc-400 uppercase tracking-widest">
                      <Activity size={12} className="text-primary" /> {m.calories || 'N/A'}
                    </div>
                  </div>
                ))}
              </div>
              <button className="w-full mt-8 py-4 bg-black text-white font-bold rounded-2xl text-sm hover:bg-primary hover:text-black transition-all flex items-center justify-center gap-2 italic uppercase tracking-tight">
                <Sparkles size={18} /> Regenerate with AI
              </button>
            </div>

            <div className="bg-zinc-900 p-8 rounded-[40px] text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 blur-3xl rounded-full" />
              <h3 className="text-lg font-bold mb-6 flex items-center gap-2 italic uppercase tracking-tight"><Target className="text-primary" size={20} /> Monthly Goals</h3>
              <div className="space-y-6">
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-xs font-bold uppercase tracking-widest text-zinc-400">Weight Goal</span>
                    <span className="text-xs font-bold text-primary">72/70 kg</span>
                  </div>
                  <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full bg-primary w-[80%]" />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-xs font-bold uppercase tracking-widest text-zinc-400">Workouts</span>
                    <span className="text-xs font-bold text-primary">15/20</span>
                  </div>
                  <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full bg-primary w-[75%]" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-8 pb-20">
      <AIAssistant />
      
      {user.role === 'SUPER_ADMIN' && renderSuperAdminDashboard()}
      {user.role === 'GYM_ADMIN' && renderGymAdminDashboard()}
      {user.role === 'TRAINER' && renderTrainerDashboard()}
      {user.role === 'MEMBER' && renderMemberDashboard()}

      <AnimatePresence>
        {showQRCode && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] flex items-center justify-center p-6 bg-black/80 backdrop-blur-md"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              className="bg-white p-10 rounded-[50px] shadow-2xl text-center space-y-8 relative"
            >
              <button 
                onClick={() => setShowQRCode(false)}
                className="absolute top-6 right-6 p-2 bg-zinc-100 rounded-full"
              >
                <X size={20} />
              </button>
              <div className="p-6 bg-zinc-50 rounded-[40px] inline-block">
                <QRCodeSVG value={user?.uid || ''} size={200} />
              </div>
              <div>
                <h3 className="text-2xl font-bold italic uppercase tracking-tight">{user?.displayName}</h3>
                <p className="text-zinc-500 text-xs font-bold uppercase tracking-widest mt-2">Member ID: {user?.uid?.slice(0, 8).toUpperCase()}</p>
              </div>
              <p className="text-sm text-zinc-400">Scan this code at the gym entrance for quick check-in.</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
