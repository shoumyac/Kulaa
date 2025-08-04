'use client';

import { ChevronLeft } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { cn } from '@/lib/utils';

interface BackButtonProps {
  className?: string;
}

export default function BackButton({ className }: BackButtonProps) {
  const router = useRouter();

  return (
    <button
      onClick={() => router.back()}
      className={cn(
        'flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors',
        className
      )}
    >
      <ChevronLeft className="h-4 w-4" />
      Back
    </button>
  );
}
