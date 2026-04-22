import { motion } from 'motion/react';
import { Target, Eye, ShieldCheck, Mail, MapPin, Phone } from 'lucide-react';

export const About = () => {
  return (
    <div className="pt-12 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">Misi Kami Adalah Memberdayakan Masa Depan Digital Anda.</h1>
            <p className="text-slate-600 text-lg mb-8 leading-relaxed">
              Cuans Academy didirikan pada tahun 2021 dengan visi sederhana: menjembatani kesenjangan antara pendidikan formal dan kebutuhan industri digital yang bergerak cepat. 
            </p>
            <p className="text-slate-600 text-lg leading-relaxed">
              Kami percaya bahwa setiap orang berhak mendapatkan akses ke pendidikan berkualitas tinggi yang dapat langsung diterapkan untuk meningkatkan taraf hidup mereka di era ekonomi digital ini.
            </p>
          </motion.div>
          <div className="relative">
            <div className="aspect-video rounded-3xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=1200" 
                alt="Team working together"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-10 -right-10 bg-brand-600 p-8 rounded-3xl shadow-xl hidden md:block">
              <div className="text-white text-3xl font-bold">5+ Tahun</div>
              <div className="text-brand-100 text-sm">Pengalaman Industri</div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-12 mb-24">
          {[
            { 
              icon: Target, 
              title: "Visi Kami", 
              desc: "Menjadi hub pendidikan bisnis digital nomor satu di Asia Tenggara yang melahirkan pemimpin inovatif." 
            },
            { 
              icon: Eye, 
              title: "Misi Kami", 
              desc: "Menyediakan akses kursus yang praktis, terjangkau, dan diakui oleh mitra industri global." 
            },
            { 
              icon: ShieldCheck, 
              title: "Nilai Kami", 
              desc: "Integritas dalam mengajar, dedikasi terhadap hasil belajar siswa, dan inovasi kurikulum yang berkelanjutan." 
            }
          ].map((item, idx) => (
            <div key={idx} className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm text-center">
              <div className="bg-brand-50 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <item.icon className="w-8 h-8 text-brand-600" />
              </div>
              <h3 className="text-xl font-bold mb-4">{item.title}</h3>
              <p className="text-slate-500 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
        
        <section className="bg-slate-900 rounded-[3rem] p-8 lg:p-20 text-white">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-3xl font-bold mb-8 text-white">Hubungi Kami</h2>
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="bg-white/10 p-3 rounded-xl">
                    <Mail className="w-6 h-6 text-brand-400" />
                  </div>
                  <span>hello@cuansacademy.com</span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="bg-white/10 p-3 rounded-xl">
                    <Phone className="w-6 h-6 text-brand-400" />
                  </div>
                  <span>+62 812-3456-7890</span>
                </div>
                <div className="flex items-start gap-4">
                  <div className="bg-white/10 p-3 rounded-xl">
                    <MapPin className="w-6 h-6 text-brand-400" />
                  </div>
                  <span>Level 24, Prosperity Tower, SCBD, Jakarta Selatan</span>
                </div>
              </div>
            </div>
            <form className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <input type="text" placeholder="Nama Lengkap" className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-brand-500 w-full" />
                <input type="email" placeholder="Email" className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-brand-500 w-full" />
              </div>
              <input type="text" placeholder="Subjek" className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-brand-500 w-full" />
              <textarea placeholder="Pesan Anda" rows={4} className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-brand-500 w-full resize-none"></textarea>
              <button className="btn-primary w-full shadow-brand-500/20 shadow-xl">Kirim Pesan</button>
            </form>
          </div>
        </section>
      </div>
    </div>
  );
};
