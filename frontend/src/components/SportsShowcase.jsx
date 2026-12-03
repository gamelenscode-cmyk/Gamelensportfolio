import { Crosshair, Gauge, Scan, Sparkles } from 'lucide-react';
import { sports, getSportById } from '@/data/sports';

export default function SportsShowcase({ defaultSport }) {
  const activeSport = defaultSport ? getSportById(defaultSport) : sports[0];

  return (
    <section id="sports" data-testid="sports-showcase" className="py-12 md:py-16 px-6 md:px-12 lg:px-24 bg-background relative">
      <div className="max-w-7xl mx-auto">
        <div className="gsap-heading mb-16">
          <span className="text-xs font-body font-semibold uppercase tracking-[0.2em] text-gl-coral/80">Sports Intelligence</span>
          <h2 data-testid="sports-heading" className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl text-foreground leading-tight tracking-tight mt-4">
            Every Sport.<br /><span className="text-gradient-multi">Every Decision.</span>
          </h2>
          <p className="mt-4 text-base font-body text-muted-foreground max-w-xl leading-relaxed">
            Purpose-built AI models for pickleball, padel, tennis and badminton, trained on thousands of match frames.
          </p>
        </div>

        {/* Sport tabs */}
        <div className="flex flex-wrap gap-2 mb-10 gsap-stagger">
          {sports.map((s) => {
            const TabIcon = s.icon;
            const isActive = s.id === activeSport.id;
            return (
              <a
                key={s.id}
                href={`/features/${s.id}`}
                data-testid={`sport-tab-${s.id}`}
                className={`sport-tab-glow inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-body font-semibold border transition-all ${
                  isActive ? 'text-[#fff] border-transparent' : 'text-muted-foreground border-border hover:text-foreground'
                }`}
                style={{ '--tab-glow-color': s.color, backgroundColor: isActive ? s.color : 'transparent' }}
              >
                <TabIcon className="w-4 h-4" />
                {s.title.replace(' Intelligence Platform', '')}
              </a>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Image / gradient panel */}
          <div className="parallax-img-wrap relative min-h-[400px] lg:min-h-[500px] gsap-scale overflow-hidden rounded-2xl">
            {activeSport.image ? (
              <img src={activeSport.image} alt={activeSport.title}
                className="absolute inset-0 w-full h-full object-cover gsap-parallax-img transition-opacity duration-500" />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center" style={{
                background: `radial-gradient(circle at 30% 20%, ${activeSport.color}35 0%, #0A0A0A 65%)`,
              }}>
                <div className="absolute inset-0 opacity-[0.07]" style={{
                  backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.8) 1px, transparent 1px)',
                  backgroundSize: '28px 28px',
                }} />
                {(() => { const BigIcon = activeSport.icon; return <BigIcon className="w-28 h-28 relative z-10" style={{ color: activeSport.color, opacity: 0.85 }} />; })()}
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-black/40" />

            {/* AI Tracking badge */}
            <div className="absolute top-5 left-5 bg-white/5 backdrop-blur-md border border-white/8 rounded-xl px-3 py-2 flex items-center gap-2">
              <Scan className="w-3.5 h-3.5" style={{ color: activeSport.color }} />
              <span className="text-xs font-body font-medium text-white/80">AI Tracking Active</span>
            </div>

            {/* Coming Soon ribbon on image */}
            {activeSport.earlyAccess && (
              <div className="absolute top-5 right-5 bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl px-3.5 py-2 flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5 text-gl-orange" />
                <span className="text-[11px] font-body font-semibold text-white/80">Coming Soon</span>
              </div>
            )}

            {/* Live Analysis overlay */}
            <div className="absolute bottom-5 left-5 right-5">
              <div className="bg-black/60 backdrop-blur-xl border border-white/8 rounded-2xl p-4">
                <div className="flex items-center gap-2 mb-2.5">
                  <div className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: activeSport.color }} />
                  <span className="text-[10px] font-body font-semibold uppercase tracking-wider text-white/70">Live Analysis</span>
                </div>
                <div className="flex gap-6">
                  {activeSport.liveStats.map((m) => (
                    <div key={m.l} className="flex flex-col">
                      <span className="text-lg font-heading font-bold text-white">{m.v}</span>
                      <span className="text-[10px] font-body text-white/40">{m.l}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Details */}
          <div className="flex flex-col justify-center gsap-slide-right">
            <div className="flex items-center gap-3 mb-4">
              {(() => {
                const IconComp = activeSport.icon;
                return (
                  <div className="w-12 h-12 rounded-2xl flex items-center justify-center" style={{ backgroundColor: `${activeSport.color}10` }}>
                    <IconComp className="w-6 h-6" style={{ color: activeSport.color }} />
                  </div>
                );
              })()}
              <div>
                <h3 data-testid={`sport-title-${activeSport.id}`} className="font-heading font-bold text-xl md:text-2xl text-foreground tracking-tight">{activeSport.title}</h3>
                <p className="text-sm font-body text-muted-foreground">{activeSport.subtitle}</p>
              </div>
            </div>

            {activeSport.earlyAccess && (
              <div className="mb-4 inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-gradient-to-r from-gl-orange/5 to-gl-blue/5 border border-border self-start btn-glow-soft">
                <Sparkles className="w-3.5 h-3.5 text-gl-orange" />
                <span className="text-xs font-body font-semibold text-muted-foreground">Preparing for Coming Soon</span>
              </div>
            )}

            <p className="text-base font-body text-muted-foreground leading-relaxed mb-4">{activeSport.description}</p>

            {activeSport.earlyAccess && (
              <p className="text-sm font-body text-muted-foreground/80 italic mb-6">{activeSport.earlyAccessNote}</p>
            )}

            {/* Feature chips */}
            <div className="flex flex-wrap gap-2 mb-8">
              {activeSport.features.map((f) => (
                <span key={f} className="px-3 py-1.5 rounded-lg text-xs font-body font-medium bg-white/4 text-muted-foreground border border-border">{f}</span>
              ))}
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-3 mb-6">
              {activeSport.liveStats.map((s, i) => (
                <div key={s.l} className="dark-glass rounded-xl p-4 text-center">
                  {[Gauge, Crosshair, Scan][i] && (() => { const Icon = [Gauge, Crosshair, Scan][i]; return <Icon className="w-4 h-4 mx-auto mb-1.5" style={{ color: activeSport.color }} />; })()}
                  <span className="block font-heading font-bold text-lg text-foreground">{s.v}</span>
                  <span className="block text-[10px] font-body text-muted-foreground mt-0.5">{s.l}</span>
                </div>
              ))}
            </div>

            {/* CTA for Coming Soon sports */}
            {activeSport.earlyAccess && (
              <a
                href="/contact"
                className="self-start px-6 py-3 rounded-xl text-sm font-body font-semibold text-white bg-gradient-brand hover:opacity-90 transition-all shadow-lg flex items-center gap-2 btn-glow"
              >
                <Sparkles className="w-4 h-4" />
                Join the Waitlist
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
