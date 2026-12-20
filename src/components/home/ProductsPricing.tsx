import { PricingPlan, Product } from '@/types';
import { CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';

const products: Product[] = [
  {
    id: '1',
    name: 'High Efficiency Solar Panels',
    capacity: '330W - 550W',
    warranty: '25 Years',
    features: ['Monocrystalline Technology', 'Weather Resistant', 'High Conversion Rate'],
    image: 'https://images.unsplash.com/photo-1592833159057-6fcdea086438?q=80&w=2069&auto=format&fit=crop'
  },
  {
    id: '2',
    name: 'Smart Solar Inverters',
    capacity: '1KW - 50KW',
    warranty: '5-10 Years',
    features: ['Pure Sine Wave', 'Grid-Tie & Hybrid Models', 'Mobile App Monitoring'],
    image: 'https://images.unsplash.com/photo-1620916297397-a4a5402a3c6c?q=80&w=2070&auto=format&fit=crop'
  },
  {
    id: '3',
    name: 'Solar Batteries',
    capacity: '100Ah - 200Ah',
    warranty: '3-5 Years',
    features: ['Deep Cycle Tubular', 'Low Maintenance', 'Long Backup Time'],
    image: 'https://images.unsplash.com/photo-1549421263-60655baa67cf?q=80&w=2163&auto=format&fit=crop'
  },
  {
    id: '4',
    name: 'Solar Water Pump',
    capacity: '1HP - 10HP',
    warranty: '5 Years',
    features: ['AC/DC Surface & Submersible', 'No Operating Cost', 'High Discharge'],
    image: 'https://plus.unsplash.com/premium_photo-1664300900349-af608a0953a5?q=80&w=2069&auto=format&fit=crop'
  }
];

const pricing: PricingPlan[] = [
  {
    id: 'p1',
    capacity: '1KW Solar System',
    price: '₹65,000',
    details: ['Installation Included', 'Warranty', 'EMI Option']
  },
  {
    id: 'p2',
    capacity: '2KW Solar System',
    price: '₹1,20,000',
    details: ['Installation Included', 'Warranty', 'EMI Option', 'Subsidy Support']
  },
  {
    id: 'p3',
    capacity: '3KW Solar System',
    price: '₹1,75,000',
    details: ['Installation Included', 'Warranty', 'EMI Option', 'Subsidy Support (₹78,000 max)']
  },
  {
    id: 'p4',
    capacity: '5KW Solar System',
    price: '₹2,85,000',
    details: ['Installation Included', 'Warranty', 'EMI Option', 'Subsidy Support']
  },
  {
    id: 'p5',
    capacity: '10KW Solar System',
    price: '₹5,50,000',
    details: ['Installation Included', 'Warranty', 'EMI Option', 'Commercial/Residential']
  }
];

export function ProductsPricing() {
  return (
    <div className="bg-gray-50">
      {/* Products Section */}
      <section id="products" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-4">Our <span className="text-brand-green">Products</span></h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">We supply high-efficiency panels, intelligent inverters, durable batteries, and sturdy structures.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.map((product, idx) => (
              <motion.div 
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden group hover:shadow-xl transition-all"
              >
                <div className="h-48 overflow-hidden relative">
                  <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute top-3 left-3 bg-brand-yellow text-white text-xs font-bold px-2 py-1 rounded">
                    {product.capacity}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold font-display text-gray-900 mb-2">{product.name}</h3>
                  <p className="text-sm text-brand-green-dark font-medium mb-4">Warranty: {product.warranty}</p>
                  <ul className="space-y-2 mb-6 text-sm text-gray-600">
                    {product.features.map((feature, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-brand-green shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="flex gap-2">
                    <a href="#contact" className="flex-1 bg-brand-blue-dark text-white text-center py-2.5 rounded-lg text-sm font-medium hover:bg-brand-blue-dark/90 transition-colors">
                      Get Quote
                    </a>
                    <a href="https://wa.me/919576710447" target="_blank" rel="noreferrer" className="flex-1 bg-gray-100 text-gray-800 text-center py-2.5 rounded-lg text-sm font-medium hover:bg-gray-200 transition-colors">
                      Buy Now
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-4">Solar System <span className="text-brand-green">Pricing</span></h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg mb-4">Affordable and transparent pricing for complete solar setups.</p>
            <div className="inline-block bg-brand-yellow/20 border border-brand-yellow text-brand-blue-dark px-4 py-2 rounded-lg font-semibold shadow-sm">
              Note: Upto ₹78,000 Subsidy Available!
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            {pricing.map((plan, idx) => (
              <motion.div 
                key={plan.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className={`relative rounded-2xl p-6 border-2 transition-all ${idx === 2 ? 'border-brand-green shadow-2xl bg-brand-green/5 scale-105 z-10' : 'border-gray-100 shadow-lg bg-white hover:border-gray-300'}`}
              >
                {idx === 2 && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-brand-green text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide whitespace-nowrap">
                    Most Popular
                  </div>
                )}
                <div className="text-center border-b border-gray-100 pb-4 mb-4">
                  <h3 className="text-lg font-bold text-gray-700 font-display mb-2">{plan.capacity}</h3>
                  <div className="text-3xl font-extrabold text-brand-blue-dark">{plan.price}</div>
                </div>
                <ul className="space-y-3 mb-6">
                  {plan.details.map((detail, dIdx) => (
                    <li key={dIdx} className="flex items-start gap-2 text-sm text-gray-600">
                      <CheckCircle2 className="w-4 h-4 text-brand-green shrink-0 mt-0.5" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
                <a href="#contact" className={`block w-full text-center py-3 rounded-xl font-medium transition-colors ${idx === 2 ? 'bg-brand-green text-white hover:bg-brand-green-dark shadow-md' : 'bg-gray-100 text-gray-800 hover:bg-gray-200'}`}>
                  Book Now
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
