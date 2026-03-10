import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../lib/firebase';
import { useNavigate } from 'react-router-dom';
import { Dumbbell, Mail, Lock, AlertCircle, ArrowRight, ShieldCheck, UserCircle, UserCog, Users, ArrowLeft } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { motion } from 'motion/react';

const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const [error, setError] = React.useState<string | null>(null);
  const [loading, setLoading] = React.useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
  });

  const { loginAsDemo, isFirebaseConfigured } = useAuth();

  const onSubmit = async (data: LoginFormValues) => {
    setLoading(true);
    setError(null);
    try {
      await signInWithEmailAndPassword(auth, data.email, data.password);
      navigate('/dashboard');
    } catch (err: any) {
      setError('Firebase not configured or invalid credentials. Try Demo Login below.');
    } finally {
      setLoading(false);
    }
  };

  const handleDemoLogin = (role: any) => {
    loginAsDemo(role);
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen flex items-stretch bg-black overflow-hidden">
      {/* Left Side: Visual */}
      <div className="hidden lg:flex lg:w-1/2 relative">
        <img 
          src="https://images.unsplash.com/photo-1593079831268-3381b0db4a77?q=80&w=2069&auto=format&fit=crop" 
          alt="Gym Training" 
          className="absolute inset-0 w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/40 to-transparent" />
        
        <div className="relative z-10 p-16 flex flex-col justify-between w-full">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center shadow-2xl shadow-primary/20 rotate-3">
              <Dumbbell className="text-black" size={28} />
            </div>
            <span className="text-2xl font-bold tracking-tight italic uppercase text-white">Jaipur <span className="text-primary">Fitness</span> <span className="text-white">Iconic</span></span>
          </div>

          <div className="max-w-md">
            <h2 className="text-5xl font-bold text-white mb-6 leading-tight">
              THE FUTURE OF <br />
              <span className="text-primary italic">GYM MANAGEMENT</span>
            </h2>
            <p className="text-zinc-400 text-lg leading-relaxed">
              Join the elite circle of gym owners in Jaipur who are scaling their business with Jaipur Fitness Iconic.
            </p>
          </div>

          <div className="flex items-center gap-4 text-zinc-500 text-sm font-medium">
            <span className="flex items-center gap-2"><ShieldCheck size={16} className="text-primary" /> Multi-tenant Security</span>
            <span className="w-1 h-1 bg-zinc-800 rounded-full" />
            <span>Cloud Infrastructure</span>
          </div>
        </div>
      </div>

      {/* Right Side: Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 md:p-16 relative">
        <button 
          onClick={() => navigate('/')}
          className="absolute top-8 left-8 flex items-center gap-2 text-zinc-500 hover:text-primary transition-colors font-bold uppercase tracking-widest text-xs group"
        >
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" /> Back to Home
        </button>

        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 blur-[100px] rounded-full" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-zinc-800/20 blur-[100px] rounded-full" />

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md relative z-10"
        >
          <div className="mb-10">
            <h1 className="text-3xl font-bold text-white mb-2 italic uppercase tracking-tight">Welcome <span className="text-primary">Back</span></h1>
            <p className="text-zinc-500 font-medium">Enter your credentials to access your workspace.</p>
          </div>

          {!isFirebaseConfigured && (
            <div className="mb-8 p-4 bg-primary/10 border border-primary/20 rounded-2xl flex items-start gap-3">
              <AlertCircle className="text-primary shrink-0 mt-0.5" size={18} />
              <div>
                <p className="text-sm font-bold text-primary">Demo Mode Active</p>
                <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
                  Firebase is not configured. You can use the quick access buttons below to explore the platform.
                </p>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <div>
              <label className="block text-xs font-bold text-zinc-500 uppercase tracking-widest mb-2 ml-1">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" size={18} />
                <input
                  {...register('email')}
                  type="email"
                  className="w-full bg-zinc-900 border border-zinc-800 text-white pl-12 pr-4 py-3.5 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/50 transition-all font-medium"
                  placeholder="admin@jaipurfitness.com"
                />
              </div>
              {errors.email && <p className="mt-1 text-xs text-red-500 ml-1 font-bold">{errors.email.message}</p>}
            </div>

            <div>
              <label className="block text-xs font-bold text-zinc-500 uppercase tracking-widest mb-2 ml-1">Password</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" size={18} />
                <input
                  {...register('password')}
                  type="password"
                  className="w-full bg-zinc-900 border border-zinc-800 text-white pl-12 pr-4 py-3.5 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/50 transition-all font-medium"
                  placeholder="••••••••"
                />
              </div>
              {errors.password && <p className="mt-1 text-xs text-red-500 ml-1 font-bold">{errors.password.message}</p>}
            </div>

            {error && (
              <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-xl flex items-center gap-2 text-red-500 text-sm font-bold">
                <AlertCircle size={16} /> {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading || !isFirebaseConfigured}
              className="w-full bg-primary hover:bg-primary-400 disabled:opacity-50 disabled:hover:bg-primary text-black font-bold py-4 rounded-2xl transition-all shadow-xl shadow-primary/10 flex items-center justify-center gap-2 group italic uppercase tracking-widest"
            >
              {loading ? 'Signing in...' : 'Sign In'} <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </form>

          <div className="mt-12">
            <div className="relative mb-8">
              <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-zinc-800"></div></div>
              <div className="relative flex justify-center text-xs uppercase tracking-widest font-bold"><span className="bg-black px-4 text-zinc-600">Quick Demo Access</span></div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <button 
                onClick={() => handleDemoLogin('SUPER_ADMIN')}
                className="flex items-center gap-3 p-4 bg-zinc-900 border border-zinc-800 rounded-2xl hover:border-primary/50 hover:bg-zinc-800 transition-all group"
              >
                <div className="w-10 h-10 bg-zinc-800 rounded-xl flex items-center justify-center text-zinc-400 group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                  <UserCog size={20} />
                </div>
                <div className="text-left">
                  <p className="text-xs font-bold text-white italic uppercase tracking-tight">Super Admin</p>
                  <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest">Platform</p>
                </div>
              </button>
              <button 
                onClick={() => handleDemoLogin('GYM_ADMIN')}
                className="flex items-center gap-3 p-4 bg-zinc-900 border border-zinc-800 rounded-2xl hover:border-primary/50 hover:bg-zinc-800 transition-all group"
              >
                <div className="w-10 h-10 bg-zinc-800 rounded-xl flex items-center justify-center text-zinc-400 group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                  <ShieldCheck size={20} />
                </div>
                <div className="text-left">
                  <p className="text-xs font-bold text-white italic uppercase tracking-tight">Gym Admin</p>
                  <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest">Jaipur Fitness</p>
                </div>
              </button>
              <button 
                onClick={() => handleDemoLogin('TRAINER')}
                className="flex items-center gap-3 p-4 bg-zinc-900 border border-zinc-800 rounded-2xl hover:border-primary/50 hover:bg-zinc-800 transition-all group"
              >
                <div className="w-10 h-10 bg-zinc-800 rounded-xl flex items-center justify-center text-zinc-400 group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                  <Users size={20} />
                </div>
                <div className="text-left">
                  <p className="text-xs font-bold text-white italic uppercase tracking-tight">Trainer</p>
                  <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest">Coach Mike</p>
                </div>
              </button>
              <button 
                onClick={() => handleDemoLogin('MEMBER')}
                className="flex items-center gap-3 p-4 bg-zinc-900 border border-zinc-800 rounded-2xl hover:border-primary/50 hover:bg-zinc-800 transition-all group"
              >
                <div className="w-10 h-10 bg-zinc-800 rounded-xl flex items-center justify-center text-zinc-400 group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                  <UserCircle size={20} />
                </div>
                <div className="text-left">
                  <p className="text-xs font-bold text-white italic uppercase tracking-tight">Member</p>
                  <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest">John Doe</p>
                </div>
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
