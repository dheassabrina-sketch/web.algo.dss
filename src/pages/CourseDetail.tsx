import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Clock, User, BookOpen, CheckCircle2, ChevronRight, PlayCircle, Star, ShieldCheck } from 'lucide-react';
import { COURSES } from '../constants';
import { formatRupiah, cn } from '../lib/utils';

export const CourseDetail = () => {
  const { id } = useParams();
  const course = COURSES.find((c) => c.id === id);

  if (!course) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Kursus tidak ditemukan</h2>
          <Link to="/courses" className="btn-primary">Kembali ke Katalog</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 pb-24">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <Link to="/" className="hover:text-brand-600">Beranda</Link>
            <ChevronRight className="w-4 h-4" />
            <Link to="/courses" className="hover:text-brand-600">Kursus</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-slate-900 font-medium truncate">{course.title}</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-12">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <div className="flex items-center gap-3 mb-6">
                <span className="px-3 py-1 bg-brand-100 text-brand-700 rounded-lg text-xs font-bold uppercase tracking-wider">
                  {course.category}
                </span>
                <div className="flex items-center gap-1 text-yellow-500">
                  <Star className="w-4 h-4 fill-current" />
                  <span className="text-sm font-bold text-slate-700">4.9 (1,240 Siswa)</span>
                </div>
              </div>
              
              <h1 className="text-4xl lg:text-5xl font-bold mb-6 text-slate-900">
                {course.title}
              </h1>
              
              <p className="text-xl text-slate-600 leading-relaxed">
                {course.description}
              </p>
            </motion.div>

            {/* Video Placeholder */}
            <div className="relative aspect-video rounded-3xl overflow-hidden bg-slate-900 group cursor-pointer shadow-2xl">
              <img 
                src={course.thumbnail} 
                className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700" 
                alt="Preview"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-white/20 backdrop-blur-md p-4 rounded-full group-hover:scale-110 transition-transform shadow-2xl border border-white/30">
                  <PlayCircle className="w-16 h-16 text-white fill-brand-600" />
                </div>
              </div>
              <div className="absolute bottom-6 left-6 text-white">
                <p className="text-sm font-bold tracking-widest uppercase mb-1 drop-shadow-md">Trailer Kursus</p>
                <h3 className="text-lg font-bold drop-shadow-md">Pratinjau Materi Pembelajaran</h3>
              </div>
            </div>

            {/* Benefits */}
            <section>
              <h2 className="text-2xl font-bold mb-8 flex items-center gap-3">
                <BookOpen className="w-6 h-6 text-brand-600" />
                Apa yang akan Anda pelajari?
              </h2>
              <div className="grid sm:grid-cols-2 gap-4">
                {[
                  "Penguasaan fundamental industri digital",
                  "Strategi praktis yang sudah teruji",
                  "Membangun portofolio profesional",
                  "Teknik optimasi dan monetisasi",
                  "Manajemen aset dan data digital",
                  "Studi kasus nyata dari top startup"
                ].map((benefit, idx) => (
                  <div key={idx} className="flex gap-3 bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
                    <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" />
                    <span className="text-slate-700 font-medium">{benefit}</span>
                  </div>
                ))}
              </div>
            </section>
            
            <section className="bg-brand-900 rounded-[2.5rem] p-12 text-white relative overflow-hidden">
               <div className="absolute top-0 right-0 w-64 h-64 bg-brand-500/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
               <h2 className="text-2xl font-bold mb-6 text-white">Sertifikat Kelulusan</h2>
               <p className="text-brand-100 mb-8 max-w-lg leading-relaxed">
                 Dapatkan sertifikat resmi dari Cuans Academy setelah menyelesaikan seluruh materi dan tugas akhir. Sertifikat ini dapat Anda lampirkan di LinkedIn atau CV Anda.
               </p>
               <ShieldCheck className="w-16 h-16 text-brand-400 opacity-50" />
            </section>
          </div>

          {/* Sidebar / Enrollment Card */}
          <div className="lg:col-span-1">
            <div className="sticky top-32 space-y-6">
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-white rounded-[2rem] p-8 shadow-2xl shadow-slate-200/50 border border-slate-100"
              >
                <div className="mb-6">
                  <div className="text-sm text-slate-500 font-medium mb-1">Harga Kursus</div>
                  <div className="text-4xl font-bold text-brand-900">
                    {course.isFree ? 'GRATIS' : formatRupiah(course.price)}
                  </div>
                </div>

                <div className="space-y-4 mb-8">
                  <div className="flex items-center gap-3 text-slate-600">
                    <Clock className="w-5 h-5 text-brand-500" />
                    <span className="text-sm font-medium">Akses Selamanya</span>
                  </div>
                  <div className="flex items-center gap-3 text-slate-600">
                    <User className="w-5 h-5 text-brand-500" />
                    <span className="text-sm font-medium">Mentor: {course.instructor}</span>
                  </div>
                  <div className="flex items-center gap-3 text-slate-600">
                    <Star className="w-5 h-5 text-brand-500" />
                    <span className="text-sm font-medium">Level: {course.level}</span>
                  </div>
                </div>

                <Link 
                  to={course.isFree ? '#' : `/checkout/${course.id}`}
                  className={cn(
                    "w-full py-4 rounded-2xl font-bold text-center block transition-all shadow-lg",
                    course.isFree
                      ? "bg-green-600 text-white hover:bg-green-700 shadow-green-200"
                      : "bg-brand-600 text-white hover:bg-brand-700 shadow-brand-200"
                  )}
                >
                  {course.isFree ? 'Mulai Belajar Sekarang' : 'Daftar & Bayar Sekarang'}
                </Link>
                
                <p className="text-center text-xs text-slate-400 mt-4 font-medium">
                  Garansi uang kembali 7 hari jika tidak puas
                </p>
              </motion.div>

              <div className="bg-brand-50 p-6 rounded-[2rem] border border-brand-100">
                <h4 className="font-bold text-brand-900 mb-4 flex items-center gap-2">
                  <ChevronRight className="w-5 h-5" />
                  Materi Termasuk:
                </h4>
                <ul className="space-y-3">
                  {[
                    "Video pembelajaran HD",
                    "Akses ke komunitas privat",
                    "E-Book & Panduan PDF",
                    "Template kerja siap pakai"
                  ].map((item, idx) => (
                    <li key={idx} className="flex gap-2 text-sm text-slate-600 font-medium">
                      <CheckCircle2 className="w-4 h-4 text-brand-500 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
