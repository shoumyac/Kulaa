import LogoDescription from './LogoDescription';
import LinkSection from './LinkSection';
import ContactSocial from './ContactSocials';
import TermsAndConditions from './TermsAndConditions';

function Footer() {
  return (
    <footer className="py-8">
      <div className="container max-w-6xl mx-auto px-4 flex flex-wrap justify-between">
        <LogoDescription />
        <LinkSection />
        <ContactSocial />
        <TermsAndConditions />
      </div>
    </footer>
  );
}

export default Footer;
