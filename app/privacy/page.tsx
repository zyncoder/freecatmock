import LegalPage from '@/components/LegalPage';
import Contact from '@/components/Contact';
import { pageMeta } from '@/lib/seo';
import { ADSENSE_CLIENT, CF_ANALYTICS_TOKEN, GA_ID, SITE_NAME } from '@/lib/site';

export const metadata = pageMeta({
  title: 'Privacy Policy',
  description: 'How Free CAT Mock handles data: no sign-up, progress stored only in your browser, privacy-friendly analytics and Google ads.',
  path: '/privacy/',
});

export default function Privacy() {
  return (
    <LegalPage title="Privacy policy" intro={`${SITE_NAME} is built to need as little of your data as possible.`}>
      <h2>The short version</h2>
      <ul>
        <li>There is no account and no sign-up. We never ask for your name, email or phone number to use the site.</li>
        <li>Your test attempts, answers, goal and streak are stored only in your browser&apos;s local storage, on your device. They are not sent to us.</li>
        <li>We measure visits in aggregate to see which pages are useful, and we show ads from Google to pay for the site.</li>
      </ul>
      <h2>Data stored on your device</h2>
      <p>The site saves your progress in your browser (local storage) so you can resume a test and see your history. You can delete it at any time by clearing this site&apos;s data in your browser settings. If you use another browser or device, your progress will not be there.</p>
      <h2>Analytics</h2>
      <p>{CF_ANALYTICS_TOKEN || !GA_ID ? 'We use Cloudflare Web Analytics, which counts page views without cookies and without tracking you across sites. ' : ''}{GA_ID ? 'We use Google Analytics to understand how pages are used; it sets cookies and collects data such as your approximate location, device and the pages you view. ' : ''}We look only at totals such as page views and popular pages.</p>
      <h2>Advertising</h2>
      <p>{ADSENSE_CLIENT ? 'We show ads' : 'We may show ads'} through Google AdSense on some pages (never inside a test). Google and its partners use cookies to serve ads based on your visits to this and other websites. You can turn off personalised ads in <a href="https://adssettings.google.com" rel="noopener">Google&apos;s ad settings</a>, and read <a href="https://policies.google.com/technologies/ads" rel="noopener">how Google uses data from sites that show its ads</a>. You can also opt out of some third-party vendors&apos; personalised ads at <a href="https://www.aboutads.info/choices/" rel="noopener">aboutads.info</a>.</p>
      <h2>Hosting</h2>
      <p>The site is served by Cloudflare. Like any web host, Cloudflare processes your IP address and request details to deliver pages and protect against abuse.</p>
      <h2>Children</h2>
      <p>The site is meant for CAT aspirants, who are graduates or final-year students. It is not directed at children under 18.</p>
      <h2>Your rights</h2>
      <p>Under India&apos;s Digital Personal Data Protection Act, 2023, you can ask what personal data we hold about you, ask for it to be corrected or erased, and raise a grievance. Because we do not collect personal data on our own servers, in most cases there will be nothing to return; data held by Google or Cloudflare can be managed through their own tools.</p>
      <h2 id="grievance">Contact and grievances</h2>
      <p>For any privacy question or grievance, <Contact subject="Privacy" />. We aim to respond within 7 days.</p>
      <h2>Changes</h2>
      <p>If this policy changes, the new version will be posted on this page with a new date.</p>
    </LegalPage>
  );
}
