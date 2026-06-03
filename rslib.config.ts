import { defineConfig } from '@rslib/core';

export default defineConfig({
  source: {
    tsconfigPath: './tsconfig.build.json',
    entry: {
      index: [
        './src/**/*.ts',
        '!./src/**/*.spec.ts',
        '!./src/**/*.test.ts',
        '!./src/**/__tests__/**',
      ],
    },
  },

  lib: [
    {
      dts: true,
      bundle: false,
      format: 'cjs',
    },
  ],

  output: {
    target: 'node',
    cleanDistPath: true,
    distPath: { root: './dist' },
    filename: { js: 'src/[name].js' },
    // copy: [{ from: 'templates', to: 'templates', priority: 50 }],
  },

  tools: {
    rspack: {
      context: process.cwd(),
    },
  },
});
