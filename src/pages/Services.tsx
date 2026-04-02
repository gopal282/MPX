import { motion } from 'motion/react';
import { Section } from '@/components/ui/Section';
import { Building2, Handshake, LineChart, CheckCircle2, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const services = [
  {
    id: 'market-entry',
    icon: Building2,
    title: 'Market Entry Setup',
    subtitle: 'Establish your foundation with confidence.',
    description: 'Navigating Indian bureaucracy can be complex. We handle the entire setup process, ensuring your entity is legally compliant, tax-optimized, and ready for operations from day one.',
    benefits: [
      'End-to-end Company Formation (Pvt Ltd, LLP, Branch Office)',
      'FDI (Foreign Direct Investment) Compliance & Approvals',
      'Tax Structuring & Registration (GST, PAN, TAN)',
      'Bank Account Setup & Capital Infusion',
      'Local Director & Registered Office Services'
    ]
  },
  {
    id: 'matchmaking',
    icon: Handshake,
    title: 'Partner & Supplier Matchmaking',
    subtitle: 'Connect with the right people, instantly.',
    description: 'Leverage our extensive network and proprietary HNI database to find reliable partners. We vet, negotiate, and secure relationships that align with your strategic goals.',
    benefits: [
      'Identification of Verified Local Suppliers & Manufacturers',
      'Joint Venture (JV) Partner Scouting & Due Diligence',
      'Access to High Net Worth Individual (HNI) Database',
      'Distributor & Channel Partner Network Setup',
      'Contract Negotiation & Legal Safeguarding'
    ]
  },
  {
    id: 'expansion',
    icon: LineChart,
    title: 'Expansion Strategy',
    subtitle: 'Build revenue in 90 days. No guesswork.',
    description: 'We don\'t just set you up; we drive your growth. Our dedicated teams execute a tailored go-to-market strategy to capture market share and generate rapid revenue.',
    benefits: [
      'Comprehensive Go-To-Market (GTM) Strategy',
      'Dedicated Sales & Marketing Teams Deployed',
      'Pricing & Positioning Strategy for Indian Consumers',
      'Operational Setup & Supply Chain Optimization',
      'Performance Tracking & Data Analytics'
    ]
  }
];

export function Services() {
  return (
    <div className="w-full">
      {/* Header */}
      <section className="pt-32 pb-20 bg-mpx-gray px-6 md:px-12">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl mx-auto"
          >
            <h1 className="text-5xl md:text-7xl font-display font-bold mb-8">
              Our <span className="text-mpx-red">Services.</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 font-light leading-relaxed">
              End-to-end solutions designed to eliminate risk and accelerate your growth in the Indian market.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Detailed */}
      <div className="py-12">
        {services.map((service, index) => (
          <Section key={service.id} className={index % 2 !== 0 ? 'bg-mpx-gray' : 'bg-white'}>
            <div className={`grid grid-cols-1 lg:grid-cols-2 gap-16 items-center ${index % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}>
              <div className={index % 2 !== 0 ? 'lg:order-2' : 'lg:order-1'}>
                <div className="w-20 h-20 bg-mpx-black flex items-center justify-center mb-8">
                  <service.icon className="w-10 h-10 text-white" />
                </div>
                <h2 className="text-4xl font-display font-bold mb-4">{service.title}</h2>
                <h3 className="text-xl text-mpx-red font-medium mb-6">{service.subtitle}</h3>
                <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                  {service.description}
                </p>
                <ul className="space-y-4 mb-10">
                  {service.benefits.map((benefit, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <CheckCircle2 className="w-6 h-6 text-mpx-red shrink-0" />
                      <span className="text-gray-700 font-medium">{benefit}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 text-mpx-black font-bold uppercase tracking-wider hover:text-mpx-red transition-colors group"
                >
                  Discuss this service <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
              <div className={`relative h-[500px] bg-gray-200 ${index % 2 !== 0 ? 'lg:order-1' : 'lg:order-2'}`}>
                <div className="absolute inset-0 bg-mpx-black/5 mix-blend-multiply z-10"></div>
                {/* Placeholder for actual service imagery */}
                <div className="absolute inset-0 flex items-center justify-center text-gray-400 font-display text-2xl">
                  Premium Imagery
                </div>
              </div>
            </div>
          </Section>
        ))}
      </div>

      {/* CTA */}
      <section className="py-24 bg-mpx-black text-white text-center px-6">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-8">Not sure where to start?</h2>
          <p className="text-xl text-gray-400 mb-10">Let's map out your expansion strategy together.</p>
          <Link
            to="/contact"
            className="inline-flex items-center justify-center gap-2 bg-mpx-red text-white px-8 py-4 text-lg font-medium transition-all hover:bg-white hover:text-mpx-black"
          >
            Book a Free Consultation
          </Link>
        </div>
      </section>
    </div>
  );
}
