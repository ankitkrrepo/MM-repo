import { motion } from 'motion/react';

export default function Newsletter() {
  return (
    <section className="py-32 bg-surface">
      <div className="max-w-5xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-surface-container-low rounded-[2rem] p-12 lg:p-20 text-center relative overflow-hidden border border-outline-variant/10"
        >
          <div className="absolute -top-20 -right-20 w-64 h-64 bg-primary/5 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-secondary/5 rounded-full blur-3xl"></div>
          
          <div className="relative z-10">
            <h2 className="font-headline text-4xl lg:text-5xl mb-6 text-on-surface">Stay Healthy with Makhana</h2>
            <p className="text-on-surface-variant text-lg max-w-2xl mx-auto mb-12">
              Sign up for our newsletter to receive exclusive offers and health tips.
            </p>
            
            <form className="max-w-md mx-auto flex flex-col sm:flex-row gap-4" onSubmit={(e) => e.preventDefault()}>
              <div className="flex-grow">
                <input 
                  className="w-full px-6 py-4 rounded-xl bg-surface-container-lowest border-none focus:ring-2 focus:ring-primary/20 font-body transition-all outline-none" 
                  placeholder="Enter your email address" 
                  type="email"
                  required
                />
              </div>
              <button 
                className="btn-primary-gradient text-on-primary px-10 py-4 rounded-xl font-bold editorial-shadow hover:scale-[1.02] transition-transform" 
                type="submit"
              >
                Subscribe
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
