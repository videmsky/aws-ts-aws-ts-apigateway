import * as pulumi from "@pulumi/pulumi";
import * as aws from "@pulumi/aws";

const config = new pulumi.Config();
const name = config.get("name");
const baseTags = {
	owner: "laci",
	PulumiStack: pulumi.getStack(),
};

const bucket = new aws.s3.Bucket(`${name}-bucket`, {
  acl: "private",
  tags: {
    ...baseTags,
  },
});

// Pulumi Import CLI Command
// pulumi import aws:cloudwatch/metricAlarm:MetricAlarm test-alarm lotctl-cloudwatch-alarm
// pulumi import -f existing-resources.json -o imported-resources.ts

// Coexist with Terraform by consuming Terraform state file outputs
// const remoteState = new terraform.state.RemoteStateReference("tf-local-state", {
//   backendType: "local",
//   path: "../terraform-vpc/terraform.tfstate",
// });

// const vpcId = remoteState.getOutput("vpc_id") as pulumi.Output<string>;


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