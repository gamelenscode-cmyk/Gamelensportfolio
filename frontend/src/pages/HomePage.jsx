import CinematicHero from '@/components/CinematicHero';
import AboutGamlens from '@/components/AboutGamlens';
import SportsStrip from '@/components/SportsStrip';
import JourneyTimeline from '@/components/JourneyTimeline';
import Footer from '@/components/Footer';

export default function HomePage() {
  return (
    <>
      <CinematicHero />
      <AboutGamlens />
      <SportsStrip />
      <JourneyTimeline />
      <Footer />
    </>
  );
}
