import { motion } from 'motion/react';
import { ArrowRight, MessageCircle } from 'lucide-react';

export function Hero() {
  const whatsappUrl = `https://wa.me/919576710447?text=Hello,%20I%20want%20Solar%20System%20Details`;

  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-brand-blue-dark">
      {/* Background Image / Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1509391366360-12009a308569?q=80&w=2072&auto=format&fit=crop" 
          alt="Solar panels on rooftop" 
          className="w-full h-full object-cover opacity-30 mix-blend-overlay"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-blue-dark via-brand-blue-dark/80 to-transparent"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block py-1 px-3 rounded-full bg-brand-green/20 text-brand-yellow border border-brand-yellow/30 text-sm font-semibold tracking-wide mb-6">
              Leading Solar Provider in Bihar & Jharkhand
            </span>
            <h1 className="text-4xl md:text-6xl font-display font-bold text-white mb-6 leading-tight">
              Power Your Future With <span className="text-brand-yellow">Clean Energy</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-200 mb-8 max-w-2xl leading-relaxed">
              We provide high-quality solar panels, batteries, inverters, expert installation, guaranteed subsidy support, and complete solar energy solutions.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-brand-green hover:bg-brand-green-dark text-white rounded-lg font-medium transition-all shadow-lg shadow-brand-green/30 text-lg hover:-translate-y-1"
              >
                Get Free Quote <ArrowRight className="w-5 h-5" />
              </a>
              <a 
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white hover:bg-gray-50 text-brand-blue-dark border border-gray-200 rounded-lg font-medium transition-all text-lg hover:-translate-y-1 shadow-lg shadow-black/10"
              >
                <MessageCircle className="w-5 h-5 text-[#25D366]" /> WhatsApp Now
              </a>
            </div>

            <div className="mt-10 flex items-center gap-6 text-white text-sm font-medium">
              <div className="flex items-center gap-2">
                <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center backdrop-blur-md shadow-inner">
                  <span className="text-brand-yellow font-bold text-lg">78k</span>
                </div>
                <span>Subsidy<br />Support</span>
              </div>
              <div className="h-8 w-px bg-white/20"></div>
              <div className="flex items-center gap-2">
                <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center backdrop-blur-md shadow-inner">
                  <span className="text-brand-green font-bold text-lg">1k+</span>
                </div>
                <span>Happy<br />Customers</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
