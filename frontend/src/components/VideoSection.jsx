import { useRef, useEffect, useState } from 'react';
import { Play, Clock } from 'lucide-react';
import { sports } from '@/data/sports';

export default function VideoSection({ onOpenVideo }) {
  const sectionRef = useRef(null);
  const [isInView, setIsInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setIsInView(true); }, { threshold: 0.1 });
    if (sectionRef.current) obs.observe(sectionRef.current);
    return () => obs.disconnect();
  }, []);

  const mainSport = sports.find((s) => s.video) || sports[0];
  const hasMainVideo = Boolean(mainSport.video);
  const mainVideoSrc = hasMainVideo ? `/videos/${mainSport.id}/${mainSport.video}` : null;
  const MainIcon = mainSport.icon;

  return (
    <section id="video" ref={sectionRef} data-testid="video-section" className="py-12 md:py-16 px-6 md:px-12 lg:px-24 bg-gl-dark relative overflow-hidden">
      <div className="absolute bottom-0 left-1/4 w-[600px] h-[600px] rounded-full bg-gl-orange/3 blur-[150px] gsap-parallax" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-12 gsap-heading">
          <span className="text-xs font-body font-semibold uppercase tracking-[0.2em] text-gl-orange/80">See It In Action</span>
          <h2 data-testid="video-heading" className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl text-white leading-tight tracking-tight mt-4">
            Watch GameLens<br /><span className="text-gradient-orange">Transform the Game.</span>
          </h2>
        </div>

        {/* Main video */}
        <div className="gsap-scale parallax-img-wrap rounded-[2rem] overflow-hidden cursor-pointer group"
          onClick={() => onOpenVideo && onOpenVideo({ title: 'GameLens Match Analysis', sportId: hasMainVideo ? mainSport.id : null, videoFile: mainSport.video, color: mainSport.color, icon: MainIcon })}>
          <div className="aspect-video relative">
            {hasMainVideo ? (
              <video src={mainVideoSrc} autoPlay muted loop playsInline className="w-full h-full object-cover gsap-parallax-img" />
            ) : (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3" style={{ background: `radial-gradient(circle at 50% 40%, ${mainSport.color}25 0%, #0A0A0A 70%)` }}>
                <MainIcon className="w-16 h-16" style={{ color: mainSport.color, opacity: 0.8 }} />
                <p className="text-white/50 font-body text-sm">Demo video coming soon</p>
              </div>
            )}
            <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors duration-300" />
            <button data-testid="video-play-btn" className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 rounded-full bg-gradient-brand flex items-center justify-center group-hover:scale-110 transition-all duration-300 shadow-2xl">
              <Play className="w-8 h-8 text-white fill-white ml-1" />
            </button>
            <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between">
              <div className="bg-black/60 backdrop-blur-xl border border-white/8 rounded-2xl px-5 py-3"><p className="text-sm font-body font-semibold text-white">GameLens Match Analysis</p><p className="text-xs font-body text-white/40 mt-0.5">Full demonstration of real-time AI sports intelligence</p></div>
            </div>
          </div>
        </div>

        {/* Per-sport thumbnails */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5 mt-8 gsap-stagger">
          {sports.map((sport) => {
            const SportIcon = sport.icon;
            const hasVideo = Boolean(sport.video);
            return (
              <div key={sport.id} data-testid={`video-thumb-${sport.id}`}
                onClick={() => onOpenVideo && onOpenVideo({ title: `${sport.title}`, sportId: hasVideo ? sport.id : null, videoFile: sport.video, color: sport.color, icon: SportIcon })}
                className="group cursor-pointer">
                <div className="parallax-img-wrap relative rounded-2xl overflow-hidden aspect-video">
                  {sport.image ? (
                    <img src={sport.image} alt={sport.title} className="w-full h-full object-cover gsap-parallax-img group-hover:scale-105 transition-transform duration-500" />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center" style={{ background: `radial-gradient(circle at 30% 20%, ${sport.color}35 0%, #0A0A0A 70%)` }}>
                      <SportIcon className="w-10 h-10" style={{ color: sport.color, opacity: 0.8 }} />
                    </div>
                  )}
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors" />
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-gradient-brand flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <Play className="w-5 h-5 text-white fill-white ml-0.5" />
                  </div>
                  {!hasVideo && (
                    <span className="absolute bottom-3 right-3 bg-black/60 backdrop-blur-md border border-white/10 rounded-lg px-2.5 py-1 text-[10px] font-body font-semibold text-white/70 flex items-center gap-1">
                      <Clock className="w-3 h-3" />Coming Soon
                    </span>
                  )}
                </div>
                <h4 className="mt-3 font-heading font-bold text-base text-white/80 group-hover:text-gl-orange transition-colors">{sport.title.replace(' Intelligence Platform', '')}</h4>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
