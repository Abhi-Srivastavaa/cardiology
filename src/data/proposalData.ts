export interface FunnelStage {
  step: string;
  title: string;
  audience: string;
  sees: string;
  weTrack: string;
  accentTone: 'slate' | 'obsidian' | 'crimson' | 'deep-crimson';
}

export interface AudienceStat {
  figure: string;
  description: string;
}

export interface InterestCluster {
  code: string;
  name: string;
  interests: string;
  whyItWorks: string;
  indiaSize: string;
}

export interface TestAdSet {
  label: string;
  dailyBudget: string;
  title: string;
  clusters: string;
}

export interface TestRule {
  title: string;
  description: string;
}

export interface ComplianceRule {
  title: string;
  description: string;
}

export type BucketCode = 'AI' | 'RS' | 'DV' | 'CF' | 'PO' | 'CS';

export interface ContentBucket {
  id: string;
  index: number;
  code: BucketCode;
  countPerMonth: number;
  title: string;
  shortSummary: string;
  headline: string;
  whyItStopsScroll: string[];
  episodeIdeas: string[];
  footerNote: string;
}

export interface SampleMonthItem {
  code: BucketCode;
  title: string;
}

export interface SampleMonthWeek {
  week: string;
  items: SampleMonthItem[];
}

export interface StoryboardBeat {
  timecode: string;
  visual: string;
  audioAndCopy: string;
}

export interface ProductionStep {
  title: string;
  description: string;
}

export interface WorkflowStage {
  timing: string;
  title: string;
  description: string;
}

export interface BudgetLineItem {
  item: string;
  monthlyFigure: string;
  deliverable: string;
  category: 'ad' | 'agency';
}

export interface RoadmapMonth {
  month: string;
  phase: string;
  points: string[];
}

export interface NextStepItem {
  number: string;
  text: string;
}

export const PROPOSAL_META = {
  proposalTitle: 'Cardiology HCP Proposal',
  eyebrow: 'Marketing Proposal · Facebook and Instagram',
  title: 'Earning a cardiologist’s attention',
  subtitle:
    'A video-first programme: 20 videos a month, lead-generation ads and an always-on awareness campaign, built for cardiologists and physicians.',
  heroImageSrc: '/src/assets/images/cardiology_studio_shoot_1795384298652.jpg',
  storyboardImageSrc: '/src/assets/images/clinical_storyboard_desk_1795384297967.jpg',
};

export const KPI_STRIP = [
  { label: 'Monthly Video Output', value: '20 Videos', detail: '~5 episodes weekly on FB & IG' },
  { label: 'Content Buckets', value: '6 Buckets', detail: 'AI, research, devices, policy & cases' },
  { label: 'Target Audience', value: 'Pan-India HCPs', detail: 'Cardiologists, physicians & GPs' },
  { label: 'Compliance Standard', value: 'UCPMP & DPDP', detail: 'Unbranded public education' },
];

export const CHALLENGE_CONTENT = {
  kicker: 'The Challenge',
  headline:
    'A prescription pill can’t be promoted in Meta ads in India. So we won’t advertise the pill. We’ll earn the doctor.',
  body: 'Meta’s ad standards allow prescription-drug promotion only in the US, New Zealand and Canada. In India, the route to a cardiologist runs through clinical content worth watching, and a doctor who chooses to opt in.',
  source: 'Source: Meta Advertising Standards, Prescription Drugs policy (transparency.meta.com)',
};

export const FUNNEL_STAGES: FunnelStage[] = [
  {
    step: '1',
    title: 'Awareness',
    audience: 'Cold professional audiences',
    sees: 'Unbranded Reels from the six content buckets.',
    weTrack: 'Reach and cost per ThruPlay. ₹9,000–12,000 a month.',
    accentTone: 'slate',
  },
  {
    step: '2',
    title: 'Engagement',
    audience: 'Warm: watched, saved, shared',
    sees: 'The same videos again, plus the CME and clinical-summary offer.',
    weTrack: '50% view rate, saves, shares.',
    accentTone: 'obsidian',
  },
  {
    step: '3',
    title: 'Lead',
    audience: 'Doctor opts in',
    sees: 'An instant form asking for specialty, city and NMC number.',
    weTrack: 'Leads and cost per lead. ₹35,000–45,000 a month.',
    accentTone: 'crimson',
  },
  {
    step: '4',
    title: 'Verified doctor',
    audience: 'Client’s channels',
    sees: 'Branded scientific information from the client’s medical team only.',
    weTrack: 'Verified share, CME seats, call requests.',
    accentTone: 'deep-crimson',
  },
];

