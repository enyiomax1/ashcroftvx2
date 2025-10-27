import { useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { Check, ArrowRight, Sparkles } from 'lucide-react';

function ServiceHero() {
  return (
    <div className="relative pt-32 pb-20 bg-gradient-to-br from-[#0C1625] via-[#1a2332] to-[#0C1625] overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              'linear-gradient(to right, #C9A33B 1px, transparent 1px), linear-gradient(to bottom, #C9A33B 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl md:text-7xl text-white mb-6">
            Choose your growth system
          </h1>
          <p className="text-xl text-white/70 max-w-3xl mx-auto">
            Three tiers designed to fit your law firm's stage — each focused on measurable
            outcomes
          </p>
        </motion.div>
      </div>
    </div>
  );
}

function PricingTiers() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const tiers = [
    {
      name: 'Launch',
      focus: 'Website + Lead Capture',
      price: '£1,200',
      popular: false,
      features: [
        'Custom-designed website',
        'Smart intake bot integration',
        'Analytics setup & tracking',
        'Mobile-responsive design',
        'SEO foundation',
        'Basic lead capture forms',
        '30 days support',
      ],
      cta: 'Start My Launch',
      gradient: 'from-gray-900 to-[#0C1625]',
      borderColor: 'border-gray-700',
      hoverBorder: 'hover:border-[#C9A33B]/50',
    },
    {
      name: 'Scale',
      focus: 'Client Acquisition Engine',
      price: '£3,500',
      popular: true,
      features: [
        'Everything in Launch',
        'AI-powered outreach automation',
        'Lead nurture sequences',
        'Review automation system',
        'CRM integration',
        'Email marketing automation',
        'Advanced analytics dashboard',
        '90 days support',
      ],
      cta: 'Scale My Firm',
      gradient: 'from-[#0C1625] to-[#1a2332]',
      borderColor: 'border-[#C9A33B]',
      hoverBorder: 'hover:border-[#E5C158]',
    },
    {
      name: 'Elevate',
      focus: 'Full Growth Partner System',
      price: '£7,000',
      popular: false,
      features: [
        'Everything in Scale',
        'Custom onboarding automation',
        'Automated reporting systems',
        'SEO automation & optimization',
        'Multi-channel marketing automation',
        'AI chatbot with custom training',
        'Dedicated account manager',
        'Ongoing optimization & support',
      ],
      cta: 'Partner with Us',
      gradient: 'from-[#1a2332] to-[#0C1625]',
      borderColor: 'border-gray-700',
      hoverBorder: 'hover:border-[#C9A33B]/50',
    },
  ];

  return (
    <section ref={ref} className="py-24 bg-[#F5F7FA]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {tiers.map((tier, index) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className={`relative ${
                tier.popular ? 'md:-mt-8 md:mb-0 z-10' : ''
              }`}
            >
              {tier.popular && (
                <div className="absolute -top-5 left-1/2 -translate-x-1/2 z-20">
                  <div className="bg-gradient-to-r from-[#C9A33B] to-[#E5C158] text-[#0C1625] px-6 py-2 rounded-full flex items-center gap-2 shadow-lg">
                    <Sparkles size={16} />
                    <span>Most Popular</span>
                  </div>
                </div>
              )}

              <div
                className={`relative h-full rounded-2xl overflow-hidden border-2 ${tier.borderColor} ${tier.hoverBorder} transition-all duration-500 group hover:shadow-2xl ${
                  tier.popular ? 'hover:scale-105' : 'hover:-translate-y-2'
                }`}
              >
                {/* Glass Background */}
                <div className={`absolute inset-0 bg-gradient-to-br ${tier.gradient}`} />
                <div className="absolute inset-0 backdrop-blur-sm bg-white/5" />

                {/* Content */}
                <div className="relative p-8">
                  {/* Header */}
                  <div className="mb-8">
                    <h3 className="text-3xl text-white mb-2">{tier.name}</h3>
                    <p className="text-white/60 mb-6">{tier.focus}</p>
                    <div className="flex items-baseline gap-2">
                      <span className="text-sm text-white/60">from</span>
                      <span className="text-5xl text-[#C9A33B]">{tier.price}</span>
                    </div>
                  </div>

                  {/* Features */}
                  <ul className="space-y-4 mb-8">
                    {tier.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <div className="mt-1 flex-shrink-0">
                          <div className="w-5 h-5 rounded-full bg-[#C9A33B]/20 flex items-center justify-center">
                            <Check size={14} className="text-[#C9A33B]" />
                          </div>
                        </div>
                        <span className="text-white/80">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA */}
                  <button
                    onClick={() => window.open('https://calendar.app.google/rpgbMu6dx6oQMrCF9', '_blank')}
                    className={`w-full py-4 rounded-lg transition-all duration-300 flex items-center justify-center gap-2 group/btn ${
                      tier.popular
                        ? 'bg-[#C9A33B] text-[#0C1625] hover:bg-[#E5C158] hover:shadow-lg hover:shadow-[#C9A33B]/30'
                        : 'bg-white/10 text-white hover:bg-white/20 border border-white/20'
                    }`}
                  >
                    {tier.cta}
                    <ArrowRight
                      size={18}
                      className="group-hover/btn:translate-x-1 transition-transform"
                    />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ComparisonTable() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const features = [
    { name: 'Custom Website Design', launch: true, scale: true, elevate: true },
    { name: 'Analytics Setup', launch: true, scale: true, elevate: true },
    { name: 'AI Chatbot', launch: false, scale: true, elevate: true },
    { name: 'Lead Automation', launch: false, scale: true, elevate: true },
    { name: 'CRM Integration', launch: false, scale: true, elevate: true },
    { name: 'SEO Automation', launch: false, scale: false, elevate: true },
    { name: 'Dedicated Manager', launch: false, scale: false, elevate: true },
    { name: 'Custom Integrations', launch: false, scale: false, elevate: true },
  ];

  return (
    <section ref={ref} className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl text-[#0C1625] mb-4">
            Feature Comparison
          </h2>
          <p className="text-xl text-gray-600">
            See what's included in each tier
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="overflow-x-auto"
        >
          <table className="w-full">
            <thead>
              <tr className="border-b-2 border-[#C9A33B]">
                <th className="text-left py-4 px-6 text-[#0C1625]">Feature</th>
                <th className="text-center py-4 px-6 text-[#0C1625]">Launch</th>
                <th className="text-center py-4 px-6 text-[#0C1625]">Scale</th>
                <th className="text-center py-4 px-6 text-[#0C1625]">Elevate</th>
              </tr>
            </thead>
            <tbody>
              {features.map((feature, index) => (
                <tr
                  key={feature.name}
                  className={index % 2 === 0 ? 'bg-gray-50' : 'bg-white'}
                >
                  <td className="py-4 px-6 text-gray-700">{feature.name}</td>
                  <td className="py-4 px-6 text-center">
                    {feature.launch ? (
                      <Check className="inline text-[#C9A33B]" size={20} />
                    ) : (
                      <span className="text-gray-300">—</span>
                    )}
                  </td>
                  <td className="py-4 px-6 text-center">
                    {feature.scale ? (
                      <Check className="inline text-[#C9A33B]" size={20} />
                    ) : (
                      <span className="text-gray-300">—</span>
                    )}
                  </td>
                  <td className="py-4 px-6 text-center">
                    {feature.elevate ? (
                      <Check className="inline text-[#C9A33B]" size={20} />
                    ) : (
                      <span className="text-gray-300">—</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>
      </div>
    </section>
  );
}

function ServicesCTA() {
  return (
    <section className="py-24 bg-[#0C1625]">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl text-white mb-6">
            Not sure where to start?
          </h2>
          <p className="text-xl text-white/70 mb-8">
            Let's discuss the perfect setup for your law firm
          </p>
          <button 
            onClick={() => window.open('https://calendar.app.google/rpgbMu6dx6oQMrCF9', '_blank')}
            className="px-10 py-4 bg-[#C9A33B] text-[#0C1625] rounded-lg hover:bg-[#E5C158] hover:shadow-lg hover:shadow-[#C9A33B]/20 transition-all duration-300 hover:-translate-y-1 inline-flex items-center gap-2 group"
          >
            Schedule a Consultation
            <ArrowRight
              size={20}
              className="group-hover:translate-x-1 transition-transform"
            />
          </button>
        </motion.div>
      </div>
    </section>
  );
}

export default function ServicesPage() {
  return (
    <div className="bg-white">
      <ServiceHero />
      <PricingTiers />
      <ComparisonTable />
      <ServicesCTA />
    </div>
  );
}
