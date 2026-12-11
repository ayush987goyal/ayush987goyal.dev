import commitsSnapshot from './commits-snapshot.json';

/**
 * Data for the "One day in Bengaluru" home page.
 * - Side-project commit histogram: refreshed from GitHub via `scripts/refresh-commits.mjs`.
 * - Cubing data: verified against the WCA API for 2014GOYA01 (results + competitions endpoints).
 */

export const COMMIT_HOURS: number[] = commitsSnapshot.hours;
export const COMMIT_TOTAL: number = commitsSnapshot.total;
export const OFF_CLOCK_PCT: number = commitsSnapshot.offClockPct;
export const COMMIT_BY_HOUR_REPOS: Record<string, string[]> = commitsSnapshot.byHourRepos;
export const COMMITS_UPDATED_AT: string = commitsSnapshot.generatedAt;

export interface CaseStudyLink {
  label: string;
  url: string;
}

export interface WorkCaseStudy {
  role: string;
  orgScope: string;
  problem: string;
  built: string[];
  impact: string[];
  links: CaseStudyLink[];
}

export interface WorkCard {
  id: string;
  big: string;
  title: string;
  body: string;
  meta: string;
  caseStudy: WorkCaseStudy;
}

export const WORK_CARDS: WorkCard[] = [
  {
    id: 'bedrock-mcp',
    big: '0.37→0.71',
    title: 'Bedrock Data Automation & MCP',
    body: 'Drove GA; built the eval loop across 3 LLM families; authored two official AWSLabs MCP servers.',
    meta: '2024–25 · extraction F1',
    caseStudy: {
      role: 'Cross-team Technical Lead · Amazon Bedrock (AWS)',
      orgScope: '10–25 engineers · Multimodal GenAI & Agent Tooling',
      problem:
        'Enterprise teams needed schema-driven extraction across unstructured documents, images, audio, and video—plus a standardized way for coding and chat agents to invoke multimodal pipelines.',
      built: [
        'Drove the GA launch of Amazon Bedrock Data Automation, building the console, blueprint optimization workflow, and prompt evaluation framework across 3 LLM families (Claude, Amazon Nova, LVT5).',
        'Original author of two official AWSLabs Model Context Protocol (MCP) servers in awslabs/mcp—for Bedrock Data Automation (#472) and Amazon Rekognition (#612)—spanning 8+ API operations and 6+ industry workflows.',
        'Co-authored the official AWS Machine Learning Blog walkthrough pairing Amazon Q Developer with Bedrock Data Automation via MCP.',
      ],
      impact: [
        'Lifted multimodal extraction accuracy (F1) from 0.37 → 0.71 across 3 LLM families.',
        'Delivered GA multimodal extraction platform and two official AWSLabs MCP servers (since consolidated into AWS’s unified API MCP server).',
      ],
      links: [
        {
          label: 'AWS Machine Learning Blog (Aug 2025)',
          url: 'https://aws.amazon.com/blogs/machine-learning/whiteboard-to-cloud-in-minutes-using-amazon-q-amazon-bedrock-data-automation-and-model-context-protocol/',
        },
        {
          label: 'awslabs/mcp PR #472 (Bedrock)',
          url: 'https://github.com/awslabs/mcp/pull/472',
        },
        {
          label: 'awslabs/mcp PR #612 (Rekognition)',
          url: 'https://github.com/awslabs/mcp/pull/612',
        },
      ],
    },
  },
  {
    id: 'rekognition-liveness',
    big: '−40%',
    title: 'Rekognition Face Liveness',
    body: 'Real-time spoof & deepfake detection across AI, Security & Amplify; Triton inference; org-standard fairness evals.',
    meta: '2021–23 · inference latency · 2× AWS awards',
    caseStudy: {
      role: 'End-to-End Technical Lead · Amazon Rekognition (AWS)',
      orgScope: 'Cross-org delivery across AI, Security, and AWS Amplify',
      problem:
        'Real-time biometric liveness checks must defeat photo, replay, and deepfake spoofs under tight latency budgets—without degrading accuracy across lighting conditions or demographic groups.',
      built: [
        'Led end-to-end delivery spanning browser capture, the @aws-amplify/ui-react-liveness React SDK, and real-time streaming infrastructure.',
        'Integrated NVIDIA Triton Inference Server into the Liveness ML pipeline for low-latency production scoring.',
        'Built the demographic fairness evaluation framework used to benchmark and gate ML model selection.',
      ],
      impact: [
        'Reduced ML inference latency by 40% (Light challenge) and 22% (NoLight).',
        'Fairness evaluation framework adopted as the org-wide standard for ML model selection.',
        'Awarded the 2023 AWS AIML Town Hall Award (Invent & Simplify in CV) and 2023 AWS re:Invent Computer Vision Award.',
      ],
      links: [
        {
          label: '11 Merged PRs in aws-amplify/amplify-ui',
          url: 'https://github.com/aws-amplify/amplify-ui/pulls?q=is%3Apr+author%3Aayush987goyal+is%3Amerged',
        },
      ],
    },
  },
  {
    id: 'q-business-plugins',
    big: '100+',
    title: 'Q Business Custom Plugins',
    body: 'Managed enterprise AI agent plugin architecture, API design, and distributed dev stacks across 3 orgs.',
    meta: '2023–24 · developers enabled',
    caseStudy: {
      role: 'Technical Lead · Amazon Q Business (AWS)',
      orgScope: 'Cross-org architecture across Q Business, Bedrock Agents & AI CV Services',
      problem:
        'Enterprise customers needed Amazon Q Business to execute authenticated actions against external APIs from chat, while 100+ developers across three orgs needed isolated stacks to test distributed changes concurrently.',
      built: [
        'Owned API design and plugin execution architecture for managed enterprise AI agent Custom Plugins.',
        'Coordinated contracts, auth boundaries, and rollout across Q Business, Bedrock Agents, and AI CV Services orgs.',
        'Built distributed CI/CD pipelines and per-developer AWS deployment stacks that unblocked integration testing ahead of GA.',
      ],
      impact: [
        'Enabled 100+ engineers with isolated personal stacks for end-to-end development and testing.',
        'Unblocked the Amazon Q Business GA launch for enterprise action plugins.',
      ],
      links: [
        {
          label: 'GitHub (@ayush987goyal)',
          url: 'https://github.com/ayush987goyal',
        },
      ],
    },
  },
  {
    id: 'upstream-oss',
    big: '92',
    title: 'Merged Upstream PRs & CDK',
    body: '46 in AWS CDK (Lambda URLs, WebSockets, CloudFront), plus react-use, Amplify UI, Vue core, and 2 CDK v2 constructs.',
    meta: 'AWS CDK · Construct Hub · react-use',
    caseStudy: {
      role: 'Open Source Contributor & AWS CDK Construct Author',
      orgScope: '92 merged external PRs across AWS, React, and Vue ecosystems',
      problem:
        'Building production platforms exposes gaps in IaC primitives and UI hook libraries—shipping clean upstream fixes and reusable constructs compounds across every downstream team.',
      built: [
        'AWS CDK (46 merged PRs): shipped Lambda Function URLs (#19817), API Gateway v2 WebSocket APIs (#13031), CloudFront Response Headers Policy (#17359), Route 53 Cross-Account DNS (#12680), and StepFunctions EcsRunTask revisions (#12436).',
        'Construct Hub: authored and maintain verdaccio-service-construct and umami-analytics-construct (migrated to AWS CDK v2 with npm OIDC Trusted Publishing).',
        'Frontend OSS: authored useCookie, useMethods, useError, and custom useLocalStorage serializers in streamich/react-use (★44k), plus contributions to aws-amplify/amplify-ui, cdklabs/cdk-monitoring-constructs, and vuejs/core.',
      ],
      impact: [
        '92 merged external PRs across major open-source developer tools and UI frameworks.',
        'Featured contributor in AWS DevOps Blog — CDK Corner (Feb 2021).',
      ],
      links: [
        {
          label: 'Essay: Designing AWS CDK constructs',
          url: '/writing/aws-cdk-constructs-that-hold-up',
        },
        {
          label: '46 Merged AWS CDK PRs',
          url: 'https://github.com/aws/aws-cdk/pulls?q=is%3Apr+author%3Aayush987goyal+is%3Amerged',
        },
        {
          label: 'Lambda Function URLs (#19817)',
          url: 'https://github.com/aws/aws-cdk/pull/19817',
        },
        {
          label: 'verdaccio-service-construct',
          url: 'https://constructs.dev/packages/verdaccio-service-construct',
        },
        {
          label: 'umami-analytics-construct',
          url: 'https://constructs.dev/packages/umami-analytics-construct',
        },
        {
          label: 'streamich/react-use PRs',
          url: 'https://github.com/streamich/react-use/pulls?q=is%3Apr+author%3Aayush987goyal+is%3Amerged',
        },
        {
          label: 'All 92 External PRs',
          url: 'https://github.com/search?q=author%3Aayush987goyal+type%3Apr+is%3Amerged+-user%3Aayush987goyal&type=pullrequests',
        },
      ],
    },
  },
];

