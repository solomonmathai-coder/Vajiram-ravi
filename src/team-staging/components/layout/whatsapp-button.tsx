// Copied from abhishekps-web/vajiram-ravi (team/staging 3f271cf): components/layout/whatsapp-button.jsx. Read-only copy, do not edit; re-copy with scripts/copy-team-parts.py --staging.
// @ts-nocheck
import Button from '@/team-staging/components/ui/button';

// ============ WHATSAPP: the site's floating action button (Button variant "fab"; revealed by lib/motion/page-motion.js) ============
// Its placement and WhatsApp green are set through the button tokens in public/css/v49.css (.wa); the label slides out on hover/focus.
const WA_HREF = 'https://wa.me/918062206330?text=Hello%2C%20I%20would%20like%20to%20know%20about%20UPSC%20programmes%20at%20Vajiram%20%26%20Ravi';
const WA_ICON = (
  <svg viewBox="0 0 32 32" fill="currentColor">
    <path d="M16.04 3C9.02 3 3.3 8.7 3.3 15.72c0 2.42.68 4.76 1.97 6.8L3 29l6.68-2.17a12.7 12.7 0 0 0 6.36 1.7c7.02 0 12.74-5.7 12.74-12.72S23.06 3 16.04 3zm0 23.26c-2.06 0-4.08-.56-5.84-1.6l-.42-.25-3.96 1.29 1.31-3.84-.27-.4a10.5 10.5 0 0 1-1.64-5.74c0-5.82 4.75-10.56 10.6-10.56 5.84 0 10.59 4.74 10.59 10.56S21.9 26.26 16.04 26.26zm5.8-7.9c-.32-.16-1.88-.93-2.17-1.03-.29-.11-.5-.16-.72.16-.21.32-.82 1.03-1 1.24-.19.21-.37.24-.69.08-.32-.16-1.34-.5-2.56-1.58a9.6 9.6 0 0 1-1.77-2.2c-.19-.32-.02-.5.14-.65.14-.15.32-.37.48-.56.16-.19.21-.32.32-.53.1-.21.05-.4-.03-.56-.08-.16-.72-1.72-.98-2.36-.26-.62-.52-.54-.72-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.12 1.09-1.12 2.65s1.14 3.08 1.3 3.29c.16.21 2.25 3.43 5.45 4.81.76.33 1.36.52 1.82.67.76.24 1.46.21 2.01.13.61-.09 1.88-.77 2.15-1.51.26-.74.26-1.38.18-1.51-.08-.13-.29-.21-.61-.37z" />
  </svg>
);

export default function WhatsAppButton() {
  return (
    <Button variant="fab" className="wa" id="waBtn" href={WA_HREF} target="_blank" rel="noopener" ariaLabel="Chat with us on WhatsApp" iconStart={WA_ICON}>
      Chat on WhatsApp
    </Button>
  );
}
