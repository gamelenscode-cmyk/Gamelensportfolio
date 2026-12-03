import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Check, ArrowRight, Sparkles, Camera, Brain, Zap, BarChart3 } from 'lucide-react';
import { sports } from '@/data/sports';

const stepIcons = [Camera, Brain, Zap, BarChart3];

export default function PricingSection() {
  const navigate = useNavigate();
  const [activeId, setActiveId] = useState(sports[0].id);
  const active = sports.find((s) => s.id === activeId);

  const goContact = (sportId) => navigate('/contact', { state: { sport: sportId } });

  return (
    <section id="pricing" data-testid="pricing-section" className="py-12 md:py-16 px-6 md:px-12 lg:px-24 bg-gl-dark relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-gl-coral/3 blur-[150px] gsap-parallax" />
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-14 gsap-heading">
          <span className="text-xs font-body font-semibold uppercase tracking-[0.2em] text-gl-orange/80">Sports &amp; Pricing</span>
          <h2 data-testid="pricing-heading" className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl text-white leading-tight tracking-tight mt-4">
            Four Sports.<br /><span className="text-gradient-orange">One Intelligent Platform.</span>
          </h2>
          <p className="mt-4 text-base font-body text-white/45 max-w-2xl mx-auto leading-relaxed">
            GameLens brings AI match intelligence to pickleball, padel, tennis and badminton. Every venue is different, so pricing is quoted around your sport, courts and setup. Contact us and we will build the right package.
          </p>
        </div>

        {/* Sport cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch gsap-stagger">
          {sports.map((sport) => {
            const Icon = sport.icon;
            return (
              <div key={sport.id} data-testid={`sport-card-${sport.id}`} className="relative rounded-2xl overflow-hidden flex flex-col dark-glass">
                {/* Visual header */}
                <div className="relative h-36 overflow-hidden">
                  {sport.image ? (
                    <img src={sport.image} alt={sport.title} className="absolute inset-0 w-full h-full object-cover" />
                  ) : (
                    <div className="absolute inset-0" style={{ background: `radial-gradient(circle at 30% 20%, ${sport.color}45 0%, #0A0A0A 75%)` }}>
                      <div className="absolute inset-0 opacity-[0.08]" style={{ backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.8) 1px, transparent 1px)', backgroundSize: '22px 22px' }} />
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                  <div className="absolute bottom-3 left-4 flex items-center gap-2">
                    <div className="w-9 h-9 rounded-xl flex items-center justify-center backdrop-blur-md" style={{ backgroundColor: `${sport.color}30`, border: `1px solid ${sport.color}60` }}>
                      <Icon className="w-5 h-5" style={{ color: sport.color }} />
                    </div>
                    <span className="font-heading font-bold text-xl text-[#fff]">{sport.name}</span>
                  </div>
                  <span className="absolute top-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/50 backdrop-blur-md border border-white/15 text-[10px] font-body font-semibold text-[#fff]">
                    <Sparkles className="w-3 h-3 text-gl-orange" />Coming Soon
                  </span>
                </div>

                {/* Body */}
                <div className="p-6 flex flex-col flex-1">
                  <p className="text-sm font-body font-semibold" style={{ color: sport.color }}>{sport.subtitle}</p>
                  <p className="text-sm font-body text-white/50 mt-2 leading-relaxed">{sport.description.split('. ')[0].replace(/\.$/, '')}.</p>

                  <p className="mt-4 text-[11px] font-body font-semibold uppercase tracking-wider text-white/35">Best for</p>
                  <p className="text-sm font-body text-white/65">{sport.bestFor}</p>

                  <div className="mt-4 space-y-2 flex-1">
                    {sport.features.map((f) => (
                      <div key={f} className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: sport.color }} />
                        <span className="text-sm font-body text-white/60">{f}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-5">
                    <span className="block text-[11px] font-body font-semibold uppercase tracking-wider text-white/35">Pricing</span>
                    <span className="font-heading font-bold text-xl text-white">Contact Us</span>
                  </div>

                  <button
                    data-testid={`sport-contact-${sport.id}`}
                    onClick={() => goContact(sport.id)}
                    className="mt-4 w-full py-3 rounded-xl text-sm font-body font-semibold text-[#fff] hover:opacity-90 transition-all flex items-center justify-center gap-2 shadow-lg btn-glow"
                    style={{ background: sport.color }}
                  >
                    Contact Us<ArrowRight className="w-4 h-4 btn-glow-icon" />
                  </button>
                  <Link to={`/features/${sport.id}`} className="mt-3 text-center text-sm font-body font-medium text-white/50 hover:text-white transition-colors">
                    Learn more about {sport.name}
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* How our system works, per sport */}
        <div className="mt-20" data-testid="sport-how-it-works">
          <div className="text-center mb-8">
            <span className="text-xs font-body font-semibold uppercase tracking-[0.2em] text-gl-blue/80">How Our System Works</span>
            <h3 className="font-heading font-bold text-2xl md:text-3xl text-white mt-3">From camera to insight, for every sport</h3>
          </div>

          <div className="flex flex-wrap justify-center gap-2 mb-8">
            {sports.map((s) => {
              const TabIcon = s.icon;
              const isActive = s.id === activeId;
              return (
                <button
                  key={s.id}
                  onClick={() => setActiveId(s.id)}
                  data-testid={`how-tab-${s.id}`}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-body font-semibold border transition-all ${isActive ? 'text-[#fff] border-transparent' : 'text-white/60 border-white/10 hover:text-white'}`}
                  style={isActive ? { background: s.color } : {}}
                >
                  <TabIcon className="w-4 h-4" />{s.name}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {active.steps.map((step, i) => {
              const StepIcon = stepIcons[i];
              return (
                <div key={`${active.id}-${i}`} className="dark-glass rounded-2xl p-6 relative">
                  <span className="absolute top-4 right-5 font-heading font-black text-3xl" style={{ color: active.color, opacity: 0.25 }}>{`0${i + 1}`}</span>
                  <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-4" style={{ backgroundColor: `${active.color}18`, border: `1px solid ${active.color}40` }}>
                    <StepIcon className="w-5 h-5" style={{ color: active.color }} />
                  </div>
                  <h4 className="font-heading font-bold text-base text-white mb-2">{step.title}</h4>
                  <p className="text-sm font-body text-white/50 leading-relaxed">{step.text}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center dark-glass rounded-2xl p-8 gsap-scale">
          <h3 className="font-heading font-bold text-xl md:text-2xl text-white">Not sure which setup fits your venue?</h3>
          <p className="text-sm font-body text-white/40 mt-2 max-w-2xl mx-auto leading-relaxed">
            Tell us your sport, number of courts and what you want to track. We will design a camera and software package around it.
          </p>
          <button onClick={() => navigate('/contact')}
            className="mt-6 px-6 py-3 bg-gradient-brand rounded-xl text-sm font-body font-semibold hover:opacity-90 transition-all inline-flex items-center gap-2 shadow-lg btn-glow">
            Book a Demo<ArrowRight className="w-4 h-4 btn-glow-icon" />
          </button>
        </div>
      </div>
    </section>
  );
}
