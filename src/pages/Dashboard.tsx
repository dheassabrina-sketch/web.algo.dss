import React from 'react';
import { motion } from 'motion/react';
import { 
  Trophy, 
  BookOpen, 
  Clock, 
  Download, 
  Play, 
  FileText, 
  TrendingUp,
  LayoutDashboard
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { COURSES, RESOURCE_TEMPLATES } from '../constants/constants';
import { Link } from 'react-router-dom';

export const Dashboard = () => {
  const { user } = useAuth();
  
  // For demo: pretend user is enrolled in first 2 courses
  const enrolledCourses = COURSES.slice(0, 2);

  return (
    <div className="min-h-screen bg-slate-50/50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <header className="mb-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h1 className="text-4xl font-black mb-2 flex items-center gap-3">
              <LayoutDashboard className="w-10 h-10 text-brand-600" />
              Locker Saya
            </h1>
            <p className="text-slate-500 font-medium">Selamat datang kembali, <span className="text-brand-600 font-bold">{user?.name}</span>! Siap untuk belajar lagi?</p>
          </div>
          <div className="flex gap-4">
            <Link to="/courses" className="btn-primary flex items-center gap-2">
              <BookOpen className="w-5 h-5" /> Jelajahi Kursus
            </Link>
          </div>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {[
            { icon: Trophy, label: 'Kursus Selesai', value: '2', color: 'bg-yellow-50 text-yellow-600' },
            { icon: Clock, label: 'Jam Belajar', value: '14.5', color: 'bg-brand-50 text-brand-600' },
            { icon: TrendingUp, label: 'Skor Proyek', value: '92%', color: 'bg-green-50 text-green-600' },
          ].map((stat, i) => (
            <div key={i} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex items-center gap-5">
              <div className={cn("p-4 rounded-2xl", stat.color)}>
                <stat.icon className="w-8 h-8" />
              </div>
              <div>
                <div className="text-2xl font-black text-slate-800">{stat.value}</div>
                <div className="text-sm text-slate-500 font-bold uppercase tracking-wider">{stat.label}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Active Courses */}
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold mb-8 flex items-center gap-3 text-slate-800">
              <span className="w-2 h-8 bg-brand-600 rounded-full" />
              Melanjutkan Kursus
            </h2>
            <div className="space-y-6">
              {enrolledCourses.map((course) => (
                <div key={course.id} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex flex-col md:flex-row gap-6 group hover:shadow-xl hover:border-brand-100 transition-all">
                  <div className="w-full md:w-48 h-32 rounded-2xl overflow-hidden relative shadow-md">
                    <img src={course.thumbnail} className="w-full h-full object-cover transition-transform group-hover:scale-110" alt={course.title} />
                    <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                       <Play className="w-10 h-10 text-white fill-current" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[10px] font-black text-brand-600 uppercase tracking-[0.2em]">{course.category}</span>
                      <span className="text-xs font-bold text-slate-400">Terakhir: 2 hari lalu</span>
                    </div>
                    <h3 className="text-xl font-bold mb-4">{course.title}</h3>
                    <div className="space-y-2">
                      <div className="flex justify-between text-xs font-bold text-slate-500">
                        <span>Progres Belajar</span>
                        <span>45%</span>
                      </div>
                      <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                        <div className="h-full bg-brand-600 rounded-full" style={{ width: '45%' }} />
                      </div>
                    </div>
                  </div>
                  <div className="md:self-center">
                    <Link to={`/lesson/${course.id}`} className="btn-secondary whitespace-nowrap">Lanjutkan</Link>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Resources & Templates */}
          <div>
            <h2 className="text-2xl font-bold mb-8 flex items-center gap-3 text-slate-800">
              <span className="w-2 h-8 bg-slate-200 rounded-full" />
              Resources & Templates
            </h2>
            <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6 divide-y divide-slate-50">
              {RESOURCE_TEMPLATES.map((item) => (
                <div key={item.id} className="py-4 first:pt-0 last:pb-0 flex items-center justify-between group">
                  <div className="flex items-center gap-4">
                    <div className="bg-slate-50 p-3 rounded-xl text-slate-400 group-hover:bg-brand-50 group-hover:text-brand-600 transition-colors">
                      <FileText className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="font-bold text-slate-700 text-sm group-hover:text-brand-600 transition-colors">{item.name}</div>
                      <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none mt-1">{item.format} • {item.size}</div>
                    </div>
                  </div>
                  <button className="p-2 text-slate-300 hover:text-brand-600 transition-all hover:scale-110">
                    <Download className="w-5 h-5" />
                  </button>
                </div>
              ))}
            </div>

            <div className="mt-8 bg-gradient-to-br from-brand-600 to-brand-800 p-8 rounded-[2.5rem] text-white overflow-hidden relative shadow-2xl shadow-brand-500/20">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl" />
              <div className="relative z-10">
                <h4 className="font-bold text-lg mb-2">Butuh Bantuan?</h4>
                <p className="text-brand-50 text-sm mb-6 leading-relaxed">Konsultasikan rencana bisnis Anda langsung dengan asisten AI kami.</p>
                <button className="bg-white text-brand-600 w-full py-3 rounded-2xl font-bold hover:bg-brand-50 transition-colors">
                  Tanya CuansBot
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const cn = (...classes: any[]) => classes.filter(Boolean).join(' ');
