import { motion } from 'motion/react';
import { BookOpen, Users, Star, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { COURSES } from '../constants';
import { CourseCard } from '../components/CourseCard';

export const Home = () => {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block px-4 py-1.5 rounded-full bg-brand-50 text-brand-700 text-sm font-bold mb-6 tracking-wide uppercase">
                #1 Platform Kursus Bisnis Digital
              </span>
              <h1 className="text-5xl lg:text-7xl font-bold leading-tight mb-6">
                Bangun Masa Depan <span className="text-brand-600">Digital</span> Anda Hari Ini.
              </h1>
              <p className="text-xl text-slate-600 mb-10 max-w-lg leading-relaxed">
                Pelajari keahlian yang paling dibutuhkan industri saat ini. Dari Digital Marketing hingga Data Science, semua ada di Cuans Academy.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/courses" className="btn-primary flex items-center justify-center gap-2">
                  Lihat Semua Kursus <ArrowRight className="w-5 h-5" />
                </Link>
                <Link to="/about" className="btn-secondary flex items-center justify-center">
                  Kenapa Cuans?
                </Link>
              </div>
              
              <div className="mt-12 flex items-center gap-8 border-t border-slate-100 pt-8">
                <div>
                  <div className="text-2xl font-bold text-brand-900">12K+</div>
                  <div className="text-sm text-slate-500">Alumni</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-brand-900">4.9/5</div>
                  <div className="text-sm text-slate-500">Rating</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-brand-900">50+</div>
                  <div className="text-sm text-slate-500">Instruktur</div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="absolute -inset-4 bg-brand-200/50 rounded-[2rem] blur-2xl -z-10" />
              <div className="rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white">
                {/* Fallback image as hero generation failed */}
                <img 
                  src="https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?auto=format&fit=crop&q=80&w=1200" 
                  alt="Belajar Bisnis Digital"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              
              {/* Floating Badge */}
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-xl border border-slate-100 flex items-center gap-3"
              >
                <div className="bg-green-100 p-2 rounded-lg text-green-600">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xs text-slate-500 font-medium">Sertifikat Resmi</div>
                  <div className="text-sm font-bold">Terdaftar Nasional</div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Social Proof / Features */}
      <section className="bg-brand-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-12 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
            <div className="flex items-center gap-2 text-xl font-bold">GOOGLE</div>
            <div className="flex items-center gap-2 text-xl font-bold">TOCOPEDIA</div>
            <div className="flex items-center gap-2 text-xl font-bold">GOJEK</div>
            <div className="flex items-center gap-2 text-xl font-bold">SHOPEE</div>
            <div className="flex items-center gap-2 text-xl font-bold">TRAVELOKA</div>
          </div>
        </div>
      </section>

      {/* Featured Courses */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-bold mb-4">Kursus Terpopuler</h2>
              <p className="text-slate-600">Terpilih oleh ribuan pelajar sebagai kursus terbaik bulan ini.</p>
            </div>
            <Link to="/courses" className="text-brand-600 font-bold hover:underline mb-2 hidden md:block">
              Lihat Semua Kursus
            </Link>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {COURSES.slice(0, 3).map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>

          <div className="mt-12 md:hidden">
            <Link to="/courses" className="btn-secondary w-full flex items-center justify-center gap-2">
              Lihat Semua Kursus
            </Link>
          </div>
        </div>
      </section>
      
      {/* Stats/Benefits */}
      <section className="py-24 bg-brand-900 text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-brand-800 skew-x-12 translate-x-20" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-8 text-white">Kenapa Melanjutkan Karir Bersama Cuans Academy?</h2>
              <div className="space-y-8">
                {[
                  { icon: BookOpen, title: "Kurikulum Terupdate", desc: "Materi disusun berdasarkan tren industri terbaru dan kebutuhan pasar kerja." },
                  { icon: Users, title: "Komunitas Belajar", desc: "Akses ke grup diskusi eksklusif dengan para mentor dan sesama pembelajar." },
                  { icon: Star, title: "Mentor Berpengalaman", desc: "Belajar langsung dari para praktisi yang sudah sukses di bidangnya." }
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-4">
                    <div className="bg-brand-500/20 p-3 rounded-xl h-fit">
                      <item.icon className="w-6 h-6 text-brand-300" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold mb-2 text-white">{item.title}</h3>
                      <p className="text-brand-100/70 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4 pt-12">
                <div className="bg-brand-800 p-8 rounded-3xl text-center">
                  <div className="text-4xl font-bold mb-2">95%</div>
                  <div className="text-sm text-brand-200">Karier Melejit</div>
                </div>
                <div className="bg-brand-700 p-8 rounded-3xl text-center">
                  <div className="text-4xl font-bold mb-2">500+</div>
                  <div className="text-sm text-brand-200">Partner Hiring</div>
                </div>
              </div>
              <div className="space-y-4">
                <div className="bg-brand-700 p-8 rounded-3xl text-center">
                  <div className="text-4xl font-bold mb-2">24/7</div>
                  <div className="text-sm text-brand-200">Akses Belajar</div>
                </div>
                <div className="bg-brand-800 p-8 rounded-3xl text-center">
                  <div className="text-4xl font-bold mb-2">Lifetime</div>
                  <div className="text-sm text-brand-200">Update Materi</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
