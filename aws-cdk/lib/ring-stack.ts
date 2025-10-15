import * as cdk from 'aws-cdk-lib';
import { Construct } from 'constructs';

export class RingStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    // TODO: Add SNS platform application, Secrets Manager entries, and optional Lambda/API Gateway
  }
}
