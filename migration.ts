import * as pulumi from "@pulumi/pulumi";
import * as aws from "@pulumi/aws";

const config = new pulumi.Config();
const name = config.get("name");
const baseTags = {
	owner: "laci",
	PulumiStack: pulumi.getStack(),
};

// const bucket = new aws.s3.Bucket(`${name}-bucket`, {
//   acl: "private",
//   tags: {
//     ...baseTags,
//   },
// });

// Pulumi Import CLI Command
// pulumi import aws:cloudwatch/metricAlarm:MetricAlarm test-alarm lotctl-cloudwatch-alarm
// pulumi import -f existing-resources.json -o imported-resources.ts