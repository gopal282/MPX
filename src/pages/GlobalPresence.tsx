import { motion } from 'motion/react';
import { Section } from '@/components/ui/Section';
import { MapPin, Globe } from 'lucide-react';

const locations = [
  {
    region: 'India',
    offices: [
      { city: 'Ahmedabad', address: 'A-1003, Mondeal Heights, Ramdev Nagar, Ahmedabad, Gujarat' },
      { city: 'Surat', address: 'A- wing, 202-203 Union Heights, Vesu, Surat, Gujarat 395007' },
      { city: 'Ludhiana', address: 'Shop No. 07-08, Wave Mall, Ludhiana, Punjab 141012' },
      { city: 'Hyderabad', address: 'Midtown Building, Banjara Hills, Hyderabad, Telangana 500034' },
    ]
  },
  {
    region: 'Australia',
    offices: [
      { city: 'Sydney', address: 'Suite 1402/100 William St, Woolloomooloo NSW 2011, Australia', isHQ: true },
    ]
  },
  {
    region: 'USA',
    offices: [
      { city: 'Houston', address: 'Suite 1000 Houston, 5718 Westheimer Road, Texas 77057' },
    ]
  },
  {
    region: 'UAE',
    offices: [
      { city: 'Dubai', address: '4WA Office #708 - Dubai Int\'l Airport, Dubai - United Arab Emirates' },
    ]
  },
  {
    region: 'New Zealand',
    offices: [
      { city: 'Auckland', address: '125 Queen Street, Auckland, 1010, New Zealand' },
    ]
  },
  {
    region: 'UK',
    offices: [
      { city: 'London', address: '107-111 Fleet Street, London, Greater London EC4A 2AB' },
    ]
  }
];

export function GlobalPresence() {
  return (
    <div className="w-full">
      {/* Header */}
      <section className="pt-32 pb-20 bg-mpx-black text-white px-6 md:px-12">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl mx-auto"
          >
            <Globe className="w-16 h-16 text-mpx-red mx-auto mb-8" />
            <h1 className="text-5xl md:text-7xl font-display font-bold mb-8">
              Global <span className="text-mpx-red">Presence.</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-400 font-light leading-relaxed">
              Headquartered in Sydney, with a deep, strategic network across India's major economic hubs and key global markets.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Map Placeholder / Interactive Area */}
      <Section className="bg-mpx-gray py-12 md:py-12">
        <div className="relative w-full h-[400px] md:h-[600px] bg-white border border-gray-200 flex items-center justify-center overflow-hidden">
          {/* In a real app, this would be an interactive map component (e.g., Mapbox, Google Maps, or a custom SVG map) */}
          <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#111 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
          <div className="text-center z-10">
            <Globe className="w-24 h-24 text-gray-300 mx-auto mb-4" />
            <p className="text-2xl font-display font-bold text-gray-400">Interactive World Map</p>
            <p className="text-gray-500">Connecting 6 Countries</p>
          </div>
        </div>
      </Section>

      {/* Locations Grid */}
      <Section>
        <div className="max-w-5xl mx-auto">
          {locations.map((region, idx) => (
            <div key={idx} className="mb-16 last:mb-0">
              <h2 className="text-3xl font-display font-bold mb-8 flex items-center gap-4 border-b border-gray-200 pb-4">
                {region.region}
                <span className="text-sm font-sans font-normal text-gray-400 bg-gray-100 px-3 py-1 rounded-full">
                  {region.offices.length} {region.offices.length === 1 ? 'Location' : 'Locations'}
                </span>
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {region.offices.map((office, oIdx) => (
                  <motion.div
                    key={oIdx}
                    whileHover={{ y: -5 }}
                    className={`p-8 border transition-all duration-300 ${office.isHQ ? 'border-mpx-red bg-red-50/30' : 'border-gray-200 hover:border-mpx-black hover:shadow-lg bg-white'}`}
                  >
                    <div className="flex items-start gap-4">
                      <MapPin className={`w-6 h-6 shrink-0 mt-1 ${office.isHQ ? 'text-mpx-red' : 'text-mpx-black'}`} />
                      <div>
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-2xl font-display font-bold">{office.city}</h3>
                          {office.isHQ && (
                            <span className="bg-mpx-red text-white text-xs font-bold px-2 py-1 uppercase tracking-wider">HQ</span>
                          )}
                        </div>
                        <p className="text-gray-600 leading-relaxed">{office.address}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Section>
    </div>
  );
}
