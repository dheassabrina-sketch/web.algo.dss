import { BookOpen, Instagram, Twitter, Linkedin, Facebook } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Footer = () => {
  return (
    <footer className="bg-white border-t border-slate-100 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 lg:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-6">
              <div className="bg-brand-600 p-2 rounded-lg">
                <BookOpen className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold font-display tracking-tight text-brand-900">
                Cuans Academy
              </span>
            </Link>
            <p className="text-slate-500 mb-8 leading-relaxed">
              Membangun jembatan pendidikan untuk masa depan digital Indonesia yang lebih cerah.
            </p>
            <div className="flex gap-4">
              {[Instagram, Twitter, Linkedin, Facebook].map((Icon, idx) => (
                <a key={idx} href="#" className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:bg-brand-600 hover:text-white transition-all">
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>
          
          <div>
            <h4 className="font-bold mb-6">Navigasi</h4>
            <ul className="space-y-4">
              {['Beranda', 'Katalog Kursus', 'Tentang Kami', 'Pusat Bantuan'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-slate-500 hover:text-brand-600 transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold mb-6">Kursus Populer</h4>
            <ul className="space-y-4">
              {['Digital Marketing', 'Data Science', 'Business Analyst', 'Startup Strategy'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-slate-500 hover:text-brand-600 transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold mb-6">Berlangganan Newsletter</h4>
            <p className="text-slate-500 mb-4 text-sm">Dapatkan info promo dan update materi terbaru langsung di email Anda.</p>
            <div className="flex bg-slate-50 rounded-xl p-1 border border-slate-100">
              <input 
                type="email" 
                placeholder="Email Anda" 
                className="bg-transparent px-3 py-2 outline-none flex-1 text-sm"
              />
              <button className="bg-brand-600 text-white px-4 py-2 rounded-lg text-sm font-bold">
                Kirim
              </button>
            </div>
          </div>
        </div>
        
        <div className="pt-8 border-t border-slate-50 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-400 text-sm">
            © 2026 Cuans Academy. All rights reserved.
          </p>
          <div className="flex gap-8 text-sm text-slate-400">
            <a href="#" className="hover:text-brand-600">Privacy Policy</a>
            <a href="#" className="hover:text-brand-600">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
