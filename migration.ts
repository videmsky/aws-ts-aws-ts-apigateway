import * as pulumi from "@pulumi/pulumi";
import * as aws from "@pulumi/aws";

const config = new pulumi.Config();
const name = config.get("name");
const baseTags = {
	owner: "laci",
	PulumiStack: pulumi.getStack(),
};

const bucket = new aws.s3.Bucket(`${name}-bucket`, {
  acl: "public-read-write",
  tags: {
    ...baseTags,
  },
});

// pulumi import aws:cloudwatch/metricAlarm:MetricAlarm test-alarm lotctl-cloudwatch-alarm
// pulumi import -f existing-resources.json -o imported-resources.ts

// import * as fs from 'fs';
// import * as events from 'aws-cdk-lib/aws-events';
// import * as events_targets from 'aws-cdk-lib/aws-events-targets';
// import * as lambda from 'aws-cdk-lib/aws-lambda';
// import { Duration } from 'aws-cdk-lib';
// import * as pulumicdk from '@pulumi/cdk';
// import { remapCloudControlResource } from './adapter';

// class LambdaStack extends pulumicdk.Stack {
//    constructor(id: string, options?: pulumicdk.StackOptions) {
//        super(id, { ...options, remapCloudControlResource });

//        // Use the AWS CDK Lambda Function API directly.
//        const lambdaFn = new lambda.Function(this, 'lambda', {
//            code: new lambda.InlineCode(fs.readFileSync('lambda-handler.py', { encoding: 'utf-8' })),
//            handler: 'index.main',
//            timeout: Duration.seconds(300),
//            runtime: lambda.Runtime.PYTHON_3_6,
//        });

//        // Use the AWS CDK Rule API directly.
//        const rule = new events.Rule(this, 'rule', {
//            // Run 6:00 PM UTC every Monday through Friday
//            schedule: events.Schedule.expression('cron(0 18 ? * MON-FRI *)'),
//        });

//        // Use the AWS CDK to add a Rule target to trigger the Function.
//        rule.addTarget(new events_targets.LambdaFunction(lambdaFn));

//        // Finalize the stack and deploy its resources.
//        this.synth();
//    }
// }