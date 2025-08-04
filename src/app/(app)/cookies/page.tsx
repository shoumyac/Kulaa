'use client';

import Link from 'next/link';

export default function CookiesPage() {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Cookie Policy</h1>
        <p className="text-lg text-gray-600">
          Last updated: January 2024
        </p>
      </div>

      <div className="prose prose-lg max-w-none">
        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">What Are Cookies?</h2>
          <p className="text-gray-700 leading-relaxed">
            Cookies are small text files that are placed on your device when you visit our website. They help us 
            provide you with a better experience by remembering your preferences and analyzing how you use our site.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">How We Use Cookies</h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            We use cookies for several purposes:
          </p>
          <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
            <li>To remember your login status and preferences</li>
            <li>To analyze how our website is used</li>
            <li>To provide personalized content and recommendations</li>
            <li>To improve our website performance and security</li>
            <li>To show relevant advertisements</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Types of Cookies We Use</h2>
          
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Essential Cookies</h3>
              <p className="text-gray-700 leading-relaxed mb-2">
                These cookies are necessary for the website to function properly. They enable basic functions like 
                page navigation, access to secure areas, and form submissions.
              </p>
              <ul className="list-disc list-inside text-gray-600 text-sm ml-4">
                <li>Authentication cookies</li>
                <li>Security cookies</li>
                <li>Session management cookies</li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Analytics Cookies</h3>
              <p className="text-gray-700 leading-relaxed mb-2">
                These cookies help us understand how visitors interact with our website by collecting and reporting 
                information anonymously.
              </p>
              <ul className="list-disc list-inside text-gray-600 text-sm ml-4">
                <li>Google Analytics cookies</li>
                <li>Page view tracking</li>
                <li>User behavior analysis</li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Functional Cookies</h3>
              <p className="text-gray-700 leading-relaxed mb-2">
                These cookies enable enhanced functionality and personalization, such as remembering your preferences 
                and settings.
              </p>
              <ul className="list-disc list-inside text-gray-600 text-sm ml-4">
                <li>Language preferences</li>
                <li>Location settings</li>
                <li>Display preferences</li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Marketing Cookies</h3>
              <p className="text-gray-700 leading-relaxed mb-2">
                These cookies are used to track visitors across websites to display relevant and engaging advertisements.
              </p>
              <ul className="list-disc list-inside text-gray-600 text-sm ml-4">
                <li>Advertising cookies</li>
                <li>Social media cookies</li>
                <li>Retargeting cookies</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Third-Party Cookies</h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            We may use third-party services that place cookies on your device:
          </p>
          <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
            <li>Google Analytics for website analytics</li>
            <li>Social media platforms for sharing features</li>
            <li>Advertising networks for relevant ads</li>
            <li>Payment processors for secure transactions</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Managing Your Cookie Preferences</h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            You can control and manage cookies in several ways:
          </p>
          <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
            <li>Browser settings: Most browsers allow you to block or delete cookies</li>
            <li>Cookie consent: We provide options to accept or decline non-essential cookies</li>
            <li>Third-party opt-outs: You can opt out of specific third-party cookies</li>
            <li>Device settings: Mobile devices have additional privacy controls</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Cookie Duration</h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            Cookies have different lifespans:
          </p>
          <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
            <li><strong>Session cookies:</strong> Deleted when you close your browser</li>
            <li><strong>Persistent cookies:</strong> Remain on your device for a set period</li>
            <li><strong>First-party cookies:</strong> Set by our website</li>
            <li><strong>Third-party cookies:</strong> Set by external services</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Your Rights</h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            Under data protection laws, you have the right to:
          </p>
          <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
            <li>Be informed about our use of cookies</li>
            <li>Give or withdraw consent for non-essential cookies</li>
            <li>Request information about the cookies we use</li>
            <li>Object to the use of certain cookies</li>
            <li>Request deletion of your data</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Updates to This Policy</h2>
          <p className="text-gray-700 leading-relaxed">
            We may update this Cookie Policy from time to time to reflect changes in our practices or for legal reasons. 
            We will notify you of any material changes by posting the updated policy on this page.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Contact Us</h2>
          <p className="text-gray-700 leading-relaxed">
            If you have any questions about our use of cookies, please contact us at{' '}
            <a href="mailto:privacy@kulaa.co.uk" className="text-purple-600 hover:text-purple-700">
              privacy@kulaa.co.uk
            </a>
          </p>
        </section>
      </div>

      <div className="mt-12 bg-gray-50 p-6 rounded-lg">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Cookie Settings</h3>
        <p className="text-gray-700 mb-4">
          Manage your cookie preferences for this website.
        </p>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-medium text-gray-900">Essential Cookies</h4>
              <p className="text-sm text-gray-600">Required for the website to function</p>
            </div>
            <div className="bg-gray-200 px-3 py-1 rounded-full text-sm text-gray-600">
              Always Active
            </div>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-medium text-gray-900">Analytics Cookies</h4>
              <p className="text-sm text-gray-600">Help us improve our website</p>
            </div>
            <button className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors">
              Accept
            </button>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-medium text-gray-900">Marketing Cookies</h4>
              <p className="text-sm text-gray-600">Used for personalized advertising</p>
            </div>
            <button className="border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors">
              Decline
            </button>
          </div>
        </div>
      </div>

      <div className="mt-8 bg-gray-50 p-6 rounded-lg">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Related Documents</h3>
        <div className="flex gap-4">
          <Link 
            href="/privacy" 
            className="text-purple-600 hover:text-purple-700 font-medium"
          >
            Privacy Policy
          </Link>
          <Link 
            href="/terms" 
            className="text-purple-600 hover:text-purple-700 font-medium"
          >
            Terms of Service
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