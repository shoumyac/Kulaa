'use client';

import Link from 'next/link';

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">About Kulaa</h1>
        <p className="text-lg text-gray-600">
          For the foodies that want to discover & eat the best dishes in the world.
        </p>
      </div>

      <div className="space-y-8">
        <section>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Our Mission</h2>
          <p className="text-gray-700 leading-relaxed">
            At Kulaa, we believe that great food brings people together. Our mission is to connect food enthusiasts 
            with the best restaurants, dishes, and culinary experiences around the world. We're building a community 
            where food lovers can share their discoveries, reviews, and recommendations.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">What We Do</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-lg shadow-sm border">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Restaurant Discovery</h3>
              <p className="text-gray-600">
                Find the best restaurants in your area with detailed reviews, photos, and recommendations from our community.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm border">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Dish Reviews</h3>
              <p className="text-gray-600">
                Discover amazing dishes with authentic reviews and photos from real food enthusiasts.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm border">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Community</h3>
              <p className="text-gray-600">
                Connect with fellow food lovers, share your experiences, and get inspired by others' culinary adventures.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm border">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Special Offers</h3>
              <p className="text-gray-600">
                Access exclusive deals and offers from your favorite restaurants and discover new places to try.
              </p>
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Our Story</h2>
          <p className="text-gray-700 leading-relaxed">
            Kulaa was born from a simple idea: making it easier for food lovers to discover amazing culinary experiences. 
            What started as a small project has grown into a vibrant community of food enthusiasts who share our passion 
            for great food and memorable dining experiences.
          </p>
          <p className="text-gray-700 leading-relaxed mt-4">
            Today, we're proud to serve food lovers around the world, helping them discover new restaurants, 
            share their experiences, and connect with others who share their passion for great food.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Get in Touch</h2>
          <p className="text-gray-700 mb-4">
            Have questions or suggestions? We'd love to hear from you!
          </p>
          <div className="flex gap-4">
            <Link 
              href="/contact" 
              className="bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 transition-colors"
            >
              Contact Us
            </Link>
            <Link 
              href="/jobs" 
              className="border border-purple-600 text-purple-600 px-6 py-3 rounded-lg hover:bg-purple-50 transition-colors"
            >
              Join Our Team
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
} 