import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { handleWhatsAppRedirect } from '../utils/whatsapp';

export function Hero() {
  return (
    <div className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden bg-brand-brown">
      {/* Background Image & Overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat opacity-60 mix-blend-overlay"
        style={{
          backgroundImage: 'url("https://images.unsplash.com/photo-1579751626657-72bc17010498?auto=format&fit=crop&q=80&w=2000")',
        }}
      />
      <div className="absolute inset-0 bg-brand-brown/70 z-0" />
      
      {/* Decorative Fire Shape */}
      <div className="absolute -bottom-20 -left-20 md:w-[600px] md:h-[600px] w-64 h-64 bg-brand-red blur-[100px] opacity-30 rounded-full z-0" />

      {/* Decorative Vertical Text */}
      <div className="absolute top-1/4 right-8 z-10 hidden md:block">
        <span className="[writing-mode:vertical-rl] rotate-180 text-[10px] tracking-[0.4em] opacity-40 uppercase text-white font-bold">
          Yaoundé • Cameroun
        </span>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-16">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-brand-orange uppercase tracking-[0.2em] font-semibold text-sm mb-6"
        >
          L'art de la cuisson au feu de bois
        </motion.p>
        
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl md:text-7xl lg:text-8xl font-serif text-white leading-[0.9] tracking-tight mb-8 italic"
        >
          L'Authenticité <br />
          <span className="text-brand-orange">à chaque bouchée</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-lg md:text-xl text-white/80 max-w-xl mx-auto mb-10 font-normal leading-relaxed"
        >
          Pizzas artisanales et grillades savoureuses au cœur de Yaoundé.
          Découvrez la chaleur de notre four à bois et l'ambiance de notre atelier.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          <button
            onClick={() => handleWhatsAppRedirect("Bonjour Galapagos Pizzas, je souhaiterais passer une commande.")}
            className="inline-flex items-center gap-2 bg-brand-red text-white px-8 py-4 rounded-full text-sm font-bold uppercase tracking-widest hover:bg-brand-red-dark hover:shadow-lg transition-all"
          >
            Commander en ligne
            <ArrowRight className="w-4 h-4" />
          </button>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div 
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-white/50"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 1 }}
      >
        <span className="text-xs uppercase tracking-widest">Découvrir</span>
        <motion.div 
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          className="w-px h-12 bg-gradient-to-b from-white/50 to-transparent"
        />
      </motion.div>
    </div>
  );
}
