// Lets Node run the app's TypeScript modules: resolves the `@/` alias and extensionless imports the way the bundler does.
import { registerHooks } from 'node:module';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const SRC = new URL('../../src/', import.meta.url);

registerHooks({
  resolve(specifier, context, nextResolve) {
    if (specifier === 'next/server') return nextResolve('next/server.js', context);

    const isAlias = specifier.startsWith('@/');
    if (isAlias || (specifier.startsWith('.') && context.parentURL?.startsWith(SRC.href))) {
      const base = isAlias ? new URL(specifier.slice(2), SRC) : new URL(specifier, context.parentURL);
      for (const extension of ['', '.ts', '.tsx']) {
        const url = `${base.href}${extension}`;
        if (/\.\w+$/.test(url) && existsSync(fileURLToPath(url))) return nextResolve(url, context);
      }
    }

    return nextResolve(specifier, context);
  },
});
