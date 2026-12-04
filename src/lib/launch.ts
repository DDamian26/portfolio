/**
 * What still stands between this build and launch (brief, sections 7, 11 and 12), worked out from
 * the config and the content. src/pages/launch-state.json.ts writes it into the build, and the
 * launch guard (scripts/launch-guard.mjs) reads it, adds any bracketed stand-in it finds in the
 * pages, and fails a production build while a blocker is open. Item numbers are LAUNCH-CHECKLIST.md's.
 */
import { buildEnv, site } from '../config/site';
import { clearedSamples } from '../content/samples';
import { clearedVoices } from '../content/voices';

export type LaunchState = { env: typeof buildEnv; blockers: string[]; decisions: string[] };

export function launchState(): LaunchState {
  const blockers: string[] = [];
  const decisions: string[] = [];
  if (!site.flags.formDelivery) {
    blockers.push('Form delivery is off: RESEND_API_KEY and AUDIT_TO_EMAIL are not set in Vercel for this build (item 3).');
  }
  if (!site.legal) {
    blockers.push('Company details are missing: fill in legal in src/config/site.ts (item 2).');
  }
  if (!site.flags.privacyReviewed) {
    blockers.push('Damian has not yet confirmed he has read both privacy pages: then set flags.privacyReviewed to true in src/config/site.ts and remove the draft line (item 2).');
  }
  if (!clearedSamples().length) {
    decisions.push(
      site.flags.showStandIns
        ? 'No cleared showcase reel: showStandIns is on, so production shows the stand-in slates (items 5 and 13).'
        : 'No cleared showcase reel: production leaves out the before and after section and its menu link (items 5 and 13).',
    );
  }
  if (!clearedVoices().length) {
    decisions.push(
      site.flags.showStandIns
        ? 'No cleared client quote: showStandIns is on, so production shows the stand-in slot (items 6 and 13).'
        : 'No cleared client quote: production leaves out the feedback section (items 6 and 13).',
    );
  }
  if (!site.bookingUrl) decisions.push('No booking link: calls are arranged by reply, and the visitor gets no confirmation email (item 4).');
  return { env: buildEnv, blockers, decisions };
}
