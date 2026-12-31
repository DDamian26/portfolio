/**
 * The shape of every word on the site. pl.ts and en.ts both satisfy it, so a string missing in
 * either language fails `npm run check` and therefore the build.
 *
 * Conventions carried over from design-reference/content/*.json:
 * - Head: a headline. The second part is lit (Szmaragd): a sentence of its own, or the last words of a
 *   short phrase. Every headline on the site has one.
 * - Pair: a title and its sentence.
 * - Placeholders in braces, such as {price:partner} or {km}, are facts filled from src/config/site.ts.
 * - Text in square brackets is a fact still owed. It never ships (the launch guard checks).
 */

export type Lang = 'pl' | 'en';
export type Head = readonly [string] | readonly [string, string];
export type Pair = readonly [string, string];
export type SectionId = 'process' | 'work' | 'packages' | 'where' | 'about' | 'voices' | 'faq' | 'audit';
export type Role = 'you' | 'me' | 'get';

export type Phase =
  | { readonly when: string; readonly you: Pair | null; readonly me: Pair | null; readonly get: Pair | null }
  | { readonly when: string; readonly week: number };

export type SampleCopy = {
  readonly sentence: string;
  readonly raw_len: number;
  readonly edit_len: number;
  readonly moments: readonly (readonly [string, string, string])[];
};

/** Counts and prices are not here: they come from src/config/site.ts. */
export type PackageCopy = {
  readonly key: 'start' | 'partner' | 'plus';
  readonly name: string;
  readonly rhythm: string;
  readonly total: string;
  readonly cta: string;
  /** One fact per label in `row_labels`, in the same order. */
  readonly rows: readonly [string, string, string, string, string];
  readonly channels: string;
};

export type Copy = {
  readonly lang: Lang;
  readonly meta: { readonly title: string; readonly desc: string };
  readonly skip: string;
  readonly role: string;
  readonly nav: readonly (readonly [SectionId, string])[];
  readonly menu: string;
  readonly cta: string;
  readonly hero: {
    readonly who: string;
    readonly where: string;
    readonly h1: Head;
    readonly promise: string;
    readonly link: string;
    readonly price: Pair;
    readonly shoot: string;
    readonly week: string;
    readonly strip_alt: string;
  };
  readonly process: {
    readonly h2: Head;
    readonly lead: string;
    readonly tracks: Record<Role, string>;
    readonly groups: readonly (readonly [string, number])[];
    readonly phases: readonly Phase[];
    readonly week_you: Pair;
    readonly week_me: Pair;
    readonly weeks_label: string;
    readonly weeks_get: Pair;
    /** The phone plan by person: my work as labels, and one line under the tiles. */
    readonly mine: readonly string[];
    readonly gets: string;
    readonly ghost: string;
    readonly scrub: string;
    readonly step_of: string;
  };
  readonly work: {
    readonly h2: Head;
    readonly raw: string;
    readonly edit: string;
    readonly hold: string;
    readonly switch: string;
    readonly shorter: string;
    readonly moments: string;
    readonly transcript: string;
    readonly pick: string;
    readonly reel: string;
    readonly example: string;
    readonly slate: string;
    readonly slate_cap: Pair;
    readonly slate_raw: string;
    readonly samples: readonly SampleCopy[];
    /** New strings (not in the reference): the video controls, shown once a real sample exists. */
    readonly play: string;
    readonly pause: string;
    readonly sound_on: string;
    readonly sound_off: string;
    /** Read before a moment's time by screen readers: the rows jump to their moment. */
    readonly jump: string;
  };
  readonly packages: {
    readonly h2: Head;
    readonly control: string;
    readonly badge: string;
    readonly niche_label: string;
    readonly niches: readonly (readonly ['agency' | 'renovation', string])[];
    readonly week: string;
    readonly publish: string;
    readonly row_labels: readonly [string, string, string, string, string];
    /** Shown under a published price, e.g. "netto / miesiąc". */
    readonly price_note: string;
    /** Start and Partner+ show a starting price once one is set in site.ts: "od {n}". */
    readonly price_from: string;
    /** Shown in place of a price that is not published (null in site.ts). */
    readonly quote: string;
    readonly quote_note: string;
    readonly items: readonly [PackageCopy, PackageCopy, PackageCopy];
    readonly topics: { readonly agency: readonly string[]; readonly renovation: readonly string[] };
    readonly terms: string;
    readonly addons_h: string;
    readonly addons: readonly Pair[];
    /** The add-ons without a published price, in one sentence. */
    readonly addons_other: string;
  };
  readonly where: {
    readonly h2: Head;
    readonly rows: readonly (readonly ['travel' | 'remote', string, string])[];
    readonly map: {
      readonly city: string;
      readonly ring: string;
      readonly far: string;
      readonly alt: string;
      /** The label of the list of towns, which also says that the map can be pointed at. */
      readonly pick: string;
      readonly choose: string;
      /** The note at the marker: the answer, then where it is. */
      readonly included: string;
      readonly extra: string;
      readonly inside: string;
      readonly away: string;
    };
  };
  readonly about: {
    readonly h2: Head;
    readonly lead: string;
    readonly rows: readonly Pair[];
    readonly portrait_alt: string;
    readonly portrait_ph: string;
  };
  readonly voices: { readonly h2: Head; readonly slot: string };
  readonly faq: { readonly h2: Head; readonly items: readonly Pair[]; readonly other: readonly [string, string, string] };
  readonly audit: {
    readonly label: string;
    readonly h2: Head;
    readonly steps: readonly [Pair, Pair, Pair];
    readonly step2_nobooking: string;
    /** Beside the small portrait. */
    readonly host: string;
    readonly f: {
      readonly name: string;
      readonly industry: string;
      readonly industry_opts: readonly [string, string, string, string];
      readonly ig: string;
      readonly town: string;
      readonly optional: string;
      readonly goal: string;
      /** One example per trade: an agency, a renovation firm. */
      readonly goal_ph: readonly [string, string];
      readonly package: string;
      readonly package_opts: readonly [string, string, string, string];
      /** How a package is named in the line of what the page already knows. */
      readonly package_name: string;
      readonly known: string;
      readonly change: string;
      readonly email: string;
      readonly consent: readonly [string, string, string];
      /** Under the button: the reply time. */
      readonly when: string;
      readonly sending: string;
      readonly error: string;
      readonly required: string;
      readonly email_bad: string;
      readonly consent_bad: string;
      readonly demo: string;
    };
    readonly alt: Pair;
    /** New string (not in the reference): heads the direct links shown in place of the form until form delivery exists. */
    readonly direct: string;
  };
  readonly footer: { readonly privacy: string; readonly instagram: string; readonly legal: string };
  readonly bar: string;
  readonly small: {
    readonly thanks_h: Head;
    readonly thanks_booking: string;
    readonly thanks_btn: string;
    readonly thanks_nobooking: string;
    readonly reels: string;
    readonly home: string;
    readonly nf_h: Head;
    readonly nf_p: string;
    readonly mail_subject: string;
    readonly mail_body: string;
  };
};
