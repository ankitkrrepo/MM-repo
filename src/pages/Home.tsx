import Hero from '../components/Hero';
import Benefits from '../components/Benefits';
import SignatureCollections from '../components/SignatureCollections';
import Newsletter from '../components/Newsletter';
import { motion } from 'motion/react';

export default function Home() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <Hero />
      <Benefits />
      <SignatureCollections />
      <Newsletter />
    </motion.div>
  );
}
