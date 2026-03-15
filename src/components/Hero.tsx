import { motion } from 'motion/react';
import { ArrowRight, Star } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-surface pt-20">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center w-full">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="z-10"
        >
          <span className="font-body text-xs tracking-[0.2em] text-tertiary mb-6 block font-bold">ESTABLISHED IN TRADITION</span>
          <h1 className="font-headline text-4xl md:text-6xl lg:text-8xl text-on-surface leading-[1.1] mb-8 -ml-1">
            The Ancient <span className="italic">Superfood</span> for the Modern World
          </h1>
          <p className="text-on-surface-variant text-lg max-w-lg mb-10 leading-relaxed">
            Experience the crunch of pure wellness. Hand-picked fox nuts, roasted to perfection and infused with global flavors.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link to="/catalog" className="btn-primary-gradient text-on-primary px-8 py-4 rounded-xl font-bold editorial-shadow hover:opacity-90 transition-all flex items-center gap-2">
              Shop Now
              <ArrowRight className="w-5 h-5" />
            </Link>
            <button className="px-8 py-4 rounded-xl font-bold border border-outline-variant/30 hover:bg-surface-container transition-colors">
              Discover Benefits
            </button>
          </div>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="relative"
        >
          <div className="aspect-[4/5] bg-surface-container-low rounded-[2rem] overflow-hidden editorial-shadow transform lg:rotate-3">
            <img 
              alt="Premium white makhana fox nuts in a ceramic bowl" 
              className="w-full h-full object-cover mix-blend-multiply opacity-90" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBiwx-a869Hcm2q0xxIw4V08vbKotPDiQGpLUGBVvZjI6ioWxOxwapMg9ZkFCSPl9OTPJRy7m0Yr1apoZlemVzwZL__c3SIIE3wz017_3ZJxeUwaw3mEpAdnFkFh-WMM5hSREU73N1hMecuynrtEsZAn3mpdZxWqQ2sEMSa13YA7bGAoUkzXOYa0T29VpLJQspQ3KF5Yzj4EkZlI_hdT1cDyWZOrs_SL1ofOTpj32am0dt95Eo8xh1Z3ISSaTD6O0AnQKhrUOy8sEED"
            />
          </div>
          
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="absolute -bottom-6 -left-4 md:-bottom-10 md:-left-10 bg-surface-container-lowest p-4 md:p-6 rounded-xl editorial-shadow max-w-[160px] md:max-w-[200px]"
          >
            <div className="flex text-secondary mb-2">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-current" />
              ))}
            </div>
            <p className="text-xs font-medium leading-tight">"The perfect healthy crunch I've been looking for."</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
