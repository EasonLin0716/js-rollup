import resolve from '@rollup/plugin-node-resolve';
import commonjs from '@rollup/plugin-commonjs';
import typescript from '@rollup/plugin-typescript';
import babel from '@rollup/plugin-babel';
import { terser } from 'rollup-plugin-terser';
import svelte from 'rollup-plugin-svelte';

const isProd = process.env.NODE_ENV === 'production';

export default {
  input: 'src/index.ts',
  inlineDynamicImports: false,
  output: [
    {
      dir: 'dist/esm',
      format: 'es',
    },
    {
      dir: 'dist/cjs',
      format: 'cjs',
    }
  ],
  plugins: [
    svelte({
      emitCss: false,
      compilerOptions: {
        dev: !isProd,
        cssHash: ({ hash, css, filename }) => `svelte-${hash(filename + css)}`,
      }
    }),
    resolve({
      browser: true,
      exportConditions: ['svelte'],
      extensions: ['.svelte', '.js', '.ts'],
      dedupe: ['svelte'],
    }),
    commonjs(),
    typescript({
      tsconfig: './tsconfig.json',
    }),
    babel({
      babelHelpers: 'bundled',
      extensions: ['.js', '.ts'],
      exclude: 'node_modules/**',
    }),
    isProd && terser(),
  ].filter(Boolean),
};
