import { FestiveCelebration } from './components/FestiveCelebration';
import { FinalWishes } from './components/FinalWishes';
import { GiftUnwrap } from './components/GiftUnwrap';
import { HeroSection } from './components/HeroSection';
import { MusicPlayer } from './components/MusicPlayer';
import { Navbar } from './components/Navbar';
import { Snowfall } from './components/Snowfall';
import { SquadShoutouts } from './components/SquadShoutouts';
import { TeamMessage } from './components/TeamMessage';

export default function App() {
  return (
    <>
      <Snowfall />
      <Navbar />

      <main>
        <HeroSection />
        <TeamMessage />
        <SquadShoutouts />
        <GiftUnwrap />
        <FestiveCelebration />
      </main>

      <FinalWishes />
      <MusicPlayer />
    </>
  );
}
