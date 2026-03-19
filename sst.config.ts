/// <reference path="./.sst/platform/config.d.ts" />

export default $config({
  app(input) {
    return {
      name: "ntbc",
      removal: input?.stage === "production" ? "retain" : "remove",
      protect: ["production"].includes(input?.stage),
      home: "aws",
    };
  },
  async run() {
    const www = new sst.aws.Nextjs("NTBC-web", {
      path: "apps/ntbc-web",
      environment: {
      },
      ...($app.stage === "production" ? {
        domain: {
          name: "www.ntbc.com",     // primary = www
          dns: false,               // external DNS (GoDaddy)
          cert: "arn:aws:acm:us-east-1:387026605575:certificate/f2ab990b-50bf-44ab-9890-a462ab479cfc"
        }
      } : {})
    });

    return {
      stage: $app.stage,
      www: www.url,
    };
  },
});
