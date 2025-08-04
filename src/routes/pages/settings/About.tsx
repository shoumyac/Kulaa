import { Link } from 'react-router-dom';
import SettingsPageLayout from '@/components/settings/SettingsPageLayout';

const About = () => {
  return (
    <SettingsPageLayout activeTab="about">
      <div className="w-full">
        <h1 className="text-2xl font-medium mb-8">About</h1>

        <div className="space-y-6 text-gray-600 mb-12">
          <p>
            Kulaa is a community that focuses on reviewing dishes, not
            restaurants.
          </p>

          <p>
            This unique approach allows users to find the best version of their
            favourite dishes, discover new top rated food, follow what their
            friends are eating and get paid for contributing to the community!
          </p>

          <p>
            Kulaa is on a mission to provide restaurants with the most advanced
            advertising platform to grow their business & learn from tangible
            data to improve the quality of their food.
          </p>

          <p>
            Kula means eat in Swahili.
            <br />
            Kula (कुला) means community in Sanskrit.
          </p>
        </div>

        <div className="rounded-xl border border-gray-200 overflow-hidden">
          <div className="divide-y divide-gray-200">
            <Link
              to="/settings/about/legal/terms"
              className="flex items-center justify-between p-4 hover:bg-gray-50 transition-colors"
            >
              <span className="text-gray-800 font-medium">
                Terms of Service
              </span>
              <i className="fas fa-chevron-right text-gray-400"></i>
            </Link>

            <Link
              to="/settings/about/legal/privacy"
              className="flex items-center justify-between p-4 hover:bg-gray-50 transition-colors"
            >
              <span className="text-gray-800 font-medium">Privacy Policy</span>
              <i className="fas fa-chevron-right text-gray-400"></i>
            </Link>

            <Link
              to="/settings/about/legal/cookies-policy"
              className="flex items-center justify-between p-4 hover:bg-gray-50 transition-colors"
            >
              <span className="text-gray-800 font-medium">Cookies Policy</span>
              <i className="fas fa-chevron-right text-gray-400"></i>
            </Link>

            <Link
              to="/settings/about/legal/eula"
              className="flex items-center justify-between p-4 hover:bg-gray-50 transition-colors"
            >
              <span className="text-gray-800 font-medium">
                End User Licence Agreement
              </span>
              <i className="fas fa-chevron-right text-gray-400"></i>
            </Link>
          </div>
        </div>
      </div>
    </SettingsPageLayout>
  );
};

export default About;
