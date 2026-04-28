import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { 
  Play, 
  CheckCircle2, 
  ArrowLeft, 
  ChevronRight, 
  BookOpen, 
  FileText, 
  Video,
  List
} from 'lucide-react';
import { COURSES } from '../constants/constants';

export const LessonPlayer = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const course = COURSES.find(c => c.id === id);
  const [currentLessonIdx, setCurrentLessonIdx] = useState(0);

  if (!course) return <div>Course not found</div>;

  const currentLesson = course.lessons[currentLessonIdx];

  return (
    <div className="min-h-screen bg-slate-900 flex flex-col">
      {/* Header */}
      <header className="bg-slate-800/50 backdrop-blur-md border-b border-white/10 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => navigate('/dashboard')}
            className="p-2 text-white/50 hover:text-white hover:bg-white/10 rounded-xl transition-all"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
          <div>
            <h1 className="text-white font-bold leading-none mb-1">{course.title}</h1>
            <div className="flex items-center gap-2 text-xs text-white/40 uppercase font-black tracking-widest leading-none">
               <span>Pelajaran {currentLessonIdx + 1}</span>
               <ChevronRight className="w-3 h-3" />
               <span className="text-brand-400">{currentLesson.title}</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="hidden sm:block text-right">
             <div className="text-xs text-white/40 font-bold uppercase tracking-widest">Sertifikat</div>
             <div className="text-sm text-white/60 font-bold">45% Selesai</div>
          </div>
          <button className="btn-primary py-2 text-sm">Dashboard</button>
        </div>
      </header>

      <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
        {/* Main Content (Player) */}
        <div className="flex-1 overflow-y-auto p-4 lg:p-8">
          <div className="max-w-5xl mx-auto space-y-8">
            {/* Video Area */}
            <div className="aspect-[21/9] bg-black rounded-[2.5rem] overflow-hidden shadow-2xl relative group border-4 border-white/5">
              {currentLesson.type === 'video' ? (
                <div className="absolute inset-0 flex items-center justify-center">
                   <img src={course.thumbnail} className="w-full h-full object-cover opacity-40 blur-sm" alt="video" />
                   <div className="bg-brand-600/90 text-white p-6 rounded-full shadow-2xl scale-125">
                      <Play className="w-10 h-10 fill-current ml-1" />
                   </div>
                </div>
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center p-12 text-center">
                   <div className="bg-white/10 p-6 rounded-[2rem] mb-6">
                      <FileText className="w-16 h-16 text-brand-400" />
                   </div>
                   <h2 className="text-3xl font-bold text-white mb-4">Quiz: {currentLesson.title}</h2>
                   <p className="text-white/50 max-w-md">Silakan selesaikan video pembelajaran sebelum memulai kuis evaluasi ini.</p>
                   <button className="btn-primary mt-8 px-12">Mulai Kuis</button>
                </div>
              )}
            </div>

            {/* Lesson Info */}
            <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-[2.5rem] p-8 lg:p-12 text-white">
              <div className="flex flex-wrap items-center gap-4 mb-8">
                <span className="px-3 py-1 bg-brand-600/20 text-brand-400 rounded-lg text-xs font-black uppercase tracking-widest">Module 1</span>
                <span className="text-white/40 font-bold">Terakhir diperbarui: April 2026</span>
              </div>
              <h2 className="text-3xl lg:text-4xl font-bold mb-6">{currentLesson.title}</h2>
              <p className="text-white/60 text-lg leading-relaxed max-w-3xl">
                Dalam pelajaran ini, kita akan membahas secara mendalam tentang konsep dasar dan bagaimana penerapannya dalam dunia industri bisnis digital saat ini. Pastikan Anda mencatat poin-poin penting.
              </p>
              
              <div className="grid md:grid-cols-2 gap-8 pt-12 mt-12 border-t border-white/5">
                <div className="bg-white/5 p-6 rounded-[2rem]">
                  <h4 className="font-bold mb-4 flex items-center gap-2">
                    <BookOpen className="w-5 h-5 text-brand-400" /> Key Takeaways
                  </h4>
                  <ul className="space-y-3 text-white/50 text-sm font-medium">
                    <li className="flex gap-2">
                      <CheckCircle2 className="w-4 h-4 text-brand-500 shrink-0" />
                      Memahami fundamental {course.category}
                    </li>
                    <li className="flex gap-2">
                      <CheckCircle2 className="w-4 h-4 text-brand-500 shrink-0" />
                      Membangun pola pikir praktis
                    </li>
                    <li className="flex gap-2">
                      <CheckCircle2 className="w-4 h-4 text-brand-500 shrink-0" />
                      Mempersiapkan tools yang diperlukan
                    </li>
                  </ul>
                </div>
                <div className="bg-white/5 p-6 rounded-[2rem]">
                  <h4 className="font-bold mb-4 flex items-center gap-2 text-white">
                    <FileText className="w-5 h-5 text-brand-400" /> Resources
                  </h4>
                  <button className="flex items-center justify-between w-full p-4 bg-white/5 rounded-2xl hover:bg-white/10 transition-all text-sm font-bold border border-white/5">
                    <span>Materi Slide PDF</span>
                    <Play className="w-4 h-4 rotate-90" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar (Playlist) */}
        <div className="w-full lg:w-96 bg-slate-800 border-l border-white/10 flex flex-col h-[50vh] lg:h-auto overflow-hidden">
          <div className="p-6 border-b border-white/10 flex items-center justify-between">
            <h3 className="text-white font-bold flex items-center gap-2 text-xl">
              <List className="w-5 h-5 text-brand-400" />
              Kurikulum
            </h3>
            <span className="bg-white/10 text-white/50 text-[10px] font-black px-2 py-0.5 rounded-full uppercase tracking-widest">{course.lessons.length} Pelajaran</span>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-2">
            {course.lessons.map((lesson, idx) => (
              <button
                key={lesson.id}
                onClick={() => setCurrentLessonIdx(idx)}
                className={cn(
                  "w-full flex items-center gap-4 p-4 rounded-3xl transition-all text-left group",
                  idx === currentLessonIdx 
                    ? "bg-brand-600 shadow-xl shadow-brand-600/20" 
                    : "hover:bg-white/5"
                )}
              >
                <div className={cn(
                  "w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 border transition-all",
                  idx === currentLessonIdx 
                    ? "bg-white/20 border-white/30 text-white" 
                    : "bg-slate-900/50 border-white/5 text-white/30 group-hover:border-brand-500/50"
                )}>
                  {idx < currentLessonIdx ? (
                    <CheckCircle2 className="w-5 h-5 text-green-400" />
                  ) : lesson.type === 'video' ? (
                    <Video className="w-5 h-5" />
                  ) : (
                    <FileText className="w-5 h-5" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className={cn(
                    "text-sm font-bold truncate leading-tight mb-0.5",
                    idx === currentLessonIdx ? "text-white" : "text-white/70"
                  )}>{lesson.title}</div>
                  <div className={cn(
                    "text-[10px] font-black uppercase tracking-[0.15em]",
                    idx === currentLessonIdx ? "text-white/60" : "text-white/20"
                  )}>{lesson.duration} • {lesson.type}</div>
                </div>
              </button>
            ))}
          </div>
          
          <div className="p-6 bg-slate-900/50">
             <button className="btn-primary w-full py-4 text-base">Ambil Quiz Akhir</button>
          </div>
        </div>
      </div>
    </div>
  );
};

const cn = (...classes: any[]) => classes.filter(Boolean).join(' ');