export const AUDIENCE_STATS: AudienceStat[] = [
  {
    figure: '13.88 lakh',
    description: 'registered allopathic doctors in India (NMC, Dec 2025)',
  },
  {
    figure: '5,000–6,000',
    description: 'trained cardiologists, by one estimate. Counts vary by source.',
  },
  {
    figure: '~1,700',
    description: 'clinical cardiologists with PGDCC, now recognised by NMC',
  },
];

export const AUDIENCE_TARGETING_MEANING: string[] = [
  'Cardiologists number in the thousands, so reach saturates fast. Retargeting matters more than raw reach.',
  'Physicians and clinical cardiologists are the larger pool, so content must work for generalists too.',
  'Lookalikes need verified leads as seeds, so we start from the client’s own doctor list.',
];

export const AUDIENCE_ONLINE = {
  paragraphs: [
    'In an Indian survey of 183 healthcare professionals, 63.4% used social media for research translation. YouTube (38.8%) and WhatsApp (38.3%) were the top platforms.',
    'So every video is cut to travel on WhatsApp as well as Reels.',
  ],
  sources:
    'Sources: Rajya Sabha reply, Dec 2025; Outlook India; Medical Dialogues; PMC survey of Indian healthcare professionals',
};

export const INTEREST_CLUSTERS: InterestCluster[] = [
  {
    code: 'A',
    name: 'Professional identity',
    interests: 'Physician, cardiologist, doctor',
    whyItWorks: 'The closest proxy for the doctor. Broad, so we layer it with B to D.',
    indiaSize: '13.88 lakh registered allopathic doctors (overall market benchmark)',
  },
  {
    code: 'B',
    name: 'Professional bodies',
    interests: 'CSI, Indian Medical Association, ACC, ESC',
    whyItWorks:
      'Following a professional society indicates an affiliation or interest in specialist medical practice.',
    indiaSize: 'To be validated in Ads Manager',
  },
  {
    code: 'C',
    name: 'Journals and CME',
    interests: 'JACC, NEJM, The Lancet, Medscape, UpToDate',
    whyItWorks:
      'Journal readers are more likely to engage with evidence-led educational video content.',
    indiaSize: 'To be validated in Ads Manager',
  },
  {
    code: 'D',
    name: 'Conferences',
    interests: 'CSI Annual Conference, ESC Congress, AHA Scientific Sessions',
    whyItWorks:
      'Reaches conference-aware professionals. We can increase campaign investment around major cardiology conference weeks.',
    indiaSize: 'To be validated in Ads Manager',
  },
  {
    code: 'E',
    name: 'Devices and imaging',
    interests: 'Echocardiography, electrophysiology, interventional cardiology',
    whyItWorks:
      'Reaches technology-oriented cardiology professionals interested in equipment, imaging and procedural advancements.',
    indiaSize: 'To be validated in Ads Manager',
  },
];

export const TARGETING_NOTE =
  'Meta’s estimated audience sizes are dynamic and must be validated in Ads Manager at campaign kickoff. Interest availability, audience overlap and targeting restrictions may change. Market-size figures should not be confused with addressable Meta audiences.';

export const TEST_AD_SETS: TestAdSet[] = [
  {
    label: 'Ad set 1',
    dailyBudget: '₹100–130/day',
    title: 'Identity and bodies',
    clusters: 'Clusters A and B',
  },
  {
    label: 'Ad set 2',
    dailyBudget: '₹100–130/day',
    title: 'Evidence and events',
    clusters: 'Clusters C and D',
  },
  {
    label: 'Ad set 3',
    dailyBudget: '₹100–130/day',
    title: 'Devices and client list',
    clusters: 'Cluster E and a lookalike',
  },
];

