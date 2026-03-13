import AetherHero from '@/components/main/AetherHero';
import Navbar from '@/components/main/Navbar';

export default function Home() {
  return (
    <main>
      <Navbar />
      <AetherHero
        title="AI-Powered YouTube Thumbnails"
        subtitle="Generate stunning YouTube thumbnails with a single prompt. Create click-worthy visuals in seconds."
        ctaLabel="Get Started for Free"
        ctaHref="#"
      />
    </main>
  );
}