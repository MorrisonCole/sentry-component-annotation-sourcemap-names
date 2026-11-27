import type { NextConfig } from 'next';
import { withSentryConfig } from '@sentry/nextjs/config';

const nextConfig: NextConfig = {
  productionBrowserSourceMaps: true,
};

export default withSentryConfig(nextConfig, {
  telemetry: false,
  silent: true,
  sourcemaps: { disable: true },
  reactComponentAnnotation: { enabled: process.env.ANNOTATE === '1' },
});
