import { standInsVisible } from '../config/site';
import { clearedSamples } from '../content/samples';
import { clearedVoices } from '../content/voices';
import type { SectionId } from '../content/types';

/** At least one real reel is cleared: the before and after section then stands above the month chart, here and in the menu. */
export const realWork = clearedSamples().length > 0;
/** Before and after: real cleared samples, or the stand-in slates where stand-ins may show. */
export const showWork = realWork || standInsVisible;
/** Client feedback: real cleared quotes, or the stand-in slot where stand-ins may show. */
export const showVoices = clearedVoices().length > 0 || standInsVisible;

/** Sections that are on the page in this build. The header and menu link only to these. */
export function onPage(id: SectionId): boolean {
  if (id === 'work') return showWork;
  if (id === 'voices') return showVoices;
  return true;
}

/** The menu in the order of the page. */
export const inOrder = <T extends readonly [SectionId, string]>(nav: readonly T[]): T[] =>
  realWork ? [...nav].sort((a, b) => Number(b[0] === 'work') - Number(a[0] === 'work')) : [...nav];
