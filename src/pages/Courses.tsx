import { motion } from 'motion/react';
import { Search, Filter, Rocket } from 'lucide-react';
import { COURSES } from '../constants';
import { CourseCard } from '../components/CourseCard';

export const Courses = () => {
  return (
    <div className="min-h-screen pt-12 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="mb-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <h1 className="text-4xl font-bold mb-4">Katalog Kursus Digital</h1>
              <p className="text-slate-600 text-lg">
                Temukan jalan Anda menuju kesuksesan finansial dan karier melalui kurikulum praktis kami.
              </p>
            </div>
            <div className="flex bg-white rounded-xl shadow-sm border border-slate-200 p-2 w-full md:w-96">
              <div className="flex-1 flex items-center px-2">
                <Search className="w-5 h-5 text-slate-400 mr-2" />
                <input 
                  type="text" 
                  placeholder="Cari kursus..." 
                  className="w-full bg-transparent outline-none text-sm"
                />
              </div>
              <button className="bg-brand-50 p-2 rounded-lg text-brand-600">
                <Filter className="w-5 h-5" />
              </button>
            </div>
          </div>
          
          <div className="mt-8 flex flex-wrap gap-2">
            {['Semua', 'Digital Marketing', 'Data Science', 'Startup', 'Game Streaming', 'Remote Work'].map((tag) => (
              <button 
                key={tag}
                className="px-4 py-2 rounded-full border border-slate-200 text-sm font-medium hover:border-brand-500 hover:text-brand-600 transition-colors bg-white shadow-sm"
              >
                {tag}
              </button>
            ))}
          </div>
        </header>

        <motion.div 
          layout
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {COURSES.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </motion.div>
        
        {/* Call to Action */}
        <div className="mt-20 bg-brand-600 rounded-[2.5rem] p-12 text-white text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl" />
          <div className="relative z-10 max-w-2xl mx-auto">
            <div className="bg-white/20 p-3 rounded-2xl w-fit mx-auto mb-6">
              <Rocket className="w-8 h-8" />
            </div>
            <h2 className="text-3xl font-bold mb-4 text-white">Tidak Menemukan yang Anda Cari?</h2>
            <p className="text-brand-100 mb-8">
              Tim kami terus menambahkan kursus baru setiap minggu. Beritahu kami materi apa yang ingin Anda pelajari selanjutnya.
            </p>
            <button className="bg-white text-brand-600 px-8 py-3 rounded-full font-bold shadow-lg hover:bg-brand-50 transition-colors">
              Request Materi Kursus
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
