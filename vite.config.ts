import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { renderToString } from 'katex';

export default defineConfig({
  base: './',
  plugins: [
    react(),
    tailwindcss(),
    {
      // Compile the paper's static equations to HTML and MathML without shipping the parser.
      name: 'paper-equations',
      transform(source, id) {
        if (!id.endsWith('.tex')) return;
        const markup = renderToString(source.trim(), { displayMode: true, throwOnError: true });
        return `export default ${JSON.stringify(markup)}`;
      },
    },
  ],
  build: {
    target: 'esnext',
    sourcemap: false,
  },
});
