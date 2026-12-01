// Copied from abhishekps-web/vajiram-ravi (team/staging c441450): components/ui/stylesheet.jsx. Read-only copy, do not edit; re-copy with scripts/copy-team-parts.py --staging.
// @ts-nocheck
import { SECTION_CSS } from '@/team-staging/lib/css-layers.mjs';

const BUNDLED = process.env.NODE_ENV === 'development' ? new Set() : new Set(SECTION_CSS.map(n => `/css/${n}.css`));

export default function Stylesheet({ href }) {
  if (BUNDLED.has(href)) return null;
  return <link rel="stylesheet" href={href} precedence="sections" />;
}
