import type { NextConfig } from 'next';

const config: NextConfig = {
  htmlLimitedBots: /.*/,
  async headers() {
    return [{ source: '/preview/:path*', headers: [
      { key: 'X-Robots-Tag', value: 'noindex, nofollow, noarchive' },
      { key: 'Referrer-Policy', value: 'no-referrer' },
      { key: 'Cache-Control', value: 'private, no-store' }
    ] }];
  }
};
export default config;
