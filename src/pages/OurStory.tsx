import React from 'react';
import { motion } from 'motion/react';
import { Leaf, Heart, Globe, ShieldCheck } from 'lucide-react';

export default function OurStory() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-32 pb-20"
    >
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 mb-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="order-2 lg:order-1">
            <span className="font-body text-xs tracking-[0.2em] font-bold text-secondary uppercase mb-4 block">Our Heritage</span>
            <h1 className="font-headline text-4xl md:text-6xl lg:text-7xl text-on-surface leading-tight mb-8 italic">
              Rooted in Tradition, <br className="hidden md:block" />Refined for Today.
            </h1>
            <p className="text-on-surface-variant text-base md:text-lg leading-relaxed mb-8">
              Makhana Global was born from a simple realization: the world's most nutritious snacks are often the most overlooked. Our journey began in the pristine wetlands of Bihar, India, where the fox nut has been harvested for over 3,000 years.
            </p>
            <div className="flex items-center gap-4 p-5 md:p-6 bg-stone-50 rounded-2xl border border-stone-100">
              <div className="w-10 h-10 md:w-12 md:h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                <Leaf className="text-primary w-5 h-5 md:w-6 md:h-6" />
              </div>
              <p className="text-xs md:text-sm text-stone-600 italic">
                "We don't just sell snacks; we share a legacy of mindful nourishment that spans generations."
              </p>
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&q=80&w=1000" 
                alt="Harvesting Fox Nuts" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="bg-stone-900 py-24 text-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="font-headline text-4xl md:text-5xl mb-6">The Pillars of Our Craft</h2>
            <p className="text-stone-400 text-lg">Every seed we pop and every flavor we blend is guided by our commitment to three core principles.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center space-y-6">
              <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-8">
                <ShieldCheck className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-2xl font-headline italic">Uncompromising Purity</h3>
              <p className="text-stone-400 leading-relaxed">
                We source only the highest grade 'Suta' makhana. No preservatives, no artificial colors, and no hidden sugars. Just pure, organic goodness.
              </p>
            </div>
            <div className="text-center space-y-6">
              <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-8">
                <Heart className="w-8 h-8 text-secondary" />
              </div>
              <h3 className="text-2xl font-headline italic">Artisanal Integrity</h3>
              <p className="text-stone-400 leading-relaxed">
                Our flavors are crafted by master blenders who understand the delicate balance of spices. Each batch is small, ensuring perfection in every crunch.
              </p>
            </div>
            <div className="text-center space-y-6">
              <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-8">
                <Globe className="w-8 h-8 text-emerald-400" />
              </div>
              <h3 className="text-2xl font-headline italic">Ethical Sourcing</h3>
              <p className="text-stone-400 leading-relaxed">
                We work directly with farming cooperatives, ensuring fair wages and sustainable harvesting practices that protect the wetlands.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <img src="https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&q=80&w=500" className="rounded-2xl aspect-square object-cover" alt="Process 1" />
              <img src="https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&q=80&w=500" className="rounded-2xl aspect-[3/4] object-cover" alt="Process 2" />
            </div>
            <div className="space-y-4 pt-12">
              <img src="https://images.unsplash.com/photo-1495107336281-19951570df21?auto=format&fit=crop&q=80&w=500" className="rounded-2xl aspect-[3/4] object-cover" alt="Process 3" />
              <img src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=500" className="rounded-2xl aspect-square object-cover" alt="Process 4" />
            </div>
          </div>
          <div>
            <h2 className="font-headline text-4xl md:text-5xl mb-8">The Journey of a Seed</h2>
            <div className="space-y-12">
              <div className="flex gap-6">
                <span className="text-4xl font-headline text-stone-200">01</span>
                <div>
                  <h4 className="text-xl font-bold mb-2">The Harvest</h4>
                  <p className="text-stone-600">Seeds are hand-collected from the bottom of lotus ponds during the late summer months.</p>
                </div>
              </div>
              <div className="flex gap-6">
                <span className="text-4xl font-headline text-stone-200">02</span>
                <div>
                  <h4 className="text-xl font-bold mb-2">Sun Drying</h4>
                  <p className="text-stone-600">The seeds are cleaned and spread out to dry naturally under the intense tropical sun.</p>
                </div>
              </div>
              <div className="flex gap-6">
                <span className="text-4xl font-headline text-stone-200">03</span>
                <div>
                  <h4 className="text-xl font-bold mb-2">The Pop</h4>
                  <p className="text-stone-600">Using traditional clay ovens, the seeds are roasted until they pop into the light, airy snacks you love.</p>
                </div>
              </div>
              <div className="flex gap-6">
                <span className="text-4xl font-headline text-stone-200">04</span>
                <div>
                  <h4 className="text-xl font-bold mb-2">Artisanal Blending</h4>
                  <p className="text-stone-600">Finally, they are tossed in cold-pressed oils and dusted with our signature spice blends.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-5xl mx-auto px-6 py-24 text-center">
        <div className="bg-primary-container/30 rounded-[3rem] p-12 md:p-20 border border-primary/10">
          <h2 className="font-headline text-4xl md:text-6xl mb-8 italic">Join the Movement</h2>
          <p className="text-xl text-stone-600 mb-12 max-w-2xl mx-auto">
            Experience the snack that's been nourishing the East for millennia, now reimagined for your modern lifestyle.
          </p>
          <button className="btn-primary-gradient text-on-primary px-12 py-5 rounded-full font-bold text-lg shadow-xl hover:scale-105 transition-transform">
            Shop the Collection
          </button>
        </div>
      </section>
    </motion.div>
  );
}