export const TEST_PLAN_RULES: TestRule[] = [
  {
    title: 'Same creative in every set',
    description:
      'One video from each of three buckets runs in all three ad sets, so any difference comes from the audience, not the video.',
  },
  {
    title: 'How we pick a winner',
    description:
      'Lowest cost per ThruPlay, highest 50% view rate and, once leads arrive, the highest share of verified doctors. The bottom third is cut.',
  },
  {
    title: 'What the winners build',
    description:
      'Custom audiences of 50%-plus viewers and engagers, which feed retargeting and the lead campaign.',
  },
];

export const COMPLIANCE_RULES: ComplianceRule[] = [
  {
    title: 'Unbranded public content',
    description:
      'Videos and ads teach the topic. Device and trial explainers stay brand-neutral, and the client’s brand appears only after a doctor opts in.',
  },
  {
    title: 'Review before posting',
    description:
      'Every script and final cut goes to the client’s medical and regulatory team for sign-off.',
  },
  {
    title: 'Referenced statements',
    description:
      'Every trial or guideline claim cites its source on screen and in the caption, and flags preliminary results.',
  },
  {
    title: 'Doctor-only follow-up',
    description:
      'Branded material goes to verified healthcare professionals only, in line with UCPMP 2024, under which promotion must match the approved marketing terms.',
  },
  {
    title: 'Platform and data rules',
    description:
      'Ads follow Meta’s Advertising Standards. The lead form carries a clear notice and consent line, in line with the DPDP Rules 2025.',
  },
];

