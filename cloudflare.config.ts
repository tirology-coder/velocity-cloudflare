import { defineConfig } from 'cf/config';

export default defineConfig({
  worker: {
    name: 'velocity-cloudflare',
    compatibilityDate: '2027-01-01',
  },
});
