/**
 * The privacy policy, in plain language, both languages (brief, section 10).
 *
 * The controller is Damian as a private person until he opens a company (site.legal); a lawyer or
 * accountant checks the policy then (LAUNCH-CHECKLIST.md). Until Damian confirms he has read both
 * pages, site.flags.privacyReviewed is false: the page shows the draft line and the launch guard
 * stops a production build. The "last updated" date is the build date.
 * Every string here is new (not in design-reference/content): listed in the pull request.
 */
import { site } from '../config/site';
import type { Head, Lang } from './types';

export type PolicyBlock = { h: string; p?: readonly string[]; list?: readonly string[] };
export type Policy = { h1: Head; draft: string; updated: string; intro: string; blocks: readonly PolicyBlock[] };

/** The build date, in Warsaw time, e.g. "4 grudnia 2026" and "4 December 2026". */
const built = new Date();
const date = (locale: string) =>
  new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Warsaw' }).format(built);

const controller = {
  pl: site.legal?.pl ?? '[Administrator danych: imię i nazwisko lub nazwa firmy, adres, NIP]',
  en: site.legal?.en ?? '[Data controller: name or company name, address, tax number]',
};
const email = {
  pl: site.contactEmail ?? '[adres e-mail w sprawach danych]',
  en: site.contactEmail ?? '[email address for data requests]',
};

const pl: Policy = {
  h1: ['Polityka prywatności'],
  draft: 'Wersja robocza. Wymaga przeglądu przez mojego księgowego lub prawnika.',
  updated: `Ostatnia aktualizacja: ${date('pl-PL')}`,
  intro: 'Ta strona wyjaśnia, jakie dane zbieram przez formularz audytu, po co i jak długo je trzymam. Strona nie używa plików cookie i nie śledzi odwiedzających.',
  blocks: [
    {
      h: 'Kto odpowiada za Twoje dane',
      p: [`Administratorem danych jest ${controller.pl}. W sprawach danych osobowych napisz na ${email.pl}.`],
    },
    {
      h: 'Jakie dane zbieram',
      p: ['Tylko te, które sam podajesz w formularzu bezpłatnego audytu:'],
      list: [
        'imię i nazwisko, nazwę firmy, branżę i miejsce, w którym pracujemy,',
        'link do profilu lub nazwę profilu, jeśli ją podasz,',
        'cel, który chcesz osiągnąć, i wybrany pakiet,',
        'adres e-mail i numer telefonu, jeśli go podasz.',
      ],
    },
    {
      h: 'Po co i na jakiej podstawie',
      p: [
        'Używam tych danych, żeby odpowiedzieć na zgłoszenie, przygotować audyt, ustalić termin rozmowy i, jeśli obie strony tego chcą, przygotować ofertę. Podstawą jest działanie na Twoje żądanie przed zawarciem umowy (art. 6 ust. 1 lit. b RODO).',
        'Mogę też przechowywać korespondencję, żeby w razie potrzeby wykazać jej przebieg. Podstawą jest mój prawnie uzasadniony interes (art. 6 ust. 1 lit. f RODO).',
        'Podanie danych jest dobrowolne, ale bez pól wymaganych w formularzu nie odpowiem na zgłoszenie. Nie profiluję i nie podejmuję decyzji automatycznie.',
      ],
    },
    {
      h: 'Komu przekazuję dane',
      p: ['Nie sprzedaję danych i nie przekazuję ich do celów reklamowych. Korzystam z usług, bez których formularz nie zadziała:'],
      list: [
        'Vercel Inc. (USA): utrzymanie strony i obsługa formularza,',
        'Resend (USA): dostarczenie zgłoszenia na moją skrzynkę e-mail,',
        'Apple iCloud Mail: przechowywanie korespondencji.',
      ],
    },
    {
      h: 'Przekazywanie danych poza Europę',
      p: ['Vercel i Resend działają w USA. Dane trafiają tam na podstawie zabezpieczeń wymaganych przez RODO: obie firmy są certyfikowane w ramach EU-US Data Privacy Framework, a Resend dodatkowo stosuje standardowe klauzule umowne.'],
    },
    {
      h: 'Jak długo przechowuję dane',
      p: ['Jeśli nie zaczniemy współpracy, usuwam zgłoszenie po 12 miesiącach. Jeśli zaczniemy, dane przechowuję przez czas współpracy i tak długo, jak wymagają tego przepisy.'],
    },
    {
      h: 'Twoje prawa',
      p: [
        'Możesz poprosić o dostęp do swoich danych, ich poprawienie, usunięcie, ograniczenie przetwarzania i przeniesienie. Możesz też sprzeciwić się przetwarzaniu opartemu na moim prawnie uzasadnionym interesie. Wystarczy wiadomość na adres podany wyżej.',
        'Masz prawo złożyć skargę do Prezesa Urzędu Ochrony Danych Osobowych (uodo.gov.pl).',
      ],
    },
    {
      h: 'Pliki cookie i statystyki',
      p: [
        'Strona nie zapisuje plików cookie, nie używa narzędzi analitycznych ani śledzących i nie pobiera czcionek ani skryptów z innych serwerów.',
        'Serwer, na którym działa strona, może zapisywać techniczne dane o wejściach, takie jak adres IP i czas wizyty, w celu zapewnienia bezpieczeństwa.',
      ],
    },
    {
      h: 'Linki do innych serwisów',
      p: ['Link do Instagrama prowadzi do serwisu Meta. Po przejściu tam obowiązują zasady prywatności tego serwisu.'],
    },
  ],
};

