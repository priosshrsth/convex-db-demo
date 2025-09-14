export default {
  providers: [
    {
      // biome-ignore lint/style/noProcessEnv: <allow process.env here>
      domain: process.env.CONVEX_SITE_URL,
      applicationID: "convex",
    },
  ],
};
