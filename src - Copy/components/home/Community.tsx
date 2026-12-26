import { useState } from 'react';
import { motion } from 'motion/react';
import { Star, MapPin, Phone, Mail, Send } from 'lucide-react';

const galleryImages = [
  'https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?q=80&w=2072&auto=format&fit=crop', // Roof setup
  'https://images.unsplash.com/photo-1548611716-1ce08bfd3215?q=80&w=2070&auto=format&fit=crop', // Commercial
  'https://images.unsplash.com/photo-1589133869279-d59666068832?q=80&w=2070&auto=format&fit=crop', // Team working
  'https://images.unsplash.com/photo-1599818815152-edabf8f01b7a?q=80&w=2071&auto=format&fit=crop', // Customer / Setup
  'https://plus.unsplash.com/premium_photo-1661877969854-4ecc6b6107ae?q=80&w=2066&auto=format&fit=crop', // School/Hospital setup
  'https://plus.unsplash.com/premium_photo-1681404176149-573e04eab049?q=80&w=2070&auto=format&fit=crop' // Industrial
];

const testimonials = [
  { name: 'Rajeev Kumar', type: 'Residential', text: 'Mithilanchal Solar made my transition to solar extremely smooth. The subsidy process was handled perfectly, and my electricity bill is now zero!', rating: 5 },
  { name: 'Anita Sharma', type: 'Commercial', text: 'We installed a 10KW system for our clinic. The installation was fast, and the technical support team is available 24/7. Highly recommended in Bihar.', rating: 5 },
  { name: 'Viram Singh', type: 'Industrial', text: 'Excellent service and transparent pricing. The team is very professional and used high-quality panels. Happy with the return on investment.', rating: 5 },
];

