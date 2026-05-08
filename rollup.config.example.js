import resolve from '@rollup/plugin-node-resolve'
import commonjs from '@rollup/plugin-commonjs'
import json from '@rollup/plugin-json'
import svelte from 'rollup-plugin-svelte'
import pkg from 'svelte-preprocess'
import typescript from 'rollup-plugin-typescript2'
import { image, getAssetHash } from './scripts/image-files.js'
import path from 'path'
import postcssUrl from 'postcss-url'
import postcss from 'rollup-plugin-postcss'
import { babel } from '@rollup/plugin-babel'
import { generateLqip } from '@golden/vite-plugins'
import { generateWebp } from './scripts/generateWebp.js'
import { fileURLToPath } from 'url'
import { dirname } from 'path'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)
const { scss } = pkg
export default {
  input: 'src/index.ts',
  output: [
    {
      dir: 'dist/esm',
      format: 'es'
    },
    {
      dir: 'dist/cjs',
      format: 'cjs'
    }
  ],
  inlineDynamicImports: false,
  external: ['date-fns', /@tiptap\//, /@babel\/runtime/, 'rxjs', /@golden\//, /@sentry\//],
  watch: {
    include: 'src/**'
  },
  plugins: [
    generateLqip(),
    generateWebp(),
    {
      buildStart () {
        this.addWatchFile('src/')
      }
    },
    svelte({
      preprocess: [
        scss()
      ],
      compilerOptions: {
        cssHash: ({ hash, css, filename }) => `svelte-${hash(filename + css)}`
      },
      onwarn: (warning, handler) => {
        if (warning.code === 'css-unused-selector') return
        handler(warning)
      }
    }),
    postcss({
      to: 'dist/esm/index.js',
      plugins: [
        postcssUrl({
          url: 'copy',
          useHash: true,
          assetsPath: '../assets',
          hashOptions: { method: getAssetHash, append: true }
        })
      ],
      extract: 'bundle.css'
    }),
    resolve({
      browser: true,
      dedupe: ['svelte']
    }),
    commonjs(),
    babel({
      babelHelpers: 'runtime',
      presets: [['@babel/preset-env', { targets: 'defaults, ie 11' }]],
      plugins: [
        '@babel/plugin-proposal-optional-chaining',
        '@babel/plugin-proposal-nullish-coalescing-operator',
        ['@babel/plugin-transform-runtime', { corejs: 3, regenerator: true }]
      ],
      extensions: ['.js', '.mjs', '.svelte']
    }),
    json(),
    image(),
    typescript({
      tsconfig: path.resolve(__dirname, './tsconfig.json'),
      tsconfigOverride: {
        compilerOptions: {
          rootDir: path.join(__dirname, 'src')
        },
        include: [path.join(__dirname, 'src')]
      },
      useTsconfigDeclarationDir: true
    })
  ]
}
