import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // EVERGREEN WORKSHOP ADDRESS (example).
      // Give each event its own dated page (my-workshop-jan1, my-workshop-jan8)
      // and keep ONE permanent short address that always points at the next
      // run. Safe for a bio link and a pinned post. Move the destination
      // between runs. Keep these temporary (permanent: false) so browsers
      // never cache an old target.
      //
      // The template ships with one funnel at /workshop, so no redirect is
      // needed yet. When you run a series, uncomment and adapt:
      // {
      //   source: "/workshop",
      //   destination: "/workshop-jan1",
      //   permanent: false,
      // },
    ];
  },
};

export default nextConfig;
