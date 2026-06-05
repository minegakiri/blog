// @ts-check
import { defineConfig } from 'astro/config';

import preact from '@astrojs/preact';

import tailwindcss from '@tailwindcss/vite';

// @ts-ignore
import rehypeAddClasses from 'rehype-add-classes';

// https://astro.build/config
export default defineConfig({
  integrations: [preact()],

  vite: {
    plugins: [tailwindcss()]
  },

  markdown: {
      rehypePlugins: [
        [
          rehypeAddClasses,
          {
            // Markdownの各要素にMaterializeのクラスを自動マッピング
            'img': 'responsive-img',               // 画像をレスポンシブに
            'table': 'striped highlight responsive-table', // テーブルを綺麗に整列
            'blockquote': 'browser-default',       // 必要に応じてデフォルトや固有スタイルに
          }
        ]
      ]
    }
});