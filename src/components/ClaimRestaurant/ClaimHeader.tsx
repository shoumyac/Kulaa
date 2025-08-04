// src/components/KulaaHeader.tsx
import { MapPin, ChevronDown } from 'lucide-react';
import kulaaLogo from '@/assets/kulaa-logo.png';
export default function KulaaHeader() {
  return (
    <header className="flex items-center justify-between px-4 py-4 border-b border-gray-100">
      <div className="flex items-center">
        <div className="mr-2">
          <img className="h-10 mr-30" src={kulaaLogo} alt="logo" />
        </div>
        <h1 className="text-2xl font-bold">kulaa</h1>
      </div>

      <div className="flex items-center">
        <div className="flex items-center border rounded-md px-3 py-2 mr-4">
          <MapPin className="w-5 h-5 text-purple-600 mr-1" />
          <span className="text-sm">London, Islington</span>
          <ChevronDown className="w-4 h-4 ml-1" />
        </div>

        <div className="flex items-center text-purple-600">
          <span>Kulaa for restaurants</span>
          <ChevronDown className="w-4 h-4 ml-1" />
        </div>
      </div>
    </header>
  );
}
