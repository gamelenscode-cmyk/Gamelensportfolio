import SportsShowcase from '@/components/SportsShowcase';
import Footer from '@/components/Footer';

export default function BadmintonPage() {
  return (
    <div className="pt-20">
      <SportsShowcase defaultSport="badminton" />
      <Footer />
    </div>
  );
}
