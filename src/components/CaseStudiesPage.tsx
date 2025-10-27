import { useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { ArrowRight, TrendingUp, Clock, Users, CheckCircle2, Target } from 'lucide-react';

export default function CaseStudiesPage() {
  return (
    <div className="min-h-screen bg-[#F5F7FA]">
      <HeroSection />
      <CaseStudy1 />
      <CaseStudy2 />
      <CaseStudy3 />
      <CTASection />
    </div>
  );
}

function HeroSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });

  return (
    <section ref={ref} className="relative pt-32 pb-20 overflow-hidden bg-gradient-to-br from-[#0C1625] via-[#0C1625] to-[#1a2332]">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
          backgroundSize: '40px 40px'
        }} />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center max-w-4xl mx-auto"
        >
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-7xl text-white mb-8"
          >
            Real Results. Real Growth.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xl md:text-2xl text-white/80 leading-relaxed"
          >
            We don't just design — we build systems that deliver measurable ROI.
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}

function CaseStudy1() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const solutions = [
    'Designed a high-trust Webflow site optimised for conversion.',
    'Integrated an AI intake chatbot via n8n + Twilio.',
    'Built automated email and WhatsApp follow-up workflows.'
  ];

  const results = [
    { icon: TrendingUp, metric: '3.2×', label: 'Increase in consultation bookings' },
    { icon: Clock, metric: '45%', label: 'Reduction in admin workload' },
    { icon: Users, metric: '2', label: 'New long-term retainers in 60 days' }
  ];

  return (
    <section ref={ref} className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-block mb-4 px-4 py-2 bg-[#C9A33B]/10 border border-[#C9A33B]/20 rounded-full text-[#C9A33B]">
            Case Study 1
          </div>
          <h2 className="text-4xl md:text-5xl text-[#0C1625] mb-4">
            Redefining Online Presence for a Legal Firm
          </h2>
          <div className="flex flex-wrap gap-4 mb-8">
            <div className="flex items-center gap-2 text-[#0C1625]/70">
              <Target size={18} />
              <span>Boutique Law Firm, London</span>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-12 mb-12">
            {/* Challenge */}
            <div>
              <h3 className="text-2xl text-[#0C1625] mb-4">Challenge</h3>
              <p className="text-[#0C1625]/70 leading-relaxed">
                Outdated website, manual lead intake, and inconsistent client follow-up.
              </p>
            </div>

            {/* Solution */}
            <div>
              <h3 className="text-2xl text-[#0C1625] mb-4">Solution</h3>
              <ul className="space-y-3">
                {solutions.map((solution, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="flex items-start gap-3"
                  >
                    <div className="flex-shrink-0 w-6 h-6 rounded-full bg-[#C9A33B]/10 flex items-center justify-center mt-0.5">
                      <CheckCircle2 size={16} className="text-[#C9A33B]" />
                    </div>
                    <span className="text-[#0C1625]/70">{solution}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </div>

          {/* Results */}
          <div className="bg-gradient-to-br from-[#0C1625] to-[#1a2332] rounded-2xl p-8 md:p-12">
            <h3 className="text-2xl md:text-3xl text-white mb-8 text-center">Results</h3>
            <div className="grid md:grid-cols-3 gap-8">
              {results.map((result, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.6, delay: index * 0.15 }}
                  className="text-center"
                >
                  <div className="w-16 h-16 mx-auto mb-4 rounded-xl bg-[#C9A33B]/10 border border-[#C9A33B]/20 flex items-center justify-center">
                    <result.icon size={32} className="text-[#C9A33B]" />
                  </div>
                  <div className="text-4xl md:text-5xl text-[#C9A33B] mb-2">
                    {result.metric}
                  </div>
                  <div className="text-white/70">{result.label}</div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Keywords */}
          <div className="mt-8 flex flex-wrap gap-2">
            {['law firm web design', 'AI automation for legal industry', 'client intake system'].map((keyword, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-[#F5F7FA] text-[#0C1625]/60 rounded-full text-sm"
              >
                {keyword}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function CaseStudy2() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const solutions = [
    'Built a new portfolio site with embedded inquiry flow.',
    'Created AI-powered outreach sequences using LinkedIn and email automation.',
    'Set up analytics dashboard tracking inquiries → calls → conversions.'
  ];

  const results = [
    { icon: TrendingUp, metric: '5×', label: 'Increase in qualified discovery calls' },
    { icon: Clock, metric: '70%', label: 'Improvement in lead response time' },
    { icon: Users, metric: '3hrs', label: 'Saved daily on manual follow-ups' }
  ];

  return (
    <section ref={ref} className="py-20 bg-[#F5F7FA]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-block mb-4 px-4 py-2 bg-[#C9A33B]/10 border border-[#C9A33B]/20 rounded-full text-[#C9A33B]">
            Case Study 2
          </div>
          <h2 className="text-4xl md:text-5xl text-[#0C1625] mb-4">
            Scaling Lead Generation for a Creative Agency
          </h2>
          <div className="flex flex-wrap gap-4 mb-8">
            <div className="flex items-center gap-2 text-[#0C1625]/70">
              <Target size={18} />
              <span>Independent Brand Studio, Manchester</span>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-12 mb-12">
            {/* Challenge */}
            <div>
              <h3 className="text-2xl text-[#0C1625] mb-4">Challenge</h3>
              <p className="text-[#0C1625]/70 leading-relaxed">
                Reliance on manual outreach and inconsistent project pipeline.
              </p>
            </div>

            {/* Solution */}
            <div>
              <h3 className="text-2xl text-[#0C1625] mb-4">Solution</h3>
              <ul className="space-y-3">
                {solutions.map((solution, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="flex items-start gap-3"
                  >
                    <div className="flex-shrink-0 w-6 h-6 rounded-full bg-[#C9A33B]/10 flex items-center justify-center mt-0.5">
                      <CheckCircle2 size={16} className="text-[#C9A33B]" />
                    </div>
                    <span className="text-[#0C1625]/70">{solution}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </div>

          {/* Results */}
          <div className="bg-gradient-to-br from-[#0C1625] to-[#1a2332] rounded-2xl p-8 md:p-12">
            <h3 className="text-2xl md:text-3xl text-white mb-8 text-center">Results</h3>
            <div className="grid md:grid-cols-3 gap-8">
              {results.map((result, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.6, delay: index * 0.15 }}
                  className="text-center"
                >
                  <div className="w-16 h-16 mx-auto mb-4 rounded-xl bg-[#C9A33B]/10 border border-[#C9A33B]/20 flex items-center justify-center">
                    <result.icon size={32} className="text-[#C9A33B]" />
                  </div>
                  <div className="text-4xl md:text-5xl text-[#C9A33B] mb-2">
                    {result.metric}
                  </div>
                  <div className="text-white/70">{result.label}</div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Keywords */}
          <div className="mt-8 flex flex-wrap gap-2">
            {['creative agency automation', 'lead generation systems', 'Webflow design agency'].map((keyword, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-white text-[#0C1625]/60 rounded-full text-sm"
              >
                {keyword}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function CaseStudy3() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const solutions = [
    'Automated onboarding with Notion + Google Drive + n8n integration.',
    'Built dynamic client dashboards.',
    'Added AI meeting summariser linked to project CRM.'
  ];

  const results = [
    { icon: Clock, metric: '60%', label: 'Faster onboarding' },
    { icon: CheckCircle2, metric: '90%', label: 'Accuracy in meeting summaries' },
    { icon: TrendingUp, metric: '↑', label: 'Enhanced client satisfaction scores' }
  ];

  return (
    <section ref={ref} className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-block mb-4 px-4 py-2 bg-[#C9A33B]/10 border border-[#C9A33B]/20 rounded-full text-[#C9A33B]">
            Case Study 3
          </div>
          <h2 className="text-4xl md:text-5xl text-[#0C1625] mb-4">
            Streamlining Operations for a Consulting Firm
          </h2>
          <div className="flex flex-wrap gap-4 mb-8">
            <div className="flex items-center gap-2 text-[#0C1625]/70">
              <Target size={18} />
              <span>Financial Consultancy, Birmingham</span>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-12 mb-12">
            {/* Challenge */}
            <div>
              <h3 className="text-2xl text-[#0C1625] mb-4">Challenge</h3>
              <p className="text-[#0C1625]/70 leading-relaxed">
                Client onboarding required multiple tools and manual document handling.
              </p>
            </div>

            {/* Solution */}
            <div>
              <h3 className="text-2xl text-[#0C1625] mb-4">Solution</h3>
              <ul className="space-y-3">
                {solutions.map((solution, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="flex items-start gap-3"
                  >
                    <div className="flex-shrink-0 w-6 h-6 rounded-full bg-[#C9A33B]/10 flex items-center justify-center mt-0.5">
                      <CheckCircle2 size={16} className="text-[#C9A33B]" />
                    </div>
                    <span className="text-[#0C1625]/70">{solution}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </div>

          {/* Results */}
          <div className="bg-gradient-to-br from-[#0C1625] to-[#1a2332] rounded-2xl p-8 md:p-12">
            <h3 className="text-2xl md:text-3xl text-white mb-8 text-center">Results</h3>
            <div className="grid md:grid-cols-3 gap-8">
              {results.map((result, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.6, delay: index * 0.15 }}
                  className="text-center"
                >
                  <div className="w-16 h-16 mx-auto mb-4 rounded-xl bg-[#C9A33B]/10 border border-[#C9A33B]/20 flex items-center justify-center">
                    <result.icon size={32} className="text-[#C9A33B]" />
                  </div>
                  <div className="text-4xl md:text-5xl text-[#C9A33B] mb-2">
                    {result.metric}
                  </div>
                  <div className="text-white/70">{result.label}</div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Keywords */}
          <div className="mt-8 flex flex-wrap gap-2">
            {['consulting automation', 'AI systems for business', 'process optimisation'].map((keyword, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-[#F5F7FA] text-[#0C1625]/60 rounded-full text-sm"
              >
                {keyword}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function CTASection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section ref={ref} className="py-20 bg-gradient-to-br from-[#0C1625] via-[#0C1625] to-[#1a2332] relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
          backgroundSize: '40px 40px'
        }} />
      </div>

      <div className="max-w-4xl mx-auto px-6 lg:px-8 relative text-center">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl text-white mb-6"
        >
          Every business is one system away from exponential growth.
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-xl text-white/70 mb-8"
        >
          Book a strategy session and discover what automation can unlock for you.
        </motion.p>
        <motion.button
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          onClick={() => window.open('https://calendar.app.google/rpgbMu6dx6oQMrCF9', '_blank')}
          className="px-10 py-4 bg-[#C9A33B] text-[#0C1625] rounded-lg hover:bg-[#E5C158] hover:shadow-lg hover:shadow-[#C9A33B]/20 transition-all duration-300 hover:-translate-y-1 inline-flex items-center gap-2 group"
        >
          Book Your Strategy Session
          <ArrowRight
            size={20}
            className="group-hover:translate-x-1 transition-transform"
          />
        </motion.button>
      </div>
    </section>
  );
}
