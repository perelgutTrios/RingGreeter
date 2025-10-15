#!/usr/bin/env node
import 'source-map-support/register';
import * as cdk from 'aws-cdk-lib';
import { RingStack } from '../lib/ring-stack';

const app = new cdk.App();
new RingStack(app, 'RingVisitorIdentifierStack', {});
