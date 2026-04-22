import { Clock, User, Tag } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Course } from '../types';
import { formatRupiah, cn } from '../lib/utils';

interface CourseCardProps {
  course: Course;
}

export const CourseCard = ({ course }: CourseCardProps) => {
  return (
    <motion.div 
      whileHover={{ y: -8 }}
      className="bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm transition-all hover:shadow-xl group"
    >
      <div className="relative aspect-[16/9] overflow-hidden">
        <img 
          src={course.thumbnail} 
          alt={course.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-4 left-4">
          <span className={cn(
            "px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider",
            course.isFree ? "bg-green-100 text-green-700" : "bg-brand-100 text-brand-700"
          )}>
            {course.isFree ? 'Gratis' : 'Premium'}
          </span>
        </div>
      </div>
      
      <div className="p-6">
        <div className="flex items-center gap-2 text-brand-600 mb-2">
          <Tag className="w-4 h-4" />
          <span className="text-xs font-semibold uppercase">{course.category}</span>
        </div>
        
        <h3 className="text-xl font-bold mb-2 group-hover:text-brand-600 transition-colors">
          {course.title}
        </h3>
        
        <p className="text-slate-500 text-sm mb-4 line-clamp-2">
          {course.description}
        </p>
        
        <div className="flex items-center justify-between py-4 border-t border-slate-50">
          <div className="flex flex-col">
            <span className="text-xs text-slate-400 font-medium">Instruktur</span>
            <div className="flex items-center gap-1">
              <User className="w-3 h-3 text-brand-400" />
              <span className="text-sm font-semibold">{course.instructor}</span>
            </div>
          </div>
          <div className="flex flex-col items-end">
            <span className="text-xs text-slate-400 font-medium">Durasi</span>
            <div className="flex items-center gap-1">
              <Clock className="w-3 h-3 text-brand-400" />
              <span className="text-sm font-semibold">{course.duration}</span>
            </div>
          </div>
        </div>
        
        <div className="mt-4 flex flex-col gap-3">
          <div className="flex items-center justify-between border-t border-slate-50 pt-4">
            <div className="text-xl font-bold text-slate-900">
              {course.isFree ? (
                <span className="text-green-600">GRATIS</span>
              ) : (
                formatRupiah(course.price)
              )}
            </div>
            <Link 
              to={`/course/${course.id}`}
              className="text-brand-600 font-semibold text-sm hover:underline"
            >
              Lihat Detail
            </Link>
          </div>
          
          <Link 
            to={course.isFree ? `/course/${course.id}` : `/checkout/${course.id}`}
            className={cn(
              "w-full py-3 rounded-xl font-bold transition-all text-sm text-center",
              course.isFree 
                ? "bg-green-50 text-green-700 hover:bg-green-100" 
                : "bg-brand-600 text-white hover:bg-brand-700 shadow-md hover:shadow-lg"
            )}
          >
            {course.isFree ? 'Daftar Gratis' : 'Daftar Sekarang'}
          </Link>
        </div>
      </div>
    </motion.div>
  );
};
