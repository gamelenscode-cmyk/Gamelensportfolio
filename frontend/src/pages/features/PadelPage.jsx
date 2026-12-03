import SportsShowcase from '@/components/SportsShowcase';
import Footer from '@/components/Footer';

export default function PadelPage() {
  return (
    <div className="pt-20">
      <SportsShowcase defaultSport="padel" />
      <Footer />
    </div>
  );
}