export const CONTENT_BUCKETS: ContentBucket[] = [
  {
    id: 'ai-in-practice',
    index: 1,
    code: 'AI',
    countPerMonth: 3,
    title: 'AI in practice',
    shortSummary: 'Their workflow is changing: ECG, echo and triage.',
    headline: 'How AI is changing the cardiologist’s day',
    whyItStopsScroll: [
      'AHA 2026 gave AI a full late-breaking trial session, and ESC Congress 2026 made it the spotlight theme.',
      'In AI ECHO INSIGHT (1,200 echoes), AI-drafted reports matched human drafts. Cardiologists reviewed in 4.6 minutes versus 8.5.',
      'WATCH-LV tested smartwatch ECGs for LV dysfunction in 2,211 adults. 9% got discordant results across devices.',
      'In India, Tricog’s AI ECG triage is rolling out with Omron ECG-enabled BP monitors from April 2026.',
    ],
    episodeIdeas: [
      '“AI reads the echo.” 45-second animated explainer on the trial.',
      '“Your watch, your LV.” 60-second explainer on WATCH-LV.',
      '“Remote AI-ECG in Indian clinics.” Interview with a cardiologist who uses it.',
      '“Five questions before you trust an algorithm.” Talking head, 60 seconds.',
    ],
    footerNote:
      'Sources: AHA and ESC 2026 releases; Cardiovascular Business; BioSpectrum India, Apr 2026',
  },
  {
    id: 'latest-research',
    index: 2,
    code: 'RS',
    countPerMonth: 4,
    title: 'Latest research',
    shortSummary: 'Trials and guidelines, decoded in a minute.',
    headline: 'The newest trials and guidelines, decoded',
    whyItStopsScroll: [
      'Yoga-CaRe HF, led from India (3,492 patients): quality of life and 6-minute walk distance improved. Death, hospitalisation or stroke did not fall significantly.',
      'AHA 2026 examined why trials failed. Intensive BP lowering in type 2 diabetes did not significantly cut major CV events.',
      'ESC 2026 presented 59 Hot Line trials and new guidelines on heart failure, CKD and cardiac rehabilitation.',
    ],
    episodeIdeas: [
      '“Yoga-CaRe HF.” What an Indian trial means for your heart-failure clinic.',
      '“When trials say no.” Intensive BP lowering in diabetes, in 60 seconds.',
      '“Guideline in a Minute.” What changed in the 2026 ESC heart-failure guideline.',
      '“Lp(a) after HORIZON.” Where the evidence stands.',
    ],
    footerNote:
      'Sources: AHA Scientific Sessions 2026 (ACC, TCTMD, Patient Care); ESC press releases, Aug 2026',
  },
  {
    id: 'new-devices',
    index: 3,
    code: 'DV',
    countPerMonth: 3,
    title: 'New devices',
    shortSummary: 'Ablation, valves and imaging: here now, or coming.',
    headline: 'New machines and devices, explained',
    whyItStopsScroll: [
      'Pulsed field ablation reached India with Medtronic’s PulseSelect launch in June 2026. It uses short electrical pulses, not heat or cold.',
      'Evolut FX+ TAVR launched in India, and an Indian-made balloon-expandable valve is in preclinical study. Launch is expected in 12–18 months if approvals follow.',
      'Imported TAVR valves currently cost ₹13–23 lakh in India.',
      'Abbott completed enrolment in its TECTONIC intravascular lithotripsy trial in August 2026.',
    ],
    episodeIdeas: [
      '“Ablation, explained.” Pulsed field versus radiofrequency versus cryo, animated.',
      '“TAVR in India.” What is here and what is coming.',
      '“Lithotripsy in 60 seconds.” How it works in a calcified artery.',
      '“Cath lab walk-through.” A cardiologist tours what is new.',
    ],
    footerNote:
      'Brand-neutral, class-level explainers. Sources: Medtronic, Business Today, Cardiovascular Business, DAIC',
  },
  {
    id: 'conferences',
    index: 4,
    code: 'CF',
    countPerMonth: 3,
    title: 'Conferences',
    shortSummary: 'Takeaways within 48 hours of the event closing.',
    headline: 'Conference takeaways, while they are still news',
    whyItStopsScroll: [
      'ESC Congress 2026 (Munich, 28–31 August) drew 33,800 professionals from 170 countries. ESC 2027 moves to Milan.',
      'AHA 2026 (Chicago, 6–9 November) centred on AI, negative trial results and multidisciplinary care.',
      'Indian meetings carry local relevance. CSI Delhi’s 40th annual conference, on 7–8 March 2026, included a session on the India Hypertension Control Initiative.',
    ],
    episodeIdeas: [
      '“AHA 2026 in five takeaways.” Screen recordings with voiceover.',
      '“Three new ESC guidelines in a minute.”',
      '“What I took from the conference.” A cardiologist’s clip, posted within 48 hours.',
      '“Debate of the day.” Two cardiologists, one question, 45 seconds.',
    ],
    footerNote:
      'We summarise public findings with attribution and never reproduce slides. Sources: ESC, AHA, CSI Delhi',
  },
  {
    id: 'policy',
    index: 5,
    code: 'PO',
    countPerMonth: 2,
    title: 'Policy',
    shortSummary: 'Pricing, programmes and data rules, translated.',
    headline: 'Regulation and policy, translated for the clinic',
    whyItStopsScroll: [
      'NPPA revised coronary stent ceiling prices from 1 April 2026: drug-eluting ₹39,186 and bare-metal ₹10,762.',
      'The 75/25 initiative aimed to bring 75 million people with hypertension or diabetes under standard care by December 2025.',
      'DPDP Rules were notified in November 2025, with an 18-month phased timeline. Healthcare data is a stated focus.',
      'NMC recognised the PGDCC diploma, restoring clinical-cardiologist status to about 1,700 doctors.',
    ],
    episodeIdeas: [
      '“Stent ceiling prices.” What changed in April, in 60 seconds.',
      '“75/25 and IHCI.” India’s hypertension push, explained.',
      '“DPDP for the clinic.” Patient data, consent and your OPD.',
      '“The PGDCC decision.” What it means for physicians.',
    ],
    footerNote:
      'Factual explainers that cite the gazette or ministry source. Sources: NPPA, MoHFW, PIB, MeitY, Outlook',
  },
  {
    id: 'case-studies',
    index: 6,
    code: 'CS',
    countPerMonth: 5,
    title: 'Case studies',
    shortSummary: 'ECG challenges and clinical decisions, peer to peer.',
    headline: 'Clinical cases, the way cardiologists learn',
    whyItStopsScroll: [
      'Cases mirror grand rounds and journal clubs, the way cardiologists already learn.',
      'Every case ends on a decision, which invites votes, comments and shares.',
      'Local relevance: cardiovascular disease accounts for nearly 28% of deaths in India.',
      'Every case is de-identified, with patient consent and the treating doctor’s sign-off.',
    ],
    episodeIdeas: [
      '“Spot the ECG finding.” Image, 10-second countdown, answer at the end. Weekly.',
      '“HFrEF first-visit work-up.” What would you do? 60 seconds.',
      '“AF found on a home BP monitor.” Next steps, with a poll.',
      '“Cath lab case of the month.” A cardiologist narrates the angiogram.',
    ],
    footerNote:
      'Source: Outlook India (cardiovascular share of deaths). Cases come from the client’s cardiologist network.',
  },
];

