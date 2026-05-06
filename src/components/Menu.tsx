import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus } from 'lucide-react';
import { menuItems } from '../data/menu';
import { handleWhatsAppRedirect } from '../utils/whatsapp';

export function Menu() {
  const [activeTab, setActiveTab] = useState<'pizza' | 'grillades'>('pizza');

  const filteredItems = menuItems.filter((item) => item.category === activeTab);

  return (
    <section id="menu" className="py-24 bg-brand-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-xs uppercase tracking-widest text-brand-olive font-bold mb-2">Spécialités du Moment</h2>
          <p className="text-4xl md:text-5xl font-serif text-brand-dark mb-6 italic">
            Notre <span className="text-brand-red">Carte</span>
          </p>
          <p className="text-brand-dark/70 text-lg font-normal">
            De nos pizzas croustillantes au feu de bois à nos grillades parfumées, faites votre choix.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex justify-center gap-4 mb-12">
          {(['pizza', 'grillades'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-8 py-3 rounded-full text-sm font-bold uppercase tracking-widest transition-all ${
                activeTab === tab
                  ? 'bg-brand-brown text-white shadow-lg'
                  : 'bg-white text-brand-dark hover:bg-gray-50 border border-brand-brown/10 hover:border-brand-brown/30'
              }`}
            >
              {tab === 'pizza' ? "L'Atelier (Pizzas)" : 'Le Grill'}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="group bg-white rounded-2xl overflow-hidden hover:shadow-xl hover:shadow-brand-orange/5 transition-all flex flex-col border border-transparent hover:border-brand-red/10"
              >
                <div className="relative h-64 overflow-hidden border-b border-brand-brown/5">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  {item.badges && item.badges.length > 0 && (
                    <div className="absolute top-4 left-4 flex flex-col gap-2">
                      {item.badges.map(badge => (
                        <span key={badge} className="bg-brand-olive text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">
                          {badge}
                        </span>
                      ))}
                    </div>
                  )}
                  <div className="absolute bottom-4 right-4 bg-white text-brand-red font-serif font-bold italic px-4 py-2 rounded-full shadow-lg text-lg">
                    {item.price.toLocaleString('fr-FR')} CFA
                  </div>
                </div>

                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="font-bold text-lg mb-2">
                    {item.name}
                  </h3>
                  <p className="text-gray-500 text-xs flex-grow leading-relaxed mb-6">
                    {item.description}
                  </p>
                  
                  <button
                    onClick={() => handleWhatsAppRedirect(`Bonjour Galapagos Pizzas, je souhaiterais commander: ${item.name}`)}
                    className="w-full flex items-center justify-center gap-2 border border-brand-red/20 text-brand-red py-3 rounded-full uppercase tracking-widest text-xs font-bold hover:bg-brand-red hover:text-white transition-colors"
                  >
                    <Plus className="w-4 h-4" /> Commander
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}
