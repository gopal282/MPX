import React from 'react';
import { motion } from 'motion/react';
import { Section } from '@/components/ui/Section';
import { Building2, Handshake, LineChart, MapPin } from 'lucide-react';

const offerings = [
  {
    icon: Building2,
    title: 'Market Entry Setup',
    desc: 'Seamless company formation, legal structuring, and tax compliance to establish your Indian entity.'
  },
  {
    icon: Handshake,
    title: 'Partner Matchmaking',
    desc: 'Direct access to verified suppliers, JV partners, and our exclusive HNI database.'
  },
  {
    icon: LineChart,
    title: 'Expansion Strategy',
    desc: 'End-to-end go-to-market execution designed to build revenue with zero guesswork.'
  }
];

const locations = [
  { city: 'Sydney, Australia', address: 'Suite 1402/100 William St, Woolloomooloo NSW 2011, Australia' },
  { city: 'Houston, USA', address: 'Suite 1000 Houston, 5718 Westheimer Road, Texas 77057' },
  { city: 'Dubai, UAE', address: '4WA Office #708 - Dubai Int\'l Airport, Dubai - United Arab Emirates' },
  { city: 'Auckland, New Zealand', address: '125 Queen Street, Auckland, 1010, New Zealand' },
  { city: 'London, UK', address: '107-111 Fleet Street, London, Greater London EC4A 2AB' },
  { city: 'Ahmedabad, India', address: 'A-1003, Mondeal Heights, Ramdev Nagar, Ahmedabad, Gujarat' },
  { city: 'Surat, India', address: 'A- wing, 202-203 Union Heights, Vesu, Surat, Gujarat 395007' },
  { city: 'Ludhiana, India', address: 'Shop No. 07-08, Wave Mall, Ludhiana, Punjab 141012' },
  { city: 'Hyderabad, India', address: 'Midtown Building, Banjara Hills, Hyderabad, Telangana 500034' },
];

export function About() {
  return (
    <div className="w-full">
      {/* 1. Vision Section */}
      <section className="pt-32 pb-20 bg-mpx-black text-white px-6 md:px-12">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-5xl mx-auto"
          >
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-bold mb-8 leading-tight">
              We are a global deal-making engine connecting international businesses to <span className="text-mpx-red">India for expansion, sourcing, and partnerships.</span>
            </h1>
          </motion.div>
        </div>
      </section>

      {/* 2. Introduction of MP Singh */}
      <Section className="bg-white">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1">
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-2">Meet MP Singh</h2>
            <h3 className="text-xl text-mpx-red font-medium mb-8 tracking-wide uppercase">Founder & Visionary</h3>
            
            <div className="space-y-6 text-lg text-gray-600 leading-relaxed">
              <p>
                An Indian-born Australian citizen, MP Singh is the driving force behind MP X. With a profound understanding of global markets, he has successfully helped countless Indian business owners expand their operations across the USA, UAE, and Australia.
              </p>
              <p>
                Starting his journey with just 5 clients, his unparalleled expertise and dedication have led to over <strong className="text-mpx-black">700+ families securing their futures</strong> and obtaining PR under his leadership. He possesses the unique expertise to analyze your funds and specific situation, guiding you to the best investments to secure your future.
              </p>
              <div className="bg-mpx-gray p-6 border-l-4 border-mpx-red mt-8">
                <p className="font-medium text-mpx-black text-xl italic">
                  "Now, it is time for people who want to invest in India to get help from the best. MP Singh is bringing his global deal-making expertise back to his roots to help you expand and build revenue in India."
                </p>
              </div>
            </div>
          </div>
          <div className="order-1 lg:order-2 relative h-[600px] bg-mpx-gray">
            <img 
              src="https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
              alt="MP Singh - Founder" 
              className="absolute inset-0 w-full h-full object-cover grayscale"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-mpx-red/10 mix-blend-multiply"></div>
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-mpx-black/90 to-transparent p-8">
              <div className="text-white font-display text-3xl font-bold mb-1">MP Singh</div>
              <div className="text-gray-300 font-medium tracking-wide">Guiding 700+ Families to Global Success</div>
            </div>
          </div>
        </div>
      </Section>

      {/* 3. Core Offerings */}
      <Section className="bg-mpx-gray">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">Core Offerings</h2>
          <p className="text-xl text-gray-600">Comprehensive solutions to navigate, establish, and dominate the Indian market.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {offerings.map((offering, idx) => (
            <motion.div 
              key={idx}
              whileHover={{ y: -10 }}
              className="bg-white p-10 border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 group"
            >
              <div className="w-14 h-14 bg-mpx-gray flex items-center justify-center mb-8 group-hover:bg-mpx-red transition-colors duration-300">
                <offering.icon className="w-7 h-7 text-mpx-black group-hover:text-white transition-colors duration-300" />
              </div>
              <h3 className="text-2xl font-display font-bold mb-4">{offering.title}</h3>
              <p className="text-gray-600 leading-relaxed">{offering.desc}</p>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* 4. Detailed Locations */}
      <Section className="bg-mpx-black text-white">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">Strategically Located to Serve You Better</h2>
          <p className="text-xl text-gray-400">Our global footprint ensures we are always within reach.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {locations.map((loc, idx) => (
            <div key={idx} className="bg-gray-900/50 border border-gray-800 p-8 hover:border-mpx-red transition-colors">
              <MapPin className="w-8 h-8 text-mpx-red mb-6" />
              <h3 className="text-2xl font-display font-bold mb-3">{loc.city}</h3>
              <p className="text-gray-400 leading-relaxed">{loc.address}</p>
            </div>
          ))}
        </div>
      </Section>
    </div>
  );
}
