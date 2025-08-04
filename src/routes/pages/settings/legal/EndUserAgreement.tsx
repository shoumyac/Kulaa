import { Link } from 'react-router-dom';
import SettingsPageLayout from '@/components/settings/SettingsPageLayout';

const EndUserAgreement = () => {
  return (
    <SettingsPageLayout activeTab="eula">
      <div className="w-full">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-medium">End User License Agreement</h1>
          <Link
            to="/settings/about"
            className="text-[#8A3FFC] text-sm hover:underline"
          >
            « Back
          </Link>
        </div>

        <div className="space-y-6">
          <p className="text-sm">Effective Date: September 8th 2025</p>

          <p className="text-sm">
            This End User License Agreement ("EULA") is a legal agreement
            between you and Kulaa (trading as Kula Global Limited) ("we," "us,"
            or "our") regarding your use of our food review site and social
            network (the "Service"). Please read this EULA carefully before
            using the Service. By accessing or using the Service, you agree to
            be bound by the terms of this EULA.
          </p>

          <div>
            <h2 className="font-bold text-sm mb-2">1. License Grant</h2>
            <p className="text-sm">
              Subject to your compliance with this EULA, we grant you a limited,
              non-exclusive, non-transferable, revocable license to access and
              use the Service for your personal, non-commercial purposes.
            </p>
          </div>

          <div>
            <h2 className="font-bold text-sm mb-2">
              2. Types of Cookies We Use
            </h2>
            <p className="text-sm">
              We use the following types of cookies on our Service:
            </p>

            <div className="mt-2">
              <p className="text-sm font-medium">2.1. Essential Cookies:</p>
              <p className="text-sm">
                These cookies are necessary for the Service to function
                properly. They enable basic functions like page navigation,
                secure areas access, and account authentication. The Service
                cannot function properly without these cookies, and they cannot
                be disabled.
              </p>
            </div>

            <div className="mt-2">
              <p className="text-sm font-medium">2.2. Preference Cookies:</p>
              <p className="text-sm">
                These cookies allow the Service to remember choices you make and
                provide enhanced, personalized features. They may be set by us
                or by third-party providers whose services we have added to our
                pages. If you disable these cookies, some or all of these
                features may not function properly.
              </p>
            </div>

            <div className="mt-2">
              <p className="text-sm font-medium">2.3. Analytics Cookies:</p>
              <p className="text-sm">
                These cookies collect information about how you use the Service,
                such as which pages you visit most often and if you receive
                error messages. This information helps us improve the Service
                and enhance user experience. All information collected by these
                cookies is aggregated and anonymous.
              </p>
            </div>

            <div className="mt-2">
              <p className="text-sm font-medium">2.4. Marketing Cookies:</p>
              <p className="text-sm">
                These cookies track your browsing habits and activity on the
                Service. They are used to deliver targeted advertising that is
                relevant to your interests. These cookies can also limit the
                number of times you see an ad and help measure the effectiveness
                of advertising campaigns. They are usually placed by advertising
                networks with our permission.
              </p>
            </div>

            <div className="mt-2">
              <p className="text-sm font-medium">2.5. Social Media Cookies:</p>
              <p className="text-sm">
                These cookies are set by social media services that we have
                added to the Service to enable you to share our content with
                your friends and networks. They can track your browser across
                other sites and build a profile of your interests, which may
                impact the content and messages you see on other websites you
                visit.
              </p>
            </div>
          </div>

          <div>
            <h2 className="font-bold text-sm mb-2">3. Third-Party Cookies</h2>
            <p className="text-sm">
              In addition to our own cookies, we may also use various
              third-party cookies to report usage statistics, deliver
              advertisements, and so on. These cookies may be placed by
              third-party service providers when you use our Service or by third
              parties who participate in providing the Service to you.
            </p>
            <p className="text-sm mt-2">
              Some examples of third-party cookies we use include:
            </p>
            <ul className="list-disc pl-6 text-sm space-y-1 mt-2">
              <li>Google Analytics: To analyze how users use our Service.</li>
              <li>
                Facebook Pixel: To measure the effectiveness of our advertising
                campaigns and to build audiences for future advertisements.
              </li>
              <li>
                Twitter: To enable sharing functionality and to track how users
                interact with our content on Twitter.
              </li>
              <li>
                Instagram: To enable sharing functionality and to track how
                users interact with our content on Instagram.
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-bold text-sm mb-2">
              4. How to Control Cookies
            </h2>
            <p className="text-sm">
              You can control and manage cookies in various ways. Please keep in
              mind that removing or blocking cookies may impact your user
              experience and parts of our Service may no longer be fully
              accessible.
            </p>

            <div className="mt-2">
              <p className="text-sm font-medium">4.1. Browser Settings:</p>
              <p className="text-sm">
                Most browsers allow you to refuse to accept cookies and to
                delete cookies. The methods for doing so vary from browser to
                browser and from version to version. You can obtain up-to-date
                information about blocking and deleting cookies via the support
                pages of your browser:
              </p>
              <ul className="list-disc pl-6 text-sm space-y-1 mt-2">
                <li>
                  Chrome:{' '}
                  <a href="#" className="text-purple-600">
                    https://support.google.com/chrome/answer/95647
                  </a>
                </li>
                <li>
                  Firefox:{' '}
                  <a href="#" className="text-purple-600">
                    https://support.mozilla.org/en-US/kb/enable-and-disable-cookies-website-preferences
                  </a>
                </li>
                <li>
                  Safari:{' '}
                  <a href="#" className="text-purple-600">
                    https://support.apple.com/guide/safari/manage-cookies-and-website-data-sfri11471
                  </a>
                </li>
                <li>
                  Edge:{' '}
                  <a href="#" className="text-purple-600">
                    https://support.microsoft.com/en-us/microsoft-edge/delete-cookies-in-microsoft-edge-63947406-40ac-c3b8-57b9-2a946a29ae09
                  </a>
                </li>
                <li>
                  Opera:{' '}
                  <a href="#" className="text-purple-600">
                    https://help.opera.com/en/latest/web-preferences/#cookies
                  </a>
                </li>
              </ul>
            </div>

            <div className="mt-2">
              <p className="text-sm font-medium">4.2. Cookie Consent Tool:</p>
              <p className="text-sm">
                We provide a cookie consent tool when you first visit our
                Service, allowing you to accept or decline non-essential
                cookies. You can change your preferences at any time by clicking
                on the "Cookie Settings" link in the footer of our website.
              </p>
            </div>

            <div className="mt-2">
              <p className="text-sm font-medium">4.3. Do Not Track:</p>
              <p className="text-sm">
                Some browsers have a "Do Not Track" feature that signals to
                websites that you visit that you do not want to have your online
                activity tracked. Our Service does not currently respond to "Do
                Not Track" signals.
              </p>
            </div>

            <div className="mt-2">
              <p className="text-sm font-medium">
                4.4. Third-Party Opt-Out Tools:
              </p>
              <p className="text-sm">
                You can opt out of some third-party cookies directly through the
                third-party websites. For example:
              </p>
              <ul className="list-disc pl-6 text-sm space-y-1 mt-2">
                <li>
                  Google Analytics:{' '}
                  <a href="#" className="text-purple-600">
                    https://tools.google.com/dlpage/gaoptout
                  </a>
                </li>
                <li>
                  Facebook:{' '}
                  <a href="#" className="text-purple-600">
                    https://www.facebook.com/settings/?tab=ads
                  </a>
                </li>
                <li>
                  Digital Advertising Alliance:{' '}
                  <a href="#" className="text-purple-600">
                    https://optout.aboutads.info/
                  </a>
                </li>
                <li>
                  Network Advertising Initiative:{' '}
                  <a href="#" className="text-purple-600">
                    https://optout.networkadvertising.org/
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div>
            <h2 className="font-bold text-sm mb-2">
              5. Other Tracking Technologies
            </h2>
            <p className="text-sm">
              In addition to cookies, we may use other similar technologies to
              track your use of our Service:
            </p>
            <ul className="list-disc pl-6 text-sm space-y-1 mt-2">
              <li>
                Web Beacons: Small graphic images (also known as "pixel tags" or
                "clear GIFs") that may be included on our Service, which
                typically work in conjunction with cookies to identify our users
                and user behavior.
              </li>
              <li>
                Local Storage Objects: Technologies such as HTML5 Local Storage
                and Flash cookies that provide certain features, store
                information locally on your device, and persist after you close
                your browser.
              </li>
              <li>
                Embedded Scripts: Programming code that is temporarily
                downloaded onto your device from our web server, active only
                while you are connected to the Service, and designed to collect
                information about your interactions with the Service.
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-bold text-sm mb-2">
              6. Updates to This Cookies Policy
            </h2>
            <p className="text-sm">
              We may update this Cookies Policy from time to time to reflect
              changes in technology, regulation, or our business practices. Any
              changes will become effective when we post the revised policy on
              our Service. We encourage you to periodically review this page for
              the latest information on our cookie practices.
            </p>
          </div>

          <div>
            <h2 className="font-bold text-sm mb-2">7. Contact Us</h2>
            <p className="text-sm">
              If you have any questions or concerns about this EULA, please
              contact us at:
            </p>
            <p className="text-sm mt-2">Email: team@kulaa.co.uk</p>
          </div>

          <p className="text-sm">
            By using the Service, you acknowledge that you have read and
            understood this EULA.
          </p>
        </div>
      </div>
    </SettingsPageLayout>
  );
};

export default EndUserAgreement;
