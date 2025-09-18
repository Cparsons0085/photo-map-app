'use client';

import dynamic from 'next/dynamic';

// Load MapCanvas only on the client
const MapCanvas = dynamic(() => import('@/components/MapCanvas'), { ssr: false });

export default function MapClient() {
  return <MapCanvas />;
}
