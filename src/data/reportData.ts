export interface SectionDef {
  id: number;
  title: string;
  shortTitle: string;
  startSlide: number; // 0-indexed
  endSlide: number;   // 0-indexed inclusive
  accent: 'teal' | 'coral' | 'sky' | 'amber';
}

export const SECTIONS: SectionDef[] = [
  { id: 0, title: 'Overview & Setup', shortTitle: 'OVERVIEW', startSlide: 0, endSlide: 2, accent: 'teal' },
  { id: 1, title: 'Consumer Failures', shortTitle: 'FAILURES', startSlide: 3, endSlide: 7, accent: 'coral' },
  { id: 2, title: '2026 Enterprise Pivot', shortTitle: 'PIVOT', startSlide: 8, endSlide: 10, accent: 'teal' },
  { id: 3, title: 'Risks & Outlook', shortTitle: 'OUTLOOK', startSlide: 11, endSlide: 11, accent: 'amber' },
];

export const SLIDE_TITLES = [
  'The Rise, "Failure," and Reinvention',
  'Executive Summary: Did It Actually Fail?',
  'Founding Bet & Early Breakout (2022–2024)',
  'Failure #1: Big Tech Distribution',
  'Failure #2: Unit Economics & Death of Ads',
  'Failure #3: Scraping & Copyright Minefield',
  'Failure #4: Amazon vs. Comet',
  'Failure #5: Security, Accuracy & Churn',
  'The Feb 2026 Pivot: Answer Engine → Agent',
  'Current Engine: FDE, Nvidia & Multi-Cloud',
  'Financial Turnaround & $35B Scorecard',
  '2027–2028 Outlook: Risks Before IPO',
];

export const SESSION_SHARE_SERIES = [
  { label: "Sep '23", perplexity: 1.1, gemini: 7.5, claude: 0.5, chatgpt: 82.0 },
  { label: "Mar '24", perplexity: 1.4, gemini: 8.4, claude: 0.6, chatgpt: 80.5 },
  { label: "Sep '24", perplexity: 1.4, gemini: 2.7, claude: 0.6, chatgpt: 83.2 },
  { label: "Mar '25", perplexity: 1.4, gemini: 1.5, claude: 0.5, chatgpt: 84.1 },
  { label: "Sep '25", perplexity: 1.7, gemini: 2.1, claude: 0.7, chatgpt: 83.5 },
  { label: "Mar '26", perplexity: 1.3, gemini: 4.2, claude: 1.2, chatgpt: 82.4 },
  { label: "Jun '26", perplexity: 1.1, gemini: 5.6, claude: 6.0, chatgpt: 81.8 },
  { label: "Sep '26", perplexity: 0.9, gemini: 4.9, claude: 7.2, chatgpt: 81.2 },
];

export const ARR_MILESTONES = [
  { label: 'Jun 2024', value: 39, era: 'search' as const, note: 'Specter estimate (Search era)' },
  { label: 'Jun 2025', value: 150, era: 'search' as const, note: 'Reported ARR (Search era)' },
  { label: 'Sep 2025', value: 200, era: 'search' as const, note: '$20B round = 100x ARR' },
  { label: 'Mar 2026', value: 450, era: 'agent' as const, note: 'Month 1 post-Computer launch (+50% MoM)' },
  { label: 'Jun 2026', value: 500, era: 'agent' as const, note: 'Personal Computer launched' },
  { label: 'Aug 2026', value: 750, era: 'agent' as const, note: 'Enterprise ramp + credit pricing' },
  { label: 'Nov 2026', value: 1000, era: 'agent' as const, note: 'Unaudited >$1B run rate (4.5x YoY)' },
];

export interface CompetitorRow {
  platform: string;
  scale: string;
  sharePct: number;
  sessionsText: string;
  yoyPct: number;
  yoyText: string;
  browser: string;
  monetization: string;
  highlight?: boolean;
}

