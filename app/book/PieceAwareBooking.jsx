'use client';

import { useSearchParams } from 'next/navigation';
import Booking from '@/components/Booking';

// Deep links like /book?piece=Zarnigar arrive with the piece already named.
export default function PieceAwareBooking() {
  const params = useSearchParams();
  return <Booking variant="page" defaultPiece={params.get('piece') || ''} />;
}
