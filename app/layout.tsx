import './globals.css';
import { ReactNode, useState } from 'react';
import Sidebar from '@/components/panels/Sidebar';
import Topbar from '@/components/panels/Topbar';
import MapView from '@/components/map/MapView';

export default function RootLayout({ children }: { children: ReactNode }) {
  const [showAir, setShowAir] = useState(true);
  const [showSea, setShowSea] = useState(true);
  const [showSpace, setShowSpace] = useState(true);
  const [data, setData] = useState<any[]>([]);
  const [lastUpdated, setLastUpdated] = useState(new Date().toISOString());

  return (
    <html lang="en">
      <body className="flex h-screen bg-gray-900 text-white">
        <Sidebar showAir={showAir} setShowAir={setShowAir} showSea={showSea} setShowSea={setShowSea} showSpace={showSpace} setShowSpace={setShowSpace} />
        <div className="flex-1 flex flex-col">
          <Topbar data={data} lastUpdated={lastUpdated} />
          <main className="flex-1 relative">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}