'use client';

import Link from 'next/link';

export default function JobsPage() {
  const jobOpenings = [
    {
      id: 1,
      title: 'Frontend Developer',
      department: 'Engineering',
      location: 'London, UK',
      type: 'Full-time',
      description: 'Join our team to build amazing user experiences for food lovers around the world.',
      requirements: ['React/Next.js', 'TypeScript', 'Tailwind CSS', '3+ years experience']
    },
    {
      id: 2,
      title: 'Backend Developer',
      department: 'Engineering',
      location: 'London, UK',
      type: 'Full-time',
      description: 'Help us build scalable backend services that power our food discovery platform.',
      requirements: ['Java/Spring Boot', 'PostgreSQL', 'Redis', '5+ years experience']
    },
    {
      id: 3,
      title: 'Product Manager',
      department: 'Product',
      location: 'London, UK',
      type: 'Full-time',
      description: 'Lead product strategy and development for our food discovery features.',
      requirements: ['Product management', 'User research', 'Agile methodology', '3+ years experience']
    },
    {
      id: 4,
      title: 'UX/UI Designer',
      department: 'Design',
      location: 'London, UK',
      type: 'Full-time',
      description: 'Create beautiful and intuitive designs that delight our food-loving community.',
      requirements: ['Figma', 'User research', 'Prototyping', '2+ years experience']
    },
    {
      id: 5,
      title: 'Marketing Manager',
      department: 'Marketing',
      location: 'London, UK',
      type: 'Full-time',
      description: 'Develop and execute marketing strategies to grow our food community.',
      requirements: ['Digital marketing', 'Social media', 'Content strategy', '3+ years experience']
    },
    {
      id: 6,
      title: 'Data Analyst',
      department: 'Data',
      location: 'London, UK',
      type: 'Full-time',
      description: 'Analyze user behavior and restaurant data to improve our platform.',
      requirements: ['SQL', 'Python', 'Data visualization', '2+ years experience']
    }
  ];

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Join Our Team</h1>
        <p className="text-lg text-gray-600">
          Help us build the world's best food discovery platform
        </p>
      </div>

      <div className="mb-8">
        <h2 className="text-2xl font-semibold text-gray-900 mb-4">Why Work at Kulaa?</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Mission-Driven</h3>
            <p className="text-gray-600">
              Help millions of people discover amazing food experiences around the world.
            </p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Great Culture</h3>
            <p className="text-gray-600">
              Work with passionate food lovers in a collaborative and supportive environment.
            </p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Growth Opportunities</h3>
            <p className="text-gray-600">
              Learn and grow with a fast-growing company in the food tech space.
            </p>
          </div>
        </div>
      </div>

      <div className="mb-8">
        <h2 className="text-2xl font-semibold text-gray-900 mb-6">Open Positions</h2>
        <div className="space-y-6">
          {jobOpenings.map((job) => (
            <div key={job.id} className="bg-white p-6 rounded-lg shadow-sm border hover:shadow-md transition-shadow">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-1">{job.title}</h3>
                  <p className="text-gray-600">{job.department} • {job.location} • {job.type}</p>
                </div>
                <span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm font-medium">
                  {job.type}
                </span>
              </div>
              <p className="text-gray-700 mb-4">{job.description}</p>
              <div className="mb-4">
                <h4 className="font-semibold text-gray-900 mb-2">Requirements:</h4>
                <ul className="list-disc list-inside text-gray-600 space-y-1">
                  {job.requirements.map((req, index) => (
                    <li key={index}>{req}</li>
                  ))}
                </ul>
              </div>
              <button className="bg-purple-600 text-white px-6 py-2 rounded-lg hover:bg-purple-700 transition-colors">
                Apply Now
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-gray-50 p-8 rounded-lg">
        <h2 className="text-2xl font-semibold text-gray-900 mb-4">Don't See a Perfect Fit?</h2>
        <p className="text-gray-700 mb-4">
          We're always looking for talented individuals to join our team. Send us your resume and let us know how you can contribute to our mission.
        </p>
        <div className="flex gap-4">
          <Link 
            href="/contact" 
            className="bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 transition-colors"
          >
            Contact Us
          </Link>
          <button className="border border-purple-600 text-purple-600 px-6 py-3 rounded-lg hover:bg-purple-50 transition-colors">
            Send Resume
          </button>
        </div>
      </div>
    </div>
  );
} 