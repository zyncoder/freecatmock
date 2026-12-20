import Link from 'next/link';
import LegalPage from '@/components/LegalPage';
import Contact from '@/components/Contact';
import { pageMeta } from '@/lib/seo';
import { SITE_NAME } from '@/lib/site';

export const metadata = pageMeta({
  title: 'Terms of Use',
  description: 'Terms of use for Free CAT Mock: free educational practice, no guarantee of accuracy, percentile figures are estimates.',
  path: '/terms/',
});

export default function Terms() {
  return (
    <LegalPage title="Terms of use" intro={`By using ${SITE_NAME} you agree to these terms.`}>
      <h2>Use of the site</h2>
      <p>The site is free to use for personal exam preparation. Please do not copy the site&apos;s lessons in bulk, scrape it, or try to disrupt it.</p>
      <h2>Content</h2>
      <p>The question papers are previous year CAT papers, reproduced for educational practice, with answers from the official keys published by the IIMs. Lessons, explanations and the percentile model are our own work.</p>
      <h2>Accuracy</h2>
      <p>We work to keep questions and answers correct, but mistakes can happen when papers are converted for the web. Percentile figures are <b>estimates</b> built from published past results, not official numbers, and your real CAT percentile will depend on that year&apos;s paper and candidates. The site is provided &ldquo;as is&rdquo;, without any warranty, and we are not liable for decisions made on the basis of it.</p>
      <h2>Links and ads</h2>
      <p>The site contains ads and links to other websites. We are not responsible for their content or practices.</p>
      <h2>Changes</h2>
      <p>We may change the site or these terms at any time. Continued use after a change means you accept the new terms.</p>
      <h2>Governing law</h2>
      <p>These terms are governed by the laws of India.</p>
      <p>Questions about these terms: <Contact subject="Terms" />. See also the <Link href="/privacy/">privacy policy</Link> and <Link href="/disclaimer/">disclaimer</Link>.</p>
    </LegalPage>
  );
}
