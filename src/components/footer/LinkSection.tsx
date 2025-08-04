import Link from 'next/link';

const sections = [
  {
    title: 'Users',
    items: [
      { href: '/sign-in-users', text: 'Sign-In' },
      { href: '/get-app', text: 'Get the App' },
      { href: '/become-influencer', text: 'Become an Influencer' },
    ],
  },
  {
    title: 'Restaurant',
    items: [
      { href: '/sign-in-restaurant', text: 'Sign-In' },
      { href: '/restaurant-signup', text: 'Claim my Restaurant' },
    ],
  },
  {
    title: 'About',
    items: [
      { href: '/about', text: 'About kulaa' },
      { href: '/about', text: 'Mission & Vision' },
      { href: '/career', text: 'Careers' },
    ],
  },
];

function LinkSection() {
  return (
    <div className="w-full md:w-1/3 lg:w-1/2 flex flex-wrap justify-between">
      {sections.map((section, index) => (
        <div key={index} className="w-1/2 lg:w-1/3 mb-6">
          <h6 className="font-bold text-gray-900 mb-2 text-base md:text-lg">
            {section.title}
          </h6>
          <ul>
            {section.items.map((item, i) => (
              <li key={i} className="text-gray-600 hover:text-gray-950 mb-1.5">
                <Link href={item.href}>{item.text}</Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export default LinkSection;
