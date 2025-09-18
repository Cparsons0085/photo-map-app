import MapClient from '@/components/MapClient';

export default function HomePage() {
  return (
    <main className="max-w-6xl mx-auto">
      <header className="px-4 py-6">
        <h1 className="text-2xl font-bold">Photo-Map App</h1>
        <p className="text-neutral-400 text-sm">Click the map, add a photo, save. (Local demo)</p>
      </header>
      <MapClient />
    </main>
  );
}
