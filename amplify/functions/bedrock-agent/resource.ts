import { defineFunction } from '@aws-amplify/backend';

export const bedrockAgent = defineFunction({
  name: 'bedrockAgent',
  entry: './handler.ts',
  timeoutSeconds: 300,
  environment: {
    BEDROCK_AGENT_ID: 'TBPUJM96YM',
    BEDROCK_AGENT_ALIAS_ID: 'QDIWPPOUKJ',
    BEDROCK_AGENT_REGION: 'us-west-2'
  }
});