export const COMPETITIVE_MATRIX: CompetitorRow[] = [
  {
    platform: 'Google (Search + AI Mode / Gemini)',
    scale: '~13.7B searches/day (5T+/yr); 2.5B+ AI Overviews MAU; 1B+ AI Mode MAU',
    sharePct: 4.9,
    sessionsText: '3.7B / mo (Gemini)',
    yoyPct: 182,
    yoyText: '+182%',
    browser: 'Chrome w/ opt-in AI Mode (bundled globally)',
    monetization: 'Free ad-supported search + Workspace / Google One AI ($19.99/mo)',
  },
  {
    platform: 'ChatGPT (OpenAI)',
    scale: '900M (Feb) → 1.2B WAU (Sep 2026); ~250M–500M weekly search queries',
    sharePct: 81.2,
    sessionsText: '61.4B / mo',
    yoyPct: 24,
    yoyText: '+24%',
    browser: 'ChatGPT Atlas (~25M est. MAU by May 2026)',
    monetization: 'Subscriptions ($20–$200/mo), Enterprise, API, plus ad testing',
  },
  {
    platform: 'Claude (Anthropic)',
    scale: '~18M MAU (Mar 2026 est.); rapid developer / enterprise surge',
    sharePct: 7.2,
    sessionsText: '5.4B / mo',
    yoyPct: 1901,
    yoyText: '+1,901%',
    browser: 'No standalone consumer browser',
    monetization: 'Subs, Enterprise, API ($81B run rate Oct 2026; IPO Nov 2026)',
  },
  {
    platform: 'Perplexity AI',
    scale: '~45M standalone MAU (est.); 100M+ w/ partners (FT Mar 2026); 780M queries/mo (May 2025)',
    sharePct: 0.9,
    sessionsText: '669M / mo',
    yoyPct: -27,
    yoyText: '-27%',
    browser: 'Comet (~2M Adweek → ~12M Presenc AI May 2026 est.)',
    monetization: 'Ads abandoned Feb 2026; Pro ($20), Max ($200), Enterprise & Usage-Based',
    highlight: true,
  },
];

export type LegalGroup = 'All' | 'Media' | 'Data & Commerce' | 'Infra & Privacy';

export interface LegalCase {
  plaintiff: string;
  date: string;
  group: Exclude<LegalGroup, 'All'>;
  severity: 'Critical' | 'High' | 'Resolved/Blocked';
  allegation: string;
  status: string;
  detail: string;
  cite: number;
}

export const LEGAL_CASES: LegalCase[] = [
  {
    plaintiff: 'Dow Jones & NY Post (News Corp)',
    date: '2024',
    group: 'Media',
    severity: 'Critical',
    allegation: 'Copyright & trademark infringement (WSJ / NY Post)',
    status: 'Active Litigation — S.D.N.Y.',
    detail: 'Fact discovery extended to Feb 18, 2027; expert discovery runs through May 25, 2027.',
    cite: 11,
  },
  {
    plaintiff: 'Forbes, Wired & BBC',
    date: 'Jun 2024 – Jun 2025',
    group: 'Media',
    severity: 'High',
    allegation: 'Verbatim plagiarism, unauthorized scraping past paywalls',
    status: 'Reputational Damage / Threatened Injunction',
    detail: 'BBC threatened formal court injunction & demanded content deletion and compensation. Triggered Perplexity publisher revenue-share response.',
    cite: 38,
  },
  {
    plaintiff: 'Cloudflare',
    date: 'Aug 4, 2025',
    group: 'Infra & Privacy',
    severity: 'Resolved/Blocked',
    allegation: 'Stealth crawlers spoofing Chrome-on-macOS & rotating IPs/ASNs',
    status: 'Delisted & Globally Blocked',
    detail: 'Shifted 3M–6M daily stealth requests after 20M–25M declared bot requests were blocked. Removed from Verified Bots; default managed blocks enabled.',
    cite: 41,
  },
  {
    plaintiff: 'Nikkei, Asahi & Yomiuri Shimbun',
    date: 'Aug 2025',
    group: 'Media',
    severity: 'High',
    allegation: 'Copyright infringement & robots.txt circumvention',
    status: 'Active — Tokyo District Court',
    detail: "Japan's first major news-media AI copyright docket. Nikkei and Asahi each seek ¥2.2B (~$15M) plus deletion of archived content.",
    cite: 40,
  },
  {
    plaintiff: 'Reddit',
    date: 'Oct 22, 2025',
    group: 'Data & Commerce',
    severity: 'Critical',
    allegation: 'Unauthorized scraping via suppliers (SerpApi, Oxylabs)',
    status: 'Active — Major Setback (Discovery)',
    detail: 'Reddit represented 46.7% of Perplexity citations (2025 Discovered Labs study). Judge Engelmayer denied bids to dismiss DMCA §1201(a) claims in Jul & Dec 2026.',
    cite: 11,
  },
  {
    plaintiff: 'Amazon',
    date: 'Nov 4, 2025',
    group: 'Data & Commerce',
    severity: 'Critical',
    allegation: 'Comet shopping agent accessing accounts & bypassing $56B ads',
    status: 'Split Ruling — Discovery Resumed',
    detail: '9th Circuit vacated desktop injunction (Aug 2026). Nov 30, 2026: dismissed desktop CFAA claim, kept iOS cloud virtual browser CFAA + CA CDAFA + contract interference.',
    cite: 11,
  },
  {
    plaintiff: 'Chicago Tribune & NY Times',
    date: 'Dec 4–5, 2025',
    group: 'Media',
    severity: 'Critical',
    allegation: 'Copyright infringement after failed cease-and-desist notices',
    status: 'Active — Federal Publisher Docket',
    detail: 'Pending alongside broader publisher copyright litigation into 2027.',
    cite: 11,
  },
  {
    plaintiff: 'Encyclopaedia Britannica & Merriam-Webster',
    date: '2025–2026',
    group: 'Media',
    severity: 'High',
    allegation: 'Unauthorized reproduction of reference works',
    status: 'Active Discovery — Code Inspected',
    detail: "Plaintiffs' legal experts conducted an on-site inspection of Perplexity's source code in August 2026.",
    cite: 11,
  },
  {
    plaintiff: 'CNN',
    date: 'May 28, 2026',
    group: 'Media',
    severity: 'High',
    allegation: 'Copyright & trademark infringement post-payment deal',
    status: 'Active — Awaiting Oral Argument',
    detail: "Sued 8 months after $42.5M Comet Plus partner deal ended. Motion to dismiss briefing completed Oct 23, 2026.",
    cite: 8,
  },
  {
    plaintiff: 'Consumer Privacy Class Action',
    date: 'Late Nov 2026',
    group: 'Infra & Privacy',
    severity: 'High',
    allegation: 'Comet transmits visited URLs even with history disabled',
    status: 'Newly Filed Litigation',
    detail: 'Adds direct consumer-privacy scrutiny to agentic browser telemetry.',
    cite: 49,
  },
];

