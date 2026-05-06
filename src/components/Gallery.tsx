import { motion } from 'motion/react';

const images = [
  { src: "https://i.pinimg.com/1200x/fe/f0/03/fef003d85a5da3b7816e9d4366f03436.jpg", alt: "Four à bois", className: "col-span-2 row-span-2" },
  { src: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&q=80&w=800", alt: "Pizza", className: "col-span-1 row-span-1" },
  { src: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&q=80&w=800", alt: "Grillades", className: "col-span-1 row-span-1" },
  { src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=800", alt: "Ambiance restaurant", className: "col-span-1 row-span-2" },
  { src: "https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&q=80&w=800", alt: "Pizza Chef", className: "col-span-1 row-span-1" },
  { src: "https://i.pinimg.com/736x/30/7b/de/307bdef987577ccb1f0162ae96d73f3e.jpg", alt: "Restaurant", className: "col-span-1 row-span-1" },
];

export function Gallery() {
  return (
    <section id="galerie" className="py-24 bg-brand-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <h2 className="text-xs uppercase tracking-widest text-brand-olive font-bold mb-2">Immersion visuelle</h2>
          <p className="text-4xl md:text-5xl font-serif text-brand-dark mb-4 italic">
            Notre <span className="text-brand-orange">Galerie</span>
          </p>
          <p className="text-brand-dark/70 font-normal">
            Une plongée visuelle dans l'univers de Galapagos.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[200px]">
          {images.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`relative rounded-2xl overflow-hidden group border border-brand-brown/5 ${img.className}`}
            >
              <div className="absolute inset-0 bg-brand-brown/20 group-hover:bg-transparent transition-colors duration-500 z-10" />
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