export const SAMPLE_MONTH_WEEKS: SampleMonthWeek[] = [
  {
    week: 'Week 1',
    items: [
      { code: 'CF', title: 'AHA 2026 in five takeaways' },
      { code: 'RS', title: 'Yoga-CaRe HF: what it means for your clinic' },
      { code: 'AI', title: 'AI reads the echo: AI ECHO INSIGHT' },
      { code: 'CS', title: 'Spot the ECG finding' },
      { code: 'PO', title: 'Stent ceiling prices from April 2026' },
    ],
  },
  {
    week: 'Week 2',
    items: [
      { code: 'RS', title: 'When trials say no: intensive BP in diabetes' },
      { code: 'DV', title: 'Ablation explained: PFA, RF and cryo' },
      { code: 'CS', title: 'HFrEF first-visit work-up: what would you do?' },
      { code: 'CF', title: 'ESC 2026: three new guidelines in a minute' },
      { code: 'AI', title: 'Smartwatch ECG for LV dysfunction' },
    ],
  },
  {
    week: 'Week 3',
    items: [
      { code: 'RS', title: 'ESC 2026 heart-failure guideline: what changed' },
      { code: 'CS', title: 'AF found on a home BP check: next steps' },
      { code: 'DV', title: 'TAVR in India: what is here, what is next' },
      { code: 'PO', title: 'IHCI and 75/25 in 60 seconds' },
      { code: 'CF', title: 'Doctor to Doctor: what I took from the conference' },
    ],
  },
  {
    week: 'Week 4',
    items: [
      { code: 'RS', title: 'Lp(a) after the HORIZON analyses' },
      { code: 'CS', title: 'Spot the ECG finding, part two' },
      { code: 'AI', title: 'Remote AI-ECG reads in Indian clinics' },
      { code: 'DV', title: 'Intravascular lithotripsy in 60 seconds' },
      { code: 'CS', title: 'CME Live: this month’s webinar teaser' },
    ],
  },
];

export const SAMPLE_STORYBOARD: StoryboardBeat[] = [
  {
    timecode: '0–3s',
    visual: 'Split screen: an echo clip and a ticking timer.',
    audioAndCopy: 'Hook on screen: “Could you tell which echo report the AI wrote?”',
  },
  {
    timecode: '3–12s',
    visual: 'Animation: 1,200 echocardiograms, randomised into two groups.',
    audioAndCopy:
      'Voiceover: “In a randomised trial, AI-drafted reports matched human drafts on accuracy.” Preliminary findings tag.',
  },
  {
    timecode: '12–30s',
    visual: 'Two timers race: 8.5 minutes against 4.6.',
    audioAndCopy:
      '“Cardiologists finished review in 4.6 minutes, not 8.5. About half of all drafts, AI or human, still needed substantial changes.”',
  },
  {
    timecode: '30–40s',
    visual: 'A cardiologist to camera, in clinic.',
    audioAndCopy: '“AI drafts. The cardiologist decides.”',
  },
  {
    timecode: '40–45s',
    visual: 'End card with the citation and a CME invitation.',
    audioAndCopy:
      '“Source: AHA Scientific Sessions 2026, AI ECHO INSIGHT. Join our monthly CME. Register in the form below.”',
  },
];

