import { Link } from 'react-router-dom';
import SettingsPageLayout from '@/components/settings/SettingsPageLayout';

const TermsOfService = () => {
  return (
    <SettingsPageLayout activeTab="terms">
      <div className="w-full">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-medium">Terms of Service</h1>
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
            These Terms of Service ("Terms") govern your use of the kulaa
            platform (trading as Kula Global Limited)("we," "us," or "our"), a
            food review site and social network. Please read these Terms
            carefully before using our services. By accessing or using Kulaa,
            you agree to be bound by these Terms. If you do not agree with any
            part of these Terms, you may not use our services.
          </p>

          <div>
            <h2 className="font-bold text-sm mb-2">1. Acceptance of Terms:</h2>
            <p className="text-sm">
              By accessing or using kulaa, you represent and warrant that you
              are at least 18 years old or have obtained parental consent to use
              our services, and you agree to comply with these Terms and all
              applicable laws and regulations.
            </p>
          </div>

          <div>
            <h2 className="font-bold text-sm mb-2">2. Use of the Service:</h2>
            <p className="text-sm mb-2">2.1. Eligibility:</p>
            <p className="text-sm">
              You may use our services if you comply with these Terms and any
              applicable laws. You are responsible for providing accurate and
              up-to-date information during the registration process and
              maintaining the confidentiality of your account credentials.
            </p>
          </div>

          <div>
            <p className="text-sm mb-2">2.2. User Content:</p>
            <p className="text-sm">
              You are solely responsible for any content you submit, post, or
              display on the kulaa platform ("User Content"). You retain all
              ownership rights to your User Content, but by submitting it, you
              grant us a non-exclusive, worldwide, royalty-free, sublicensable,
              and transferable license to use, display, reproduce, distribute,
              modify, and adapt your User Content for the purposes of operating
              and promoting the kulaa platform.
            </p>
          </div>

          <div>
            <p className="text-sm mb-2">
              2.3. Prohibited Conduct: You agree not to:
            </p>
            <ul className="list-disc pl-6 text-sm space-y-1">
              <li>Use kulaa for any unlawful or unauthorized purpose.</li>
              <li>
                Impersonate any person or entity or falsely state or
                misrepresent your affiliation with any person or entity.
              </li>
              <li>Harass, threaten, or intimidate other users.</li>
              <li>
                Post or transmit any content that is infringing, defamatory,
                obscene, or otherwise objectionable.
              </li>
              <li>
                Interfere with or disrupt the operation of Kulaa or the servers
                or networks connected to it.
              </li>
              <li>
                Engage in any activity that violates the privacy rights,
                publicity rights, intellectual property rights, or other rights
                of any person.
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-bold text-sm mb-2">
              3. Intellectual Property:
            </h2>
            <p className="text-sm mb-2">3.1. Ownership:</p>
            <p className="text-sm">
              All intellectual property rights in kulaa and its content,
              including but not limited to text, graphics, logos, button icons,
              images, audio clips, and software, are owned or licensed by us and
              are protected by applicable intellectual property laws.
            </p>
          </div>

          <div>
            <p className="text-sm mb-2">3.2. Limited license:</p>
            <p className="text-sm">
              We grant you a limited, non-exclusive, non-transferable, revocable
              license to access and use kulaa for personal, non-commercial
              purposes, in accordance with these Terms.
            </p>
          </div>

          <div>
            <h2 className="font-bold text-sm mb-2">4. Privacy:</h2>
            <p className="text-sm">
              We respect your privacy and handle your personal information in
              accordance with applicable laws and our Privacy Policy. By using
              kulaa, you consent to the collection, use, and disclosure of your
              personal information as described in our Privacy Policy.
            </p>
          </div>

          <div>
            <h2 className="font-bold text-sm mb-2">
              5. Third-Party Links and Services:
            </h2>
            <p className="text-sm">
              Kulaa may contain links to third-party websites or services that
              are not owned or controlled by us. We do not endorse or assume any
              responsibility for the content, privacy practices, or terms and
              conditions of these third- party websites or services. Your
              interactions with third parties, including payment transactions
              and participation in promotions, are solely between you and the
              third party.
            </p>
          </div>

          <div>
            <h2 className="font-bold text-sm mb-2">
              6. Disclaimers and Limitation of Liability:
            </h2>
            <p className="text-sm mb-2">6.1. Disclaimer of Warranties:</p>
            <p className="text-sm">
              Kulaa and its content are provided on an "as is" and "as
              available" basis without warranties of any kind, whether express
              or implied. We do not warrant that kulaa will be error-free,
              secure, or uninterrupted, or that any defects or errors will be
              corrected. We make no representations or warranties about the
              accuracy, completeness, reliability, or suitability of the
              information or content provided on kulaa for any purpose.
            </p>
          </div>

          <div>
            <p className="text-sm mb-2">6.2. Limitation of Liability:</p>
            <p className="text-sm">
              To the fullest extent permitted by law, we shall not be liable for
              any direct, indirect, incidental, special, consequential, or
              exemplary damages, including but not limited to damages for loss
              of profits, goodwill, data, or other intangible losses, arising
              out of or in connection with your use of kulaa or the content
              provided therein.
            </p>
          </div>

          <div>
            <h2 className="font-bold text-sm mb-2">7. Indemnification:</h2>
            <p className="text-sm">
              You agree to indemnify, defend, and hold harmless kulaa, its
              affiliates, officers, directors, employees, agents, and licensors
              from any claims, losses, damages, liabilities, costs, and expenses
              (including reasonable attorneys' fees) arising out of or relating
              to your use of kulaa, your User Content, or your violation of
              these Terms or any applicable laws or regulations.
            </p>
          </div>

          <div>
            <h2 className="font-bold text-sm mb-2">
              8. Modifications to the Service and Terms:
            </h2>
            <p className="text-sm">
              We reserve the right to modify or discontinue kulaa or any part
              thereof, temporarily or permanently, with or without notice. We
              may also revise these Terms at any time by posting the updated
              version on kulaa. Your continued use of kulaa following any such
              changes constitutes your acceptance of the revised Terms.
            </p>
          </div>

          <div>
            <h2 className="font-bold text-sm mb-2">
              9. Governing Law and Jurisdiction:
            </h2>
            <p className="text-sm">
              These Terms shall be governed by and construed in accordance with
              the laws of the United Kingdom, without regard to its conflict of
              laws principles. Any dispute arising out of or in connection with
              these Terms shall be subject to the exclusive jurisdiction of the
              courts of the United Kingdom.
            </p>
          </div>

          <div>
            <h2 className="font-bold text-sm mb-2">10. Severability:</h2>
            <p className="text-sm">
              If any provision of these Terms is found to be invalid, illegal,
              or unenforceable, the remaining provisions shall continue in full
              force and effect.
            </p>
          </div>

          <div>
            <h2 className="font-bold text-sm mb-2">11. Entire Agreement:</h2>
            <p className="text-sm">
              These Terms constitute the entire agreement between you and kulaa
              regarding your use of kulaa and supersede any prior or
              contemporaneous agreements, communications, or representations,
              whether oral or written.
            </p>
          </div>

          <div>
            <h2 className="font-bold text-sm mb-2">12. Contact Us:</h2>
            <p className="text-sm">
              If you have any questions, concerns, or feedback regarding these
              Terms or our services, please contact us using team@kulaa.co.uk
            </p>
          </div>

          <p className="text-sm">
            By using kulaa, you acknowledge that you have read, understood, and
            agreed to these Terms.
          </p>
        </div>
      </div>
    </SettingsPageLayout>
  );
};

export default TermsOfService;
