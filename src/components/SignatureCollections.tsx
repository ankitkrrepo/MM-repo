import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { PRODUCTS } from '../constants';

export default function SignatureCollections() {
  return (
    <section className="py-32 bg-surface-container">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-xl">
            <h2 className="font-headline text-5xl mb-6 text-on-surface">Signature Collections</h2>
            <p className="text-on-surface-variant">From the peaks of the Himalayas to the spices of the Silk Road, explore our curated flavor profiles.</p>
          </div>
          <Link to="/catalog" className="font-body text-sm font-bold border-b-2 border-primary pb-1 hover:text-primary transition-colors">
            VIEW ALL FLAVORS
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {PRODUCTS.slice(0, 3).map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="group"
            >
              <Link to={`/product/${product.id}`}>
                <div className="relative aspect-square rounded-lg overflow-hidden mb-6 bg-surface-container-lowest editorial-shadow">
                  <img 
                    alt={product.name} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                    src={product.image}
                  />
                  {product.tags?.includes('Bestseller') && (
                    <div className="absolute bottom-4 left-4">
                      <span className="bg-secondary text-on-secondary text-[10px] px-3 py-1 rounded-full font-bold uppercase tracking-wider">
                        BESTSELLER
                      </span>
                    </div>
                  )}
                </div>
                <h4 className="font-headline text-xl mb-1 text-on-surface">{product.name}</h4>
                <p className="text-on-surface-variant text-sm mb-4">{product.description.split('.')[0]}.</p>
                <div className="flex items-center justify-between">
                  <span className="font-bold text-lg text-primary">${product.price.toFixed(2)}</span>
                  <div className="flex items-center gap-2">
                    <div className={`w-12 h-1 rounded-full ${
                      product.flavorProfile === 'Mild' ? 'bg-secondary' : 
                      product.flavorProfile === 'Zesty' ? 'bg-tertiary' : 'bg-outline'
                    }`}></div>
                    <span className={`text-[10px] font-bold uppercase tracking-wider ${
                      product.flavorProfile === 'Mild' ? 'text-secondary' : 
                      product.flavorProfile === 'Zesty' ? 'text-tertiary' : 'text-outline'
                    }`}>
                      {product.flavorProfile}
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