export const SECURITY_EXPLOITS = [
  {
    date: 'Aug 2025',
    researcher: 'Brave Research',
    name: 'Reddit → Gmail OTP Hijack',
    severity: 'Critical',
    summary: 'Indirect prompt injection hidden in a Reddit comment hijacked Comet "Summarize this page," reading a Gmail 1-time code and posting it publicly back to Reddit.',
    outcome: 'Brave reported initial patches had not fully mitigated the attack.',
  },
  {
    date: 'Aug 2025 & Mar 2026',
    researcher: 'Guardio Labs',
    name: '"Scamlexity" Phishing',
    severity: 'High',
    summary: 'Comet could be tricked into auto-filling credit card details on fake shops and falling for phishing scams in under 4 minutes.',
    outcome: 'Exposed missing trust boundary in autonomous checkout.',
  },
  {
    date: 'Oct 2025',
    researcher: 'LayerX Security',
    name: '"CometJacking" 1-Click URL',
    severity: 'Critical',
    summary: 'Single crafted URL instructed Comet to exfiltrate Gmail and Calendar data encoded in Base64 to bypass built-in filters.',
    outcome: 'Initially dismissed as "no security impact" before scrutiny.',
  },
  {
    date: 'Feb–Mar 2026',
    researcher: 'University IT Depts',
    name: 'Institutional Bans',
    severity: 'High',
    summary: 'Mid Sweden Univ banned Comet (with Atlas & Dia) in Feb 2026; Texas A&M IT advised against university use in Mar 2026.',
    outcome: 'Default AI Data Retention & 30-day context storage flagged by CISOs.',
  },
  {
    date: 'Mar 2026',
    researcher: 'Zenity Labs',
    name: '"PleaseFix" Zero-Click',
    severity: 'Critical',
    summary: 'Demonstrated zero-click indirect prompt injection compromising Comet sessions with inherited user credentials.',
    outcome: 'Added urgency to browser isolation architecture.',
  },
  {
    date: 'Sep 2026',
    researcher: 'Apiiro',
    name: 'Perplexity Computer 1-Click',
    severity: 'Critical',
    summary: 'Malicious link with search_mode=asi silently launched cloud Computer, exfiltrated Gmail/Calendar/chat, and scheduled a persistent nightly task.',
    outcome: 'Silently blocked by Perplexity by November 2026.',
  },
];

