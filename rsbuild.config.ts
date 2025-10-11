import { defineConfig } from '@rsbuild/core';
import { pluginReact } from '@rsbuild/plugin-react';

export default defineConfig({
  plugins: [pluginReact()],
  html: {
    title: '𝚂𝙿𝚈𝙳𝙴𝚁𝚆𝙴𝙱',
  },
  output: {
    assetPrefix: '/<REPO_NAME>/',
  },
});
