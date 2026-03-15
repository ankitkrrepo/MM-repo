import { Camera, Share2, CreditCard, Shield, Globe } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-surface-dim pt-24 pb-12 border-t border-outline-variant/10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div className="lg:col-span-2">
            <span className="font-headline text-2xl font-bold text-primary mb-6 block">Makhana Global</span>
            <p className="text-on-surface-variant max-w-sm leading-relaxed mb-8">
              © 2024 Makhana Global. Providing premium fox nuts worldwide. International shipping available to over 50 countries.
            </p>
            <div className="flex gap-4">
              <a className="p-2 bg-surface-container rounded-full hover:bg-primary-fixed transition-colors" href="#">
                <Camera className="text-on-surface w-5 h-5" />
              </a>
              <a className="p-2 bg-surface-container rounded-full hover:bg-primary-fixed transition-colors" href="#">
                <Share2 className="text-on-surface w-5 h-5" />
              </a>
            </div>
          </div>
          <div>
            <h5 class="font-body text-xs font-bold tracking-widest uppercase mb-6">Experience</h5>
            <ul className="space-y-4 text-sm text-on-surface-variant">
              <li><a className="hover:text-primary transition-colors" href="#">Instagram</a></li>
              <li><a className="hover:text-primary transition-colors" href="#">Facebook</a></li>
              <li><a className="hover:text-primary transition-colors" href="#">Recipes</a></li>
              <li><a className="hover:text-primary transition-colors" href="#">Wholesale</a></li>
            </ul>
          </div>
          <div>
            <h5 class="font-body text-xs font-bold tracking-widest uppercase mb-6">Support</h5>
            <ul className="space-y-4 text-sm text-on-surface-variant">
              <li><a className="hover:text-primary transition-colors" href="#">Shipping Policy</a></li>
              <li><a className="hover:text-primary transition-colors" href="#">Contact Us</a></li>
              <li><a className="hover:text-primary transition-colors" href="#">Privacy</a></li>
              <li><a className="hover:text-primary transition-colors" href="#">Terms of Service</a></li>
            </ul>
          </div>
        </div>
        <div className="pt-12 border-t border-outline-variant/20 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[10px] text-outline font-medium tracking-widest uppercase">Purity in Every Crunch © 2024</p>
          <div className="flex gap-6">
            <CreditCard className="text-outline w-5 h-5" />
            <Shield className="text-outline w-5 h-5" />
            <Globe className="text-outline w-5 h-5" />
          </div>
        </div>
      </div>
    </footer>
  );
}
