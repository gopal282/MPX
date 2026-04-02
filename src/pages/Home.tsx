import { motion } from 'motion/react';
import { ArrowRight, Globe, TrendingUp, Users, CheckCircle2, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Section } from '@/components/ui/Section';

const stats = [
  { label: 'India Economy by 2032', value: '$10-12T', suffix: '+' },
  { label: 'Revenue Built In', value: '90', suffix: ' Days' },
  { label: 'Global Offices', value: '6', suffix: '' },
  { label: 'Expert Team', value: '100', suffix: '+' },
];

const services = [
  {
    title: 'Market Entry Setup',
    description: 'Seamless company formation, legal structuring, and tax compliance to establish your Indian entity.',
    icon: Globe,
  },
  {
    title: 'Partner Matchmaking',
    description: 'Direct access to verified suppliers, JV partners, and our exclusive HNI database.',
    icon: Users,
  },
  {
    title: 'Expansion Strategy',
    description: 'End-to-end go-to-market execution designed to build revenue with zero guesswork.',
    icon: TrendingUp,
  },
];

const steps = [
  { title: 'Consult', desc: 'Deep-dive strategy session to align on your expansion goals.' },
  { title: 'Connect', desc: 'Matchmaking with verified partners and legal setup.' },
  { title: 'Execute', desc: 'Launch operations and hit revenue targets within 90 days.' },
];

export function Home() {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center bg-mpx-gray overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#E10600 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 py-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-4xl"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-gray-200 mb-8">
              <span className="w-2 h-2 rounded-full bg-mpx-red animate-pulse"></span>
              <span className="text-sm font-medium tracking-wide">The India Opportunity Awaits</span>
            </div>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold leading-[1.1] tracking-tight mb-8">
              Global Business Meets <br className="hidden md:block" />
              <span className="text-mpx-red">India Opportunity.</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 mb-12 max-w-2xl font-light leading-relaxed">
              We are a global deal-making engine connecting international businesses to India for expansion, sourcing, and partnerships.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/contact"
                className="group relative inline-flex items-center justify-center gap-2 bg-mpx-red text-white px-8 py-4 text-lg font-medium overflow-hidden transition-all hover:bg-mpx-black"
              >
                <span>Book Strategy Call</span>
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center justify-center gap-2 bg-white text-mpx-black border border-gray-200 px-8 py-4 text-lg font-medium transition-all hover:border-mpx-black"
              >
                Explore Services
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <Section dark>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 divide-x divide-gray-800">
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="pl-8 first:pl-0 border-gray-800"
            >
              <div className="text-4xl md:text-6xl font-display font-bold text-white mb-2">
                {stat.value}<span className="text-mpx-red">{stat.suffix}</span>
              </div>
              <div className="text-sm md:text-base text-gray-400 font-medium uppercase tracking-wider">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Services Overview */}
      <Section className="bg-mpx-gray">
        <div className="mb-16 md:mb-24 max-w-3xl">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">Core Offerings</h2>
          <p className="text-xl text-gray-600">Comprehensive solutions to navigate, establish, and dominate the Indian market.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -10 }}
              className="bg-white p-10 border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 group"
            >
              <div className="w-14 h-14 bg-mpx-gray rounded-none flex items-center justify-center mb-8 group-hover:bg-mpx-red transition-colors duration-300">
                <service.icon className="w-7 h-7 text-mpx-black group-hover:text-white transition-colors duration-300" />
              </div>
              <h3 className="text-2xl font-display font-bold mb-4">{service.title}</h3>
              <p className="text-gray-600 leading-relaxed mb-8">{service.description}</p>
              <Link to="/services" className="inline-flex items-center gap-2 text-mpx-red font-medium group-hover:text-mpx-black transition-colors">
                Learn more <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* How It Works */}
      <Section>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">The 90-Day Revenue Engine</h2>
            <p className="text-xl text-gray-600 mb-12">Our proven "No Guesswork" model accelerates your market entry, minimizing risk and maximizing ROI.</p>
            
            <div className="space-y-8">
              {steps.map((step, idx) => (
                <div key={idx} className="flex gap-6">
                  <div className="flex-shrink-0 w-12 h-12 bg-mpx-black text-white flex items-center justify-center font-display font-bold text-xl">
                    0{idx + 1}
                  </div>
                  <div>
                    <h4 className="text-2xl font-display font-bold mb-2">{step.title}</h4>
                    <p className="text-gray-600">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative h-[600px] bg-mpx-gray overflow-hidden">
            <img 
              src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
              alt="Business Strategy" 
              className="absolute inset-0 w-full h-full object-cover grayscale opacity-80 mix-blend-multiply"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-mpx-black/80 to-transparent flex items-end p-12">
              <div className="text-white">
                <div className="font-display text-4xl font-bold mb-2">100+</div>
                <div className="text-lg text-gray-300">Expert Team Members Ready to Execute</div>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Global Presence Preview */}
      <Section dark>
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">Global Presence</h2>
            <p className="text-xl text-gray-400">Operating across 5 countries with a deep network in India's major economic hubs.</p>
          </div>
          <Link
            to="/global-presence"
            className="inline-flex items-center gap-2 bg-white text-mpx-black px-6 py-3 font-medium hover:bg-mpx-red hover:text-white transition-colors"
          >
            View All Locations
          </Link>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {['Sydney, AU', 'Ahmedabad, IN', 'Houston, US'].map((loc, idx) => (
            <div key={idx} className="border border-gray-800 p-8 hover:border-mpx-red transition-colors group">
              <MapPin className="w-8 h-8 text-mpx-red mb-6" />
              <h4 className="text-2xl font-display font-bold mb-2">{loc}</h4>
              <p className="text-gray-400 group-hover:text-white transition-colors">Strategic Hub</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Testimonials */}
      <Section className="bg-white">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">Trusted by Global Leaders</h2>
          <p className="text-xl text-gray-600">See how we've helped international companies establish and scale in India.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {[
            {
              quote: "MP X transformed our India entry strategy. What we thought would take 18 months was operational and generating revenue in under 90 days. Their 'No Guesswork' approach is exactly what they deliver.",
              author: "Sarah Jenkins",
              role: "VP of APAC Expansion, TechFlow Global",
            },
            {
              quote: "The partner matchmaking service gave us access to a tier of suppliers we couldn't have reached on our own. Their network in India is truly unparalleled.",
              author: "David Chen",
              role: "Director of Operations, Nexus Manufacturing",
            }
          ].map((testimonial, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -5 }}
              className="bg-mpx-gray p-10 border border-gray-100"
            >
              <div className="text-mpx-red text-4xl font-display font-bold mb-6">"</div>
              <p className="text-lg text-gray-700 leading-relaxed mb-8 italic">
                {testimonial.quote}
              </p>
              <div>
                <div className="font-display font-bold text-lg">{testimonial.author}</div>
                <div className="text-gray-500 text-sm">{testimonial.role}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* CTA Section */}
      <section className="py-32 bg-mpx-red text-white text-center px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-5xl md:text-7xl font-display font-bold mb-8">Ready to dominate the Indian market?</h2>
          <p className="text-2xl mb-12 text-white/90 font-light">Stop guessing. Start building revenue.</p>
          <Link
            to="/contact"
            className="inline-flex items-center justify-center gap-2 bg-mpx-black text-white px-10 py-5 text-xl font-medium transition-transform hover:scale-105"
          >
            Book Your Strategy Call
          </Link>
        </div>
      </section>
    </div>
  );
}
