import Assembly from '@/components/Assembly';
import House from '@/components/House';
import Collections from '@/components/Collections';
import Craft from '@/components/Craft';
import International from '@/components/International';
import ClientWords from '@/components/ClientWords';
import Booking from '@/components/Booking';
import Showcase from '@/components/Showcase';
import Journey from '@/components/Journey';
import Interlude from '@/components/Interlude';
import { Marquee } from '@/components/Ambient';

const TECHNIQUES = [
  'Zardozi', 'Dabka', 'Kundan', 'Aari', 'Naqshi', 'Moti', 'Sitara', 'Tilla',
];

export default function HomePage() {
  return (
    <>
      <Assembly />
      <House />
      <Collections />
      <Showcase />
      <Marquee items={TECHNIQUES} />
      <Craft />
      <Journey />
      <Interlude />
      <International />
      <ClientWords />
      <Booking />
    </>
  );
}
