"use client";
import MapView from '@/components/map/MapView';

export default function Page() {
  // Props are passed via layout through context? Let's just render placeholder
  return (
    <div className="h-full">
      {/* MapView should be rendered in layout; if needed, render again here */}
    </div>
  );
}