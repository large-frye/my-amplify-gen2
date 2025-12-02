import { defineBackend } from '@aws-amplify/backend';
import { Effect, PolicyStatement } from "aws-cdk-lib/aws-iam";
import { Stack } from "aws-cdk-lib";

import { auth } from './auth/resource';
import { data } from './data/resource';
import { bedrockAgent } from './functions/bedrock-agent/resource';

const backend = defineBackend({
  auth,
  data,
  bedrockAgent,
});

const bedrockDataSource = backend.data.resources.graphqlApi.addHttpDataSource(
  "bedrockDS",
  "https://bedrock-runtime.us-west-2.amazonaws.com",
  {
    authorizationConfig: {
      signingRegion: "us-west-2",
      signingServiceName: "bedrock",
    },
  }
);

const stack = Stack.of(bedrockDataSource);
const accountId = stack.account;

bedrockDataSource.grantPrincipal.addToPrincipalPolicy(
  new PolicyStatement({
    effect: Effect.ALLOW,
    resources: [
      `arn:aws:bedrock:*:${accountId}:inference-profile/us.amazon.nova-pro-v1:0`,
      "arn:aws:bedrock:*::foundation-model/amazon.nova-pro-v1:0",
    ],
    actions: [
      "bedrock:InvokeModel",
      "bedrock:InvokeModelWithResponseStream",
    ],
  })
);

// Bedrock Agent Role
backend.bedrockAgent.resources.lambda.addToRolePolicy(
  new PolicyStatement({
    effect: Effect.ALLOW,
    actions: ['bedrock:InvokeAgent'],
    resources: [
      'arn:aws:bedrock:us-west-2:*:agent/*',
      'arn:aws:bedrock:us-west-2:*:agent-alias/*/*'
    ],
  })
);

// Add Step Functions HTTP data source
const stepFunctionDataSource = backend.data.resources.graphqlApi.addHttpDataSource(
  "stepFunctionDS",
  "https://states.us-west-2.amazonaws.com",
  {
    authorizationConfig: {
      signingRegion: "us-west-2",
      signingServiceName: "states",
    },
  }
);

stepFunctionDataSource.grantPrincipal.addToPrincipalPolicy(
  new PolicyStatement({
    effect: Effect.ALLOW,
    resources: [
      "arn:aws:states:us-west-2:*:stateMachine:*",
      "arn:aws:states:us-west-2:*:execution:*:*",
    ],
    actions: [
      "states:StartExecution",
      "states:DescribeExecution",
    ],
  })
);

// Grant S3 access for video uploads
backend.auth.resources.authenticatedUserIamRole.addToPrincipalPolicy(
  new PolicyStatement({
    effect: Effect.ALLOW,
    resources: [
      "arn:aws:s3:::*",
      "arn:aws:s3:::*/*"
    ],
    actions: [
      "s3:PutObject",
      "s3:GetObject",
      "s3:DeleteObject",
      "s3:ListBucket",
    ],
  })
);

// Bedrock Agent Role
backend.bedrockAgent.resources.lambda.addToRolePolicy(
  new PolicyStatement({
    effect: Effect.ALLOW,
    actions: ['bedrock:InvokeAgent'],
    resources: [
      'arn:aws:bedrock:us-west-2:*:agent/*',
      'arn:aws:bedrock:us-west-2:*:agent-alias/*/*'
    ],
  })
);