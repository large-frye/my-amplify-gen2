export function request(ctx) {
  const { action } = ctx.args;

  if (action === "START") {
    const { videoKey, bucketName, transcriptionKey, summarizedTextFileKey, languages } = ctx.args;
    return {
      resourcePath: `/`,
      method: "POST",
      params: {
        headers: {
          "Content-Type": "application/x-amz-json-1.0",
          "X-Amz-Target": "AWSStepFunctions.StartExecution",
        },
        body: {
          stateMachineArn: "arn:aws:states:us-west-2:361769598093:stateMachine:amplify-video-understanding-machine",
          input: JSON.stringify({
            VideoKey: videoKey,
            BucketName: bucketName,
            TranscriptionKey: transcriptionKey,
            SummarizedTextFileKey: summarizedTextFileKey,
            Languages: languages,
          }),
        },
      },
    };
  }

  if (action === "STATUS") {
    const { executionArn } = ctx.args;
    return {
      resourcePath: `/`,
      method: "POST",
      params: {
        headers: {
          "Content-Type": "application/x-amz-json-1.0",
          "X-Amz-Target": "AWSStepFunctions.DescribeExecution",
        },
        body: {
          executionArn: executionArn,
        },
      },
    };
  }
}

export function response(ctx) {
  const body = JSON.parse(ctx.result.body);
  const { action } = ctx.args;

  if (action === "START") {
    return {
      executionArn: body.executionArn,
      error: ctx.error ? ctx.error.message : null,
    };
  }

  if (action === "STATUS") {
    return {
      status: body.status,
      output: body.output || null,
      error: ctx.error ? ctx.error.message : null,
    };
  }
}