import { motion } from 'motion/react';
import { Dumbbell, Leaf, Zap } from 'lucide-react';

export default function Benefits() {
  const benefits = [
    {
      title: 'Rich in Protein',
      description: 'A plant-based powerhouse that fuels your muscles and keeps you satiated longer.',
      icon: Dumbbell,
      color: 'text-primary',
      bg: 'bg-surface-container-low'
    },
    {
      title: 'Gluten-Free Pureness',
      description: 'Naturally harvested without additives. Perfect for mindful snacking at any time of day.',
      icon: Leaf,
      color: 'text-secondary',
      bg: 'bg-secondary-container/30',
      tags: ['Organic', 'Vegan']
    },
    {
      title: 'Low Calorie',
      description: 'Indulge without the guilt. High volume, low impact on your daily intake goals.',
      icon: Zap,
      color: 'text-tertiary',
      bg: 'bg-surface-container-low'
    }
  ];

  return (
    <section id="benefits" className="py-32 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-20">
        <h2 className="font-headline text-4xl lg:text-5xl mb-4">Crafted by Nature</h2>
        <div className="h-1 w-20 bg-primary mx-auto rounded-full"></div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {benefits.map((benefit, index) => (
          <motion.div
            key={benefit.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.2 }}
            className={`${benefit.bg} p-10 rounded-xl flex flex-col justify-between h-80 transition-transform hover:-translate-y-2 border border-outline-variant/5`}
          >
            <div className="flex flex-col gap-4">
              {benefit.tags && (
                <div className="flex gap-2">
                  {benefit.tags.map(tag => (
                    <span key={tag} className="bg-secondary-container text-secondary px-3 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase">
                      {tag}
                    </span>
                  ))}
                </div>
              )}
              <benefit.icon className={`${benefit.color} w-10 h-10`} />
            </div>
            <div>
              <h3 className={`font-headline text-2xl mb-3 ${benefit.color === 'text-secondary' ? 'text-secondary' : ''}`}>
                {benefit.title}
              </h3>
              <p className="text-on-surface-variant text-sm leading-relaxed">
                {benefit.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
