export const site = {
  name: 'DevHub Academy',
  tagline: 'Learn it. Prove it. Show it.',
  description:
    'Short, practitioner-led video series for developers. Each one ends in a graded assessment and a signed, publicly verifiable credential.',
  company: 'Developers Hub Sdn Bhd',
  registration: '202001019928 / 1376248-V',
  location: 'Johor Bahru, Malaysia',
  // Two hosts: this static site on the apex, the application (catalogue,
  // learn, verify, MCP) on app.*. Verify URLs are permanent and public, so
  // `app` can never change once a credential has been issued. (Moved from
  // academy.devhub.my before any was; the old host 301s at Cloudflare.)
  url: 'https://devhubacademy.my',
  app: 'https://app.devhubacademy.my',
  email: 'hello@devhub.my',
} as const;

export type Level = {
  n: 1 | 2 | 3;
  value: 'fundamentals' | 'practitioner' | 'architect';
  name: string;
  claim: string;
  hours: string;
  assessment: string;
  requires: string;
  price: number;
};

/** The three levels = the three bars of the mark. Copy and prices follow the app (Level enum, PriceList). */
export const levels: Level[] = [
  { n: 1, value: 'fundamentals', name: 'Fundamentals', claim: 'You can use it.', hours: '4–6 h', assessment: 'Quiz + guided lab', requires: 'Nothing, start here', price: 149 },
  { n: 2, value: 'practitioner', name: 'Practitioner', claim: 'You can run it in production.', hours: '6–10 h', assessment: 'Hands-on lab exam', requires: 'Both Fundamentals', price: 249 },
  { n: 3, value: 'architect', name: 'Architect', claim: 'You can design it and lead a team through it.', hours: '10–12 h', assessment: 'Capstone + panel defence', requires: 'A Practitioner credential + approved proposal', price: 399 },
];

/** The launch catalogue in path order (app: BrowseCatalogue::inPathOrder). Not yet published. */
export const certificates = [
  { slug: 'software-engineering-fundamentals', photo: 'series-laravel', level: 1, track: 'Foundation', title: 'Software Engineering Fundamentals', tagline: 'Build, version and test an app as a team.' },
  { slug: 'devops-fundamentals', photo: 'series-docker', level: 1, track: 'Platform engineering', title: 'DevOps Fundamentals', tagline: 'Package an app and ship it automatically.' },
  { slug: 'devops-platform-engineering', photo: 'series-gateway', level: 2, track: 'Platform engineering', title: 'DevOps & Platform Engineering', tagline: 'Run an app across test and live setups.' },
  { slug: 'api-integration', photo: 'series-api', level: 2, track: 'API-first', title: 'API & Integration', tagline: 'Connect systems and keep them secure.' },
  { slug: 'observability-security', photo: 'series-identity', level: 2, track: 'Observability', title: 'Observability & Security', tagline: 'Spot problems in a live app and fix them.' },
  { slug: 'modern-application-development', photo: 'series-mobile', level: 2, track: 'Cross-platform mobile', title: 'Modern Application Development', tagline: 'Build a web app with a companion mobile app.' },
  { slug: 'solutions-architect', photo: 'series-architecture', level: 3, track: 'All tracks', title: 'Solutions Architect', tagline: 'Design a full system and defend it to a panel.' },
  { slug: 'platform-devops-architect', photo: 'series-platform', level: 3, track: 'Platform · Observability', title: 'Platform & DevOps Architect', tagline: 'Design a platform for a real organisation.' },
] as const;

/** Prices in MYR, excluding SST (app: PriceList + config/academy.php). */
export const pricing = {
  sst: 8,
  monthly: 39,
  annual: 349,
  lifetime: 1745,
  attempts: 2,
  extraAttempt: 49,
  previewEpisodes: 2,
  passMark: 70,
  unlockAt: 90,
  seatMinimum: 20,
  seatPrice: 249,
} as const;

/** "RM 1,745" / "RM 29.08", the app's Offer::amount() format. */
export const rm = (n: number) =>
  `RM ${n.toLocaleString('en-MY', { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 })}`;

export const faqs = [
  {
    q: 'Do I have to finish the series before the assessment?',
    a: 'The assessment unlocks once you have watched 90% of the series. The assessment page shows what is still to watch.',
  },
  {
    q: 'What happens if I don’t pass?',
    a: 'You see a per-outcome breakdown, so you know exactly what to revisit. A credential purchase includes 2 attempts; extra attempts are RM 49, after a short cooldown.',
  },
  {
    q: 'How long is a credential valid?',
    a: 'Validity is set per series. Where a series has an expiry, the date is printed on the credential and the verify page then shows “Expired”, never “Invalid”, because it was genuinely earned. The verify page always shows the current status.',
  },
  {
    q: 'What is a micro-credential, exactly?',
    a: 'A credential for one specific competency rather than a whole programme. Ours follow the MQA Guidelines to Good Practices: Micro-credentials: stated learning outcomes, assessment mapped to those outcomes, declared notional hours, and a permanent verifiable record.',
  },
  {
    q: 'What do Fundamentals, Practitioner and Architect mean?',
    a: 'Fundamentals: you can use it, assessed with a quiz and a guided lab. Practitioner: you can run it in production, assessed with a hands-on lab exam. Architect: you can design it and lead a team through it, assessed with a capstone defended to a panel.',
  },
  {
    q: 'How does an employer verify a credential?',
    a: 'They open the verification URL. The page shows Verified, Expired or Revoked before anything else, then the issuer, the holder, the competency, the assessment summary and the date. Verification is cryptographic: the signature is checked against the issuer’s published key, not looked up in a database they have to trust.',
  },
  {
    q: 'Does a subscription include credentials?',
    a: 'No. A subscription (monthly, annual or lifetime) covers all-access video. Assessments and credentials are bought per credential, priced by level. Learning and proof are priced separately on purpose.',
  },
  {
    q: 'Can my company pay for my seat?',
    a: 'Yes. Teams are invoiced to the organisation, and you join with your work account. If you later leave, you keep your credentials: they belong to the learner, and reclaiming a seat never revokes one.',
  },
  {
    q: 'Who issues the credential?',
    a: 'Developers Hub Sdn Bhd, the team that writes and teaches every series. Credentials are non-credit-bearing at launch; credit-bearing credentials will be co-issued with a Higher Education Provider that holds the academic approval.',
  },
  {
    q: 'Is this HRD Corp claimable?',
    a: 'Not yet. HRD Corp claimability comes through the partner-issuer route, alongside credit-bearing credentials.',
  },
  {
    q: 'Can a credential be revoked?',
    a: 'Yes, for assessment integrity, issue in error, learner request or issuer withdrawal. A revoked credential’s URL still resolves and clearly says “Revoked” with the reason category. It is never silently deleted.',
  },
  {
    q: 'What if the series is updated after I earn my credential?',
    a: 'Nothing changes. Credentials bind to the series version you were assessed against, and the verification page names that version. Publishing a new version never invalidates an older credential.',
  },
] as const;
