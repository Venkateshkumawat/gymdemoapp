import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'motion/react';
import { Dumbbell, Users, TrendingUp, Shield, ArrowRight, Star, Play, MapPin, CheckCircle2, Zap, Globe, Heart, Menu, X } from 'lucide-react';
import { AnimatePresence } from 'motion/react';

export const LandingPage: React.FC = () => {
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const { scrollYProgress } = useScroll();
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

  const features = [
    {
      icon: <Users className="text-primary" size={24} />,
      title: 'Member Management',
      description: 'Effortlessly track memberships, attendance, and progress with our intuitive dashboard.'
    },
    {
      icon: <TrendingUp className="text-primary" size={24} />,
      title: 'Revenue Analytics',
      description: 'Get deep insights into your gym\'s financial health with automated payment tracking.'
    },
    {
      icon: <Shield className="text-primary" size={24} />,
      title: 'Role-Based Access',
      description: 'Securely manage permissions for owners, trainers, and members in one unified system.'
    }
  ];

  const plans = [
    {
      name: 'Starter',
      price: '2,499',
      description: 'Perfect for small boutique studios',
      features: ['Up to 100 Members', 'Basic Analytics', 'Attendance Tracking', 'Email Support']
    },
    {
      name: 'Professional',
      price: '5,999',
      description: 'Ideal for growing fitness centers',
      features: ['Unlimited Members', 'Advanced Analytics', 'Trainer Management', 'Priority Support', 'Custom Branding'],
      popular: true
    },
    {
      name: 'Enterprise',
      price: '12,999',
      description: 'For multi-location gym chains',
      features: ['Multi-Gym Support', 'Dedicated Account Manager', 'API Access', 'Custom Integrations', '24/7 Phone Support']
    }
  ];

  const testimonials = [
    {
      name: 'Rajesh Sharma',
      role: 'Owner, Jaipur Iron Gym',
      content: 'Jaipur Fitness Iconic transformed how we manage our 500+ members. The automation is a lifesaver.',
      avatar: 'https://picsum.photos/seed/rajesh/100/100'
    },
    {
      name: 'Priya Verma',
      role: 'Head Coach, FitLife Studio',
      content: 'The trainer dashboard makes it so easy to track client progress and schedules. Highly recommended!',
      avatar: 'https://picsum.photos/seed/priya/100/100'
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white selection:bg-primary selection:text-black font-sans">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-black/80 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-lg shadow-primary/20 rotate-3">
              <Dumbbell className="text-black" size={24} />
            </div>
            <span className="text-xl font-bold tracking-tight italic uppercase">Jaipur <span className="text-primary">Fitness</span> <span className="hidden sm:inline">Iconic</span></span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-xs font-bold uppercase tracking-widest text-zinc-400">
            <a href="#home" className="hover:text-primary transition-colors">Home</a>
            <a href="#about" className="hover:text-primary transition-colors">About</a>
            <a href="#classes" className="hover:text-primary transition-colors">Classes</a>
            <a href="#contact" className="hover:text-primary transition-colors">Contact</a>
            <a href="#enquiry" className="hover:text-primary transition-colors">Enquiry</a>
          </div>
          <div className="flex items-center gap-4">
            <button 
              onClick={() => navigate('/login')}
              className="hidden sm:block bg-primary hover:bg-primary-400 text-black px-6 py-2.5 rounded-full font-bold transition-all shadow-lg shadow-primary/10 uppercase text-xs tracking-widest"
            >
              Sign In
            </button>
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden text-white p-2 bg-white/5 rounded-xl border border-white/10"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-zinc-950 border-b border-white/5 overflow-hidden"
            >
              <div className="px-6 py-8 flex flex-col gap-6">
                <a href="#home" onClick={() => setIsMenuOpen(false)} className="text-lg font-bold uppercase tracking-widest text-zinc-400 hover:text-primary">Home</a>
                <a href="#about" onClick={() => setIsMenuOpen(false)} className="text-lg font-bold uppercase tracking-widest text-zinc-400 hover:text-primary">About</a>
                <a href="#classes" onClick={() => setIsMenuOpen(false)} className="text-lg font-bold uppercase tracking-widest text-zinc-400 hover:text-primary">Classes</a>
                <a href="#contact" onClick={() => setIsMenuOpen(false)} className="text-lg font-bold uppercase tracking-widest text-zinc-400 hover:text-primary">Contact</a>
                <a href="#enquiry" onClick={() => setIsMenuOpen(false)} className="text-lg font-bold uppercase tracking-widest text-zinc-400 hover:text-primary">Enquiry</a>
                <button 
                  onClick={() => { navigate('/login'); setIsMenuOpen(false); }}
                  className="w-full bg-primary text-black py-4 rounded-2xl font-bold uppercase tracking-widest text-sm"
                >
                  Sign In
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
        <motion.div 
          style={{ scale }}
          className="absolute inset-0 z-0"
        >
          <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-primary/20 blur-[120px] rounded-full" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-zinc-800/50 blur-[120px] rounded-full" />
        </motion.div>

        <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-full text-primary text-[10px] font-bold uppercase tracking-[0.2em]">
                <Zap size={14} fill="currentColor" />
                The #1 Gym Management Software in Rajasthan
              </div>
              <h1 className="text-5xl sm:text-7xl md:text-9xl font-bold leading-[0.85] tracking-tighter uppercase">
                ELEVATE <br />
                YOUR <span className="text-primary italic">GYM</span>
              </h1>
              <p className="text-zinc-400 text-lg max-w-lg leading-relaxed font-medium">
                Jaipur Fitness Iconic provides the ultimate toolkit for gym owners to automate operations, engage members, and scale revenue.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <button 
                  onClick={() => navigate('/login')}
                  className="bg-primary hover:bg-primary-400 text-black px-10 py-5 rounded-2xl font-bold text-lg transition-all shadow-xl shadow-primary/20 flex items-center justify-center gap-2 group uppercase tracking-widest"
                >
                  Get Started Now <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </button>
                <button className="bg-white/5 hover:bg-white/10 border border-white/10 px-10 py-5 rounded-2xl font-bold text-lg transition-all flex items-center justify-center gap-2 uppercase tracking-widest">
                  <Play size={20} fill="currentColor" /> Watch Demo
                </button>
              </div>
              <div className="flex items-center gap-6 pt-8">
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4].map(i => (
                    <img 
                      key={i}
                      src={`https://picsum.photos/seed/user${i}/100/100`} 
                      className="w-12 h-12 rounded-full border-2 border-black"
                      referrerPolicy="no-referrer"
                    />
                  ))}
                </div>
                <p className="text-xs font-bold uppercase tracking-widest text-zinc-500">
                  Trusted by <span className="text-white">500+</span> gym owners in Jaipur
                </p>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ delay: 0.2, duration: 1 }}
              className="relative"
            >
              <div className="relative rounded-[60px] overflow-hidden border border-white/10 shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop" 
                  alt="Gym Interior" 
                  className="w-full aspect-[4/5] object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
                
                {/* Floating Stats Card */}
                <motion.div 
                  initial={{ y: 50, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 1, duration: 0.8 }}
                  className="absolute bottom-10 left-10 right-10 bg-black/60 backdrop-blur-2xl border border-white/10 p-8 rounded-[40px]"
                >
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center">
                        <TrendingUp className="text-black" size={24} />
                      </div>
                      <div>
                        <p className="text-[10px] text-zinc-400 font-bold uppercase tracking-[0.2em]">Monthly Growth</p>
                        <p className="text-2xl font-bold text-white italic">+24%</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-[10px] text-zinc-400 font-bold uppercase tracking-[0.2em]">Active Members</p>
                      <p className="text-2xl font-bold text-primary italic">1,248</p>
                    </div>
                  </div>
                  <div className="w-full bg-white/10 h-2 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: '75%' }}
                      transition={{ delay: 1.5, duration: 1.5 }}
                      className="bg-primary h-full" 
                    />
                  </div>
                </motion.div>
              </div>

              {/* Decorative Elements */}
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary/20 blur-[80px] rounded-full" />
              <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-zinc-800/50 blur-[80px] rounded-full" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-32 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="relative rounded-[60px] overflow-hidden border border-white/10">
                <img 
                  src="https://images.unsplash.com/photo-1571902943202-507ec2618e8f?q=80&w=1975&auto=format&fit=crop" 
                  alt="About Jaipur Fitness" 
                  className="w-full aspect-square object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-primary/20 mix-blend-overlay" />
              </div>
              <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-primary/10 blur-[100px] rounded-full" />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full text-primary text-[10px] font-bold uppercase tracking-[0.2em]">
                About Us
              </div>
              <h2 className="text-5xl md:text-7xl font-bold uppercase tracking-tighter">WE ARE <span className="text-primary italic">ICONIC</span></h2>
              <p className="text-zinc-400 text-lg leading-relaxed font-medium">
                Jaipur Fitness Iconic is more than just a gym; it's a movement. Founded in the heart of Jaipur, we've built a sanctuary for those who demand excellence from themselves. Our mission is to provide world-class facilities and expert guidance to help you unlock your true potential.
              </p>
              <div className="grid grid-cols-2 gap-8">
                <div>
                  <h4 className="text-primary text-3xl font-bold italic mb-2">10+</h4>
                  <p className="text-xs font-bold uppercase tracking-widest text-zinc-500">Years Excellence</p>
                </div>
                <div>
                  <h4 className="text-primary text-3xl font-bold italic mb-2">25+</h4>
                  <p className="text-xs font-bold uppercase tracking-widest text-zinc-500">Expert Trainers</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Classes Section */}
      <section id="classes" className="py-32 bg-zinc-950">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-24">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full text-primary text-[10px] font-bold uppercase tracking-[0.2em] mb-6">
              Our Classes
            </div>
            <h2 className="text-5xl md:text-7xl font-bold uppercase tracking-tighter">TRAIN LIKE A <span className="text-primary italic">PRO</span></h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: 'Body Building', img: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?q=80&w=2070&auto=format&fit=crop' },
              { title: 'Crossfit', img: 'https://images.unsplash.com/photo-1534367507873-d2d7e24c797f?q=80&w=2070&auto=format&fit=crop' },
              { title: 'Yoga & Pilates', img: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=2040&auto=format&fit=crop' }
            ].map((cls, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group relative h-[500px] rounded-[50px] overflow-hidden border border-white/5"
              >
                <img src={cls.img} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" referrerPolicy="no-referrer" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                <div className="absolute bottom-10 left-10">
                  <h3 className="text-3xl font-bold italic uppercase tracking-tight text-white mb-2">{cls.title}</h3>
                  <button className="text-primary text-xs font-bold uppercase tracking-widest flex items-center gap-2 group-hover:gap-4 transition-all">
                    Learn More <ArrowRight size={16} />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-32 bg-zinc-950 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-24">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full text-primary text-[10px] font-bold uppercase tracking-[0.2em] mb-6"
            >
              Features
            </motion.div>
            <h2 className="text-5xl md:text-7xl font-bold mb-8 uppercase tracking-tighter">Everything you need to <br /><span className="text-primary italic">Run Your Gym</span></h2>
            <p className="text-zinc-400 text-lg font-medium">Powerful features designed specifically for the modern fitness industry.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-zinc-900/50 border border-white/5 p-8 sm:p-12 rounded-[50px] hover:border-primary/30 transition-all group relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 blur-3xl rounded-full -mr-16 -mt-16 group-hover:bg-primary/10 transition-colors" />
                <div className="w-16 h-16 bg-zinc-800 rounded-3xl flex items-center justify-center mb-10 group-hover:bg-primary group-hover:text-black transition-all rotate-3 group-hover:rotate-0">
                  {feature.icon}
                </div>
                <h3 className="text-3xl font-bold mb-4 italic uppercase tracking-tight">{feature.title}</h3>
                <p className="text-zinc-500 leading-relaxed font-medium">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-32 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-24">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full text-primary text-[10px] font-bold uppercase tracking-[0.2em] mb-6"
            >
              Pricing
            </motion.div>
            <h2 className="text-5xl md:text-7xl font-bold mb-8 uppercase tracking-tighter">Choose Your <span className="text-primary italic">Growth Plan</span></h2>
            <p className="text-zinc-400 text-lg font-medium">Transparent pricing for gyms of all sizes.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {plans.map((plan, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`p-8 sm:p-12 rounded-[50px] border flex flex-col relative overflow-hidden ${
                  plan.popular ? 'bg-primary text-black border-primary' : 'bg-zinc-900/50 border-white/5 text-white'
                }`}
              >
                {plan.popular && (
                  <div className="absolute top-8 right-[-35px] bg-black text-white text-[10px] font-bold uppercase tracking-widest py-2 px-12 rotate-45">
                    Most Popular
                  </div>
                )}
                <h3 className="text-3xl font-bold mb-2 italic uppercase tracking-tight">{plan.name}</h3>
                <p className={`text-sm font-medium mb-10 ${plan.popular ? 'text-black/60' : 'text-zinc-500'}`}>{plan.description}</p>
                <div className="mb-10">
                  <span className="text-6xl font-bold italic tracking-tighter">₹{plan.price}</span>
                  <span className={`text-xs font-bold uppercase tracking-widest ml-2 ${plan.popular ? 'text-black/60' : 'text-zinc-500'}`}>/ Month</span>
                </div>
                <ul className="space-y-4 mb-12 flex-1">
                  {plan.features.map((feature, j) => (
                    <li key={j} className="flex items-center gap-3 font-bold text-sm">
                      <CheckCircle2 size={18} className={plan.popular ? 'text-black' : 'text-primary'} />
                      {feature}
                    </li>
                  ))}
                </ul>
                <button className={`w-full py-5 rounded-2xl font-bold uppercase tracking-widest text-sm transition-all ${
                  plan.popular ? 'bg-black text-white hover:bg-zinc-800' : 'bg-primary text-black hover:bg-primary-400'
                }`}>
                  Choose {plan.name}
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-32 bg-zinc-950">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full text-primary text-[10px] font-bold uppercase tracking-[0.2em] mb-6"
              >
                Testimonials
              </motion.div>
              <h2 className="text-5xl md:text-7xl font-bold mb-8 uppercase tracking-tighter">Success Stories from <br /><span className="text-primary italic">Jaipur Owners</span></h2>
              <p className="text-zinc-400 text-lg font-medium leading-relaxed mb-12">
                Join hundreds of gym owners who have scaled their business using our platform.
              </p>
              <div className="flex items-center gap-12">
                <div>
                  <p className="text-5xl font-bold text-white mb-2">500+</p>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">Active Gyms</p>
                </div>
                <div className="w-px h-12 bg-white/10" />
                <div>
                  <p className="text-5xl font-bold text-white mb-2">50k+</p>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">Happy Members</p>
                </div>
              </div>
            </div>
            <div className="space-y-8">
              {testimonials.map((t, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.2 }}
                  className="bg-zinc-900 border border-white/5 p-8 sm:p-10 rounded-[40px] relative"
                >
                  <div className="absolute -top-6 -left-6 w-12 h-12 bg-primary rounded-2xl flex items-center justify-center text-black shadow-xl shadow-primary/20">
                    <Heart size={24} fill="currentColor" />
                  </div>
                  <p className="text-xl font-medium text-zinc-300 italic leading-relaxed mb-8">"{t.content}"</p>
                  <div className="flex items-center gap-4">
                    <img src={t.avatar} className="w-14 h-14 rounded-2xl object-cover border border-white/10" referrerPolicy="no-referrer" />
                    <div>
                      <p className="font-bold text-white uppercase tracking-tight italic">{t.name}</p>
                      <p className="text-xs font-bold text-primary uppercase tracking-widest">{t.role}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Enquiry Section */}
      <section id="enquiry" className="py-32 bg-zinc-950 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full text-primary text-[10px] font-bold uppercase tracking-[0.2em] mb-6">
                Enquiry
              </div>
              <h2 className="text-5xl md:text-7xl font-bold mb-8 uppercase tracking-tighter">HAVE A <span className="text-primary italic">QUESTION?</span></h2>
              <p className="text-zinc-400 text-lg font-medium leading-relaxed mb-12">
                Fill out the form and our team will get back to you within 24 hours. Start your fitness journey today!
              </p>
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-zinc-900 rounded-2xl flex items-center justify-center border border-white/5">
                    <CheckCircle2 className="text-primary" size={24} />
                  </div>
                  <p className="text-sm font-bold uppercase tracking-widest text-white">Free Consultation</p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-zinc-900 rounded-2xl flex items-center justify-center border border-white/5">
                    <CheckCircle2 className="text-primary" size={24} />
                  </div>
                  <p className="text-sm font-bold uppercase tracking-widest text-white">Personalized Training Plans</p>
                </div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-zinc-900 border border-white/5 p-8 sm:p-12 rounded-[50px] shadow-2xl"
            >
              <form className="space-y-6">
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 ml-1">Full Name</label>
                    <input type="text" className="w-full bg-black border border-white/10 rounded-2xl px-6 py-4 text-sm focus:outline-none focus:border-primary/50 transition-colors" placeholder="John Doe" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 ml-1">Phone Number</label>
                    <input type="tel" className="w-full bg-black border border-white/10 rounded-2xl px-6 py-4 text-sm focus:outline-none focus:border-primary/50 transition-colors" placeholder="+91 00000 00000" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 ml-1">Email Address</label>
                  <input type="email" className="w-full bg-black border border-white/10 rounded-2xl px-6 py-4 text-sm focus:outline-none focus:border-primary/50 transition-colors" placeholder="john@example.com" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 ml-1">Message</label>
                  <textarea rows={4} className="w-full bg-black border border-white/10 rounded-2xl px-6 py-4 text-sm focus:outline-none focus:border-primary/50 transition-colors resize-none" placeholder="How can we help you?"></textarea>
                </div>
                <button className="w-full bg-primary text-black py-5 rounded-2xl font-bold uppercase tracking-widest text-sm hover:bg-primary-400 transition-all shadow-xl shadow-primary/20">
                  Send Message
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-primary p-10 sm:p-16 md:p-24 rounded-[50px] sm:rounded-[80px] text-black text-center relative overflow-hidden shadow-2xl shadow-primary/20"
          >
            <div className="absolute top-0 right-0 w-96 h-96 bg-white/20 blur-[120px] rounded-full" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-black/5 blur-[120px] rounded-full" />
            <div className="relative z-10">
              <h2 className="text-6xl md:text-8xl font-bold mb-10 leading-[0.9] uppercase tracking-tighter">READY TO JOIN THE <br /> <span className="italic">ICONIC REVOLUTION?</span></h2>
              <div className="flex flex-col sm:flex-row gap-6 justify-center">
                <button 
                  onClick={() => navigate('/login')}
                  className="bg-black text-white px-12 py-6 rounded-3xl font-bold text-xl hover:bg-zinc-800 transition-all shadow-2xl uppercase tracking-widest"
                >
                  Start Free Trial
                </button>
                <button className="bg-white/20 backdrop-blur-md border border-black/10 text-black px-12 py-6 rounded-3xl font-bold text-xl hover:bg-white/30 transition-all uppercase tracking-widest">
                  Contact Sales
                </button>
              </div>
              <p className="mt-10 text-black/60 font-bold uppercase tracking-widest text-xs">No credit card required • 14-day free trial</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="py-32 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-16 mb-24">
            <div className="col-span-2">
              <div className="flex items-center gap-3 mb-10">
                <div className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center shadow-xl shadow-primary/20 rotate-3">
                  <Dumbbell className="text-black" size={28} />
                </div>
                <span className="text-2xl font-bold tracking-tight italic uppercase">Jaipur <span className="text-primary">Fitness</span> <span className="text-white">Iconic</span></span>
              </div>
              <p className="text-zinc-500 max-w-sm leading-relaxed font-medium text-lg mb-8">
                The most advanced gym management ecosystem in Jaipur. Built for performance, designed for growth.
              </p>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <MapPin className="text-primary shrink-0 mt-1" size={20} />
                  <p className="text-zinc-400 text-sm font-medium">
                    First Floor, 9 Dukan, Plot no. C-1, Kalwar Rd, Chandra Nagar, Jhotwara, Jaipur, Rajasthan 302012
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <Globe className="text-primary shrink-0" size={20} />
                  <p className="text-zinc-400 text-sm font-medium">099299 15899</p>
                </div>
              </div>
              <div className="flex gap-4 mt-10">
                <div className="w-12 h-12 bg-zinc-900 rounded-2xl flex items-center justify-center border border-white/5 hover:border-primary/50 transition-colors cursor-pointer group">
                  <Globe size={20} className="text-zinc-500 group-hover:text-primary transition-colors" />
                </div>
                <div className="w-12 h-12 bg-zinc-900 rounded-2xl flex items-center justify-center border border-white/5 hover:border-primary/50 transition-colors cursor-pointer group">
                  <Heart size={20} className="text-zinc-500 group-hover:text-primary transition-colors" />
                </div>
              </div>
            </div>
            <div>
              <h4 className="font-bold mb-8 uppercase tracking-[0.2em] text-xs text-zinc-400">Company</h4>
              <ul className="space-y-5 text-zinc-500 font-bold text-sm uppercase tracking-widest">
                <li><a href="#" className="hover:text-primary transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Press</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-8 uppercase tracking-[0.2em] text-xs text-zinc-400">Legal</h4>
              <ul className="space-y-5 text-zinc-500 font-bold text-sm uppercase tracking-widest">
                <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Cookie Policy</a></li>
              </ul>
            </div>
          </div>
          <div className="flex flex-col md:flex-row justify-between items-center pt-16 border-t border-white/5 gap-8">
            <p className="text-zinc-600 text-sm font-bold uppercase tracking-widest">© 2026 Jaipur Fitness Iconic. All rights reserved.</p>
            <div className="flex items-center gap-4 text-zinc-400">
              <div className="flex items-center gap-3 px-6 py-3 bg-white/5 rounded-2xl border border-white/10">
                <MapPin size={18} className="text-primary" />
                <span className="text-xs font-bold uppercase tracking-widest">Jhotwara, Jaipur</span>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};
