import { X, Minus, Plus, ShoppingBag } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useCart } from '../CartContext';
import { handleWhatsAppRedirect } from '../utils/whatsapp';

export function CartSidebar() {
  const { items, isOpen, setIsOpen, updateQuantity, removeFromCart, totalPrice } = useCart();

  const handleCheckout = () => {
    const itemDetails = items.map(item => `- ${item.name} (x${item.quantity}) - ${item.price * item.quantity} CFA`).join('\n');
    const message = `Bonjour Galapagos Pizzas, je souhaiterais passer la commande suivante :\n\n${itemDetails}\n\nTotal: ${totalPrice.toLocaleString('fr-FR')} CFA`;
    handleWhatsAppRedirect(message);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50"
          />

          {/* Sidebar */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full max-w-md bg-brand-light z-50 shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-brand-brown/10">
              <h2 className="text-xl font-serif font-black italic text-brand-red flex items-center gap-2">
                <ShoppingBag className="w-5 h-5" />
                Votre Panier
              </h2>
              <button
                onClick={() => setIsOpen(false)}
                className="p-2 text-brand-dark/40 hover:text-brand-red transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto p-6">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                  <div className="w-20 h-20 bg-white border border-brand-brown/5 rounded-full flex items-center justify-center">
                    <ShoppingBag className="w-10 h-10 text-brand-dark/20" />
                  </div>
                  <p className="text-brand-dark/60 font-normal">Votre panier est tristement vide.</p>
                  <button
                    onClick={() => setIsOpen(false)}
                    className="text-brand-red font-bold text-xs uppercase tracking-widest hover:underline"
                  >
                    Découvrir le menu
                  </button>
                </div>
              ) : (
                <div className="space-y-6">
                  {items.map((item) => (
                    <div key={item.id} className="flex gap-4">
                      <div className="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0 border border-brand-brown/5">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1 flex flex-col justify-between">
                        <div className="flex items-start justify-between">
                          <h4 className="font-bold text-brand-dark leading-tight h-10 overflow-hidden line-clamp-2">
                            {item.name}
                          </h4>
                          <button
                            onClick={() => removeFromCart(item.id)}
                            className="text-brand-dark/30 hover:text-brand-red"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                        <div className="flex items-center justify-between mt-2">
                          <span className="text-brand-red font-bold font-serif italic text-sm">
                            {item.price.toLocaleString('fr-FR')} CFA
                          </span>
                          
                          {/* Quantity selector */}
                          <div className="flex items-center gap-3 bg-white rounded-full px-2 py-1 border border-brand-brown/10">
                            <button
                              onClick={() => updateQuantity(item.id, -1)}
                              className="text-brand-dark/50 hover:text-brand-dark"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="text-xs font-bold w-4 text-center">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateQuantity(item.id, 1)}
                              className="text-brand-dark/50 hover:text-brand-dark"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="p-6 border-t border-brand-brown/10 bg-white">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-brand-dark/60 font-bold uppercase tracking-widest text-[10px]">Total</span>
                  <span className="font-serif font-black italic text-2xl text-brand-dark">
                    {totalPrice.toLocaleString('fr-FR')} CFA
                  </span>
                </div>
                <button
                  className="w-full bg-brand-red text-white py-4 rounded-full uppercase tracking-widest text-xs font-bold shadow-lg hover:bg-brand-red-dark transition-colors flex items-center justify-center gap-2"
                  onClick={handleCheckout}
                >
                  Valider la commande
                </button>
                <p className="text-center text-[10px] text-brand-dark/40 mt-4 uppercase tracking-widest font-bold">
                  Frais de livraison calculés à la prochaine étape
                </p>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
