import { CONTACT_EMAIL } from '@/lib/site';

export const ISSUES_URL = 'https://github.com/zyncoder/freecatmock/issues';

/** The site's contact line: the email address if one is configured, otherwise the public issue tracker. */
export default function Contact({ subject }: { subject?: string }) {
  if (CONTACT_EMAIL) {
    const href = `mailto:${CONTACT_EMAIL}${subject ? `?subject=${encodeURIComponent(subject)}` : ''}`;
    return <a href={href}>{CONTACT_EMAIL}</a>;
  }
  return <a href={ISSUES_URL} rel="noopener">open an issue on GitHub</a>;
}
