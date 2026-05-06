import { useState } from 'react';
import { MapPin, Phone, Clock, Mail } from 'lucide-react';
import { motion } from 'motion/react';
import { handleWhatsAppRedirect } from '../utils/whatsapp';

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    type: 'Réservation de Table',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const whatsappMessage = `Nouveau message de Galapagos Pizzas:\n\nNom: ${formData.name}\nTéléphone: ${formData.phone}\nType: ${formData.type}\nMessage: ${formData.message}`;
    handleWhatsAppRedirect(whatsappMessage);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { id, value } = e.target;
    setFormData(prev => ({ ...prev, [id]: value }));
  };

  return (
    <section id="contact" className="py-24 bg-brand-light relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Contact Info */}
          <div>
            <h2 className="text-4xl md:text-5xl font-serif text-brand-dark mb-6 italic">
              Où nous <span className="text-brand-red">Trouver</span>
            </h2>
            <p className="text-brand-dark/70 font-normal mb-12 text-lg">
              Envie de réserver une table, commander à emporter ou nous poser une question ? N'hésitez pas.
            </p>

            <div className="space-y-8 mb-12">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-brand-red flex-shrink-0 border border-brand-red/10 shadow-sm">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-xs uppercase tracking-widest text-brand-olive mb-1">Adresse</h4>
                  <p className="text-brand-dark/80 font-normal">Quartier Omnisports, Mfandena<br/>Yaoundé, Cameroun</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-brand-red flex-shrink-0 border border-brand-red/10 shadow-sm">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-xs uppercase tracking-widest text-brand-olive mb-1">Téléphone & WhatsApp</h4>
                  <p className="text-brand-dark/80 font-normal">+237 6 56 15 90 95</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-brand-red flex-shrink-0 border border-brand-red/10 shadow-sm">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-xs uppercase tracking-widest text-brand-olive mb-1">Horaires d'ouverture</h4>
                  <p className="text-brand-dark/80 font-normal">Mardi - Dimanche : 11h00 - 23h00<br/>Fermé le Lundi</p>
                </div>
              </div>
            </div>

            {/* Map */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="bg-white rounded-3xl p-4 h-[300px] border border-brand-brown/5 shadow-xl shadow-brand-brown/5"
            >
              <div className="w-full h-full rounded-2xl overflow-hidden bg-gray-200 relative group">
                <iframe 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  loading="lazy" 
                  allowFullScreen 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d127357.55160868461!2d11.411626017362377!3d3.860163359670002!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x108bcf7a309a7977%3A0x7f54bad35e693b04!2sYaound%C3%A9%2C%20Cameroun!5e0!3m2!1sfr!2sfr!4v1714249151508!5m2!1sfr!2sfr"
                />
                <div className="absolute inset-0 pointer-events-none border border-black/5 rounded-2xl" />
              </div>
            </motion.div>
          </div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-white p-8 md:p-10 rounded-3xl shadow-sm border border-brand-brown/5"
          >
            <h3 className="text-2xl font-serif text-brand-dark mb-2 italic">Envoyez-nous un <span className="text-brand-red">Message</span></h3>
            <p className="text-brand-dark/70 font-normal text-sm mb-8">Pour les commandes, veuillez préciser votre adresse et les plats souhaités.</p>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-xs font-bold text-brand-olive mb-2 uppercase tracking-widest">Nom Complet</label>
                  <input 
                    type="text" 
                    id="name" 
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-brand-brown/10 focus:border-brand-red focus:ring-0 outline-none transition-colors bg-brand-light text-brand-dark" 
                    placeholder="Jean Dupont" 
                    required
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-xs font-bold text-brand-olive mb-2 uppercase tracking-widest">Numéro de Téléphone</label>
                  <input 
                    type="tel" 
                    id="phone" 
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-brand-brown/10 focus:border-brand-red focus:ring-0 outline-none transition-colors bg-brand-light text-brand-dark" 
                    placeholder="+237 ..." 
                    required
                  />
                </div>
              </div>
              
              <div>
                <label htmlFor="type" className="block text-xs font-bold text-brand-olive mb-2 uppercase tracking-widest">Type de Demande</label>
                <select 
                  id="type" 
                  value={formData.type}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-brand-brown/10 focus:border-brand-red focus:ring-0 outline-none transition-colors bg-brand-light text-brand-dark"
                >
                  <option value="Réservation de Table">Réservation de Table</option>
                  <option value="Commande en Livraison">Commande en Livraison</option>
                  <option value="À Emporter">À Emporter</option>
                  <option value="Question Générale">Question Générale</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-xs font-bold text-brand-olive mb-2 uppercase tracking-widest">Votre Message ou Détails de Commande</label>
                <textarea 
                  id="message" 
                  rows={4} 
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-brand-brown/10 focus:border-brand-red focus:ring-0 outline-none transition-colors resize-none bg-brand-light text-brand-dark" 
                  placeholder="Je souhaiterais commander 2 pizzas..."
                  required
                ></textarea>
              </div>

              <button type="submit" className="w-full bg-brand-red hover:bg-brand-red-dark text-white py-4 rounded-full font-bold tracking-widest uppercase text-xs transition-colors shadow-lg">
                Envoyer sur WhatsApp
              </button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