export function Community() {
  const [formData, setFormData] = useState({
    name: '', mobile: '', address: '', capacity: '', message: ''
  });
  const [status, setStatus] = useState<null | 'submitting' | 'success' | 'error'>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    try {
      const data = {
        name: formData.name,
        mobile: formData.mobile,
        address: formData.address,
        capacity: formData.capacity,
        message: formData.message
      };

      const googleScriptData = {
        name: formData.name,
        mobile: formData.mobile,
        address: formData.address,
        capacity: formData.capacity,
        solarsize: formData.capacity,
        message: formData.message
      };

      // Try local API first (so the admin panel still works)
      try {
        await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ...data, requirement: data.capacity })
        });
      } catch (e) {
        console.log("Local API fallback error", e);
      }

      // Send to the live Google Sheets Apps Script Web App
      await fetch("https://script.google.com/macros/s/AKfycbx_uKtFl0BRhO2pjWJe_Ut_IcAQSS_aADZtK8gymtceAjtvLUPch9fvhwqRVffR0qtCbA/exec", {
        method: "POST",
        headers: {
          "Content-Type": "text/plain;charset=utf-8"
        },
        body: JSON.stringify(googleScriptData),
        mode: 'no-cors' // Use no-cors to prevent browser preflight CORS blocks
      });

      alert("Enquiry Submitted Successfully");
      setStatus('success');
      setFormData({ name: '', mobile: '', address: '', capacity: '', message: '' });
      setTimeout(() => setStatus(null), 5000);
    } catch {
      setStatus('error');
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <>
      {/* Gallery Section */}
      <section id="gallery" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-4">Our <span className="text-brand-green">Projects Gallery</span></h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">Glimpses of our residential, commercial, and industrial installations.</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 gap-2 md:gap-4">
            {galleryImages.map((src, idx) => (
              <motion.div
                key={idx}
                whileHover={{ scale: 1.02 }}
                className="overflow-hidden rounded-xl aspect-[4/3] shadow-md border border-gray-100"
              >
                <img src={src} alt={`Solar project ${idx + 1}`} className="w-full h-full object-cover" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-brand-green/5 border-y border-brand-green/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-4">What <span className="text-brand-green">Customers Say</span></h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">Over 1000+ happy families and businesses trust us for their energy needs.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t, idx) => (
              <div key={idx} className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 relative">
                <div className="flex gap-1 mb-4">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-brand-yellow fill-brand-yellow" />
                  ))}
                </div>
                <p className="text-gray-700 italic mb-6">"{t.text}"</p>
                <div>
                  <p className="font-bold font-display text-gray-900">{t.name}</p>
                  <p className="text-sm text-gray-400">{t.type}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-brand-blue-dark rounded-[3rem] overflow-hidden shadow-2xl flex flex-col lg:flex-row">
            
            {/* Contact Info */}
            <div className="p-12 lg:w-5/12 bg-[url('https://images.unsplash.com/photo-1509391366360-12009a308569?q=80&w=2072&auto=format&fit=crop')] bg-cover bg-center relative">
              <div className="absolute inset-0 bg-brand-blue-dark/90 backdrop-blur-sm"></div>
              <div className="relative z-10 text-white h-full flex flex-col justify-between">
                <div>
                  <h3 className="text-3xl font-display font-bold mb-4">Get In Touch</h3>
                  <p className="text-gray-300 mb-10 leading-relaxed text-sm">
                    Ready to switch to solar? Fill out the form or contact us directly for a free consultation and exact quotation.
                  </p>
                  
                  <ul className="space-y-8">
                    <li className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                        <Phone className="w-5 h-5 text-brand-yellow" />
                      </div>
                      <div>
                        <p className="font-semibold text-lg leading-tight">+91 9525581770</p>
                        <p className="font-semibold text-lg leading-none">+91 8221920340</p>
                        <p className="text-sm text-gray-400 mt-1">Mon-Sat, 9am to 6pm</p>
                      </div>
                    </li>
                    <li className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                        <Mail className="w-5 h-5 text-brand-yellow" />
                      </div>
                      <span className="font-medium text-lg">madhubanisolar@gmail.com</span>
                    </li>
                    <li className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                        <MapPin className="w-5 h-5 text-brand-yellow" />
                      </div>
                      <span className="text-sm leading-relaxed text-gray-300">
                        <strong className="text-white">Office:</strong> Mohana road jhanjharpur, District- Madhubani, Bihar 847404<br/><br/>
                        <strong className="text-white">Address:</strong> Mahrail bazaar, w-02, Karnpur, Jhanjharpur, District - Madhubani, Bihar 847404
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="p-12 lg:w-7/12 bg-gray-50 border-l border-gray-100 flex flex-col justify-center">
              <h3 className="text-2xl font-bold font-display text-gray-900 mb-8">Request a Free Quote</h3>
              
              <form id="solarForm" onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                    <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} required className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-brand-green focus:ring-1 focus:ring-brand-green bg-white shadow-sm outline-none transition-colors" placeholder="John Doe" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Mobile Number</label>
                    <input type="tel" id="mobile" name="mobile" value={formData.mobile} onChange={handleChange} required className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-brand-green focus:ring-1 focus:ring-brand-green bg-white shadow-sm outline-none transition-colors" placeholder="+91 9876543210" />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Full Address / City</label>
                  <input type="text" id="address" name="address" value={formData.address} onChange={handleChange} required className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-brand-green focus:ring-1 focus:ring-brand-green bg-white shadow-sm outline-none transition-colors" placeholder="Darbhanga, Bihar" />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Target Solar Capacity</label>
                  <select id="capacity" name="capacity" value={formData.capacity} onChange={handleChange} required className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-brand-green focus:ring-1 focus:ring-brand-green bg-white shadow-sm outline-none transition-colors text-gray-600">
                    <option value="" disabled>Select Requirement</option>
                    <option value="1KW-3KW">1KW - 3KW (Small Residential)</option>
                    <option value="4KW-6KW">4KW - 6KW (Large Residential)</option>
                    <option value="7KW-10KW">7KW - 10KW (Commercial)</option>
                    <option value="10KW+">More than 10KW</option>
                    <option value="Not Sure">Not sure, please survey</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Message (Optional)</label>
                  <textarea id="message" name="message" value={formData.message} onChange={handleChange} rows={3} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-brand-green focus:ring-1 focus:ring-brand-green bg-white shadow-sm outline-none transition-colors resize-none" placeholder="Any specific requirements..."></textarea>
                </div>

                <div className="pt-2">
                  <button type="submit" disabled={status === 'submitting'} className="w-full bg-brand-green hover:bg-brand-green-dark text-white font-medium py-3.5 rounded-xl shadow-lg transition-colors flex items-center justify-center gap-2">
                    {status === 'submitting' ? 'Sending...' : <><Send className="w-4 h-4" /> Send Inquiry</>}
                  </button>
                  {status === 'success' && <p className="text-green-600 text-sm mt-3 text-center font-medium">Thank you! Our expert will contact you shortly.</p>}
                  {status === 'error' && <p className="text-red-600 text-sm mt-3 text-center font-medium">Something went wrong. Please try WhatsApp or calling.</p>}
                </div>
              </form>
            </div>
            
          </div>
        </div>
      </section>
    </>
  );
}
