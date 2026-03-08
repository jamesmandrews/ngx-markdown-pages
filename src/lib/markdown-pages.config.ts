import { InjectionToken, Provider, Type } from '@angular/core';
import { provideMarkdown, MARKED_OPTIONS } from 'ngx-markdown';
import { Renderer } from 'marked';

export interface MarkdownPageConfig {
  path: string;
  markdownFile: string;
}

export interface MarkdownPagesOptions {
  clipboard?: boolean;
  headerComponent?: Type<unknown>;
  footerComponent?: Type<unknown>;
}

export const MARKDOWN_PAGES_OPTIONS = new InjectionToken<MarkdownPagesOptions>(
  'MARKDOWN_PAGES_OPTIONS',
  { factory: () => ({}) }
);

export function provideMarkdownPages(options?: MarkdownPagesOptions): Provider[] {
  return [
    { provide: MARKDOWN_PAGES_OPTIONS, useValue: options ?? {} },
    ...provideMarkdown({
      markedOptions: {
        provide: MARKED_OPTIONS,
        useFactory: () => {
          const renderer = new Renderer();
          renderer.heading = ({ text, depth }) => {
            const slug = text
              .toLowerCase()
              .replace(/<[^>]*>/g, '')
              .replace(/[^\w\s-]/g, '')
              .replace(/\s+/g, '-');
            return `<h${depth} id="${slug}">${text}</h${depth}>`;
          };
          return { renderer };
        },
      },
    }),
  ];
}
