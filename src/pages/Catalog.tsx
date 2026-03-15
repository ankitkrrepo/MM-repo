import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Search, Filter, Heart, Leaf } from 'lucide-react';
import { PRODUCTS } from '../constants';
import { useCart } from '../CartContext';

export default function Catalog() {
  const [selectedCategory, setSelectedCategory] = React.useState<string[]>([]);
  const { addToCart } = useCart();
  
  const categories = ['Savory & Salty', 'Spicy & Bold', 'Zesty & Tangy', 'Original'];
  
  const filteredProducts = selectedCategory.length > 0 
    ? PRODUCTS.filter(p => selectedCategory.includes(p.category))
    : PRODUCTS;

  const toggleCategory = (cat: string) => {
    setSelectedCategory(prev => 
      prev.includes(cat) ? prev.filter(c => c !== cat) : [...prev, cat]
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-32 pb-20 max-w-7xl mx-auto px-6"
    >
      <header className="mb-16">
        <div className="max-w-2xl">
          <span className="font-body text-xs tracking-[0.2em] font-bold text-secondary uppercase mb-4 block">Our Collection</span>
          <h1 className="font-headline text-5xl md:text-6xl text-on-surface leading-tight mb-6 italic">The Art of Mindful Crunching</h1>
          <p className="text-on-surface-variant text-lg leading-relaxed">Sourced from the heart of pristine waters, our fox nuts are hand-picked, sun-dried, and roasted to perfection with artisanal seasonings.</p>
        </div>
      </header>

      <div className="flex flex-col lg:flex-row gap-12">
        {/* Sidebar Filters */}
        <aside className="w-full lg:w-64 space-y-10">
          <div>
            <h3 className="font-bold text-sm uppercase tracking-widest mb-6 border-b border-outline-variant/30 pb-2">Flavor Profile</h3>
            <div className="space-y-4">
              {categories.map(cat => (
                <label key={cat} className="flex items-center gap-3 cursor-pointer group">
                  <input 
                    type="checkbox" 
                    className="rounded border-outline-variant text-primary focus:ring-primary"
                    checked={selectedCategory.includes(cat)}
                    onChange={() => toggleCategory(cat)}
                  />
                  <span className="text-sm font-medium group-hover:text-primary transition-colors">{cat}</span>
                </label>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-bold text-sm uppercase tracking-widest mb-6 border-b border-outline-variant/30 pb-2">Pack Size</h3>
            <div className="flex flex-wrap gap-2">
              {['50G', '100G', '250G', 'VALUE BUNDLE'].map(size => (
                <button 
                  key={size}
                  className={`px-4 py-2 rounded-full border border-outline-variant text-xs font-bold transition-colors ${
                    size === '100G' ? 'bg-primary text-on-primary border-primary' : 'hover:bg-primary-fixed'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <div className="p-6 bg-secondary-container/30 rounded-xl border border-secondary/10">
            <Leaf className="text-secondary w-6 h-6 mb-3" />
            <h4 className="font-bold text-sm mb-2">Organic Certified</h4>
            <p className="text-xs text-on-secondary-container leading-relaxed">Our processes follow strict international organic standards for purity.</p>
          </div>
        </aside>

        {/* Product Grid */}
        <section className="flex-1">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-16">
            {filteredProducts.map((product) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="group"
              >
                <Link to={`/product/${product.id}`}>
                  <div className="relative aspect-[4/5] bg-surface-container-low rounded-lg overflow-hidden mb-6 flex items-center justify-center p-8 transition-transform duration-500 group-hover:scale-[1.02]">
                    <img 
                      alt={product.name} 
                      className="w-full h-full object-contain mix-blend-multiply transition-transform group-hover:-rotate-3" 
                      src={product.image}
                    />
                    {product.tags?.includes('Bestseller') && (
                      <div className="absolute top-4 left-4">
                        <span className="bg-surface-container-lowest text-on-surface px-3 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase shadow-sm">
                          Bestseller
                        </span>
                      </div>
                    )}
                  </div>
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="font-headline text-2xl text-on-surface italic">{product.name}</h3>
                      <p className="text-on-surface-variant text-sm">{product.description.split('.')[0]}.</p>
                    </div>
                    <span className="font-bold text-xl">${product.price.toFixed(2)}</span>
                  </div>
                </Link>
                <div className="flex items-center gap-4 mt-6">
                  <button 
                    onClick={() => addToCart(product)}
                    className="flex-1 btn-primary-gradient text-on-primary py-3 rounded-xl font-bold text-sm tracking-wide shadow-lg shadow-primary/20 hover:opacity-90 transition-all"
                  >
                    Add to Cart
                  </button>
                  <button className="w-12 h-12 flex items-center justify-center rounded-xl border border-outline-variant/30 hover:bg-surface-container transition-colors">
                    <Heart className="w-5 h-5" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      </div>
    </motion.div>
  );
}
