import { useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { Target, Lightbulb, Zap, TrendingUp, CheckCircle2, ArrowRight } from 'lucide-react';
import AshcroftFullLogo from './logos/AshcroftFullLogo';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#F5F7FA]">
      <HeroSection />
      <PhilosophySection />
      <WhatWeDoSection />
      <MissionSection />
      <ApproachSection />
      <WhyChooseSection />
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
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mb-8 flex justify-center"
          >
            <AshcroftFullLogo width={600} variant="dark" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-5xl md:text-7xl text-white mb-8"
          >
            Design. Automate. Scale.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xl md:text-2xl text-white/80 leading-relaxed"
          >
            Ashcroft Digital Solutions is a London-based digital growth and automation agency helping forward-thinking legal services firms build systems that convert, scale, and sustain growth — powered by intelligent design and automation.
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}

function PhilosophySection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section ref={ref} className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <h2 className="text-4xl md:text-5xl text-[#0C1625] mb-8">
            Our Philosophy
          </h2>
          <div className="space-y-6 text-xl text-[#0C1625]/80 leading-relaxed">
            <p>
              In a world obsessed with aesthetics, we build for performance.
              Your website is not just a digital brochure — it's the foundation of your growth engine.
            </p>
            <p>
              We bring strategy, design, and automation together to create measurable impact. Every project we launch is built to save time, attract the right clients, and convert opportunities into revenue.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function WhatWeDoSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const services = [
    {
      icon: Lightbulb,
      title: 'Web Design & Strategy',
      description: 'High-converting, responsive websites built on Webflow and Framer — designed to win trust and drive leads.'
    },
    {
      icon: Zap,
      title: 'Marketing Automation',
      description: 'From lead capture to follow-up, we build intelligent systems that nurture prospects automatically.'
    },
    {
      icon: Target,
      title: 'AI Business Systems',
      description: 'We design and deploy automation workflows (powered by n8n, OpenAI, and custom integrations) that streamline operations and reduce overhead.'
    }
  ];

  return (
    <section ref={ref} className="py-20 bg-[#F5F7FA]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl text-[#0C1625] mb-4">
            What We Do
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="group bg-white rounded-2xl p-8 hover:shadow-xl hover:shadow-[#C9A33B]/10 transition-all duration-300 hover:-translate-y-1"
            >
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#C9A33B] to-[#E5C158] flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <service.icon size={28} className="text-white" />
              </div>
              <h3 className="text-2xl text-[#0C1625] mb-4">
                {service.title}
              </h3>
              <p className="text-[#0C1625]/70 leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function MissionSection() {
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
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl text-white mb-8">
            Our Mission
          </h2>
          <p className="text-xl md:text-2xl text-white/80 leading-relaxed">
            To help modern law firms operate smarter — not harder — by combining thoughtful design with intelligent automation.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

function ApproachSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const steps = [
    {
      number: '01',
      title: 'Discover',
      description: 'Understand your goals, bottlenecks, and customer journey.'
    },
    {
      number: '02',
      title: 'Design',
      description: 'Create a seamless, branded experience that communicates your value.'
    },
    {
      number: '03',
      title: 'Automate',
      description: 'Build and integrate systems that handle repetitive tasks and scale your reach.'
    },
    {
      number: '04',
      title: 'Optimize',
      description: 'Track, test, and refine for consistent growth.'
    }
  ];

  return (
    <section ref={ref} className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl text-[#0C1625] mb-4">
            Our Approach
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="relative"
            >
              <div className="text-7xl font-bold text-[#C9A33B]/10 mb-4">
                {step.number}
              </div>
              <h3 className="text-2xl text-[#0C1625] mb-3">
                {step.title}
              </h3>
              <p className="text-[#0C1625]/70 leading-relaxed">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyChooseSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const reasons = [
    'Boutique precision, enterprise-grade execution.',
    'Full-funnel expertise — from web design to lead automation.',
    'Proven frameworks that deliver results (not guesswork).',
    'Real partnerships, not transactions.'
  ];

  return (
    <section ref={ref} className="py-20 bg-[#F5F7FA]">
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl text-[#0C1625] mb-4">
            Why Businesses Choose Ashcroft Digital
          </h2>
        </motion.div>

        <div className="space-y-6">
          {reasons.map((reason, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="flex items-start gap-4 bg-white rounded-xl p-6 hover:shadow-lg hover:shadow-[#C9A33B]/10 transition-all duration-300"
            >
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-[#C9A33B]/10 flex items-center justify-center">
                <CheckCircle2 size={20} className="text-[#C9A33B]" />
              </div>
              <p className="text-xl text-[#0C1625]/80">
                {reason}
              </p>
            </motion.div>
          ))}
        </div>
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
          Ready to Transform Your Law Firm?
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-xl text-white/70 mb-8"
        >
          Let's discuss how we can help you build systems that convert, scale, and sustain growth.
        </motion.p>
        <motion.button
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          onClick={() => window.open('https://calendar.app.google/rpgbMu6dx6oQMrCF9', '_blank')}
          className="px-10 py-4 bg-[#C9A33B] text-[#0C1625] rounded-lg hover:bg-[#E5C158] hover:shadow-lg hover:shadow-[#C9A33B]/20 transition-all duration-300 hover:-translate-y-1 inline-flex items-center gap-2 group"
        >
          Schedule Your Discovery Call
          <ArrowRight
            size={20}
            className="group-hover:translate-x-1 transition-transform"
          />
        </motion.button>
      </div>
    </section>
  );
}
