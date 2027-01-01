import type { ImageMetadata } from 'astro';
import tfmScoreShot from '../assets/apps/tfm-score.webp';
import dumbCharadesShot from '../assets/apps/dumb-charades.webp';
import judgementShot from '../assets/apps/judgement.webp';
import phase10Shot from '../assets/apps/phase10.webp';
import animeFillerSkipperShot from '../assets/apps/anime-filler-skipper.webp';

export interface LiveApp {
  title: string;
  description: string;
  craft: string;
  url: string;
  displayHost: string;
  repoUrl: string;
  shot: ImageMetadata;
}

export interface BrowserTool {
  title: string;
  description: string;
  highlights: string[];
  craft: string;
  releaseUrl: string;
  releaseLabel: string;
  repoUrl: string;
  shot: ImageMetadata;
  shotAlt: string;
}

export interface PublishedWritingItem {
  title: string;
  venue: string;
  role: 'Co-authored' | 'Featured';
  date: string;
  publishedAt: string;
  url: string;
  summary: string;
}

export const PROFILE = {
  name: 'Ayush Goyal',
  role: 'Staff Software Engineer at Google',
  location: 'Bengaluru, India',
  domain: 'ayush987goyal.dev',
  email: 'hi@ayush987goyal.dev',
  wcaId: '2014GOYA01',
  metaDescription:
    'Ayush Goyal — Staff Software Engineer at Google in Bengaluru. Formerly 7 years at Amazon & AWS (Bedrock, Q Business, Rekognition, Pharmacy). Author of two AWSLabs MCP servers, 46 merged AWS CDK PRs, and 10 WCA cubing medals.',
  links: {
    github: 'https://github.com/ayush987goyal',
    linkedin: 'https://www.linkedin.com/in/ayush987goyal/',
    wca: 'https://www.worldcubeassociation.org/persons/2014GOYA01',
    awsMlBlog:
      'https://aws.amazon.com/blogs/machine-learning/whiteboard-to-cloud-in-minutes-using-amazon-q-amazon-bedrock-data-automation-and-model-context-protocol/',
    awsMcpPrs: 'https://github.com/awslabs/mcp/pulls?q=is%3Apr+author%3Aayush987goyal+is%3Amerged',
    awsCdkPrs: 'https://github.com/aws/aws-cdk/pulls?q=is%3Apr+author%3Aayush987goyal+is%3Amerged',
    allExternalPrs:
      'https://github.com/search?q=author%3Aayush987goyal+type%3Apr+is%3Amerged+-user%3Aayush987goyal&type=pullrequests',
    verdaccioConstruct: 'https://constructs.dev/packages/verdaccio-service-construct',
    umamiConstruct: 'https://constructs.dev/packages/umami-analytics-construct',
  },
} as const;

export const PUBLISHED_WRITING: PublishedWritingItem[] = [
  {
    title: 'Whiteboard to cloud in minutes using Amazon Q, Amazon Bedrock Data Automation, and Model Context Protocol',
    venue: 'AWS Machine Learning Blog',
    role: 'Co-authored',
    date: 'Aug 2025',
    publishedAt: '2025-08-01',
    url: 'https://aws.amazon.com/blogs/machine-learning/whiteboard-to-cloud-in-minutes-using-amazon-q-amazon-bedrock-data-automation-and-model-context-protocol/',
    summary:
      'Co-authored technical guide demonstrating how to pair Amazon Q Developer with the AWSLabs Bedrock Data Automation MCP server to turn whiteboard architecture sketches into deployed AWS infrastructure.',
  },
  {
    title: 'CDK Corner — February 2021 (Featured Contributor: aws/aws-cdk PR #12436)',
    venue: 'AWS DevOps Blog',
    role: 'Featured',
    date: 'Feb 2021',
    publishedAt: '2021-02-23',
    url: 'https://aws.amazon.com/blogs/devops/cdk-corner-february-2021/',
    summary:
      'Featured by the AWS CDK team for adding task-definition family and revision number support to StepFunctions EcsRunTask.',
  },
];

export const LIVE_APPS: LiveApp[] = [
  {
    title: 'Terraforming Mars Score Calculator',
    description:
      'Mobile-first end-game VP scorer handling TR, milestones, awards, greenery & city adjacency.',
    craft: 'Offline-ready · Expansions & hex adjacency',
    url: 'https://tfm.playboxapps.com',
    displayHost: 'tfm.playboxapps.com',
    repoUrl: 'https://github.com/ayush987goyal/terraforming-mars-score-calculator',
    shot: tfmScoreShot,
  },
  {
    title: 'Play Dumb Charades',
    description:
      'The whole game on one phone: play in teams or solo, draw a movie from Bollywood, Hollywood, South Indian or world cinema, and act it out against the clock.',
    craft: 'Offline PWA · 1,120 movies · iOS haptics · Wake Lock',
    url: 'https://charades.playboxapps.com',
    displayHost: 'charades.playboxapps.com',
    repoUrl: 'https://github.com/ayush987goyal/dumb-charades-app',
    shot: dumbCharadesShot,
  },
  {
    title: 'Judgement Score Taker',
    description:
      'Zero-login bid-and-trick scorekeeper with hook-rule validation, round recap charts, and saved player rosters.',
    craft: 'Offline PWA · Session resume · Score progression chart',
    url: 'https://judgement.playboxapps.com',
    displayHost: 'judgement.playboxapps.com',
    repoUrl: 'https://github.com/ayush987goyal/judgement-score-taker',
    shot: judgementShot,
  },
  {
    title: 'Phase 10 Score Taker',
    description:
      'Zero-login scorekeeper and card calculator for Phase 10 and Phase 10 Flip!—with Quick Tap hand math, phase guides, and official tiebreakers.',
    craft: 'Offline PWA · Classic & Flip! rules · Quick Tap math',
    url: 'https://phase10.playboxapps.com',
    displayHost: 'phase10.playboxapps.com',
    repoUrl: 'https://github.com/ayush987goyal/phase10-score-taker',
    shot: phase10Shot,
  },
];

export const ANIME_FILLER_SKIPPER: BrowserTool = {
  title: 'Anime Filler Skipper',
  description:
    'Passively observes Crunchyroll session metadata to jump over pure filler blocks in a single redirect—while keeping Manga Canon, Mixed Canon/Filler, and Anime Canon intact, with a one-click “Watch anyway” toast.',
  highlights: [
    '1-hop skip via MV3 MAIN-world passive CMS observation (no stepping through 77 episodes one page load at a time)',
    'Cross-checks episode titles & air dates so multi-season numbering resets never misfire',
    'Zero backend: weekly GitHub Actions refresh static JSON cached locally with a bundled offline fallback',
  ],
  craft: 'Chrome & Firefox MV3 · Tampermonkey · 18 shows · Zero backend',
  releaseUrl: 'https://github.com/ayush987goyal/anime-filler-skipper/releases/latest',
  releaseLabel: 'Download v0.2.0',
  repoUrl: 'https://github.com/ayush987goyal/anime-filler-skipper',
  shot: animeFillerSkipperShot,
  shotAlt:
    'Crunchyroll browser window showing Anime Filler Skipper jumping Naruto from Ep 143 to Ep 220 in one hop with a Mixed Canon badge and Watch Ep 143 anyway toast',
};
