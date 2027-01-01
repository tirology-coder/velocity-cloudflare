import { fileURLToPath } from 'node:url';
import fs from 'node:fs/promises';
import path from 'node:path';
import { completeSocialImages } from './og-images.mjs';
import { completeBuildReceipt } from './build-receipt.mjs';

/**
 * Also completes each page's social share image and the demo's build receipt. That runs here because this step
 * reads every finished page, and because astro.config.mjs belongs to the project,
 * so a new integration would never reach projects that upgrade.
 *
 * Builds a Pagefind search index from the prerendered HTML after every
 * production build. The index is written to `<client output>/pagefind/` and
 * loaded on demand by the site search dialog — no search server required.
 *
 * Only content inside `data-pagefind-body` is indexed (see PageLayout /
 * BlogLayout), so navigation, footers and demos stay out of results.
 *
 * @returns {import('astro').AstroIntegration}
 */
export default function pagefind() {
  let clientDir;
  let site;
  let startedAt;

  return {
    name: 'velocity:pagefind',
    hooks: {
      'astro:config:done': ({ config }) => {
        // Most adapters use build.client. The current Cloudflare adapter writes
        // its Worker asset directory under .cloudflare/output instead.
        clientDir = config.adapter ? config.build.client : config.outDir;
        site = config.site;
      },
      'astro:build:start': () => {
        startedAt = performance.now();
      },
      'astro:build:done': async ({ logger }) => {
        let output = fileURLToPath(clientDir);
        try {
          await fs.access(output);
        } catch {
          const cloudflareOutput = path.resolve('.cloudflare/output/v1/workers/default/assets');
          await fs.access(cloudflareOutput);
          output = cloudflareOutput;
        }

        const receipts = await completeBuildReceipt(output, { startedAt });
        if (receipts) logger.info(`Filled the build receipt on ${receipts} page(s)`);
        const social = await completeSocialImages(output, { site });
        logger.info(`Checked share images on ${social.pages} page(s), drew ${social.generated}`);

        const { createIndex, close } = await import('pagefind');
        const { index, errors } = await createIndex();
        if (!index) throw new Error(`Pagefind failed to start: ${errors.join(', ')}`);

        const { page_count, errors: addErrors } = await index.addDirectory({ path: output });
        if (addErrors.length) logger.warn(addErrors.join('\\n'));

        await index.writeFiles({ outputPath: path.join(output, 'pagefind') });
        await close();
        logger.info(`Indexed ${page_count} page(s) for search`);
      },
    },
  };
}
