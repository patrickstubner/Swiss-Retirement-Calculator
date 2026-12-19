import { pluginReact } from '@rsbuild/plugin-react';
import { defineConfig } from '@rstest/core';

export default defineConfig({
  plugins: [pluginReact()],
  include: ['src/**/*.test.ts'],
  testEnvironment: 'node',
  output: {
    // Node tests externalize node_modules by default. Chart.tsx imports uPlot CSS,
    // which Node cannot load unless the package goes through the Rstest pipeline.
    bundleDependencies: ['uplot'],
  },
});
