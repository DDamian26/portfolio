/**
 * Facts in one place. Every price, count, handle, URL and flag the copy states lives here.
 * A missing fact is null: the page shows its bracketed stand-in in dev and preview builds,
 * and the launch guard stops a production build while it is open (LAUNCH-CHECKLIST.md).
 */

export type BuildEnv = 'development' | 'preview' | 'production';

/**
 * Which build this is. Vercel sets VERCEL_ENV. Locally `npm run build` is a production build
 * and `npm run build:preview` (SITE_ENV=preview) is a preview build. `astro dev` is development.
 */
function readBuildEnv(): BuildEnv {
  const raw = process.env.SITE_ENV ?? process.env.VERCEL_ENV ?? (import.meta.env.DEV ? 'development' : 'production');
  return raw === 'production' ? 'production' : raw === 'preview' ? 'preview' : 'development';
}

export const buildEnv: BuildEnv = readBuildEnv();
export const isProduction = buildEnv === 'production';

export type PackageKey = 'start' | 'partner' | 'plus';

export const site = {
  url: 'https://www.damiankaczor.com',
  domain: 'www.damiankaczor.com',
  name: 'Damian Kaczor',

  /**
   * For each package: reels a month (n), reels a week (per) and carousels included each month.
   * Partner is the one chosen on load.
   */
  packages: {
    start: { n: 4, per: 1, carousels: 0 },
    partner: { n: 8, per: 2, carousels: 2 },
    plus: { n: 12, per: 3, carousels: 4 },
  } satisfies Record<PackageKey, { n: number; per: number; carousels: number }>,
  defaultPackage: 'partner' as PackageKey,

  /**
   * Net monthly prices in PLN. null means "Wycena indywidualna" / "Priced individually".
   * Start and Partner+ are starting prices: the page writes "od" / "from" in front of them.
   */
  prices: {
    start: null as number | null,
    partner: 4000 as number | null,
    plus: null as number | null,
    /** Add-on: editing one reel from the client's own footage. */
    editOwnFootage: 200 as number | null,
    /** Add-on: one carousel, beyond the ones a package includes. */
    carousel: 100 as number | null,
  },
  /** Whether prices are shown with "+ VAT". Open question: launch checklist item 2. */
  showVat: false,

  /** Travel included up to this many km beyond the Warsaw city limits. */
  radiusKm: 20,
  /** Length of the free audit call, in minutes. */
  auditMinutes: 15,

  instagram: {
    handle: 'damian__kaczor',
    url: 'https://www.instagram.com/damian__kaczor/',
  },

  /**
   * The public contact address, shown in place of the form until form delivery works. Launch
   * checklist item 3. Audit requests are delivered to AUDIT_TO_EMAIL, set in Vercel, not here.
   */
  contactEmail: 'damkac26@icloud.com' as string | null,
  /** Booking page for the 15-minute audit, or null to arrange calls by reply. Item 4. */
  bookingUrl: null as string | null,
  /** The reply time I can promise, per language, e.g. { pl: '24 godzin', en: '24 hours' }. Item 4. */
  replyTime: { pl: '1 dnia roboczego', en: 'one working day' } as { pl: string; en: string } | null,
  /** Company details for the footer and the privacy policy. Item 2. */
  legal: { pl: 'Damian Kaczor, Warszawa', en: 'Damian Kaczor, Warsaw' } as { pl: string; en: string } | null,

  flags: {
    /**
     * The form sends for real once Vercel has RESEND_API_KEY and AUDIT_TO_EMAIL at build time
     * (LAUNCH-CHECKLIST.md says how). Without them dev and preview show the form with a demo line
     * and production shows direct links in place of the form.
     */
    formDelivery: Boolean(process.env.RESEND_API_KEY && process.env.AUDIT_TO_EMAIL),
    /**
     * Show the stand-in reels and the feedback slot in production too (section 7 of the brief).
     * On since 25 December 2026, on Damian's word: the live site shows every section. Each stand-in
     * gives way by itself once a real reel or quote is cleared.
     */
    showStandIns: true,
    /** Damian has read both privacy pages and confirmed them (a lawyer or accountant checks them
     * once the company is open: LAUNCH-CHECKLIST.md). Last confirmed on 31 December 2026, after the
     * shorter form changed the list of what I collect. A new list turns this off until the next reading. */
    privacyReviewed: true,
  },
} as const;

/** Stand-ins appear in dev and preview builds, and in production only when the flag says so. */
export const standInsVisible = !isProduction || site.flags.showStandIns;
