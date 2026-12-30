import type { ImageMetadata } from 'astro';
import tfmScoreShot from '../assets/apps/tfm-score.webp';
import dumbCharadesShot from '../assets/apps/dumb-charades.webp';
import judgementShot from '../assets/apps/judgement.webp';

export interface LiveApp {
  title: string;
  description: string;
  craft: string;
  url: string;
  displayHost: string;
  repoUrl: string;
  shot: ImageMetadata;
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
    url: 'https://tfm-score.vercel.app',
    displayHost: 'tfm-score',
    repoUrl: 'https://github.com/ayush987goyal/terraforming-mars-score-calculator',
    shot: tfmScoreShot,
  },
  {
    title: 'Play Dumb Charades',
    description:
      'The whole game on one phone: play in teams or solo, draw a movie from Bollywood, Hollywood, South Indian or world cinema, and act it out against the clock.',
    craft: 'Offline PWA · 1,120 movies · iOS haptics · Wake Lock',
    url: 'https://playdumbcharades.vercel.app',
    displayHost: 'playdumbcharades',
    repoUrl: 'https://github.com/ayush987goyal/dumb-charades-app',
    shot: dumbCharadesShot,
  },
  {
    title: 'Judgement Score Taker',
    description:
      'Zero-login bid-and-trick scorekeeper with hook-rule validation, round recap charts, and saved player rosters.',
    craft: 'Offline PWA · Session resume · Score progression chart',
    url: 'https://v0-judgement-score-taker.vercel.app',
    displayHost: 'judgement',
    repoUrl: 'https://github.com/ayush987goyal/judgement-score-taker',
    shot: judgementShot,
  },
];
