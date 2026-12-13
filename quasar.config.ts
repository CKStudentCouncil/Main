// Quasar config: https://v2.quasar.dev/quasar-cli-vite/quasar-config-file
import { defineConfig } from '#q-app';

export default defineConfig((ctx) => {
  // GitHub Pages serves a project repo under /<repo>/ until a custom domain
  // (www.cksc.tw) is attached; the deploy workflow passes the real base path.
  const basePath = process.env.BASE_PATH || '/';

  return {
    boot: ['firebase'],

    css: ['app.scss'],

    // No webfonts: the UI uses the system stack (SF Pro / PingFang TC on Apple
    // devices), and icons are SVG path constants from Material Symbols Rounded.
    extras: [],

    build: {
      // app-vite v3 only ships '@' and '#q-app'; restore the folder aliases.
      alias: {
        src: ctx.appPaths.srcDir,
        boot: ctx.appPaths.resolve.src('boot'),
        components: ctx.appPaths.resolve.src('components'),
        layouts: ctx.appPaths.resolve.src('layouts'),
        pages: ctx.appPaths.resolve.src('pages'),
      },

      target: {
        browser: ['es2022', 'firefox115', 'chrome115', 'safari15'],
        node: 'node22',
      },

      typescript: {
        strict: true,
        vueShim: true,
        extendTsConfig(tsConfig) {
          tsConfig.compilerOptions!.exactOptionalPropertyTypes = false;
          // scripts/*.ts run under Node's type stripping, which needs the
          // explicit .ts extension on relative imports.
          tsConfig.compilerOptions!.allowImportingTsExtensions = true;
        },
      },

      // USE_EMULATORS=1 quasar dev talks to the local Firebase emulators
      // (see README). It is never set for production builds.
      defineEnv: {
        USE_EMULATORS: ctx.dev ? (process.env.USE_EMULATORS ?? '') : '',
      },

      vueRouterMode: 'history',
      publicPath: basePath,
      minify: true,
      sourcemap: false,
    },

    devServer: {
      open: false,
    },

    framework: {
      config: {
        // Light only: the site's world is white paper and a purple board.
        dark: false,
        notify: { position: 'top', timeout: 2600 },
      },
      iconSet: 'svg-material-symbols-rounded',
      lang: 'zh-TW',
      plugins: ['Dialog', 'Notify', 'Meta'],
    },

    animations: [],
  };
});
