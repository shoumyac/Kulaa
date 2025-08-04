'use client';

import { useParams } from 'next/navigation';
import Link from 'next/link';
import Button from '@/components/ui/Button';

export default function OfferDetailPage() {
  const params = useParams();
  const offerId = params.id;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-6">
          <Link href="/landing">
            <Button variant="plain" className="mb-4">
              ← Back to Home
            </Button>
          </Link>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-purpleKulaa mb-4">
              Special Offer
            </h1>
            <p className="text-lg text-contentSecondary">
              Offer ID: {offerId}
            </p>
          </div>

          <div className="text-center">
            <p className="text-contentSecondary mb-4">
              This is a placeholder page for offer details. In a real application, 
              this would display detailed information about the selected offer.
            </p>
            <Link href="/landing">
              <Button variant="default">
                Back to Home
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
} 