export const PATH = [
  { when: '2026 – now', where: 'Google', what: 'Staff Software Engineer · Bengaluru' },
  {
    when: '2019 – 26',
    where: 'Amazon & AWS',
    what: 'FEE II → Senior SDE · Bedrock, Q, Rekognition, Pharmacy · 2× AWS Awards',
  },
  {
    when: '2016 – 19',
    where: 'Goldman Sachs · Citi',
    what: 'Trade compliance lead · C++ equities pricing · Citi Excellence Award',
  },
  {
    when: '2012 – 16',
    where: 'IIT Roorkee',
    what: 'B.Tech. Chemical Eng. · 2nd of 110 (9.3) · Windsor & NCL research',
  },
];

type Medal = ['s' | 'b', string];

export interface Competition {
  short: string;
  year: string;
  name: string;
  city: string;
  date: string;
  medals: Medal[];
}

export const COMPETITIONS: Competition[] = [
  {
    short: 'DEL',
    year: '’14',
    name: 'Delhi Open 2014',
    city: 'New Delhi',
    date: '2014-02-28',
    medals: [['s', 'FMC silver · 38 moves']],
  },
  {
    short: 'IITR',
    year: '’14',
    name: 'IIT Roorkee Open 2014',
    city: 'Haridwar',
    date: '2014-03-21',
    medals: [
      ['s', '3BLD silver · 2:24.70'],
      ['b', '2×2 bronze · 3.98'],
      ['b', '4×4 bronze · 1:02.98'],
      ['b', '5×5 bronze · 2:14.19'],
      ['b', 'Pyraminx bronze · 8.53'],
    ],
  },
  {
    short: 'NCR',
    year: '’14',
    name: 'National Cubing Region Open 2014',
    city: 'New Delhi',
    date: '2014-05-31',
    medals: [['s', '3BLD silver · 2:59.96']],
  },
  { short: 'NCR', year: '’15', name: 'National Cubing Region Open 2015', city: 'New Delhi', date: '2015-04-11', medals: [] },
  { short: 'NATS', year: '’16', name: 'Indian Nationals 2016', city: 'New Delhi', date: '2016-03-25', medals: [] },
  {
    short: 'PUNE',
    year: '’16',
    name: 'Rubik’s Cube Pune Open 2016',
    city: 'Pune',
    date: '2016-10-15',
    medals: [
      ['b', '4×4 bronze · 49.43'],
      ['b', '5×5 bronze · 1:51.26'],
    ],
  },
  { short: 'NATS', year: '’17', name: 'Indian Nationals 2017', city: 'Pune', date: '2017-05-12', medals: [] },
  {
    short: 'CER',
    year: '’17',
    name: 'Cerulean 2017',
    city: 'Pune',
    date: '2017-08-20',
    medals: [['s', '4×4 silver · 41.91']],
  },
];

export interface Scorecard {
  comp: string;
  event: string;
  attempts: string[];
  best: number;
  foot: string;
  place: string;
}

export const SCORECARDS: Scorecard[] = [
  {
    comp: 'IIT ROORKEE OPEN ’14',
    event: '3×3 Blindfolded · Final',
    attempts: ['2:24.70', 'DNF', '3:02.28'],
    best: 0,
    foot: 'best of 3',
    place: '2nd',
  },
  {
    comp: 'CERULEAN ’17 · PUNE',
    event: '4×4×4 Cube · Final',
    attempts: ['54.72', '47.32', '44.81', '41.91', '52.30'],
    best: 3,
    foot: 'avg 48.14 · PB',
    place: '2nd',
  },
];
