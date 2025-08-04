import { Link } from 'react-router-dom';
import SettingsPageLayout from '@/components/settings/SettingsPageLayout';

const PrivacyPolicy = () => {
  return (
    <SettingsPageLayout activeTab="privacy">
      <div className="w-full">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-medium">Privacy Policy</h1>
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
            This Privacy Policy describes how Kulaa (trading as Kula Global
            Limited) ("we," "us," or "our") collects, uses, and discloses your
            personal information when you use our food review site and social
            network (the "Service"). We are committed to protecting your privacy
            and ensuring the security of your personal information. By accessing
            or using the Service, you agree to the collection, use, and
            disclosure of your information as described in this Privacy Policy.
          </p>

          <div>
            <h2 className="font-bold text-sm mb-2">
              1. Information We Collect
            </h2>
            <p className="text-sm mb-2">1.1. Information You Provide to Us:</p>
            <ul className="list-disc pl-6 text-sm space-y-1">
              <li>
                Account Information: When you create an account, we collect your
                name, email address, username, and password.
              </li>
              <li>
                Profile Information: You may choose to provide additional
                information for your profile, such as a profile picture, bio,
                location, and food preferences.
              </li>
              <li>
                User Content: We collect the content you post on the Service,
                including reviews, ratings, comments, photos, and other
                interactions.
              </li>
              <li>
                Communications: We collect information when you contact us
                directly, such as through customer support or when you
                participate in surveys or promotions.
              </li>
              <li>
                Payment Information: If you make purchases through the Service,
                we collect payment information, including credit card details,
                billing address, and transaction history.
              </li>
            </ul>
          </div>

          <div>
            <p className="text-sm mb-2">
              1.2. Information We Collect Automatically:
            </p>
            <ul className="list-disc pl-6 text-sm space-y-1">
              <li>
                Device Information: We collect information about the device you
                use to access the Service, including device type, operating
                system, browser type, and mobile network information.
              </li>
              <li>
                Usage Information: We collect information about your
                interactions with the Service, such as the pages you visit, the
                features you use, the time and duration of your visits, and the
                actions you take.
              </li>
              <li>
                Location Information: With your consent, we may collect precise
                location information from your device to provide location-based
                services, such as finding nearby restaurants.
              </li>
              <li>
                Cookies and Similar Technologies: We use cookies, web beacons,
                and similar technologies to collect information about your
                browsing behavior, preferences, and interactions with the
                Service.
              </li>
            </ul>
          </div>

          <div>
            <p className="text-sm mb-2">1.3. Information from Third Parties:</p>
            <ul className="list-disc pl-6 text-sm space-y-1">
              <li>
                Social Media: If you choose to connect your social media
                accounts to the Service, we may collect information from those
                accounts, such as your profile information and friends list.
              </li>
              <li>
                Business Partners: We may receive information about you from our
                business partners, such as restaurants, advertisers, and
                analytics providers.
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-bold text-sm mb-2">
              2. How We Use Your Information
            </h2>
            <p className="text-sm">
              We use the information we collect for the following purposes:
            </p>
            <ul className="list-disc pl-6 text-sm space-y-1">
              <li>
                To provide, maintain, and improve the Service, including to
                process transactions, display user content, and personalize your
                experience.
              </li>
              <li>
                To communicate with you, including to send you updates,
                notifications, and promotional messages.
              </li>
              <li>
                To understand how users interact with the Service and to analyze
                usage patterns, trends, and preferences.
              </li>
              <li>
                To develop new features, products, and services based on user
                feedback and behavior.
              </li>
              <li>
                To prevent, detect, and address fraud, security issues, and
                technical problems.
              </li>
              <li>
                To comply with legal obligations and enforce our terms and
                policies.
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-bold text-sm mb-2">
              3. How We Share Your Information
            </h2>
            <p className="text-sm">
              We may share your information in the following circumstances:
            </p>
            <ul className="list-disc pl-6 text-sm space-y-1">
              <li>
                With Other Users: Your profile information, reviews, ratings,
                and other user content are visible to other users of the Service
                according to your privacy settings.
              </li>
              <li>
                With Service Providers: We share information with third-party
                service providers who perform services on our behalf, such as
                hosting, data analysis, payment processing, customer service,
                and marketing.
              </li>
              <li>
                With Business Partners: We may share information with
                restaurants, advertisers, and other business partners to provide
                and improve the Service.
              </li>
              <li>
                For Legal Reasons: We may share information if required by law,
                regulation, or legal process, or if we believe it is necessary
                to protect our rights, property, or safety, or the rights,
                property, or safety of others.
              </li>
              <li>
                With Your Consent: We may share information with third parties
                when you have given us your consent to do so.
              </li>
              <li>
                In Connection with a Business Transaction: If we are involved in
                a merger, acquisition, or sale of all or a portion of our
                assets, your information may be transferred as part of that
                transaction.
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-bold text-sm mb-2">
              4. Your Choices and Rights
            </h2>
            <p className="text-sm">
              You have certain choices and rights regarding your information:
            </p>
            <ul className="list-disc pl-6 text-sm space-y-1">
              <li>
                Account Information: You can update or correct your account
                information at any time by accessing your account settings.
              </li>
              <li>
                Privacy Settings: You can adjust your privacy settings to
                control who can see your profile information and user content.
              </li>
              <li>
                Marketing Communications: You can opt out of receiving
                promotional emails by following the unsubscribe instructions in
                the emails or by contacting us directly.
              </li>
              <li>
                Cookies: You can manage your cookie preferences through your
                browser settings.
              </li>
              <li>
                Location Information: You can control whether we collect precise
                location information through your device settings.
              </li>
            </ul>
          </div>

          <div>
            <p className="text-sm mb-2">
              Depending on your jurisdiction, you may have additional rights,
              such as:
            </p>
            <ul className="list-disc pl-6 text-sm space-y-1">
              <li>
                The right to access and receive a copy of your personal
                information.
              </li>
              <li>
                The right to request correction or deletion of your personal
                information.
              </li>
              <li>
                The right to restrict or object to the processing of your
                personal information.
              </li>
              <li>The right to data portability.</li>
              <li>The right to withdraw consent at any time.</li>
            </ul>
          </div>

          <p className="text-sm">
            To exercise these rights, please contact us using the information
            provided in the "Contact Us" section below.
          </p>

          <div>
            <h2 className="font-bold text-sm mb-2">5. Data Retention</h2>
            <p className="text-sm">
              We retain your personal information for as long as necessary to
              fulfill the purposes outlined in this Privacy Policy, unless a
              longer retention period is required or permitted by law. When
              determining the retention period, we consider the amount, nature,
              and sensitivity of the information, the potential risk of harm
              from unauthorized use or disclosure, the purposes for which we
              process the information, and applicable legal requirements.
            </p>
          </div>

          <div>
            <h2 className="font-bold text-sm mb-2">6. Data Security</h2>
            <p className="text-sm">
              We implement appropriate technical and organizational measures to
              protect your personal information from unauthorized access,
              disclosure, alteration, and destruction. However, no method of
              transmission over the Internet or electronic storage is 100%
              secure, and we cannot guarantee absolute security.
            </p>
          </div>

          <div>
            <h2 className="font-bold text-sm mb-2">
              7. International Data Transfers
            </h2>
            <p className="text-sm">
              Your personal information may be transferred to, stored, and
              processed in countries other than the country in which you reside.
              These countries may have data protection laws that are different
              from the laws of your country. We take appropriate safeguards to
              ensure that your personal information remains protected in
              accordance with this Privacy Policy and applicable data protection
              laws.
            </p>
          </div>

          <div>
            <h2 className="font-bold text-sm mb-2">8. Children's Privacy</h2>
            <p className="text-sm">
              The Service is not intended for children under the age of 18. We
              do not knowingly collect personal information from children under
              18. If you are a parent or guardian and believe that your child
              has provided us with personal information, please contact us, and
              we will take steps to delete such information.
            </p>
          </div>

          <div>
            <h2 className="font-bold text-sm mb-2">
              9. Changes to This Privacy Policy
            </h2>
            <p className="text-sm">
              We may update this Privacy Policy from time to time to reflect
              changes in our practices or legal requirements. We will notify you
              of any material changes by posting the updated Privacy Policy on
              the Service and updating the "Effective Date" at the top of this
              Privacy Policy. Your continued use of the Service after the
              updated Privacy Policy has been posted constitutes your acceptance
              of the changes.
            </p>
          </div>

          <div>
            <h2 className="font-bold text-sm mb-2">10. Contact Us</h2>
            <p className="text-sm">
              If you have any questions, concerns, or requests regarding this
              Privacy Policy or our privacy practices, please contact us at:
            </p>
            <p className="text-sm mt-2">Email: team@kulaa.co.uk</p>
          </div>

          <p className="text-sm">
            By using the Service, you acknowledge that you have read and
            understood this Privacy Policy.
          </p>
        </div>
      </div>
    </SettingsPageLayout>
  );
};

export default PrivacyPolicy;
