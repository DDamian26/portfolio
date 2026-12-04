import { standInsVisible } from '../config/site';
import { clearedSamples } from '../content/samples';
import { clearedVoices } from '../content/voices';
import type { SectionId } from '../content/types';

/** Before and after: real cleared samples, or the stand-in slates where stand-ins may show. */
export const showWork = clearedSamples().length > 0 || standInsVisible;
/** Client feedback: real cleared quotes, or the stand-in slot where stand-ins may show. */
export const showVoices = clearedVoices().length > 0 || standInsVisible;

/** Sections that are on the page in this build. The header and menu link only to these. */
export function onPage(id: SectionId): boolean {
  if (id === 'work') return showWork;
  if (id === 'voices') return showVoices;
  return true;
}