export const PRODUCTION_STEPS: ProductionStep[] = [
  {
    title: 'Shoot',
    description:
      'One batch shoot day a month with cardiologist contributors. The clips cover Doctor to Doctor, case challenges and webinar content.',
  },
  {
    title: 'Animate',
    description:
      '2D motion graphics and simple anatomy animation for pearls and guideline videos, built from reusable templates so every episode looks consistent.',
  },
  {
    title: 'Edit',
    description:
      'Vertical 9:16 first. Burned-in captions for sound-off viewing, a hook in the first three seconds and a clean clinical palette.',
  },
  {
    title: 'Package',
    description:
      'Thumbnails, 4:5 and 1:1 cut-downs for the feed, an end card with references and a disclaimer, and Hindi or regional subtitles on request.',
  },
];

export const WORKFLOW_STAGES: WorkflowStage[] = [
  {
    timing: 'Week 1',
    title: 'Plan',
    description: 'A topic calendar for 20 videos, built from a weekly news scan.',
  },
  {
    timing: 'Week 1',
    title: 'Script',
    description: 'Scripts and references go to the client’s medical team.',
  },
  {
    timing: 'Weeks 2–3',
    title: 'Produce',
    description: 'One batch shoot, with animation and editing in parallel.',
  },
  {
    timing: 'Week 3',
    title: 'Approve',
    description: 'Client sign-off on final cuts. We ask for a 48-hour turnaround.',
  },
  {
    timing: 'Ongoing',
    title: 'Publish',
    description: 'About five posts a week. The best performers feed the ads.',
  },
];

export const BUDGET_LINE_ITEMS: BudgetLineItem[] = [
  {
    item: 'Lead generation campaign',
    monthlyFigure: '₹35,000–45,000 ad budget',
    deliverable: 'Estimated CPL ₹75–150; estimated 250–600 leads a month',
    category: 'ad',
  },
  {
    item: 'Brand awareness campaign',
    monthlyFigure: '₹300–400 a day (₹9,000–12,000 over 30 days)',
    deliverable: 'Brand visibility, reach and awareness across India',
    category: 'ad',
  },
  {
    item: 'Video production, editing and posting',
    monthlyFigure: '₹45,000',
    deliverable: '20 videos a month (₹2,250 per video)',
    category: 'agency',
  },
  {
    item: 'Ad management fee',
    monthlyFigure: '₹35,000',
    deliverable: 'Management of both Meta campaigns',
    category: 'agency',
  },
];

export const PRICING_FIXED = {
  videoProduction: 45000,
  adManagement: 35000,
  agencyTotal: 80000,
  videosPerMonth: 20,
  perVideoCost: 2250,
  awarenessMinDaily: 300,
  awarenessMaxDaily: 400,
  leadGenMinMonthly: 35000,
  leadGenMaxMonthly: 45000,
};

export const ROADMAP_90_DAYS: RoadmapMonth[] = [
  {
    month: 'Month 1',
    phase: 'Launch',
    points: [
      'Agree brand and review rules',
      'Publish the first 20 videos',
      'Open both campaigns and test three audience clusters',
    ],
  },
  {
    month: 'Month 2',
    phase: 'Optimise',
    points: [
      'Back the series doctors finish and save',
      'Retarget engaged viewers with the CME offer',
      'Run the first CME webinar',
    ],
  },
  {
    month: 'Month 3',
    phase: 'Scale',
    points: [
      'Shift budget to the best audiences and cities',
      'Replace creative that is slowing',
      'Deliver a 90-day review and plan',
    ],
  },
];

export const NEXT_STEPS: NextStepItem[] = [
  {
    number: '01',
    text: 'Confirm the product category and share the client’s brand and compliance guidelines.',
  },
  {
    number: '02',
    text: 'Introduce us to the medical and regulatory reviewers who will sign off on content.',
  },
  {
    number: '03',
    text: 'Share the doctor database, or agree how to build one, for audience matching.',
  },
  {
    number: '04',
    text: 'Approve the six content buckets and the first month’s calendar. Production starts the same week.',
  },
];
