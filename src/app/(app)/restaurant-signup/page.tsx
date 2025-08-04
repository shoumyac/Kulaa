'use client';

import { useState } from 'react';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import { Input } from '@/components/ui/input';

export default function RestaurantSignupPage() {
  const [formData, setFormData] = useState({
    restaurantName: '',
    ownerName: '',
    email: '',
    phone: '',
    address: '',
    cuisine: '',
    description: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Restaurant signup:', formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-purpleKulaa mb-4">
            Claim Your Restaurant
          </h1>
          <p className="text-lg text-contentSecondary">
            Join thousands of restaurants already on Kulaa
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="restaurantName" className="block text-sm font-medium text-contentPrimary mb-2">
                Restaurant Name *
              </label>
              <Input
                id="restaurantName"
                name="restaurantName"
                type="text"
                required
                value={formData.restaurantName}
                onChange={handleChange}
                placeholder="Enter your restaurant name"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="ownerName" className="block text-sm font-medium text-contentPrimary mb-2">
                  Owner Name *
                </label>
                <Input
                  id="ownerName"
                  name="ownerName"
                  type="text"
                  required
                  value={formData.ownerName}
                  onChange={handleChange}
                  placeholder="Enter owner name"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-contentPrimary mb-2">
                  Email *
                </label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter email address"
                />
              </div>
            </div>

            <div>
              <label htmlFor="phone" className="block text-sm font-medium text-contentPrimary mb-2">
                Phone Number *
              </label>
              <Input
                id="phone"
                name="phone"
                type="tel"
                required
                value={formData.phone}
                onChange={handleChange}
                placeholder="Enter phone number"
              />
            </div>

            <div>
              <label htmlFor="address" className="block text-sm font-medium text-contentPrimary mb-2">
                Restaurant Address *
              </label>
              <Input
                id="address"
                name="address"
                type="text"
                required
                value={formData.address}
                onChange={handleChange}
                placeholder="Enter restaurant address"
              />
            </div>

            <div>
              <label htmlFor="cuisine" className="block text-sm font-medium text-contentPrimary mb-2">
                Cuisine Type *
              </label>
              <select
                id="cuisine"
                name="cuisine"
                required
                value={formData.cuisine}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purpleKulaa"
              >
                <option value="">Select cuisine type</option>
                <option value="italian">Italian</option>
                <option value="chinese">Chinese</option>
                <option value="japanese">Japanese</option>
                <option value="indian">Indian</option>
                <option value="mexican">Mexican</option>
                <option value="thai">Thai</option>
                <option value="american">American</option>
                <option value="french">French</option>
                <option value="mediterranean">Mediterranean</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div>
              <label htmlFor="description" className="block text-sm font-medium text-contentPrimary mb-2">
                Restaurant Description
              </label>
              <textarea
                id="description"
                name="description"
                rows={4}
                value={formData.description}
                onChange={handleChange}
                placeholder="Tell us about your restaurant..."
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purpleKulaa resize-none"
              />
            </div>

            <div className="flex items-center justify-between pt-6">
              <Link href="/landing">
                <Button variant="plain" type="button">
                  Cancel
                </Button>
              </Link>
              <Button variant="default" type="submit">
                Submit Application
              </Button>
            </div>
          </form>
        </div>

        <div className="mt-8 text-center">
          <p className="text-contentSecondary">
            Already have an account?{' '}
            <Link href="/sign-in-users" className="text-purpleKulaa hover:underline">
              Sign in here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
} 