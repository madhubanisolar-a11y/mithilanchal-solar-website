import { motion } from 'motion/react';
import { Target, Users, ShieldCheck, Zap, ArrowRight, MapPin } from 'lucide-react';

export function CompanyInfo() {
  const stats = [
    { label: 'Installations', value: '500+', icon: Zap },
    { label: 'Happy Customers', value: '1000+', icon: Users },
    { label: 'Support', value: '24×7', icon: Target },
    { label: 'Govt Approved', value: '100%', icon: ShieldCheck },
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* About Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-square rounded-2xl overflow-hidden shadow-2xl relative z-10">
              <img 
                src="https://images.unsplash.com/photo-1613665813446-82a78c468a1d?q=80&w=2058&auto=format&fit=crop" 
                alt="Solar Panel Installation Team" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-brand-yellow rounded-2xl -z-0"></div>
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-brand-green/20 rounded-full blur-xl -z-0"></div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-6">
              About <span className="text-brand-green">Our Company</span>
            </h2>
            <p className="text-gray-600 text-lg mb-6 leading-relaxed">
              We provide high-quality solar energy solutions including solar panels, batteries, inverters, installation, maintenance, and subsidy services at affordable prices across Bihar & Jharkhand.
            </p>
            <ul className="space-y-4 mb-8">
              {[
                'Expert Installation Team',
                'High-Quality Materials & Equipment',
                'Comprehensive Subsidy Documentation Support',
                'Fast & Reliable Service'
              ].map((item, idx) => (
                <li key={idx} className="flex items-center gap-3 text-gray-700 font-medium">
                  <div className="w-6 h-6 rounded-full bg-brand-green/20 flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-3.5 h-3.5 text-brand-green" />
                  </div>
                  {item}
                </li>
              ))}
            </ul>
            <a href="#services" className="inline-flex items-center font-semibold text-brand-blue-dark hover:text-brand-green transition-colors gap-2">
              Discover Our Services <ArrowRight className="w-4 h-4" />
            </a>
          </motion.div>
        </div>

        {/* Why Choose Us Counters */}
        <div className="bg-brand-blue-dark rounded-3xl p-10 md:p-14 shadow-2xl overflow-hidden relative mb-20 text-white">
           <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl"></div>
           <div className="absolute bottom-0 left-0 w-64 h-64 bg-brand-green/20 rounded-full blur-3xl"></div>
           
           <div className="relative z-10 text-center mb-12">
             <h2 className="text-3xl font-display font-bold mb-4">Why Choose Us?</h2>
             <p className="text-gray-300 max-w-2xl mx-auto">Committed to excellence, fast installations, and providing the cleanest energy solutions for residential and commercial needs.</p>
           </div>

           <div className="grid grid-cols-2 md:grid-cols-4 gap-8 relative z-10">
             {stats.map((stat, idx) => {
               const Icon = stat.icon;
               return (
                 <div key={idx} className="text-center group">
                   <div className="w-16 h-16 mx-auto bg-white/10 rounded-2xl flex items-center justify-center mb-4 group-hover:bg-brand-yellow/20 group-hover:-translate-y-2 transition-all duration-300">
                     <Icon className="w-8 h-8 text-brand-yellow" />
                   </div>
                   <div className="text-3xl font-bold font-display text-white mb-1">{stat.value}</div>
                   <div className="text-sm font-medium text-gray-400 uppercase tracking-wider">{stat.label}</div>
                 </div>
               );
             })}
           </div>
        </div>

        {/* Service Areas */}
        <div className="text-center max-w-3xl mx-auto">
          <h3 className="text-2xl font-display font-bold text-gray-900 mb-4">Our Service Areas</h3>
          <p className="text-gray-600 mb-8">We are actively providing solar solutions in these key regions and surrounding locations.</p>
          <div className="flex flex-wrap justify-center gap-4">
            {['Bihar', 'Jharkhand', 'Madhubani', 'Darbhanga', 'Patna', 'Muzaffarpur', 'Samastipur'].map((area) => (
              <div key={area} className="flex items-center gap-2 bg-gray-50 border border-gray-200 px-4 py-2 rounded-full text-gray-700 shadow-sm hover:border-brand-green hover:shadow-md transition-all">
                <MapPin className="w-4 h-4 text-brand-green" />
                <span className="font-medium">{area}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
