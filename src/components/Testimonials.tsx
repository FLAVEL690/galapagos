import { motion } from 'motion/react';
import { Star } from 'lucide-react';

export function Testimonials() {
  return (
    <section className="py-24 bg-brand-brown text-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-brand-red/10 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif mb-4 italic">
            Ce que dit notre <span className="text-brand-orange">Communauté</span>
          </h2>
          <p className="text-white/60 font-normal text-sm flex items-center justify-center gap-2">
            Recommandé par 84% de nos clients <br className="md:hidden" />
            <span className="hidden md:inline">•</span>
            Rejoignez nos +10 000 Passionnés
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              text: "Certainement la meilleure pizza cuite au feu de bois que j'ai mangée à Yaoundé ! L'ambiance est top et le service rapide.",
              author: "Marc E.",
              rating: 5
            },
            {
              text: "Les grillades sont exceptionnelles, surtout le Travers de Porc. Je recommande vivement pour une soirée entre amis.",
              author: "Sophie T.",
              rating: 5
            },
            {
              text: "Une belle découverte ! La pizza Reine était généreuse et la pâte croustillante comme on l'aime. On sent vraiment la différence de cuisson.",
              author: "Jean-Paul M.",
              rating: 4
            }
          ].map((testimonial, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="bg-brand-dark/20 backdrop-blur-sm p-8 rounded-2xl border border-white/5 relative"
            >
              <div className="text-brand-orange mb-6 font-serif text-6xl absolute top-4 left-6 opacity-20">"</div>
              <div className="flex mb-4 relative z-10">
                {[...Array(testimonial.rating)].map((_, j) => (
                  <Star key={j} className="w-3 h-3 text-brand-orange fill-brand-orange" />
                ))}
              </div>
              <p className="text-white/80 text-sm font-normal leading-relaxed mb-6 relative z-10">
                "{testimonial.text}"
              </p>
              <div className="font-bold tracking-widest uppercase text-[10px] text-white/50">
                {testimonial.author}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
