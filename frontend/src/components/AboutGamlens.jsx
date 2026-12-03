import { Zap, Target, Globe, TrendingUp, Eye, Compass, Layers } from 'lucide-react';

const pillars = [
  {
    num: '01',
    title: 'Our Vision',
    icon: Eye,
    color: '#FF4F7B',
    text: 'To contribute to a future where sports are more connected, intelligent and data-driven, and where technology enhances the way people experience and understand sports.',
  },
  {
    num: '02',
    title: 'Our Mission',
    icon: Compass,
    color: '#FF9A3C',
    text: 'To make AI-powered sports technology accessible to sports facilities, players and coaches through practical, integrated and scalable solutions.',
  },
  {
    num: '03',
    title: 'Our Approach',
    icon: Layers,
    color: '#4FC3F7',
    text: 'Combine camera infrastructure, AI-powered processing and software to create intelligent sporting experiences across multiple sports.',
  },
];

export default function AboutGamlens() {
  return (
    <section className="py-16 md:py-24 px-6 md:px-12 lg:px-24 bg-gl-black relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">

        {/* Title */}
        <div className="mb-12">
          <h2 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl text-white leading-tight tracking-tight">
            About <span className="text-gradient-multi">GameLens</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-brand rounded-full mt-4" />
        </div>

        {/* Two column layout - Wikipedia style */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

          {/* Left side - Text content */}
          <div className="lg:col-span-2 space-y-6">
            <p className="text-base font-body text-white/60 leading-relaxed">
              <span className="text-white font-semibold">GameLens</span> is an AI-powered sports intelligence platform built for pickleball, padel, tennis, badminton, and other racket and ball sports. GameLens brings real-time, accurate, and consistent match intelligence to every level of sport using computer vision and artificial intelligence.
            </p>

            <p className="text-base font-body text-white/60 leading-relaxed">
              The platform uses computer vision models trained on real match footage to track the ball or shuttle, players, and court markers across synchronized camera feeds. With low-latency processing and high decision accuracy, GameLens delivers instant insights that were previously only available at professional venues.
            </p>

            {/* Vision / Mission / Approach */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-6">
              {pillars.map((p) => {
                const Icon = p.icon;
                return (
                  <div key={p.num} className="dark-glass rounded-2xl p-6 flex flex-col">
                    <div className="flex items-center justify-between mb-4">
                      <span className="font-heading font-black text-3xl" style={{ color: p.color, opacity: 0.4 }}>{p.num}</span>
                      <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${p.color}12` }}>
                        <Icon className="w-5 h-5" style={{ color: p.color }} />
                      </div>
                    </div>
                    <h3 className="font-heading font-bold text-lg text-white mb-2">{p.title}</h3>
                    <p className="text-sm font-body text-white/55 leading-relaxed">{p.text}</p>
                  </div>
                );
              })}
            </div>

            <h3 className="font-heading font-bold text-xl text-white mt-8">The Technology</h3>
            <p className="text-base font-body text-white/60 leading-relaxed">
              GameLens combines camera infrastructure, computer vision, and real-time object tracking to deliver fast, reliable insights. The system processes synchronized camera feeds to analyze ball or shuttle trajectory, speed, bounce points, and player positions as the match happens.
            </p>

            <h3 className="font-heading font-bold text-xl text-white mt-8">What We Cover</h3>
            <p className="text-base font-body text-white/60 leading-relaxed">
              From local clubs to professional academies, GameLens is designed to work at every scale. Whether it's a weekend pickleball match or a padel, tennis, or badminton tournament, our AI adapts to the venue, camera setup, and sport rules to deliver consistent, reliable insights.
            </p>
          </div>

          {/* Right side - Info box with image (Wikipedia-style) */}
          <div className="lg:col-span-1">
            <div className="dark-glass rounded-2xl overflow-hidden sticky top-24">
              {/* Image */}
              <div className="w-full h-48 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?q=80&w=800&auto=format&fit=crop"
                  alt="GameLens AI Sports Technology"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Info table */}
              <div className="p-5">
                <h4 className="font-heading font-bold text-lg text-white text-center mb-4">GameLens</h4>
                <p className="text-xs font-body text-white/40 text-center mb-5">AI-Powered Sports Intelligence Platform</p>

                <div className="space-y-3 border-t border-white/8 pt-4">
                  {[
                    { label: 'Founded', value: '2025' },
                    { label: 'Headquarters', value: 'India' },
                    { label: 'Industry', value: 'Sports Technology' },
                    { label: 'Products', value: 'AI Match Intelligence, Tracking' },
                    { label: 'Sports', value: 'Pickleball, Padel, Tennis, Badminton' },
                    { label: 'Accuracy', value: 'Up to 96%' },
                  ].map((item) => (
                    <div key={item.label} className="flex justify-between items-start gap-3">
                      <span className="text-xs font-body font-semibold text-white/50">{item.label}</span>
                      <span className="text-xs font-body text-white/70 text-right">{item.value}</span>
                    </div>
                  ))}
                </div>

                {/* Quick stats */}
                <div className="grid grid-cols-2 gap-3 mt-5 pt-4 border-t border-white/8">
                  {[
                    { icon: Zap, label: 'Real-time', color: '#FF4F7B' },
                    { icon: Target, label: 'High Accuracy', color: '#FF9A3C' },
                    { icon: Globe, label: 'Multi-Sport', color: '#4FC3F7' },
                    { icon: TrendingUp, label: 'Scalable', color: '#22C55E' },
                  ].map((s) => {
                    const Icon = s.icon;
                    return (
                      <div key={s.label} className="flex items-center gap-2">
                        <Icon className="w-3.5 h-3.5" style={{ color: s.color }} />
                        <span className="text-[11px] font-body text-white/50">{s.label}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
