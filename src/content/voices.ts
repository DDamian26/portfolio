/**
 * Client feedback for "Opinie klientów" (brief, sections 6.7 and 7). Only real words, with a name,
 * a firm and permission. A voice with cleared: false is treated as absent outside /styleguide/.
 */
export type Voice = { quote: { pl?: string; en?: string }; name: string; firm: string; cleared: boolean };

export const voices: Voice[] = []; // empty today

export const clearedVoices = (): Voice[] => voices.filter((v) => v.cleared);
