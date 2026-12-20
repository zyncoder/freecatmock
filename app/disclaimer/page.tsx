import LegalPage from '@/components/LegalPage';
import Contact from '@/components/Contact';
import { pageMeta } from '@/lib/seo';
import { SITE_NAME } from '@/lib/site';

export const metadata = pageMeta({
  title: 'Disclaimer and Takedown Requests',
  description: 'Free CAT Mock is not affiliated with the IIMs. How to report content or send a copyright takedown request.',
  path: '/disclaimer/',
});

export default function Disclaimer() {
  return (
    <LegalPage title="Disclaimer" intro="Independent, unofficial and free.">
      <h2>Not affiliated with the IIMs</h2>
      <p>{SITE_NAME} is an independent practice site. It is not affiliated with, endorsed by or connected to the Indian Institutes of Management (IIMs), the CAT conducting body, or any coaching institute. &ldquo;CAT&rdquo; is used only to describe the exam the material is for. For official information, use the official CAT website.</p>
      <h2>Estimates, not official results</h2>
      <p>Scores here follow CAT&apos;s marking scheme, but the percentile figures are estimates from published past results. They are a guide to where you stand, not a prediction of your result.</p>
      <h2 id="takedown">Copyright and takedown requests</h2>
      <p>If you own the rights to material on this site and believe it is used without permission, <Contact subject="Takedown request" /> with:</p>
      <ul>
        <li>the page address (URL) and the material concerned;</li>
        <li>what you own and how you own it;</li>
        <li>your name and a way to reach you;</li>
        <li>a statement that the information is accurate and that you are the owner or authorised to act for them.</li>
      </ul>
      <p>We review every request and remove material that should not be here, normally within 7 days.</p>
    </LegalPage>
  );
}
