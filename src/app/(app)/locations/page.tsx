'use client';

export default function LocationsPage() {
  const locations = [
    {
      city: 'London',
      country: 'United Kingdom',
      address: '123 Food Street, London, UK',
      phone: '+44 (0) 20 1234 5678',
      email: 'london@kulaa.co.uk',
      hours: 'Monday - Friday: 9AM - 6PM'
    },
    {
      city: 'Manchester',
      country: 'United Kingdom',
      address: '456 Culinary Lane, Manchester, UK',
      phone: '+44 (0) 161 123 4567',
      email: 'manchester@kulaa.co.uk',
      hours: 'Monday - Friday: 9AM - 6PM'
    },
    {
      city: 'Birmingham',
      country: 'United Kingdom',
      address: '789 Taste Avenue, Birmingham, UK',
      phone: '+44 (0) 121 234 5678',
      email: 'birmingham@kulaa.co.uk',
      hours: 'Monday - Friday: 9AM - 6PM'
    },
    {
      city: 'Edinburgh',
      country: 'United Kingdom',
      address: '321 Flavor Road, Edinburgh, UK',
      phone: '+44 (0) 131 345 6789',
      email: 'edinburgh@kulaa.co.uk',
      hours: 'Monday - Friday: 9AM - 6PM'
    }
  ];

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Our Locations</h1>
        <p className="text-lg text-gray-600">
          Find us in cities across the United Kingdom
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {locations.map((location, index) => (
          <div key={index} className="bg-white p-6 rounded-lg shadow-sm border">
            <div className="mb-4">
              <h2 className="text-2xl font-semibold text-gray-900 mb-1">{location.city}</h2>
              <p className="text-gray-600">{location.country}</p>
            </div>
            
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <div className="w-5 h-5 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg className="w-3 h-3 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <p className="text-gray-700">{location.address}</p>
              </div>
              
              <div className="flex items-start space-x-3">
                <div className="w-5 h-5 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg className="w-3 h-3 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <p className="text-gray-700">{location.phone}</p>
              </div>
              
              <div className="flex items-start space-x-3">
                <div className="w-5 h-5 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg className="w-3 h-3 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <p className="text-gray-700">{location.email}</p>
              </div>
              
              <div className="flex items-start space-x-3">
                <div className="w-5 h-5 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg className="w-3 h-3 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <p className="text-gray-700">{location.hours}</p>
              </div>
            </div>
            
            <div className="mt-6 pt-4 border-t border-gray-200">
              <button className="w-full bg-purple-600 text-white py-2 px-4 rounded-lg hover:bg-purple-700 transition-colors">
                Get Directions
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-12 bg-gray-50 p-8 rounded-lg">
        <h2 className="text-2xl font-semibold text-gray-900 mb-4">Coming Soon</h2>
        <p className="text-gray-700 mb-6">
          We're expanding! Soon you'll be able to find Kulaa in more cities across the UK and Europe.
        </p>
        <div className="grid md:grid-cols-3 gap-4">
          <div className="text-center">
            <h3 className="font-semibold text-gray-900 mb-2">Bristol</h3>
            <p className="text-sm text-gray-600">Q2 2024</p>
          </div>
          <div className="text-center">
            <h3 className="font-semibold text-gray-900 mb-2">Leeds</h3>
            <p className="text-sm text-gray-600">Q3 2024</p>
          </div>
          <div className="text-center">
            <h3 className="font-semibold text-gray-900 mb-2">Glasgow</h3>
            <p className="text-sm text-gray-600">Q4 2024</p>
          </div>
        </div>
      </div>
    </div>
  );
} 