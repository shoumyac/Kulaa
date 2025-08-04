import SettingsPageLayout from '@/components/settings/SettingsPageLayout';

export default function CookiesPolicy() {
  return (
    <SettingsPageLayout activeTab="cookies">
      <div className="flex flex-col min-h-screen">
        <div className="w-full flex flex-col justify-start items-center flex-grow px-4 font-poppins">
          <div className="max-w-7xl w-full">
            <h1 className="text-4xl font-bold text-gray-800 mb-8">
              Cookies Policy
            </h1>
            <div className="text-lg leading-relaxed text-gray-600 mb-12 space-y-8">
              <p>Effective Date: September 8th 2025</p>
              <p>
                This Cookies Policy explains how cookies and similar
                technologies are used on the kulaa platform (“Platform”). This
                policy applies to all users accessing or using our Platform in
                the United Kingdom and globally.
              </p>
              <h2 className="text-2xl font-semibold text-gray-800 mt-6">
                1. What are cookies?
              </h2>
              <p>
                Cookies are small text files that are placed on your device
                (such as a computer, smartphone, or tablet) when you visit our
                Platform. They help us recognize your device and gather
                information about your interaction with our Platform, such as
                your preferences and activities.
              </p>
              <h2 className="text-2xl font-semibold text-gray-800 mt-6">
                2. Types of cookies we use
              </h2>
              <h3 className="text-xl font-semibold text-gray-800 mt-4">
                a. Essential cookies:
              </h3>
              <p>
                These cookies are necessary for the operation of our Platform.
                They enable you to navigate through the Platform and use its
                features. Without these cookies, certain services may not be
                available.
              </p>
              <h3 className="text-xl font-semibold text-gray-800 mt-4">
                b. Analytical/performance cookies:
              </h3>
              <p>
                We use these cookies to collect information about how users
                interact with our Platform, such as which pages are visited most
                often, how users move between pages, and if they encounter any
                errors. The information gathered from these cookies is
                aggregated and anonymous, and it helps us improve the
                performance and usability of our Platform.
              </p>
              <h3 className="text-xl font-semibold text-gray-800 mt-4">
                c. Functionality cookies:
              </h3>
              <p>
                These cookies allow us to remember your preferences and provide
                enhanced functionality on our Platform. For example, they may
                remember your username, language preferences, or region
                selection.
              </p>
              <h3 className="text-xl font-semibold text-gray-800 mt-4">
                d. Advertising/targeting cookies:
              </h3>
              <p>
                We may use these cookies to deliver relevant advertisements to
                you based on your interests and online activities. They help us
                track the effectiveness of our advertising campaigns and limit
                the number of times you see the same ad.
              </p>
              <h2 className="text-2xl font-semibold text-gray-800 mt-6">
                3. Third-party cookies
              </h2>
              <p>
                We may also allow third-party service providers to use cookies
                on our Platform to collect information about your browsing
                activities across different websites. These third parties may
                use this information to provide you with targeted advertisements
                or other personalized content.
              </p>
              <h2 className="text-2xl font-semibold text-gray-800 mt-6">
                4. Cookie consent
              </h2>
              <p>
                By using our Platform, you consent to the placement of cookies
                on your device as described in this policy. You can manage and
                control cookies through your browser settings. Please note that
                blocking or deleting cookies may affect your experience on our
                Platform and may limit certain functionalities.
              </p>
              <h2 className="text-2xl font-semibold text-gray-800 mt-6">
                5. Your choices
              </h2>
              <p>
                You can control and manage cookies through your browser
                settings. Most browsers allow you to refuse or accept cookies,
                delete them, or be notified when a cookie is being sent. Please
                refer to your browser’s help section or settings for more
                information on how to manage cookies.
              </p>
              <p>
                You can also opt-out of receiving targeted advertisements from
                third parties who are members of the relevant advertising
                industry self-regulatory bodies. Please visit the websites of
                these bodies for more information on how to exercise this
                choice.
              </p>
              <h2 className="text-2xl font-semibold text-gray-800 mt-6">
                6. Changes to this policy
              </h2>
              <p>
                We may update this Cookies Policy from time to time to reflect
                changes in our practices or applicable laws. We encourage you to
                review this policy periodically for any updates. The “Last
                updated” date at the beginning of this policy indicates when the
                policy was last revised.
              </p>
              <h2 className="text-2xl font-semibold text-gray-800 mt-6">
                7. Contact us
              </h2>
              <p>
                If you have any questions about our use of cookies or this
                Cookies Policy, please contact us using the information provided
                in our Privacy Policy.
              </p>
              <p>
                Please note that this Cookies Policy should be read in
                conjunction with our Privacy Policy, which provides additional
                information about how we collect, use, and disclose your
                personal data.
              </p>
            </div>
          </div>
        </div>
      </div>
    </SettingsPageLayout>
  );
}
