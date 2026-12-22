import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Served by Next.js on Vercel (not a static export): the enquiry form in
  // T1.4 needs a server action, and the 301s in T1.9 need `redirects`.
  // Both are unsupported with `output: "export"`.
  // Trailing slashes are kept so the URLs already indexed for
  // www.sharpframe.io do not change shape.
  trailingSlash: true,
  turbopack: { root: __dirname },
};

export default nextConfig;
