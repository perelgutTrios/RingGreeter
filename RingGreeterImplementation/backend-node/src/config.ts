export const cfg = {
  ringRefreshToken: process.env.RING_REFRESH_TOKEN ?? "",
  apnsPlatformArn: process.env.APNS_SNS_PLATFORM_APPLICATION_ARN ?? "",
  apnsTopicBundleId: process.env.APNS_TOPIC_BUNDLE_ID ?? "",
  dbPath: process.env.DB_PATH ?? "./data/visitors.db",
  port: parseInt(process.env.PORT ?? "8080", 10)
};
