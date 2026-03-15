import { motion } from 'motion/react';
import { Lock, ShoppingCart, CreditCard, Shield, Globe, Plus, Minus } from 'lucide-react';
import { useCart } from '../CartContext';
import { Link } from 'react-router-dom';

export default function Checkout() {
  const { cart, updateQuantity, subtotal } = useCart();

  const shipping = 12.00;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  if (cart.length === 0) {
    return (
      <div className="pt-40 pb-20 max-w-7xl mx-auto px-6 text-center">
        <h1 className="text-4xl font-headline mb-6">Your cart is empty</h1>
        <p className="text-on-surface-variant mb-8">Add some delicious fox nuts to your cart before checking out.</p>
        <Link to="/catalog" className="btn-primary-gradient text-on-primary py-4 px-8 rounded-xl font-bold inline-block">
          Browse Catalog
        </Link>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-32 pb-20 max-w-7xl mx-auto px-6"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
        {/* Checkout Left Column: Details */}
        <div className="lg:col-span-7 space-y-16">
          {/* Section 1: Shipping Address */}
          <section>
            <div className="flex items-center gap-4 mb-8">
              <span className="flex items-center justify-center w-8 h-8 rounded-full bg-secondary-container text-secondary font-bold text-sm">1</span>
              <h2 className="text-3xl font-headline">Shipping Address</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-on-surface-variant uppercase tracking-wider">First Name</label>
                <input className="w-full bg-surface-container-low border-none rounded-xl px-4 py-3 focus:ring-1 focus:ring-primary focus:bg-surface-container-highest transition-all outline-none" placeholder="John" type="text" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-on-surface-variant uppercase tracking-wider">Last Name</label>
                <input className="w-full bg-surface-container-low border-none rounded-xl px-4 py-3 focus:ring-1 focus:ring-primary focus:bg-surface-container-highest transition-all outline-none" placeholder="Doe" type="text" />
              </div>
              <div className="md:col-span-2 space-y-2">
                <label className="text-xs font-bold text-on-surface-variant uppercase tracking-wider">Street Address</label>
                <input className="w-full bg-surface-container-low border-none rounded-xl px-4 py-3 focus:ring-1 focus:ring-primary focus:bg-surface-container-highest transition-all outline-none" placeholder="123 Wellness Way" type="text" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-on-surface-variant uppercase tracking-wider">City</label>
                <input className="w-full bg-surface-container-low border-none rounded-xl px-4 py-3 focus:ring-1 focus:ring-primary focus:bg-surface-container-highest transition-all outline-none" placeholder="San Francisco" type="text" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-on-surface-variant uppercase tracking-wider">Country</label>
                <select className="w-full bg-surface-container-low border-none rounded-xl px-4 py-3 focus:ring-1 focus:ring-primary focus:bg-surface-container-highest transition-all appearance-none outline-none">
                  <option>United States</option>
                  <option>Canada</option>
                  <option>United Kingdom</option>
                </select>
              </div>
            </div>
          </section>

          {/* Section 2: Shipping Method */}
          <section>
            <div className="flex items-center gap-4 mb-8">
              <span className="flex items-center justify-center w-8 h-8 rounded-full bg-secondary-container text-secondary font-bold text-sm">2</span>
              <h2 className="text-3xl font-headline">Shipping Method</h2>
            </div>
            <div className="space-y-4">
              <label className="relative flex items-center p-6 rounded-xl bg-surface-container-lowest border border-outline-variant/20 cursor-pointer hover:bg-surface-container-low transition-all group">
                <input defaultChecked className="w-5 h-5 text-primary focus:ring-primary border-outline" name="shipping" type="radio" />
                <div className="ml-6 flex-1">
                  <span className="block font-bold text-on-surface">Standard Global Shipping</span>
                  <span className="block text-sm text-on-surface-variant">7-14 Business Days</span>
                </div>
                <span className="font-bold text-on-surface">$12.00</span>
              </label>
              <label className="relative flex items-center p-6 rounded-xl bg-surface-container-lowest border border-outline-variant/20 cursor-pointer hover:bg-surface-container-low transition-all group">
                <input className="w-5 h-5 text-primary focus:ring-primary border-outline" name="shipping" type="radio" />
                <div className="ml-6 flex-1">
                  <span className="block font-bold text-on-surface">Express Courier</span>
                  <span className="block text-sm text-on-surface-variant">3-5 Business Days</span>
                </div>
                <span className="font-bold text-on-surface">$35.00</span>
              </label>
            </div>
          </section>

          {/* Section 3: Secure Payment */}
          <section>
            <div className="flex items-center gap-4 mb-8">
              <span className="flex items-center justify-center w-8 h-8 rounded-full bg-secondary-container text-secondary font-bold text-sm">3</span>
              <h2 className="text-3xl font-headline">Secure Payment</h2>
            </div>
            <div className="bg-surface-container-low p-8 rounded-2xl space-y-8">
              <div className="flex gap-4 p-1 bg-surface-dim/20 rounded-xl w-fit">
                <button className="px-6 py-2 bg-surface-container-lowest rounded-lg shadow-sm font-bold text-sm">Credit Card</button>
                <button className="px-6 py-2 rounded-lg font-bold text-sm text-on-surface-variant hover:text-primary transition-colors">PayPal</button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="md:col-span-2 space-y-2">
                  <label className="text-xs font-bold text-on-surface-variant uppercase tracking-wider">Card Number</label>
                  <div className="relative">
                    <input className="w-full bg-surface-container-lowest border-none rounded-xl px-4 py-3 focus:ring-1 focus:ring-primary transition-all outline-none" placeholder="0000 0000 0000 0000" type="text" />
                    <CreditCard className="absolute right-4 top-3 text-on-surface-variant/40 w-5 h-5" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-on-surface-variant uppercase tracking-wider">Expiry Date</label>
                  <input className="w-full bg-surface-container-lowest border-none rounded-xl px-4 py-3 focus:ring-1 focus:ring-primary transition-all outline-none" placeholder="MM / YY" type="text" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-on-surface-variant uppercase tracking-wider">CVV</label>
                  <input className="w-full bg-surface-container-lowest border-none rounded-xl px-4 py-3 focus:ring-1 focus:ring-primary transition-all outline-none" placeholder="123" type="text" />
                </div>
              </div>
            </div>
          </section>

          {/* Trust Badges */}
          <div className="flex flex-wrap items-center gap-8 py-8 border-t border-outline-variant/20">
            <div className="flex items-center gap-3 text-on-surface-variant">
              <Globe className="text-secondary w-5 h-5" />
              <span className="text-sm font-medium">Worldwide Shipping</span>
            </div>
            <div className="flex items-center gap-3 text-on-surface-variant">
              <Shield className="text-secondary w-5 h-5" />
              <span className="text-sm font-medium">Secure Transactions</span>
            </div>
            <div className="flex items-center gap-3 text-on-surface-variant">
              <ShoppingCart className="text-secondary w-5 h-5" />
              <span className="text-sm font-medium">Eco-Friendly Packaging</span>
            </div>
          </div>
        </div>

        {/* Checkout Right Column: Summary */}
        <aside className="lg:col-span-5 sticky top-32">
          <div className="bg-surface-container-lowest rounded-3xl p-8 shadow-sm border border-outline-variant/10 editorial-shadow">
            <h3 className="text-2xl font-headline mb-8">Cart Summary</h3>
            <div className="space-y-6 mb-8">
              {cart.map((item) => (
                <div key={item.id} className="flex gap-4">
                  <div className="w-20 h-20 bg-surface-container-low rounded-xl flex-shrink-0 overflow-hidden">
                    <img alt={item.name} className="w-full h-full object-cover" src={item.image} />
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-start">
                      <h4 className="font-bold text-on-surface">{item.name}</h4>
                      <span className="font-bold text-on-surface">${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                    <p className="text-sm text-on-surface-variant">{item.flavorProfile}</p>
                    <div className="flex items-center gap-3 mt-2">
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="w-6 h-6 flex items-center justify-center rounded-full bg-surface-container-low text-on-surface-variant hover:bg-surface-dim transition-colors"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="text-sm font-bold">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="w-6 h-6 flex items-center justify-center rounded-full bg-surface-container-low text-on-surface-variant hover:bg-surface-dim transition-colors"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-3 py-6 border-t border-outline-variant/10">
              <div className="flex justify-between text-on-surface-variant">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-on-surface-variant">
                <span>Global Shipping</span>
                <span>${shipping.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-on-surface-variant">
                <span>Estimated Tax</span>
                <span>${tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-2xl font-headline font-bold pt-4 text-on-surface border-t border-outline-variant/10 mt-4">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>
            
            <button className="w-full py-5 btn-primary-gradient text-on-primary font-bold rounded-xl shadow-lg hover:opacity-90 transition-opacity flex items-center justify-center gap-3">
              Complete Purchase
              <Lock className="w-4 h-4" />
            </button>
            <p className="mt-4 text-center text-[10px] text-on-surface-variant px-4 font-bold uppercase tracking-wider">
              By clicking "Complete Purchase", you agree to Makhana Global's Terms of Service and Privacy Policy.
            </p>
          </div>
        </aside>
      </div>
    </motion.div>
  );
}
