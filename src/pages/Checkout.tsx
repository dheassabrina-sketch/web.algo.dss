import React from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldCheck, CreditCard, Wallet, Smartphone, Landmark, CheckCircle2, ArrowLeft, Loader2 } from 'lucide-react';
import { COURSES } from '../constants';
import { formatRupiah, cn } from '../lib/utils';

type PaymentMethod = 'CC' | 'EWALLET' | 'VA';

export const Checkout = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const course = COURSES.find((c) => c.id === id);
  const [method, setMethod] = React.useState<PaymentMethod>('VA');
  const [isProcessing, setIsProcessing] = React.useState(false);
  const [isSuccess, setIsSuccess] = React.useState(false);

  if (!course || course.isFree) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="text-center bg-white p-12 rounded-[2.5rem] shadow-2xl border border-slate-100 max-w-lg">
          <CheckCircle2 className="w-20 h-20 text-green-500 mx-auto mb-6" />
          <h2 className="text-3xl font-bold mb-4">Akses Tersedia</h2>
          <p className="text-slate-600 mb-8">Kursus ini gratis untuk diakses. Anda tidak perlu melakukan pembayaran.</p>
          <button onClick={() => navigate(`/course/${id}`)} className="btn-primary w-full">Ke Halaman Kursus</button>
        </div>
      </div>
    );
  }

  const handlePayment = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);
    }, 2000);
  };

  if (isSuccess) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-slate-50">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center bg-white p-12 rounded-[3.5rem] shadow-2xl border border-slate-100 max-w-xl relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 w-full h-2 bg-green-500" />
          <div className="bg-green-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-8">
            <CheckCircle2 className="w-12 h-12 text-green-600" />
          </div>
          <h2 className="text-4xl font-bold mb-4 text-slate-900 tracking-tight">Pembayaran Berhasil!</h2>
          <p className="text-slate-600 mb-10 text-lg leading-relaxed">
            Terima kasih! Akses ke kursus <strong>{course.title}</strong> telah diaktifkan. Anda bisa segera mulai belajar sekarang.
          </p>
          <div className="space-y-4">
            <button onClick={() => navigate(`/course/${id}`)} className="btn-primary w-full flex items-center justify-center gap-2">
              Mulai Belajar Sekarang <CheckCircle2 className="w-5 h-5" />
            </button>
            <Link to="/courses" className="text-brand-600 font-bold block hover:underline">Lihat Kursus Lainnya</Link>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 py-16 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="mb-12 flex items-center justify-between">
           <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-slate-500 hover:text-brand-600 font-bold transition-colors">
             <ArrowLeft className="w-5 h-5" /> Kembali
           </button>
           <div className="flex items-center gap-2 font-display font-bold text-xl text-brand-900 uppercase tracking-widest">
             <ShieldCheck className="w-6 h-6 text-brand-600" /> Secure Checkout
           </div>
        </div>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Order Summary */}
          <div className="lg:col-span-2 order-2 lg:order-1">
            <div className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-slate-100">
               <h3 className="text-xl font-bold mb-8 flex items-center gap-2">
                 Ringkasan Pesanan
               </h3>
               <div className="flex gap-4 mb-8">
                  <div className="w-20 h-20 rounded-2xl overflow-hidden shrink-0 border border-slate-100">
                    <img src={course.thumbnail} className="w-full h-full object-cover" alt="Thumb" />
                  </div>
                  <div>
                    <div className="text-sm text-brand-600 font-bold uppercase tracking-wide mb-1">{course.category}</div>
                    <div className="font-bold text-slate-900 leading-tight mb-2">{course.title}</div>
                    <div className="text-xs text-slate-400 font-medium">Instruktur: {course.instructor}</div>
                  </div>
               </div>

               <div className="space-y-4 border-t border-slate-50 pt-6">
                 <div className="flex justify-between text-slate-500">
                    <span>Harga Normal</span>
                    <span>{formatRupiah(course.price + 200000)}</span>
                 </div>
                 <div className="flex justify-between text-green-600 font-medium">
                    <span>Diskon Anggota</span>
                    <span>-{formatRupiah(200000)}</span>
                 </div>
                 <div className="flex justify-between text-xl font-bold text-slate-900 pt-4 border-t border-slate-50">
                    <span>Total Bayar</span>
                    <span className="text-brand-600">{formatRupiah(course.price)}</span>
                 </div>
               </div>
            </div>
          </div>

          {/* Payment Methods */}
          <div className="lg:col-span-3 order-1 lg:order-2">
            <div className="bg-white p-8 lg:p-12 rounded-[2.5rem] shadow-xl border border-slate-100">
               <h3 className="text-2xl font-bold mb-8 text-slate-900 tracking-tight">Pilih Metode Pembayaran</h3>
               
               <div className="space-y-4 mb-10">
                 {[
                   { id: 'VA', icon: Landmark, title: 'Virtual Account', desc: 'Mandiri, BCA, BNI, BRI' },
                   { id: 'EWALLET', icon: Smartphone, title: 'E-Wallet', desc: 'Gopay, OVO, Dana, ShopeePay' },
                   { id: 'CC', icon: CreditCard, title: 'Kartu Kredit', desc: 'Visa, Mastercard, JCB' }
                 ].map((item) => (
                   <button
                    key={item.id}
                    onClick={() => setMethod(item.id as PaymentMethod)}
                    className={cn(
                      "w-full flex items-center justify-between p-6 rounded-2xl border-2 transition-all",
                      method === item.id 
                        ? "border-brand-600 bg-brand-50 shadow-lg shadow-brand-100" 
                        : "border-slate-100 hover:border-brand-200 bg-white"
                    )}
                   >
                     <div className="flex items-center gap-4">
                        <div className={cn(
                          "p-3 rounded-xl",
                          method === item.id ? "bg-brand-600 text-white" : "bg-slate-50 text-slate-400 font-bold"
                        )}>
                          <item.icon className="w-6 h-6" />
                        </div>
                        <div className="text-left">
                          <div className={cn("font-bold", method === item.id ? "text-brand-900" : "text-slate-700")}>{item.title}</div>
                          <div className="text-xs text-slate-400 font-medium">{item.desc}</div>
                        </div>
                     </div>
                     <div className={cn(
                       "w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all",
                       method === item.id ? "border-brand-600 bg-brand-600" : "border-slate-200"
                     )}>
                       {method === item.id && <div className="w-2 h-2 bg-white rounded-full" />}
                     </div>
                   </button>
                 ))}
               </div>

               <button 
                disabled={isProcessing}
                onClick={handlePayment}
                className="w-full bg-brand-600 text-white py-5 rounded-2xl font-display font-bold text-xl shadow-2xl shadow-brand-200 hover:bg-brand-700 active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
               >
                 {isProcessing ? (
                   <>Processing <Loader2 className="w-6 h-6 animate-spin" /></>
                 ) : (
                   <>Konfirmasi & Bayar <Wallet className="w-6 h-6" /></>
                 )}
               </button>
               
               <div className="mt-8 flex items-center justify-center gap-6 opacity-30 grayscale pointer-events-none">
                  <div className="font-black text-xs uppercase italic tracking-widest">VISA</div>
                  <div className="font-black text-xs uppercase italic tracking-widest">MASTERCARD</div>
                  <div className="font-black text-xs uppercase italic tracking-widest">GOPAY</div>
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