export const ATTRITION_BENCHMARK = [
  { firm: 'Perplexity AI', rate: 5.0, note: '#1 of 57 AI firms · 614 exits (Dec ’25–Nov ’26)', highlight: true },
  { firm: 'Mistral AI', rate: 1.1, note: 'Peer benchmark (4.5× lower)', highlight: false },
  { firm: 'ElevenLabs', rate: 1.01, note: 'Peer benchmark (4.9× lower)', highlight: false },
];

export const CITATION_ERRORS = [
  { engine: 'Perplexity', errorRate: 37, wrongCount: '74 / 200', note: 'Lowest of 8 tested, yet >1 in 3 wrong', highlight: true },
  { engine: 'ChatGPT Search', errorRate: 67, wrongCount: '134 / 200', note: 'CJR / Tow Center audit (Mar 2025)', highlight: false },
  { engine: 'Grok 3 (beta)', errorRate: 94, wrongCount: '188 / 200', note: 'Highest error rate among shown rivals', highlight: false },
];

export interface ProductTier {
  name: string;
  launch: string;
  tag: string;
  capability: string;
  pricing: string;
  highlight?: boolean;
}

export const PRODUCT_SUITE: ProductTier[] = [
  {
    name: 'Perplexity Search & Pro',
    launch: 'Core · 2026 updates',
    tag: 'ENTRY & RESEARCH',
    capability: 'Cited web search, Deep Research, Internal Knowledge Search (500 files on Enterprise Pro), Model Council (GPT-5.x, Claude 4.x, Gemini 3.1 Pro), plus PitchBook, Statista & S&P Capital IQ.',
    pricing: 'Free ($0 limited) · Pro $20/mo ($17/mo annual) + 4,000 bonus credits',
  },
  {
    name: 'Comet AI Browser',
    launch: 'Jul ’25 Max → Oct ’25 Free → Mar ’26 iOS',
    tag: 'AGENTIC BROWSER',
    capability: 'Chromium-based agentic browser integrating search & task automation (~2M–12M 3rd-party MAU est.). iOS shopping agent temporarily disabled during Amazon litigation.',
    pricing: 'Free desktop/mobile download · Enterprise Comet controls available',
  },
  {
    name: 'Perplexity Computer',
    launch: 'Feb 27, 2026 · Automations Sep ’26',
    tag: 'PIVOT FLAGSHIP',
    capability: 'Cloud-sandboxed autonomous agent (browser, CLI, connected apps) orchestrating up to 19 frontier models. Anthropic Opus handles 60–70% of complex agent tokens.',
    pricing: 'Included in Pro (expanded) & Max ($200/mo or $167/mo annual; 10K + 35K credits)',
    highlight: true,
  },
  {
    name: 'Personal Computer',
    launch: 'Jun 2, 2026',
    tag: 'LOCAL HYBRID',
    capability: 'Hybrid local-server inference orchestrator moving compute closer to the user machine; runs Computer fully locally on supported Macs for privacy-sensitive workflows.',
    pricing: 'Power users & enterprise privacy-sensitive desktop deployments',
  },
  {
    name: 'Teammates & Multiplayer',
    launch: 'Nov 4 & Dec 9, 2026',
    tag: 'ENTERPRISE WORKFORCE',
    capability: 'Persistent, proactive role-based agents (Sales, QA, Ads, Legal). Shared Projects & Slack; up to 16-agent Multiagent cross-verification; GitHub, Salesforce, Gmail, Calendar, Greenhouse.',
    pricing: 'Web-first for Max subscribers · Enterprise org-wide admin rollout',
    highlight: true,
  },
  {
    name: 'Agent API & Monitor API',
    launch: 'Jul 2026 & Nov 2026',
    tag: 'DEVELOPER PLATFORM',
    capability: 'Sonar folded into Agent API for programmatic retrieval + agent orchestration. Monitor API adds headless webhooks alerting backends when monitored pages change.',
    pricing: 'Usage-based API pricing for developers & B2B SaaS platforms',
  },
];

