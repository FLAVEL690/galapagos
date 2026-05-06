import { motion } from 'motion/react';

export function Story() {
  return (
    <section id="histoire" className="py-24 bg-brand-light overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <div className="relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl relative z-10 border border-brand-brown/10"
            >
              <img 
                src="https://i.pinimg.com/1200x/fe/f0/03/fef003d85a5da3b7816e9d4366f03436.jpg" 
                alt="Notre four à bois"
                className="w-full h-full object-cover"
              />
            </motion.div>
            
            {/* Design accents */}
            <div className="absolute top-10 -right-10 w-64 h-64 bg-brand-olive/20 rounded-full blur-3xl -z-10" />
            <div className="absolute -bottom-10 -left-10 w-72 h-72 bg-brand-red/20 rounded-full blur-[100px] -z-10" />
          </div>

          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-xs uppercase tracking-widest text-brand-olive font-bold mb-4">
                La Philosophie Galapagos
              </h2>
              <h3 className="text-4xl md:text-5xl font-serif text-brand-dark leading-[1.1] mb-6 italic">
                Le secret est dans <br />
                <span className="text-brand-red font-black not-italic">le feu de bois</span>
              </h3>
              
              <div className="space-y-6 text-brand-dark/80 text-sm font-normal leading-relaxed">
                <p>
                  À Yaoundé, <strong className="font-bold text-brand-dark">Galapagos Pizzas</strong> est né d'une passion simple : partager le goût authentique de la pizza artisanale. Nous ne faisons aucun compromis sur la qualité. 
                </p>
                <p>
                  Notre four à bois n'est pas qu'un outil de cuisson, c'est le cœur battant de notre restaurant. Il saisit la pâte pour la rendre croustillante à l'extérieur et moelleuse à l'intérieur, tout en lui conférant ce parfum fumé inimitable.
                </p>
                <p>
                  Mais Galapagos, c'est aussi l'amour des grillades généreuses. Que vous veniez pour une Margherita fondante ou un poulet braisé savoureux, notre promesse reste la même : des ingrédients frais, préparés avec passion et servis dans une ambiance conviviale.
                </p>
              </div>

              <div className="mt-10 grid grid-cols-2 gap-8 border-t border-brand-brown/10 pt-8">
                <div>
                  <div className="font-serif text-4xl text-brand-red mb-2 italic">+10K</div>
                  <div className="text-[10px] uppercase tracking-widest text-brand-dark/60 font-bold">Passionnés</div>
                </div>
                <div>
                  <div className="font-serif text-4xl text-brand-red mb-2 italic">100%</div>
                  <div className="text-[10px] uppercase tracking-widest text-brand-dark/60 font-bold">Feu de bois</div>
                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
