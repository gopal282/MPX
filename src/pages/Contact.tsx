import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Section } from '@/components/ui/Section';
import { Mail, MapPin, ArrowRight } from 'lucide-react';

export function Contact() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    country: '',
    businessType: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formState);
    alert('Thank you for your inquiry. Our team will contact you shortly.');
  };

  return (
    <div className="w-full">
      {/* Header */}
      <section className="pt-32 pb-20 bg-mpx-gray px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl"
          >
            <h1 className="text-5xl md:text-7xl font-display font-bold mb-8">
              Start Your <br />
              <span className="text-mpx-red">India Expansion.</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 font-light leading-relaxed">
              Book a strategy call with our experts to discuss your market entry, matchmaking, or expansion needs.
            </p>
          </motion.div>
        </div>
      </section>

      <Section>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Form */}
          <div>
            <h2 className="text-3xl font-display font-bold mb-8">Inquiry Form</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium text-mpx-black">Full Name</label>
                  <input
                    type="text"
                    id="name"
                    required
                    className="w-full px-4 py-3 border border-gray-300 focus:border-mpx-red focus:ring-1 focus:ring-mpx-red outline-none transition-colors bg-white"
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium text-mpx-black">Work Email</label>
                  <input
                    type="email"
                    id="email"
                    required
                    className="w-full px-4 py-3 border border-gray-300 focus:border-mpx-red focus:ring-1 focus:ring-mpx-red outline-none transition-colors bg-white"
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="country" className="text-sm font-medium text-mpx-black">Country of Origin</label>
                  <input
                    type="text"
                    id="country"
                    required
                    className="w-full px-4 py-3 border border-gray-300 focus:border-mpx-red focus:ring-1 focus:ring-mpx-red outline-none transition-colors bg-white"
                    value={formState.country}
                    onChange={(e) => setFormState({ ...formState, country: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="businessType" className="text-sm font-medium text-mpx-black">Business Type / Industry</label>
                  <input
                    type="text"
                    id="businessType"
                    required
                    className="w-full px-4 py-3 border border-gray-300 focus:border-mpx-red focus:ring-1 focus:ring-mpx-red outline-none transition-colors bg-white"
                    value={formState.businessType}
                    onChange={(e) => setFormState({ ...formState, businessType: e.target.value })}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium text-mpx-black">How can we help you?</label>
                <textarea
                  id="message"
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 focus:border-mpx-red focus:ring-1 focus:ring-mpx-red outline-none transition-colors bg-white resize-none"
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                ></textarea>
              </div>

              <button
                type="submit"
                className="group relative inline-flex items-center justify-center gap-2 bg-mpx-black text-white px-8 py-4 text-lg font-medium overflow-hidden transition-all hover:bg-mpx-red w-full md:w-auto"
              >
                <span>Submit Inquiry</span>
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </button>
            </form>
          </div>

          {/* Contact Info */}
          <div className="lg:pl-12">
            <div className="bg-mpx-black text-white p-10 h-full">
              <h3 className="text-2xl font-display font-bold mb-8">Direct Contact</h3>
              
              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <Mail className="w-6 h-6 text-mpx-red shrink-0" />
                  <div>
                    <div className="text-sm text-gray-400 mb-1 uppercase tracking-wider font-medium">Email Us</div>
                    <a href="mailto:contact@mpx.com" className="text-lg hover:text-mpx-red transition-colors">contact@mpx.com</a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <MapPin className="w-6 h-6 text-mpx-red shrink-0" />
                  <div>
                    <div className="text-sm text-gray-400 mb-1 uppercase tracking-wider font-medium">Global HQ</div>
                    <p className="text-lg leading-relaxed">
                      Suite 1402/100 William St<br />
                      Woolloomooloo NSW 2011<br />
                      Australia
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <MapPin className="w-6 h-6 text-mpx-red shrink-0" />
                  <div>
                    <div className="text-sm text-gray-400 mb-1 uppercase tracking-wider font-medium">India Main Hub</div>
                    <p className="text-lg leading-relaxed">
                      A-1003, Mondeal Heights<br />
                      Ramdev Nagar, Ahmedabad<br />
                      Gujarat
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Section>
    </div>
  );
}
