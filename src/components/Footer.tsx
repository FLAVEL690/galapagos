import { Instagram, Facebook, Twitter } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-white pt-20 pb-10 border-t border-brand-brown/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          
          <div className="col-span-1 md:col-span-2 text-brand-dark">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-brand-red rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-xl italic">G</span>
              </div>
              <a href="#" className="font-serif text-3xl font-black italic tracking-tight text-brand-red">
                Galapagos Pizzas
              </a>
            </div>
            <p className="text-brand-dark/70 font-normal max-w-sm mb-6 leading-relaxed">
              La meilleure pizza au feu de bois et des grillades savoureuses à Yaoundé. Rejoignez notre communauté pour ne manquer aucune de nos créations.
            </p>
            <div className="flex gap-4">
              <a href="https://facebook.com/galapagospizzas" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-brand-light flex items-center justify-center hover:bg-brand-red hover:text-white transition-colors border border-brand-brown/5 text-brand-dark">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-brand-light flex items-center justify-center hover:bg-brand-orange hover:text-white transition-colors border border-brand-brown/5 text-brand-dark">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-brand-light flex items-center justify-center hover:bg-brand-olive hover:text-white transition-colors border border-brand-brown/5 text-brand-dark">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div className="text-brand-dark">
            <h4 className="font-bold uppercase tracking-widest text-xs mb-6 text-brand-olive">Liens Rapides</h4>
            <ul className="space-y-3 font-normal text-brand-dark/70 text-sm">
              <li><a href="#menu" className="hover:text-brand-red transition-colors">Notre Menu</a></li>
              <li><a href="#histoire" className="hover:text-brand-red transition-colors">Notre Histoire</a></li>
              <li><a href="#galerie" className="hover:text-brand-red transition-colors">Galerie</a></li>
              <li><a href="#contact" className="hover:text-brand-red transition-colors">Réservations</a></li>
            </ul>
          </div>

          <div className="text-brand-dark">
            <h4 className="font-bold uppercase tracking-widest text-xs mb-6 text-brand-olive">Légal</h4>
            <ul className="space-y-3 font-normal text-brand-dark/70 text-sm">
              <li><a href="#" className="hover:text-brand-red transition-colors">Mentions Légales</a></li>
              <li><a href="#" className="hover:text-brand-red transition-colors">Politique de Confidentialité</a></li>
              <li><a href="#" className="hover:text-brand-red transition-colors">CGV</a></li>
            </ul>
          </div>

        </div>

        <div className="pt-8 border-t border-brand-brown/10 flex flex-col md:flex-row justify-between items-center gap-4 text-brand-dark/40 text-[11px] font-bold uppercase tracking-[0.2em]">
          <p>© {new Date().getFullYear()} Galapagos. Ouvert: 11h00 — 23h00</p>
          <p>Tel: +237 6 56 15 90 95</p>
        </div>
      </div>
    </footer>
  );
}
