import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { sports } from '@/data/sports';

export default function SportsStrip() {
  return (
    <section id="our-sports" data-testid="sports-strip" className="py-12 md:py-16 px-6 md:px-12 lg:px-24 bg-gl-dark relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-10 gsap-heading">
          <span className="text-xs font-body font-semibold uppercase tracking-[0.2em] text-gl-coral/80">Our Sports</span>
          <h2 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl text-white leading-tight tracking-tight mt-4">
            Built for the <span className="text-gradient-multi">Racket &amp; Paddle Sports</span>
          </h2>
          <p className="mt-4 text-base font-body text-white/45 max-w-2xl mx-auto leading-relaxed">
            One camera and AI platform, tuned separately for pickleball, padel, tennis and badminton.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 gsap-stagger">
          {sports.map((sport) => {
            const Icon = sport.icon;
            return (
              <Link key={sport.id} to={`/features/${sport.id}`} data-testid={`strip-${sport.id}`}
                className="group relative rounded-2xl overflow-hidden dark-glass flex flex-col">
                <div className="relative h-40 overflow-hidden">
                  {sport.image ? (
                    <img src={sport.image} alt={sport.title} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  ) : (
                    <div className="absolute inset-0" style={{ background: `radial-gradient(circle at 30% 20%, ${sport.color}45 0%, #0A0A0A 75%)` }}>
                      <div className="absolute inset-0 opacity-[0.08]" style={{ backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.8) 1px, transparent 1px)', backgroundSize: '22px 22px' }} />
                      <Icon className="absolute inset-0 m-auto w-14 h-14" style={{ color: sport.color, opacity: 0.85 }} />
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                </div>
                <div className="p-5 flex flex-col flex-1">
                  <div className="flex items-center gap-2">
                    <Icon className="w-4 h-4" style={{ color: sport.color }} />
                    <h3 className="font-heading font-bold text-lg text-white">{sport.name}</h3>
                  </div>
                  <p className="text-sm font-body text-white/50 mt-2 leading-relaxed flex-1">{sport.features.slice(0, 3).join(' · ')}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-body font-semibold" style={{ color: sport.color }}>
                    Explore {sport.name}<ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
