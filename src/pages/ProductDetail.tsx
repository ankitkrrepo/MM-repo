import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Star, Plus, Minus, Shield, Zap, Dumbbell, Leaf } from 'lucide-react';
import { PRODUCTS } from '../constants';
import { useCart } from '../CartContext';

export default function ProductDetail() {
  const { id } = useParams();
  const product = PRODUCTS.find(p => p.id === id);
  const [quantity, setQuantity] = React.useState(1);
  const { addToCart } = useCart();

  if (!product) return <div className="pt-40 text-center">Product not found</div>;

  const handleAddToCart = () => {
    addToCart(product, quantity);
  };

  const reviews = [
    { name: 'Eleanor L.', initial: 'EL', text: "The crunch is unparalleled. I've tried many brands, but the Himalayan Pink Salt version is perfectly balanced. It's my go-to afternoon snack.", rating: 5 },
    { name: 'Marcus K.', initial: 'MK', text: "Incredible nutrient profile for someone on keto. It's hard to find high-end snacks that actually feel premium. Shipping was fast to London!", rating: 4 },
    { name: 'Sarah J.', initial: 'SJ', text: "Love the minimal packaging and the editorial vibe. You can really tell these aren't your typical grocery store snacks. Pure quality.", rating: 5 },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-32 pb-20"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Hero Product Section */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-24">
          <div className="lg:col-span-7 relative">
            <div className="bg-surface-container-low rounded-xl aspect-[4/5] overflow-hidden flex items-center justify-center p-12">
              <img 
                alt={product.name} 
                className="w-full h-full object-contain mix-blend-multiply" 
                src={product.image}
              />
            </div>
            <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-secondary-container rounded-xl flex flex-col items-center justify-center text-center p-4 border border-secondary/10 shadow-lg">
              <span className="text-secondary font-headline text-3xl font-bold">100%</span>
              <span className="text-on-secondary-container font-body text-xs tracking-widest uppercase font-bold">Organic & Pure</span>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-center">
            <div className="mb-4">
              {product.tags?.map(tag => (
                <span key={tag} className="inline-block bg-secondary-container text-secondary px-3 py-1 rounded-full text-xs font-bold tracking-widest mb-4 mr-2 uppercase">
                  {tag}
                </span>
              ))}
              <h1 className="font-headline text-5xl lg:text-6xl text-on-surface leading-tight mb-6">{product.name}</h1>
            </div>
            <p className="text-on-surface-variant text-lg leading-relaxed mb-8">
              {product.description}
            </p>
            <div className="flex items-center gap-4 mb-10">
              <span className="text-3xl font-headline text-primary">${product.price.toFixed(2)}</span>
              <span className="text-on-surface-variant/60 line-through text-lg">${(product.price * 1.2).toFixed(2)}</span>
            </div>
            
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="flex-1 flex items-center justify-between border border-outline-variant/30 rounded-xl px-4 py-3">
                  <button 
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="text-primary hover:bg-primary-fixed p-1 rounded transition-colors"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="font-bold">{quantity}</span>
                  <button 
                    onClick={() => setQuantity(quantity + 1)}
                    className="text-primary hover:bg-primary-fixed p-1 rounded transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
                <button 
                  onClick={handleAddToCart}
                  className="btn-primary-gradient flex-[2] text-on-primary py-4 px-8 rounded-xl font-bold tracking-wide shadow-lg hover:shadow-xl transition-all"
                >
                  Add to Cart
                </button>
              </div>
            </div>

            <div className="mt-12 grid grid-cols-3 gap-4 border-t border-outline-variant/20 pt-8">
              <div className="text-center">
                <Leaf className="text-secondary w-6 h-6 mx-auto mb-2" />
                <p className="text-[10px] font-bold uppercase tracking-tighter opacity-70">Vegan</p>
              </div>
              <div className="text-center border-x border-outline-variant/20">
                <Zap className="text-tertiary w-6 h-6 mx-auto mb-2" />
                <p className="text-[10px] font-bold uppercase tracking-tighter opacity-70">Gluten Free</p>
              </div>
              <div className="text-center">
                <Dumbbell className="text-primary w-6 h-6 mx-auto mb-2" />
                <p className="text-[10px] font-bold uppercase tracking-tighter opacity-70">High Protein</p>
              </div>
            </div>
          </div>
        </section>

        {/* Nutritional Info */}
        <section className="bg-surface-container-low py-24 -mx-6 px-6">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="md:col-span-2 bg-surface-container-lowest p-8 lg:p-12 rounded-xl border border-outline-variant/10 shadow-sm">
              <h2 className="font-headline text-3xl mb-8">Nutritional Integrity</h2>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="border-b border-outline-variant/20">
                    <tr className="text-xs font-bold uppercase text-on-surface-variant/60 tracking-wider">
                      <th className="py-4 font-normal">Component</th>
                      <th className="py-4 font-normal text-right">Per Serving (30g)</th>
                      <th className="py-4 font-normal text-right">% DV</th>
                    </tr>
                  </thead>
                  <tbody className="text-sm font-body divide-y divide-outline-variant/10">
                    {Object.entries(product.nutritionalInfo || {}).map(([key, value]) => (
                      <tr key={key}>
                        <td className="py-4 font-bold capitalize">{key}</td>
                        <td className="py-4 text-right">{value}</td>
                        <td className="py-4 text-right">{key === 'calories' || key === 'protein' ? '—' : '5-11%'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            <div className="bg-surface-container p-8 lg:p-12 rounded-xl flex flex-col justify-between border border-outline-variant/5">
              <div>
                <h3 className="font-headline text-2xl mb-6">Simple Ingredients</h3>
                <ul className="space-y-4">
                  {['Popped Lotus Seeds (Makhana)', 'Cold-Pressed Olive Oil', 'Himalayan Pink Salt', 'Black Pepper Extract'].map(ing => (
                    <li key={ing} className="flex items-start gap-3">
                      <span className="w-1.5 h-1.5 bg-primary mt-2 rounded-full"></span>
                      <span className="text-sm">{ing}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-12 p-6 bg-surface-container-lowest rounded-lg border border-outline-variant/10">
                <p className="text-xs italic text-on-surface-variant/80">
                  "Our mission is to provide the world with the ancient wisdom of the Makhana, refined for the modern palate."
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Reviews */}
        <section className="py-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
            <div>
              <h2 className="font-headline text-4xl mb-4">Voices of the Movement</h2>
              <div className="flex items-center gap-2">
                <div className="flex text-tertiary">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`w-5 h-5 ${i < 4 ? 'fill-current' : ''}`} />
                  ))}
                </div>
                <span className="font-bold text-sm">4.8 (2.4k Reviews)</span>
              </div>
            </div>
            <button className="border border-outline px-8 py-3 rounded-xl font-bold text-sm hover:bg-surface-container transition-colors">
              Write a Review
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {reviews.map((review, i) => (
              <div key={i} className="bg-surface-container-lowest p-8 rounded-xl border border-outline-variant/10 editorial-shadow">
                <div className="flex text-tertiary mb-4">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} className={`w-4 h-4 ${j < review.rating ? 'fill-current' : ''}`} />
                  ))}
                </div>
                <p className="text-on-surface mb-6 font-body leading-relaxed text-sm">
                  {review.text}
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary-fixed flex items-center justify-center text-on-primary-fixed-variant font-bold text-xs">
                    {review.initial}
                  </div>
                  <div>
                    <p className="text-sm font-bold">{review.name}</p>
                    <p className="text-[10px] uppercase text-on-surface-variant/60 tracking-widest font-bold">Verified Buyer</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Related Products */}
        <section className="py-24 border-t border-outline-variant/10">
          <h2 className="font-headline text-3xl mb-12">Discover More Flavors</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {PRODUCTS.filter(p => p.id !== id).map((p) => (
              <Link key={p.id} to={`/product/${p.id}`} className="group cursor-pointer">
                <div className="bg-surface-container-low rounded-xl aspect-square mb-4 overflow-hidden relative">
                  <img 
                    alt={p.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                    src={p.image}
                  />
                </div>
                <h4 className="font-headline text-lg group-hover:text-primary transition-colors">{p.name}</h4>
                <p className="text-on-surface-variant text-sm">${p.price.toFixed(2)}</p>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </motion.div>
  );
}