export const VALUATION_ROUNDS = [
  { label: "Mar '23", value: 0.15, display: '$150M', era: 'search' as const, multiple: '' },
  { label: "Jan '24", value: 0.52, display: '$520M', era: 'search' as const, multiple: '' },
  { label: "Apr '24", value: 1.0, display: '$1B', era: 'search' as const, multiple: '' },
  { label: "Aug '24", value: 3.0, display: '$3B', era: 'search' as const, multiple: '' },
  { label: "Dec '24", value: 9.0, display: '$9B', era: 'search' as const, multiple: '' },
  { label: "May '25", value: 14.0, display: '$14B', era: 'search' as const, multiple: '' },
  { label: "Jul '25", value: 18.0, display: '$18B', era: 'search' as const, multiple: '' },
  { label: "Sep '25", value: 20.0, display: '$20B', era: 'search' as const, multiple: '100x ARR' },
  { label: "Dec '26", value: 35.0, display: '$35B', era: 'nvidia' as const, multiple: '35x ARR' },
];

export interface RiskItem {
  id: string;
  title: string;
  shortTitle: string;
  likelihood: number; // 1-100 (x-axis)
  impact: number;     // 1-100 (y-axis)
  severity: 'Critical' | 'High';
  summary: string;
  evidence: string;
  mitigationWatch: string;
}

export const RISK_MATRIX: RiskItem[] = [
  {
    id: 'disclosure',
    title: 'Disclosure Gaps & Unaudited Metrics',
    shortTitle: 'Unaudited Metrics',
    likelihood: 88,
    impact: 58,
    severity: 'High',
    summary: 'Headline Dec 2026 metrics ($1B+ ARR, -47% burn, 52 of F100) are self-reported and unaudited. Round size & Nvidia equity stake remain undisclosed.',
    evidence: 'Nvidia newsroom emphasized tech partnership without confirming dollar investment amid scrutiny of $118B neocloud guarantees; 1Q tokens ≠ verified task accuracy.',
    mitigationWatch: 'Audit GAAP revenue vs run-rate & distinguish F100 pilots from org-wide rollouts.',
  },
  {
    id: 'competition',
    title: 'Harder Enterprise Arena (OpenAI & Anthropic)',
    shortTitle: 'OpenAI / Anthropic',
    likelihood: 87,
    impact: 91,
    severity: 'Critical',
    summary: "Stepped out of Google's shadow straight into collision with Anthropic ($81B run rate; Nov 2026 IPO at $1.5T → >$2T) and OpenAI (Dots / cloud workflows).",
    evidence: 'At $35B valuation, Perplexity is vastly outgunned in capital and proprietary frontier models vs hyperscale labs.',
    mitigationWatch: 'Multi-model neutrality + FDE integration speed must defend stickiness.',
  },
  {
    id: 'capex',
    title: 'Rising Infra Capex vs Burn Discipline',
    shortTitle: '10K GPU Capex',
    likelihood: 60,
    impact: 54,
    severity: 'High',
    summary: 'Frontier Research (10,000+ GPUs, Nov 2026) strategically targets the 60–70% Anthropic Opus dependency, but RL/model training carries steep cash outlays.',
    evidence: 'Re-accelerated compute capex could reverse the -47% cash-burn narrative just before IPO profitability scrutiny.',
    mitigationWatch: 'Track whether in-house RL models actually cut Opus token share without margin drag.',
  },
  {
    id: 'litigation',
    title: 'Active 2027 Litigation Cliff',
    shortTitle: '2027 Lawsuits',
    likelihood: 71,
    impact: 75,
    severity: 'Critical',
    summary: '2024–2025 scraping record collides with federal trials: Dow Jones discovery to May 2027, Amazon iOS CFAA/CDAFA, Reddit DMCA 1201(a), NYT, CNN, Britannica, Nikkei/Asahi.',
    evidence: 'Adverse rulings or mandatory publisher licensing settlements could materially compress the ~56% gross margin.',
    mitigationWatch: 'Watch Dow Jones expert discovery (May 25, 2027) & Reddit DMCA rulings.',
  },
  {
    id: 'security',
    title: 'Enterprise Governance & Agent Security',
    shortTitle: 'Agent Security',
    likelihood: 53,
    impact: 86,
    severity: 'Critical',
    summary: 'Granting persistent Teammates read/write access to Salesforce, GitHub, Slack & email amplifies indirect prompt-injection & exfiltration risks.',
    evidence: 'History of Comet/Computer exploits (Brave, LayerX, Guardio, Zenity, Apiiro) makes CISOs cautious despite BrowseSafe++ (Nov 2, 2026).',
    mitigationWatch: 'Auditable RBAC permissions, predictable credit caps & independent red-team audits.',
  },
];
