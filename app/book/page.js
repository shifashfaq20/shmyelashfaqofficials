import { Suspense } from 'react';
import PieceAwareBooking from './PieceAwareBooking';

export const metadata = {
  title: 'Book a consultation',
  description:
    'Book a thirty-minute consultation call with shmyel Ashfaq Officials. Pick a window in your own time zone and see the atelier time before you send it.',
  alternates: { canonical: '/book' },
};

export default function BookPage() {
  return (
    <Suspense fallback={null}>
      <PieceAwareBooking />
    </Suspense>
  );
}
