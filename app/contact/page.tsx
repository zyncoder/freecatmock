import Link from 'next/link';
import LegalPage from '@/components/LegalPage';
import Contact from '@/components/Contact';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Contact',
  description: 'Contact Free CAT Mock to report a wrong answer, suggest a feature, ask about advertising or send a copyright request.',
  path: '/contact/',
});

export default function ContactPage() {
  return (
    <LegalPage title="Contact" intro="Questions, corrections and requests are all welcome.">
      <p>To get in touch, <Contact />.</p>
      <h2>What to include</h2>
      <ul>
        <li><b>A wrong answer or question:</b> the paper, the section and the question number, and what you think is wrong.</li>
        <li><b>A bug:</b> the page, your device and browser, and what happened.</li>
        <li><b>Advertising or partnerships:</b> who you are and what you have in mind.</li>
        <li><b>Copyright or a takedown request:</b> see the <Link href="/disclaimer/#takedown">takedown section of the disclaimer</Link> for what to send.</li>
        <li><b>Personal data or a privacy grievance:</b> see the <Link href="/privacy/#grievance">privacy policy</Link>.</li>
      </ul>
      <p className="note">Replies usually come within 2 working days.</p>
    </LegalPage>
  );
}
