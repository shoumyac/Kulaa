'use client';

import Link from 'next/link';

export default function TermsPage() {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Terms of Service</h1>
        <p className="text-lg text-gray-600">
          Last updated: January 2024
        </p>
      </div>

      <div className="prose prose-lg max-w-none">
        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">1. Acceptance of Terms</h2>
          <p className="text-gray-700 leading-relaxed">
            By accessing and using Kulaa ("the Service"), you accept and agree to be bound by the terms and provision of this agreement. 
            If you do not agree to abide by the above, please do not use this service.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">2. Description of Service</h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            Kulaa is a food discovery platform that allows users to:
          </p>
          <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
            <li>Discover and review restaurants and dishes</li>
            <li>Share food experiences with the community</li>
            <li>Access special offers and deals</li>
            <li>Connect with other food enthusiasts</li>
            <li>Find dining recommendations based on location and preferences</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">3. User Accounts</h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            To access certain features of the Service, you must create an account. You agree to:
          </p>
          <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
            <li>Provide accurate and complete information</li>
            <li>Maintain the security of your account credentials</li>
            <li>Accept responsibility for all activities under your account</li>
            <li>Notify us immediately of any unauthorized use</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">4. User Content</h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            You retain ownership of content you submit to the Service. By submitting content, you grant Kulaa a worldwide, 
            non-exclusive, royalty-free license to use, reproduce, modify, and distribute your content.
          </p>
          <p className="text-gray-700 leading-relaxed">
            You agree not to submit content that is:
          </p>
          <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
            <li>False, misleading, or fraudulent</li>
            <li>Defamatory, abusive, or harassing</li>
            <li>Infringing on intellectual property rights</li>
            <li>Containing spam or commercial solicitation</li>
            <li>Violating any applicable laws or regulations</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">5. Prohibited Uses</h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            You may not use the Service to:
          </p>
          <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
            <li>Violate any applicable laws or regulations</li>
            <li>Infringe on the rights of others</li>
            <li>Transmit harmful, offensive, or inappropriate content</li>
            <li>Attempt to gain unauthorized access to our systems</li>
            <li>Interfere with the proper functioning of the Service</li>
            <li>Use automated systems to access the Service</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">6. Privacy Policy</h2>
          <p className="text-gray-700 leading-relaxed">
            Your privacy is important to us. Please review our{' '}
            <Link href="/privacy" className="text-purple-600 hover:text-purple-700">
              Privacy Policy
            </Link>
            , which also governs your use of the Service.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">7. Intellectual Property</h2>
          <p className="text-gray-700 leading-relaxed">
            The Service and its original content, features, and functionality are owned by Kulaa Global Limited and are 
            protected by international copyright, trademark, patent, trade secret, and other intellectual property laws.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">8. Termination</h2>
          <p className="text-gray-700 leading-relaxed">
            We may terminate or suspend your account and access to the Service immediately, without prior notice, 
            for any reason, including breach of these Terms of Service.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">9. Limitation of Liability</h2>
          <p className="text-gray-700 leading-relaxed">
            In no event shall Kulaa Global Limited be liable for any indirect, incidental, special, consequential, 
            or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">10. Changes to Terms</h2>
          <p className="text-gray-700 leading-relaxed">
            We reserve the right to modify these terms at any time. We will notify users of any material changes 
            by posting the new Terms of Service on this page.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">11. Contact Information</h2>
          <p className="text-gray-700 leading-relaxed">
            If you have any questions about these Terms of Service, please contact us at{' '}
            <a href="mailto:legal@kulaa.co.uk" className="text-purple-600 hover:text-purple-700">
              legal@kulaa.co.uk
            </a>
          </p>
        </section>
      </div>

      <div className="mt-12 bg-gray-50 p-6 rounded-lg">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Related Documents</h3>
        <div className="flex gap-4">
          <Link 
            href="/privacy" 
            className="text-purple-600 hover:text-purple-700 font-medium"
          >
            Privacy Policy
          </Link>
          <Link 
            href="/cookies" 
            className="text-purple-600 hover:text-purple-700 font-medium"
          >
            Cookie Policy
          </Link>
          <Link 
            href="/contact" 
            className="text-purple-600 hover:text-purple-700 font-medium"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </div>
  );
} 