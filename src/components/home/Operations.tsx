import { useState } from 'react';
import { motion } from 'motion/react';
import { Wrench, Battery, Zap, Settings, Truck, Factory, FileText, Sun } from 'lucide-react';

export function Operations() {
  const [bill, setBill] = useState('');
  const [result, setResult] = useState<{size: string, savings: string, subsidy: string} | null>(null);

  const calculateSolar = (e: React.FormEvent) => {
    e.preventDefault();
    const billNum = parseFloat(bill);
    if (isNaN(billNum) || billNum <= 0) return;

    // Simple rough calculation logic for demonstration
    // Assuming 1KW saves roughly ₹1000-₹1500 per month
    let kw = Math.ceil(billNum / 1200);
    if (kw < 1) kw = 1;

    let subsidy = '₹0';
    if (kw >= 1 && kw < 2) subsidy = '₹30,000';
    if (kw >= 2 && kw < 3) subsidy = '₹60,000';
    if (kw >= 3) subsidy = '₹78,000 (Max)';

    const yearlySavings = (billNum * 12).toLocaleString('en-IN');

    setResult({
      size: `${kw}KW System`,
      savings: `₹${yearlySavings}/year`,
      subsidy: subsidy
    });
  };

  const services = [
    { name: 'Solar Installation', icon: Sun },
    { name: 'Solar Maintenance', icon: Wrench },
    { name: 'Battery Replacement', icon: Battery },
    { name: 'Inverter Repair', icon: Zap },
    { name: 'Solar Cleaning', icon: Settings },
    { name: 'Commercial Projects', icon: Factory },
    { name: 'Industrial Setup', icon: Truck },
    { name: 'Subsidy Documentation', icon: FileText },
  ];

  return (
    <div className="bg-gray-50 border-t border-gray-100">
      
      {/* Services Section */}
      <section id="services" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-4">Our <span className="text-brand-green">Services</span></h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">We provide end-to-end solar solutions from planning to long-term maintenance.</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {services.map((service, idx) => {
              const Icon = service.icon;
              return (
                <motion.div 
                  key={idx}
                  whileHover={{ scale: 1.05 }}
                  className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 text-center group cursor-pointer hover:shadow-lg transition-all"
                >
                  <div className="w-14 h-14 mx-auto bg-brand-green/10 rounded-full flex items-center justify-center mb-4 group-hover:bg-brand-green transition-colors">
                    <Icon className="w-7 h-7 text-brand-green group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="font-semibold text-gray-800 text-sm md:text-base">{service.name}</h3>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Calculator Section */}
      <section className="py-20 bg-brand-blue-dark relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-green/20 rounded-full blur-3xl -z-0"></div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="bg-white rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row">
            
            <div className="bg-gradient-to-br from-brand-green to-brand-green-dark p-10 text-white md:w-1/2 flex flex-col justify-center">
              <h3 className="text-2xl font-bold font-display mb-4">Solar Calculator</h3>
              <p className="text-green-50 mb-8 text-sm leading-relaxed">
                Enter your average monthly electricity bill to see what size solar system you need, how much you can save, and your estimated government subsidy.
              </p>
              <form onSubmit={calculateSolar} className="space-y-4">
                <div>
                  <label htmlFor="bill" className="block text-sm font-medium text-green-100 mb-1">Monthly Bill (₹)</label>
                  <input
                    type="number"
                    id="bill"
                    placeholder="e.g. 2500"
                    value={bill}
                    onChange={(e) => setBill(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-brand-yellow font-mono"
                    required
                  />
                </div>
                <button type="submit" className="w-full bg-brand-yellow text-brand-blue-dark font-bold py-3 rounded-xl shadow-lg hover:bg-yellow-400 transition-colors">
                  Calculate Savings
                </button>
              </form>
            </div>

            <div className="p-10 md:w-1/2 flex items-center justify-center bg-gray-50">
              {!result ? (
                <div className="text-center text-gray-400 flex flex-col items-center">
                   <Zap className="w-12 h-12 mb-4 opacity-50" />
                   <p>Your tailored estimate will appear here.</p>
                </div>
              ) : (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="w-full space-y-6"
                >
                  <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 text-center">
                    <p className="text-sm font-medium text-gray-500 uppercase tracking-widest mb-1">Recommended Size</p>
                    <p className="text-2xl font-bold text-brand-blue-dark font-display">{result.size}</p>
                  </div>
                  
                  <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 text-center">
                    <p className="text-sm font-medium text-gray-500 uppercase tracking-widest mb-1">Estimated Savings</p>
                    <p className="text-2xl font-bold text-brand-green font-display">{result.savings}</p>
                  </div>

                  <div className="bg-white p-5 rounded-2xl shadow-sm border border-brand-yellow/30 bg-brand-yellow/5 text-center">
                    <p className="text-sm font-medium text-gray-500 uppercase tracking-widest mb-1">Govt Subsidy</p>
                    <p className="text-2xl font-bold text-brand-yellow drop-shadow-sm font-display">{result.subsidy}</p>
                  </div>
                  <div className="text-center">
                     <p className="text-xs text-gray-400 mb-2">*Estimates are approximate and subject to exact site survey.</p>
                     <a href="#contact" className="text-brand-green font-semibold text-sm hover:underline">Book Site Survey →</a>
                  </div>
                </motion.div>
              )}
            </div>
            
          </div>
        </div>
      </section>

    </div>
  );
}
