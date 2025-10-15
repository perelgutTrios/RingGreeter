import AWS from 'aws-sdk';
import { cfg } from './config.js';

AWS.config.update({ region: process.env.AWS_REGION || 'us-east-1' });
const sns = new AWS.SNS({ apiVersion: '2010-03-31' });

export async function sendApnsPush(endpointArn: string, title: string, body: string, payload: any) {
  const message = {
    aps: {
      alert: { title, body },
      category: "VISITOR_ACTIONS",
      "mutable-content": 1
    },
    data: payload
  };
  const params = {
    Message: JSON.stringify(message),
    TargetArn: endpointArn
  };
  return sns.publish(params).promise();
}
