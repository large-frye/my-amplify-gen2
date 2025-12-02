import { type ClientSchema, a, defineData } from "@aws-amplify/backend";
import { bedrockAgent } from "../functions/bedrock-agent/resource";

const schema = a.schema({
  Profile: a.model({
      id: a.string().required(),
      point: a.integer(),
      userId: a.string(),
      name: a.string(),
      email: a.string(),
      organization: a.string(),
    })
    .authorization((allow) => [allow.owner()]),
  Reward: a.model({
      id: a.string().required(),
      point: a.integer(),
      userId: a.string(),
      classId: a.string(),
    })
    .authorization((allow) => [allow.owner()]),
  Class: a.model({
      id: a.id(),
      name: a.string().required(),
      description: a.string(),
      image: a.string(),
      class_flag: a.integer(),
      courseId: a.id(),
      url: a.string(),
      transcript: a.string(),
      comments: a.string(),
      author: a.string(),
      subtitle: a.string(),
      course: a.belongsTo('Course', 'courseId'),
    })
    .authorization(allow => [allow.authenticated()]),
  Course: a.model({
      id: a.id(),
      name: a.string().required(),
      classes: a.hasMany('Class', 'courseId'),
    })
    .authorization(allow => [allow.authenticated()]),
  Comment: a.model({
      id: a.id().required(),
      classId: a.string(),
      content: a.string(),
      commentVersion: a.string(),
    })
    .authorization(allow => [allow.authenticated()]),
  Bookmark: a.model({
      id: a.id().required(),
      userId: a.string(),
      classId: a.string(),
      createdAt: a.datetime(),
    })
    .authorization((allow) => [allow.owner()]),

  // Define a Custom Filed Type for Bedrock
  BedrockResponse: a.customType({
    body: a.string(),
    error: a.string(),
  }),

  // Define custom query using Converse API
  askBedrock: a
      .query()
      .arguments({ messages: a.string().required(), system: a.string() })
      .returns(a.ref("BedrockResponse"))
      .authorization(allow => allow.authenticated())
      .handler(
          a.handler.custom({ entry: "./bedrock-converse.js", dataSource: "bedrockDS" })
  ),

  // Step Function Response
  StepFunctionResponse: a.customType({
    executionArn: a.string(),
    status: a.string(),
    output: a.string(),
    error: a.string(),
  }),

  // Start Step Function for video processing and Status Checking
  stepFunction: a
      .mutation()
      .arguments({
        action: a.string().required(),
        videoKey: a.string(),
        bucketName: a.string(),
        transcriptionKey: a.string(),
        summarizedTextFileKey: a.string(),
        languages: a.string().array(),
        executionArn: a.string(),
      })
      .returns(a.ref("StepFunctionResponse"))
      .authorization(allow => allow.authenticated())
      .handler(a.handler.custom({ entry: "./stepfunction.js", dataSource: "stepFunctionDS" })),

  BedrockAgentResponse: a.customType({
    response: a.string(),
    traces: a.string().array()
  }),

  searchWithAgent: a
    .query()
    .arguments({
      query: a.string().required(),
      sessionId: a.string()
    })
    .returns(a.ref("BedrockAgentResponse"))
    .authorization(allow => allow.authenticated())
    .handler(a.handler.function(bedrockAgent))
});

export type Schema = ClientSchema<typeof schema>;

export const data = defineData({
  schema,
  authorizationModes: {
    defaultAuthorizationMode: "userPool",
    apiKeyAuthorizationMode: {
      expiresInDays: 30,
    },
  },
});