const en: Policy = {
  h1: ['Privacy policy'],
  draft: 'Draft. Needs review by my accountant or lawyer.',
  updated: `Last updated: ${date('en-GB')}`,
  intro: 'This page explains what data I collect through the audit form, why, and how long I keep it. The site uses no cookies and does not track visitors.',
  blocks: [
    {
      h: 'Who is responsible for your data',
      p: [`The data controller is ${controller.en}. For anything about your personal data, write to ${email.en}.`],
    },
    {
      h: 'What I collect',
      p: ['Only what you give me in the free audit form:'],
      list: [
        'your name, your firm, your industry and where we would work,',
        'a link to your profile or its name, if you give one,',
        'the goal you want to reach and the package you chose,',
        'your email address, and your phone number if you give it.',
      ],
    },
    {
      h: 'Why, and on what basis',
      p: [
        'I use this data to answer your request, prepare the audit, set a time for the call and, if we both want to work together, write an offer. The basis is acting at your request before a contract (Article 6(1)(b) GDPR).',
        'I may also keep our correspondence so I can show what was agreed if I ever need to. The basis is my legitimate interest (Article 6(1)(f) GDPR).',
        'Giving your data is voluntary, but without the required fields I cannot answer your request. I do no profiling and make no automated decisions.',
      ],
    },
    {
      h: 'Who receives your data',
      p: ['I do not sell your data or pass it on for advertising. I use services the form cannot work without:'],
      list: [
        'Vercel Inc. (USA): hosting the site and running the form,',
        'Resend (USA): delivering your request to my inbox,',
        'Apple iCloud Mail: keeping our correspondence.',
      ],
    },
    {
      h: 'Transfers outside Europe',
      p: ['Vercel and Resend operate in the USA. Data goes there under the safeguards the GDPR requires: both are certified under the EU-US Data Privacy Framework, and Resend also uses standard contractual clauses.'],
    },
    {
      h: 'How long I keep it',
      p: ['If we do not start working together, I delete your request after 12 months. If we do, I keep the data while we work together and for as long as the law requires.'],
    },
    {
      h: 'Your rights',
      p: [
        'You can ask to see your data, correct it, delete it, restrict its use or take a copy with you. You can also object to processing based on my legitimate interest. A message to the address above is enough.',
        'You can complain to the Polish data protection authority, the President of the Personal Data Protection Office (uodo.gov.pl), or to the authority where you live.',
      ],
    },
    {
      h: 'Cookies and statistics',
      p: [
        'The site sets no cookies, uses no analytics or tracking tools, and loads no fonts or scripts from other servers.',
        'The server the site runs on may record technical data about visits, such as the IP address and the time, to keep the site secure.',
      ],
    },
    {
      h: 'Links to other services',
      p: ['The Instagram link takes you to a Meta service. Once you are there, its own privacy rules apply.'],
    },
  ],
};

export const privacy: Record<Lang, Policy> = { pl, en };
