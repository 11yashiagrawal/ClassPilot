import type { NextConfig } from 'next';

const config: NextConfig = {
  // Together these stop `next dev` from writing an AGENTS.md file into the repository.
  agentRules: false,
  experimental: { agentUpgrade: false },
};

export default config;
